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
  Empty,
} from "antd";
import {
  SearchOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  ImportOutlined,
} from "@ant-design/icons";
import { useConnections } from "../context/ConnectionsContext";

const { Title, Paragraph } = Typography;
const { Option } = Select;

export default function Merchants() {
  const { importedMerchants } = useConnections();
  const [searchText, setSearchText] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState("all");

  const columns = [
    {
      title: "Merchant Name",
      dataIndex: "name",
      key: "name",
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <Tag
          color={
            status === "Active"
              ? "green"
              : status === "Pending"
              ? "orange"
              : "red"
          }
        >
          {status}
        </Tag>
      ),
      filters: [
        { text: "Active", value: "Active" },
        { text: "Pending", value: "Pending" },
        { text: "Inactive", value: "Inactive" },
      ],
      onFilter: (value, record) => record.status === value,
    },
    {
      title: "Type",
      dataIndex: "type",
      key: "type",
      filters: [
        { text: "Enterprise", value: "Enterprise" },
        { text: "SMB", value: "SMB" },
        { text: "Small Business", value: "Small Business" },
      ],
      onFilter: (value, record) => record.type === value,
    },
    {
      title: "Revenue",
      dataIndex: "revenue",
      key: "revenue",
      sorter: (a, b) => {
        const aVal = parseFloat(a.revenue.replace(/[$MK,]/g, ""));
        const bVal = parseFloat(b.revenue.replace(/[$MK,]/g, ""));
        return aVal - bVal;
      },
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
      title: "Join Date",
      dataIndex: "joinDate",
      key: "joinDate",
      render: (date) => new Date(date).toLocaleDateString(),
      sorter: (a, b) => new Date(a.joinDate) - new Date(b.joinDate),
    },
    {
      title: "Imported Date",
      dataIndex: "importedDate",
      key: "importedDate",
      render: (date) => (date ? new Date(date).toLocaleDateString() : "-"),
      sorter: (a, b) => new Date(a.importedDate) - new Date(b.importedDate),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          <Button type="link" icon={<EditOutlined />} size="small">
            Edit
          </Button>
          <Button type="link" danger icon={<DeleteOutlined />} size="small">
            Delete
          </Button>
        </Space>
      ),
    },
  ];

  const filteredData = importedMerchants.filter((merchant) => {
    const matchesSearch =
      merchant.name.toLowerCase().includes(searchText.toLowerCase()) ||
      merchant.email.toLowerCase().includes(searchText.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || merchant.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Show empty state if no merchants have been imported
  if (importedMerchants.length === 0) {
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
                Merchants
              </Title>
              <Paragraph type="secondary">
                Manage your merchant accounts and relationships
              </Paragraph>
            </div>
            <Button type="primary" icon={<PlusOutlined />}>
              Add Merchant
            </Button>
          </div>

          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={
              <div>
                <Paragraph>No merchants found</Paragraph>
                <Paragraph type="secondary">
                  Import merchants from your connected payment providers in the
                  Migration Operations page.
                </Paragraph>
              </div>
            }
          />
        </Card>
      </Space>
    );
  }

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
              Merchants
            </Title>
            <Paragraph type="secondary">
              Manage your merchant accounts and relationships
            </Paragraph>
          </div>
          <Button type="primary" icon={<PlusOutlined />}>
            Add Merchant
          </Button>
        </div>

        <Space style={{ marginBottom: 16 }}>
          <Input
            placeholder="Search merchants..."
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
            <Option value="Active">Active</Option>
            <Option value="Pending">Pending</Option>
            <Option value="Inactive">Inactive</Option>
          </Select>
        </Space>

        <Table
          columns={columns}
          dataSource={filteredData}
          rowKey="id"
          pagination={{
            total: filteredData.length,
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) =>
              `${range[0]}-${range[1]} of ${total} merchants`,
          }}
        />
      </Card>
    </Space>
  );
}
