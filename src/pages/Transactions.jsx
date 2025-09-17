import React from "react";
import {
  Card,
  Table,
  Button,
  Space,
  Tag,
  Typography,
  Input,
  Select,
  DatePicker,
  Empty,
} from "antd";
import {
  SearchOutlined,
  DownloadOutlined,
  FilterOutlined,
  DollarOutlined,
  DatabaseOutlined,
} from "@ant-design/icons";
import { useConnections } from "../context/ConnectionsContext";

const { Title, Paragraph } = Typography;
const { Option } = Select;
const { RangePicker } = DatePicker;

export default function Transactions() {
  const { importedTransactions } = useConnections();
  const [searchText, setSearchText] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState("all");
  const [typeFilter, setTypeFilter] = React.useState("all");

  // Show empty state if no transactions are imported
  if (importedTransactions.length === 0) {
    return (
      <Space direction="vertical" size="large" style={{ width: "100%" }}>
        <Card>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <div>
              <Title level={3} style={{ margin: 0 }}>
                Transactions
              </Title>
              <Paragraph type="secondary">
                Monitor and manage payment transactions
              </Paragraph>
            </div>
          </div>

          <div style={{ textAlign: "center", padding: "60px 0" }}>
            <Empty
              image={
                <DatabaseOutlined style={{ fontSize: 64, color: "#d9d9d9" }} />
              }
              description={
                <div>
                  <Title level={4} type="secondary">
                    No Transactions Available
                  </Title>
                  <Paragraph type="secondary">
                    Import transactions from your payment providers to see them
                    here.
                    <br />
                    Go to Migration Operations to start importing transaction
                    data.
                  </Paragraph>
                </div>
              }
            />
          </div>
        </Card>
      </Space>
    );
  }

  const columns = [
    {
      title: "Transaction ID",
      dataIndex: "id",
      key: "id",
      fixed: "left",
      width: 120,
    },
    {
      title: "Merchant",
      dataIndex: "merchant",
      key: "merchant",
      sorter: (a, b) => a.merchant.localeCompare(b.merchant),
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      render: (amount) => <span style={{ fontWeight: 600 }}>{amount}</span>,
      sorter: (a, b) => {
        const aVal = parseFloat(a.amount.replace(/[$,]/g, ""));
        const bVal = parseFloat(b.amount.replace(/[$,]/g, ""));
        return aVal - bVal;
      },
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => {
        const colors = {
          Completed: "green",
          Pending: "orange",
          Failed: "red",
          Processing: "blue",
        };
        return <Tag color={colors[status]}>{status}</Tag>;
      },
      filters: [
        { text: "Completed", value: "Completed" },
        { text: "Pending", value: "Pending" },
        { text: "Failed", value: "Failed" },
        { text: "Processing", value: "Processing" },
      ],
      onFilter: (value, record) => record.status === value,
    },
    {
      title: "Type",
      dataIndex: "type",
      key: "type",
      filters: [
        { text: "Payment", value: "Payment" },
        { text: "Refund", value: "Refund" },
        { text: "Chargeback", value: "Chargeback" },
      ],
      onFilter: (value, record) => record.type === value,
    },
    {
      title: "Method",
      dataIndex: "method",
      key: "method",
    },
    {
      title: "Source",
      dataIndex: "source",
      key: "source",
      filters: [
        { text: "Stripe", value: "Stripe" },
        { text: "Payrix", value: "Payrix" },
        { text: "Stax", value: "Stax" },
        { text: "Rainforest", value: "Rainforest" },
      ],
      onFilter: (value, record) => record.source === value,
    },
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
      sorter: (a, b) => new Date(a.date) - new Date(b.date),
      render: (date) => new Date(date).toLocaleDateString(),
    },
    {
      title: "Fee",
      dataIndex: "fee",
      key: "fee",
      render: (fee) => <span style={{ color: "#ff4d4f" }}>{fee}</span>,
    },
  ];

  const filteredData = importedTransactions.filter((transaction) => {
    const matchesSearch =
      transaction.id.toLowerCase().includes(searchText.toLowerCase()) ||
      transaction.merchant.toLowerCase().includes(searchText.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || transaction.status === statusFilter;
    const matchesType = typeFilter === "all" || transaction.type === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  const totalAmount = filteredData.reduce((sum, transaction) => {
    if (transaction.status === "Completed" && transaction.type === "Payment") {
      return sum + parseFloat(transaction.amount.replace(/[$,]/g, ""));
    }
    return sum;
  }, 0);

  return (
    <Space direction="vertical" size="large" style={{ width: "100%" }}>
      <Card>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 16,
          }}
        >
          <div>
            <Title level={3} style={{ margin: 0 }}>
              Transactions
            </Title>
            <Paragraph type="secondary">
              Monitor and manage payment transactions
            </Paragraph>
          </div>
          <Space>
            <Button icon={<DownloadOutlined />}>Export</Button>
            <Button type="primary" icon={<DollarOutlined />}>
              New Transaction
            </Button>
          </Space>
        </div>

        <div
          style={{
            background: "#f0f2f5",
            padding: "16px",
            borderRadius: "8px",
            marginBottom: "16px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <Title level={4} style={{ margin: 0, color: "#52c41a" }}>
              Total Completed: ${totalAmount.toFixed(2)}
            </Title>
            <Paragraph type="secondary" style={{ margin: 0 }}>
              {filteredData.filter((t) => t.status === "Completed").length}{" "}
              completed transactions
            </Paragraph>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: "14px", color: "#8c8c8c" }}>
              Showing {filteredData.length} of {importedTransactions.length}{" "}
              transactions
            </div>
          </div>
        </div>

        <Space style={{ marginBottom: 16 }} wrap>
          <Input
            placeholder="Search transactions..."
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{ width: 250 }}
          />
          <Select
            placeholder="Filter by status"
            style={{ width: 150 }}
            value={statusFilter}
            onChange={setStatusFilter}
          >
            <Option value="all">All Status</Option>
            <Option value="Completed">Completed</Option>
            <Option value="Pending">Pending</Option>
            <Option value="Failed">Failed</Option>
            <Option value="Processing">Processing</Option>
          </Select>
          <Select
            placeholder="Filter by type"
            style={{ width: 150 }}
            value={typeFilter}
            onChange={setTypeFilter}
          >
            <Option value="all">All Types</Option>
            <Option value="Payment">Payment</Option>
            <Option value="Refund">Refund</Option>
            <Option value="Chargeback">Chargeback</Option>
          </Select>
          <RangePicker style={{ width: 250 }} />
        </Space>

        <Table
          columns={columns}
          dataSource={filteredData}
          rowKey="id"
          scroll={{ x: 1200 }}
          pagination={{
            total: filteredData.length,
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) =>
              `${range[0]}-${range[1]} of ${total} transactions`,
          }}
        />
      </Card>
    </Space>
  );
}
