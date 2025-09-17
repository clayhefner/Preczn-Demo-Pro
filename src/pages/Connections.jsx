import React, { useState } from "react";
import {
  Card,
  Space,
  Button,
  Typography,
  Row,
  Col,
  Drawer,
  Input,
  Form,
  message,
  Radio,
  Badge,
} from "antd";
import {
  CreditCardOutlined,
  BankOutlined,
  BarChartOutlined,
  CloudOutlined,
  SettingOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
} from "@ant-design/icons";
import { useConnections } from "../context/ConnectionsContext";

const { Title, Paragraph } = Typography;

// Component for provider logos with fallback
const ProviderLogo = ({ src, alt, fallbackIcon }) => {
  const [imageError, setImageError] = useState(false);

  return imageError ? (
    fallbackIcon
  ) : (
    <img
      src={src}
      alt={alt}
      style={{ width: 24, height: 24, objectFit: "contain" }}
      onError={() => setImageError(true)}
    />
  );
};

const connections = [
  {
    key: "stripe",
    name: "Stripe",
    description: "Payment processing platform",
    placeholder: "sk_test_...",
    icon: (
      <ProviderLogo
        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/stripe/stripe-original.svg"
        alt="Stripe"
        fallbackIcon={
          <CreditCardOutlined style={{ fontSize: 24, color: "#635bff" }} />
        }
      />
    ),
    features: [
      "Global payment processing",
      "Real-time transactions",
      "Advanced fraud protection",
    ],
  },
  {
    key: "payrix",
    name: "Payrix",
    description: "Payment gateway solution",
    placeholder: "pk_test_...",
    icon: (
      <ProviderLogo
        src="https://logo.clearbit.com/payrix.com"
        alt="Payrix"
        fallbackIcon={
          <BankOutlined style={{ fontSize: 24, color: "#52c41a" }} />
        }
      />
    ),
    features: [
      "Integrated payment platform",
      "Merchant onboarding",
      "Risk management tools",
    ],
  },
  {
    key: "stax",
    name: "Stax",
    description: "Merchant services platform",
    placeholder: "stax_...",
    icon: (
      <ProviderLogo
        src="https://logo.clearbit.com/stax.com"
        alt="Stax"
        fallbackIcon={
          <BarChartOutlined style={{ fontSize: 24, color: "#1890ff" }} />
        }
      />
    ),
    features: [
      "Payment processing",
      "Business analytics",
      "Multi-location support",
    ],
  },
  {
    key: "rainforest",
    name: "Rainforest",
    description: "QA automation platform",
    placeholder: "rf_...",
    icon: (
      <ProviderLogo
        src="https://logo.clearbit.com/rainforestqa.com"
        alt="Rainforest"
        fallbackIcon={
          <CloudOutlined style={{ fontSize: 24, color: "#13c2c2" }} />
        }
      />
    ),
    features: [
      "Automated testing",
      "Cross-browser support",
      "API integration testing",
    ],
  },
];

