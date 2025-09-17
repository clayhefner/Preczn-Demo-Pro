import React, { useState, useMemo } from "react";
import {
  Card,
  Statistic,
  Row,
  Col,
  Divider,
  Table,
  Empty,
  Progress,
  Tag,
  Button,
  Drawer,
  Checkbox,
  Space,
  Typography,
  Alert,
  List,
  Avatar,
} from "antd";
import {
  SettingOutlined,
  DollarOutlined,
  UserOutlined,
  CreditCardOutlined,
  RiseOutlined,
  WarningOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  UpOutlined,
  DownOutlined,
} from "@ant-design/icons";
import { useConnections } from "../context/ConnectionsContext";

const { Title, Text } = Typography;

export default function Dashboard() {
  const { importedMerchants, importedTransactions } = useConnections();
  const [showSettings, setShowSettings] = useState(false);

  // Dashboard section visibility state
  const [visibleSections, setVisibleSections] = useState({
    keyMetrics: true,
    revenueMetrics: true,
    paymentMethodChart: true,
    transactionVolumeChart: true,
    merchantStatusChart: true,
    recentTransactions: true,
    topMerchants: true,
    alertsNotifications: true,
    systemHealth: true,
    quickActions: true,
  });

  // Dashboard section order state
  const [sectionOrder, setSectionOrder] = useState(() => {
    const saved = localStorage.getItem("dashboardSectionOrder");
    return saved
      ? JSON.parse(saved)
      : [
          "keyMetrics",
          "revenueMetrics",
          "paymentMethodChart",
          "transactionVolumeChart",
          "merchantStatusChart",
          "recentTransactions",
          "topMerchants",
          "alertsNotifications",
          "systemHealth",
          "quickActions",
        ];
  });

  // Calculate metrics
  const metrics = useMemo(() => {
    const totalRevenue = importedTransactions.reduce((sum, txn) => {
      const amount = parseFloat(txn.amount.replace(/[$,]/g, "")) || 0;
      return sum + amount;
    }, 0);

    const avgTransactionAmount =
      importedTransactions.length > 0
        ? totalRevenue / importedTransactions.length
        : 0;

    const activeMerchants = importedMerchants.filter(
      (m) => m.status === "Active"
    ).length;

    const paymentMethods = importedTransactions.reduce((acc, txn) => {
      acc[txn.method] = (acc[txn.method] || 0) + 1;
      return acc;
    }, {});

    const merchantStatuses = importedMerchants.reduce((acc, merchant) => {
      acc[merchant.status] = (acc[merchant.status] || 0) + 1;
      return acc;
    }, {});

    const recentTransactions = importedTransactions
      .sort(
        (a, b) => new Date(b.stripeCreatedDate) - new Date(a.stripeCreatedDate)
      )
      .slice(0, 10);

    const topMerchants = Object.values(
      importedTransactions.reduce((acc, txn) => {
        if (!acc[txn.merchantId]) {
          acc[txn.merchantId] = {
            merchant: txn.merchant,
            merchantId: txn.merchantId,
            totalAmount: 0,
            transactionCount: 0,
          };
        }
        acc[txn.merchantId].totalAmount +=
          parseFloat(txn.amount.replace(/[$,]/g, "")) || 0;
        acc[txn.merchantId].transactionCount += 1;
        return acc;
      }, {})
    )
      .sort((a, b) => b.totalAmount - a.totalAmount)
      .slice(0, 5);

    return {
      totalRevenue,
      avgTransactionAmount,
      activeMerchants,
      paymentMethods,
      merchantStatuses,
      recentTransactions,
      topMerchants,
    };
  }, [importedMerchants, importedTransactions]);

  const handleSectionToggle = (section) => {
    setVisibleSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const moveSectionUp = (sectionKey) => {
    setSectionOrder((prev) => {
      const currentIndex = prev.indexOf(sectionKey);
      if (currentIndex > 0) {
        const newOrder = [...prev];
        [newOrder[currentIndex - 1], newOrder[currentIndex]] = [
          newOrder[currentIndex],
          newOrder[currentIndex - 1],
        ];
        localStorage.setItem("dashboardSectionOrder", JSON.stringify(newOrder));
        return newOrder;
      }
      return prev;
    });
  };

  const moveSectionDown = (sectionKey) => {
    setSectionOrder((prev) => {
      const currentIndex = prev.indexOf(sectionKey);
      if (currentIndex < prev.length - 1) {
        const newOrder = [...prev];
        [newOrder[currentIndex], newOrder[currentIndex + 1]] = [
          newOrder[currentIndex + 1],
          newOrder[currentIndex],
        ];
        localStorage.setItem("dashboardSectionOrder", JSON.stringify(newOrder));
        return newOrder;
      }
      return prev;
    });
  };

  const sectionOptions = [
    { key: "keyMetrics", label: "Key Metrics", icon: <DollarOutlined /> },
    { key: "revenueMetrics", label: "Revenue Metrics", icon: <RiseOutlined /> },
    {
      key: "paymentMethodChart",
      label: "Payment Methods Distribution",
      icon: <CreditCardOutlined />,
    },
    {
      key: "transactionVolumeChart",
      label: "Transaction Volume Chart",
      icon: <RiseOutlined />,
    },
    {
      key: "merchantStatusChart",
      label: "Merchant Status Overview",
      icon: <UserOutlined />,
    },
    {
      key: "recentTransactions",
      label: "Recent Transactions Table",
      icon: <ClockCircleOutlined />,
    },
    {
      key: "topMerchants",
      label: "Top Merchants Table",
      icon: <UserOutlined />,
    },
    {
      key: "alertsNotifications",
      label: "Alerts & Notifications",
      icon: <WarningOutlined />,
    },
    {
      key: "systemHealth",
      label: "System Health",
      icon: <CheckCircleOutlined />,
    },
    { key: "quickActions", label: "Quick Actions", icon: <SettingOutlined /> },
  ];

  const recentTransactionColumns = [
    {
      title: "Transaction ID",
      dataIndex: "id",
      key: "id",
      render: (text) => <Text code>{text.slice(-8)}</Text>,
    },
    { title: "Merchant", dataIndex: "merchant", key: "merchant" },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      render: (amount) => (
        <Text strong style={{ color: "#52c41a" }}>
          {amount}
        </Text>
      ),
    },
    {
      title: "Method",
      dataIndex: "method",
      key: "method",
      render: (method) => <Tag color="blue">{method}</Tag>,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <Tag color={status === "Completed" ? "green" : "orange"}>{status}</Tag>
      ),
    },
  ];

  // Function to render individual sections
  const renderSection = (sectionKey) => {
    if (!visibleSections[sectionKey]) return null;

    switch (sectionKey) {
      case "keyMetrics":
        return (
          <div key="keyMetrics" style={{ marginBottom: 16 }}>
            <Row gutter={[16, 16]}>
              <Col xs={24} md={12} lg={6}>
                <Card>
                  <Statistic
                    title="Total Merchants"
                    value={importedMerchants.length}
                    prefix={<UserOutlined />}
                  />
                </Card>
              </Col>
              <Col xs={24} md={12} lg={6}>
                <Card>
                  <Statistic
                    title="Total Transactions"
                    value={importedTransactions.length}
                    prefix={<CreditCardOutlined />}
                  />
                </Card>
              </Col>
              <Col xs={24} md={12} lg={6}>
                <Card>
                  <Statistic
                    title="Active Merchants"
                    value={metrics.activeMerchants}
                    prefix={<CheckCircleOutlined />}
                    valueStyle={{ color: "#52c41a" }}
                  />
                </Card>
              </Col>
              <Col xs={24} md={12} lg={6}>
                <Card>
                  <Statistic
                    title="Processing Errors"
                    value={0}
                    prefix={<WarningOutlined />}
                    valueStyle={{ color: "#cf1322" }}
                  />
                </Card>
              </Col>
            </Row>
            <Divider />
          </div>
        );

      case "revenueMetrics":
        return (
          <div key="revenueMetrics" style={{ marginBottom: 16 }}>
            <Row gutter={[16, 16]}>
              <Col xs={24} md={12} lg={8}>
                <Card>
                  <Statistic
                    title="Total Revenue"
                    value={metrics.totalRevenue}
                    precision={2}
                    prefix={<DollarOutlined />}
                    valueStyle={{ color: "#52c41a" }}
                  />
                </Card>
              </Col>
              <Col xs={24} md={12} lg={8}>
                <Card>
                  <Statistic
                    title="Average Transaction"
                    value={metrics.avgTransactionAmount}
                    precision={2}
                    prefix="$"
                    valueStyle={{ color: "#1890ff" }}
                  />
                </Card>
              </Col>
              <Col xs={24} md={12} lg={8}>
                <Card>
                  <Statistic
                    title="Monthly Growth"
                    value={12.5}
                    precision={1}
                    suffix="%"
                    prefix={<RiseOutlined />}
                    valueStyle={{ color: "#52c41a" }}
                  />
                </Card>
              </Col>
            </Row>
            <Divider />
          </div>
        );

      case "paymentMethodChart":
        return (
          <Card
            title="Payment Methods Distribution"
            style={{ marginBottom: 16 }}
            key="paymentMethodChart"
          >
            <Row gutter={[16, 16]}>
              {Object.entries(metrics.paymentMethods).map(([method, count]) => (
                <Col xs={24} sm={12} md={8} lg={6} key={method}>
                  <Card size="small" style={{ textAlign: "center" }}>
                    <Statistic
                      title={method}
                      value={count}
                      suffix={`(${(
                        (count / importedTransactions.length) *
                        100
                      ).toFixed(1)}%)`}
                    />
                    <Progress
                      percent={(count / importedTransactions.length) * 100}
                      showInfo={false}
                      size="small"
                    />
                  </Card>
                </Col>
              ))}
            </Row>
          </Card>
        );

      case "transactionVolumeChart":
        return (
          <Card
            title="Transaction Volume (Last 7 Days)"
            style={{ marginBottom: 16 }}
            key="transactionVolumeChart"
          >
            <Row gutter={[16, 16]}>
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
                (day, index) => (
                  <Col xs={24 / 7} key={day}>
                    <div style={{ textAlign: "center" }}>
                      <div
                        style={{
                          height: `${Math.random() * 100 + 50}px`,
                          background: "#1890ff",
                          marginBottom: 8,
                          borderRadius: 4,
                        }}
                      />
                      <Text>{day}</Text>
                    </div>
                  </Col>
                )
              )}
            </Row>
          </Card>
        );

      case "merchantStatusChart":
        return (
          <Card
            title="Merchant Status Overview"
            style={{ marginBottom: 16 }}
            key="merchantStatusChart"
          >
            <Row gutter={[16, 16]}>
              {Object.entries(metrics.merchantStatuses).map(
                ([status, count]) => (
                  <Col xs={24} sm={8} key={status}>
                    <Card size="small">
                      <Statistic
                        title={status}
                        value={count}
                        valueStyle={{
                          color:
                            status === "Active"
                              ? "#52c41a"
                              : status === "Pending"
                              ? "#fa8c16"
                              : "#cf1322",
                        }}
                      />
                    </Card>
                  </Col>
                )
              )}
            </Row>
          </Card>
        );

      case "recentTransactions":
        return (
          <Card
            title="Recent Transactions"
            style={{ marginBottom: 16 }}
            key="recentTransactions"
          >
            {importedTransactions.length === 0 ? (
              <Empty description="No transactions imported yet" />
            ) : (
              <Table
                dataSource={metrics.recentTransactions}
                columns={recentTransactionColumns}
                rowKey="id"
                pagination={{ pageSize: 5 }}
                size="small"
              />
            )}
          </Card>
        );

      case "topMerchants":
        return (
          <Card
            title="Top Merchants by Revenue"
            style={{ marginBottom: 16 }}
            key="topMerchants"
          >
            {metrics.topMerchants.length === 0 ? (
              <Empty description="No merchant data available" />
            ) : (
              <List
                dataSource={metrics.topMerchants}
                renderItem={(merchant, index) => (
                  <List.Item>
                    <List.Item.Meta
                      avatar={
                        <Avatar style={{ backgroundColor: "#1890ff" }}>
                          {index + 1}
                        </Avatar>
                      }
                      title={merchant.merchant}
                      description={`${merchant.transactionCount} transactions`}
                    />
                    <div>
                      <Text strong style={{ color: "#52c41a" }}>
                        ${merchant.totalAmount.toFixed(2)}
                      </Text>
                    </div>
                  </List.Item>
                )}
              />
            )}
          </Card>
        );

      case "alertsNotifications":
        return (
          <Card
            title="Alerts & Notifications"
            style={{ marginBottom: 16 }}
            key="alertsNotifications"
          >
            <Space direction="vertical" style={{ width: "100%" }}>
              <Alert
                message="System Maintenance"
                description="Scheduled maintenance tonight 2:00 AM - 4:00 AM EST"
                type="info"
                showIcon
              />
              <Alert
                message="High Transaction Volume"
                description="Transaction volume 15% above normal"
                type="warning"
                showIcon
              />
            </Space>
          </Card>
        );

      case "systemHealth":
        return (
          <Card
            title="System Health"
            style={{ marginBottom: 16 }}
            key="systemHealth"
          >
            <Space direction="vertical" style={{ width: "100%" }}>
              <div>
                <Text>API Response Time</Text>
                <Progress percent={85} status="active" />
              </div>
              <div>
                <Text>Database Performance</Text>
                <Progress percent={92} />
              </div>
              <div>
                <Text>System Uptime</Text>
                <Progress percent={99.98} />
              </div>
            </Space>
          </Card>
        );

      case "quickActions":
        return (
          <div key="quickActions" style={{ marginBottom: 16 }}>
            <Divider />
            <Card title="Quick Actions">
              <Space wrap>
                <Button type="primary">Export Transactions</Button>
                <Button>Generate Report</Button>
                <Button>Reconcile Payments</Button>
                <Button>Bulk Import</Button>
                <Button>System Settings</Button>
              </Space>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div>
      {/* Dashboard Controls */}
      <Row justify="space-between" align="middle" style={{ marginBottom: 16 }}>
        <Col>
          <Title level={2} style={{ margin: 0 }}>
            Payment Dashboard
          </Title>
        </Col>
        <Col>
          <Button
            icon={<SettingOutlined />}
            onClick={() => setShowSettings(true)}
            type="primary"
          >
            Configure Dashboard
          </Button>
        </Col>
      </Row>

      {/* Dynamic Section Rendering */}
      {sectionOrder.map((sectionKey) => renderSection(sectionKey))}

      {/* Settings Drawer */}
      <Drawer
        title="Configure Dashboard"
        placement="right"
        onClose={() => setShowSettings(false)}
        open={showSettings}
        width={450}
      >
        <Space direction="vertical" style={{ width: "100%" }}>
          <Title level={4}>Show/Hide & Reorder Sections</Title>
          <Text type="secondary">
            Toggle sections on/off and use the arrows to reorder them
            vertically.
          </Text>
          <Divider />

          {sectionOrder.map((sectionKey, index) => {
            const option = sectionOptions.find((opt) => opt.key === sectionKey);
            if (!option) return null;

            return (
              <div
                key={sectionKey}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "12px",
                  border: "1px solid #f0f0f0",
                  borderRadius: "6px",
                  marginBottom: "8px",
                  backgroundColor: visibleSections[sectionKey]
                    ? "#f6ffed"
                    : "#fafafa",
                }}
              >
                <Space>
                  {option.icon}
                  <Text strong={visibleSections[sectionKey]}>
                    {option.label}
                  </Text>
                </Space>
                <Space>
                  <Button
                    type="text"
                    size="small"
                    icon={<UpOutlined />}
                    onClick={() => moveSectionUp(sectionKey)}
                    disabled={index === 0}
                    title="Move Up"
                  />
                  <Button
                    type="text"
                    size="small"
                    icon={<DownOutlined />}
                    onClick={() => moveSectionDown(sectionKey)}
                    disabled={index === sectionOrder.length - 1}
                    title="Move Down"
                  />
                  <Checkbox
                    checked={visibleSections[sectionKey]}
                    onChange={() => handleSectionToggle(sectionKey)}
                  />
                </Space>
              </div>
            );
          })}

          <Divider />
          <Button type="primary" block onClick={() => setShowSettings(false)}>
            Apply Changes
          </Button>
        </Space>
      </Drawer>
    </div>
  );
}