const Connections = () => {
  const { apiKeys, updateApiKey, setupMockConnections } = useConnections();
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [selectedConnection, setSelectedConnection] = useState(null);
  const [filter, setFilter] = useState("all");
  const [form] = Form.useForm();

  React.useEffect(() => {
    const handler = () => {
      setupMockConnections();
    };
    window.addEventListener("mock-setup-connections", handler);
    return () => window.removeEventListener("mock-setup-connections", handler);
  }, [setupMockConnections]);

  const handleConnectionClick = (connection) => {
    setSelectedConnection(connection);
    form.setFieldsValue({
      apiKey: apiKeys[connection.name] || "",
    });
    setDrawerVisible(true);
  };

  const handleSaveApiKey = async () => {
    try {
      const values = await form.validateFields();
      updateApiKey(selectedConnection.name, values.apiKey);
      message.success(
        `${selectedConnection.name} API key ${
          values.apiKey ? "updated" : "removed"
        } successfully`
      );
      setDrawerVisible(false);
    } catch (error) {
      console.error("Validation failed:", error);
    }
  };

  const getConnectionStatus = (connectionName) => {
    return apiKeys[connectionName] ? "active" : "unconfigured";
  };

  const getFilteredConnections = () => {
    if (filter === "all") return connections;
    return connections.filter((connection) => {
      const status = getConnectionStatus(connection.name);
      return filter === status;
    });
  };

  const getStatusCounts = () => {
    const active = connections.filter(
      (conn) => getConnectionStatus(conn.name) === "active"
    ).length;
    const unconfigured = connections.filter(
      (conn) => getConnectionStatus(conn.name) === "unconfigured"
    ).length;
    return { active, unconfigured, total: connections.length };
  };

  const statusCounts = getStatusCounts();

  return (
    <Space direction="vertical" size="large" style={{ width: "100%" }}>
      <Card>
        <Title level={2}>API Connections</Title>
        <Paragraph>
          Configure your API keys for external service integrations and payment
          processing platforms.
        </Paragraph>
      </Card>

      <Card>
        <Space direction="vertical" size="medium" style={{ width: "100%" }}>
          <Title level={4} style={{ margin: 0 }}>
            Filter Connections
          </Title>
          <Radio.Group
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            buttonStyle="solid"
          >
            <Radio.Button value="all">All ({statusCounts.total})</Radio.Button>
            <Radio.Button value="active">
              Active ({statusCounts.active})
            </Radio.Button>
            <Radio.Button value="unconfigured">
              Unconfigured ({statusCounts.unconfigured})
            </Radio.Button>
          </Radio.Group>
        </Space>
      </Card>

      <Row gutter={[24, 24]}>
        {getFilteredConnections().map((connection) => (
          <Col xs={24} md={12} lg={8} key={connection.key}>
            <Card
              hoverable
              style={{
                height: "100%",
                cursor: "pointer",
              }}
              onClick={() => handleConnectionClick(connection)}
              actions={[
                <Button
                  type="link"
                  icon={<SettingOutlined />}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleConnectionClick(connection);
                  }}
                >
                  Configure
                </Button>,
              ]}
            >
              <div style={{ textAlign: "center", marginBottom: 16 }}>
                {connection.icon}
              </div>
              <div style={{ textAlign: "center", marginBottom: 8 }}>
                {getConnectionStatus(connection.name) === "active" ? (
                  <Badge status="success" text="Active" />
                ) : (
                  <Badge status="default" text="Unconfigured" />
                )}
              </div>
              <Title level={4} style={{ textAlign: "center", marginBottom: 8 }}>
                {connection.name}
              </Title>
              <Paragraph style={{ textAlign: "center", marginBottom: 16 }}>
                {connection.description}
              </Paragraph>
              <div
                style={{
                  minHeight: "100px",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <Paragraph strong style={{ marginBottom: 8 }}>
                  Key Features:
                </Paragraph>
                <ul style={{ paddingLeft: 20, margin: 0, flex: 1 }}>
                  {connection.features.map((feature, index) => (
                    <li key={index}>
                      <Paragraph style={{ margin: 0, fontSize: 12 }}>
                        {feature}
                      </Paragraph>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <Drawer
        title={`Configure ${selectedConnection?.name} API Key`}
        placement="right"
        width={400}
        onClose={() => setDrawerVisible(false)}
        open={drawerVisible}
        extra={
          <Space>
            <Button onClick={() => setDrawerVisible(false)}>Cancel</Button>
            <Button type="primary" onClick={handleSaveApiKey}>
              Save
            </Button>
          </Space>
        }
      >
        {selectedConnection && (
          <Space direction="vertical" size="large" style={{ width: "100%" }}>
            <div>
              <Title level={4}>{selectedConnection.name}</Title>
              <Paragraph>{selectedConnection.description}</Paragraph>
            </div>

            <Form form={form} layout="vertical">
              <Form.Item
                label="API Key"
                name="apiKey"
                rules={[
                  {
                    pattern: new RegExp(
                      `^${selectedConnection.placeholder.replace("...", ".*")}$`
                    ),
                    message: `Please enter a valid ${selectedConnection.name} API key (format: ${selectedConnection.placeholder})`,
                  },
                ]}
              >
                <Input.Password
                  placeholder={`Enter ${selectedConnection.name} API Key (${selectedConnection.placeholder})`}
                  size="large"
                />
              </Form.Item>
            </Form>

            <div>
              <Paragraph strong>Current Status:</Paragraph>
              <Paragraph>
                {getConnectionStatus(selectedConnection.name) === "active" ? (
                  <span style={{ color: "#52c41a" }}>
                    <CheckCircleOutlined /> Active - API key configured
                  </span>
                ) : (
                  <span style={{ color: "#8c8c8c" }}>
                    <ExclamationCircleOutlined /> Unconfigured - No API key
                  </span>
                )}
              </Paragraph>
            </div>

            <div>
              <Paragraph strong>Features:</Paragraph>
              <ul>
                {selectedConnection.features.map((feature, index) => (
                  <li key={index}>
                    <Paragraph>{feature}</Paragraph>
                  </li>
                ))}
              </ul>
            </div>
          </Space>
        )}
      </Drawer>
    </Space>
  );
};

export default Connections;
