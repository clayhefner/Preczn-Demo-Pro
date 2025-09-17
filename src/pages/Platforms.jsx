import React, { useState } from "react";
import {
  Table,
  Card,
  Typography,
  Tag,
  Button,
  Space,
  Dropdown,
  Menu,
  Modal,
  Drawer,
  Form,
  Input,
  Select,
  InputNumber,
  Switch,
  message,
  Divider,
} from "antd";
import {
  MoreOutlined,
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  SettingOutlined,
  PlusOutlined,
  ExperimentOutlined,
} from "@ant-design/icons";

const { Title, Text } = Typography;
const { Option } = Select;

export default function Platforms() {
  const [platforms, setPlatforms] = useState([
    {
      key: "1",
      platformId: "PLT-001",
      platformName: "DEFAULT - DO NOT UPDATE",
      demoplatform: true,
      platformVolume: 2450000.5,
      platformTransactions: 12547,
      platformRejects: 23,
      platformConnections: 45,
    },
    {
      key: "2",
      platformId: "PLT-002",
      platformName: "PayPal Business Gateway",
      demoplatform: false,
      platformVolume: 1890000.25,
      platformTransactions: 8924,
      platformRejects: 67,
      platformConnections: 32,
    },
    {
      key: "3",
      platformId: "PLT-003",
      platformName: "Square Commerce Platform",
      demoplatform: false,
      platformVolume: 3200000.75,
      platformTransactions: 15632,
      platformRejects: 12,
      platformConnections: 78,
    },
    {
      key: "4",
      platformId: "PLT-004",
      platformName: "Adyen Global Platform",
      demoplatform: false,
      platformVolume: 5670000.0,
      platformTransactions: 23451,
      platformRejects: 89,
      platformConnections: 156,
    },
    {
      key: "5",
      platformId: "PLT-005",
      platformName: "Braintree Processing Hub",
      demoplatform: false,
      platformVolume: 980000.3,
      platformTransactions: 4567,
      platformRejects: 34,
      platformConnections: 28,
    },
  ]);

  const [isRegularModalVisible, setIsRegularModalVisible] = useState(false);
  const [isDemoModalVisible, setIsDemoModalVisible] = useState(false);
  const [regularForm] = Form.useForm();
  const [demoForm] = Form.useForm();

  const handleAddRegularPlatform = () => {
    setIsRegularModalVisible(true);
  };

  const handleAddDemoPlatform = () => {
    setIsDemoModalVisible(true);
  };

  const handleRegularSubmit = (values) => {
    const newPlatform = {
      key: (platforms.length + 1).toString(),
      platformId: `PLT-${String(platforms.length + 1).padStart(3, "0")}`,
      platformName: values.platformName,
      demoplatform: false,
      platformVolume: values.platformVolume || 0,
      platformTransactions: values.platformTransactions || 0,
      platformRejects: values.platformRejects || 0,
      platformConnections: values.platformConnections || 0,
    };

    setPlatforms([...platforms, newPlatform]);
    setIsRegularModalVisible(false);
    regularForm.resetFields();
    message.success("Regular platform added successfully!");
  };

  const handleDemoSubmit = (values) => {
    // Generate sample data based on pre-populate selections
    const generateSampleData = (enabled) => {
      if (!enabled) return 0;
      return Math.floor(Math.random() * 1000000) + 10000;
    };

    const generateSampleTransactions = (enabled) => {
      if (!enabled) return 0;
      return Math.floor(Math.random() * 10000) + 500;
    };

    const generateSampleRejects = (enabled) => {
      if (!enabled) return 0;
      return Math.floor(Math.random() * 50) + 5;
    };

    const generateSampleConnections = (enabled) => {
      if (!enabled) return 0;
      return Math.floor(Math.random() * 20) + 5;
    };

    // Log pre-populated data types
    const prePopulatedItems = [];
    if (values.prePopulateConnections) prePopulatedItems.push("connections");
    if (values.prePopulateFormTemplates)
      prePopulatedItems.push("form templates");

    if (prePopulatedItems.length > 0) {
      message.info(
        `Pre-populated ${prePopulatedItems.join(", ")} for demo platform`
      );
    }

    // Process import options
    const merchantImports = [];
    const transactionImports = [];

    // Handle merchant import sources from Select dropdown
    if (
      values.merchantImportSources &&
      values.merchantImportSources.length > 0
    ) {
      values.merchantImportSources.forEach((source) => {
        if (source === "stripe") merchantImports.push("Stripe");
        if (source === "payrix") merchantImports.push("Payrix");
      });
    }

    // Handle transaction import sources from Select dropdown
    if (
      values.transactionImportSources &&
      values.transactionImportSources.length > 0
    ) {
      values.transactionImportSources.forEach((source) => {
        if (source === "stripe") transactionImports.push("Stripe");
        if (source === "payrix") transactionImports.push("Payrix");
      });
    }

    const newPlatform = {
      key: (platforms.length + 1).toString(),
      platformId: `PLT-${String(platforms.length + 1).padStart(3, "0")}`,
      platformName: values.platformName,
      demoplatform: true,
      // Generate sample data based on pre-populate selections
      platformVolume: generateSampleData(false),
      platformTransactions: generateSampleTransactions(false),
      platformRejects: generateSampleRejects(false),
      platformConnections: generateSampleConnections(
        values.prePopulateConnections
      ),
      // Store pre-populate metadata
      prePopulatedConnections: values.prePopulateConnections || false,
      prePopulatedFormTemplates: values.prePopulateFormTemplates || false,
      // Store import metadata
      merchantImports: merchantImports,
      transactionImports: transactionImports,
    };

    setPlatforms([...platforms, newPlatform]);
    setIsDemoModalVisible(false);
    demoForm.resetFields();

    // Show success message
    message.success("Demo platform added successfully!");

    // Show import notifications
    if (merchantImports.length > 0) {
      setTimeout(() => {
        message.info(
          `Merchant import initiated from: ${merchantImports.join(", ")}`
        );
      }, 1000);
    }

    if (transactionImports.length > 0) {
      setTimeout(
        () => {
          message.info(
            `Transaction import initiated from: ${transactionImports.join(
              ", "
            )}`
          );
        },
        merchantImports.length > 0 ? 2000 : 1000
      );
    }
  };

  const handleRegularCancel = () => {
    setIsRegularModalVisible(false);
    regularForm.resetFields();
  };

  const handleDemoCancel = () => {
    setIsDemoModalVisible(false);
    demoForm.resetFields();
  };

  const getActionMenu = (record) => (
    <Menu>
      <Menu.Item key="view" icon={<EyeOutlined />}>
        View Details
      </Menu.Item>
      <Menu.Item key="edit" icon={<EditOutlined />}>
        Edit Platform
      </Menu.Item>
      <Menu.Item key="settings" icon={<SettingOutlined />}>
        Platform Settings
      </Menu.Item>
      <Menu.Divider />
      <Menu.Item key="delete" icon={<DeleteOutlined />} danger>
        Delete Platform
      </Menu.Item>
    </Menu>
  );

  const columns = [
    {
      title: "Platform Id",
      dataIndex: "platformId",
      key: "platformId",
      width: 120,
      render: (text) => <Text code>{text}</Text>,
    },
    {
      title: "Platform Name",
      dataIndex: "platformName",
      key: "platformName",
      width: 200,
      render: (text) => <Text strong>{text}</Text>,
    },
    {
      title: "Demo Platform",
      dataIndex: "demoplatform",
      key: "demoplatform",
      width: 120,
      align: "center",
      render: (isDemo) => (
        <Tag color={isDemo ? "green" : "default"}>{isDemo ? "Yes" : "No"}</Tag>
      ),
    },
    {
      title: "Platform Volume",
      dataIndex: "platformVolume",
      key: "platformVolume",
      width: 150,
      align: "right",
      render: (volume) => (
        <Text strong style={{ color: "#52c41a" }}>
          ${volume.toLocaleString("en-US", { minimumFractionDigits: 2 })}
        </Text>
      ),
    },
    {
      title: "Platform Transactions",
      dataIndex: "platformTransactions",
      key: "platformTransactions",
      width: 150,
      align: "right",
      render: (transactions) => <Text>{transactions.toLocaleString()}</Text>,
    },
    {
      title: "Platform Rejects",
      dataIndex: "platformRejects",
      key: "platformRejects",
      width: 120,
      align: "right",
      render: (rejects) => (
        <Text style={{ color: rejects > 50 ? "#cf1322" : "#595959" }}>
          {rejects}
        </Text>
      ),
    },
    {
      title: "Platform Connections",
      dataIndex: "platformConnections",
      key: "platformConnections",
      width: 150,
      align: "right",
      render: (connections) => (
        <Text style={{ color: "#1890ff" }}>{connections}</Text>
      ),
    },
    {
      title: "Action",
      key: "action",
      width: 80,
      align: "center",
      render: (_, record) => (
        <Dropdown overlay={getActionMenu(record)} trigger={["click"]}>
          <Button type="text" icon={<MoreOutlined />} />
        </Dropdown>
      ),
    },
  ];

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: 24,
        }}
      >
        <div>
          <Title level={2}>Platforms Management</Title>
          <Text type="secondary" style={{ display: "block" }}>
            Manage and monitor all payment processing platforms across your
            organization.
          </Text>
        </div>
        <Space>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={handleAddRegularPlatform}
          >
            Add Platform
          </Button>
          <Button
            type="primary"
            icon={<ExperimentOutlined />}
            style={{ backgroundColor: "#722ed1", borderColor: "#722ed1" }}
            onClick={handleAddDemoPlatform}
          >
            Add Demo Platform
          </Button>
        </Space>
      </div>

      {/* Platforms Table */}
      <Card>
        <Table
          columns={columns}
          dataSource={platforms}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) =>
              `${range[0]}-${range[1]} of ${total} platforms`,
          }}
          scroll={{ x: 1000 }}
          size="middle"
        />
      </Card>

      {/* Regular Platform Modal */}
      <Modal
        title="Add New Platform"
        open={isRegularModalVisible}
        onOk={() => regularForm.submit()}
        onCancel={handleRegularCancel}
        width={600}
        okText="Add Platform"
      >
        <Form
          form={regularForm}
          layout="vertical"
          onFinish={handleRegularSubmit}
        >
          <Form.Item
            name="platformName"
            label="Platform Name"
            rules={[
              { required: true, message: "Please enter platform name" },
              {
                min: 3,
                message: "Platform name must be at least 3 characters",
              },
            ]}
          >
            <Input placeholder="Enter platform name (e.g., Stripe Payment Hub)" />
          </Form.Item>

          <Form.Item
            name="platformType"
            label="Platform Type"
            rules={[{ required: true, message: "Please select platform type" }]}
          >
            <Select placeholder="Select platform type">
              <Option value="payment_gateway">Payment Gateway</Option>
              <Option value="payment_processor">Payment Processor</Option>
              <Option value="merchant_services">Merchant Services</Option>
              <Option value="e_commerce">E-commerce Platform</Option>
              <Option value="mobile_payments">Mobile Payments</Option>
              <Option value="cryptocurrency">Cryptocurrency</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="apiEndpoint"
            label="API Endpoint"
            rules={[
              { required: true, message: "Please enter API endpoint" },
              { type: "url", message: "Please enter a valid URL" },
            ]}
          >
            <Input placeholder="https://api.platform.com/v1" />
          </Form.Item>

          <Form.Item
            name="apiKey"
            label="API Key"
            rules={[{ required: true, message: "Please enter API key" }]}
          >
            <Input.Password placeholder="Enter API key" />
          </Form.Item>

          <div style={{ display: "flex", gap: 16 }}>
            <Form.Item
              name="platformVolume"
              label="Initial Volume"
              style={{ flex: 1 }}
            >
              <InputNumber
                style={{ width: "100%" }}
                placeholder="0"
                formatter={(value) =>
                  `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                }
                parser={(value) => value.replace(/\$\s?|(,*)/g, "")}
              />
            </Form.Item>

            <Form.Item
              name="platformConnections"
              label="Expected Connections"
              style={{ flex: 1 }}
            >
              <InputNumber style={{ width: "100%" }} placeholder="0" min={0} />
            </Form.Item>
          </div>
        </Form>
      </Modal>

      {/* Demo Platform Drawer */}
      <Drawer
        title={
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <ExperimentOutlined style={{ color: "#722ed1" }} />
            <span>Create Demo Platform</span>
          </div>
        }
        open={isDemoModalVisible}
        onClose={handleDemoCancel}
        width={500}
        footer={
          <div style={{ textAlign: "right" }}>
            <Button onClick={handleDemoCancel} style={{ marginRight: 8 }}>
              Cancel
            </Button>
            <Button
              type="primary"
              onClick={() => demoForm.submit()}
              style={{ backgroundColor: "#722ed1", borderColor: "#722ed1" }}
            >
              Create Demo Platform
            </Button>
          </div>
        }
      >
        <Form form={demoForm} layout="vertical" onFinish={handleDemoSubmit}>
          {/* Platform Naming Section */}
          <div
            style={{
              backgroundColor: "#f8f9fa",
              padding: "16px",
              borderRadius: "6px",
              marginBottom: "24px",
              border: "1px solid #dee2e6",
            }}
          >
            <Title level={5} style={{ margin: "0 0 12px 0", color: "#495057" }}>
              Platform Name
            </Title>
            <Text
              type="secondary"
              style={{ display: "block", marginBottom: 16 }}
            >
              Enter a name for your demo platform
            </Text>

            <Form.Item
              name="platformName"
              label="Demo Platform Name"
              style={{ marginBottom: 0 }}
              rules={[
                { required: true, message: "Please enter platform name" },
                {
                  min: 3,
                  message: "Platform name must be at least 3 characters",
                },
                {
                  max: 50,
                  message: "Platform name must be no more than 50 characters",
                },
              ]}
            >
              <Input placeholder="Enter demo platform name (e.g., Demo Stripe Platform)" />
            </Form.Item>
          </div>

          {/* Data Pre-population Section */}
          <div
            style={{
              backgroundColor: "#f8f9fa",
              padding: "16px",
              borderRadius: "6px",
              marginBottom: "24px",
              border: "1px solid #dee2e6",
            }}
          >
            <Title level={5} style={{ margin: "0 0 12px 0", color: "#495057" }}>
              Pre-populate Demo Data
            </Title>
            <Text
              type="secondary"
              style={{ display: "block", marginBottom: 16 }}
            >
              Choose which types of sample data to include in your demo platform
            </Text>

            <div
              style={{
                backgroundColor: "white",
                padding: "12px",
                borderRadius: "4px",
                border: "1px solid #e9ecef",
              }}
            >
              <Text
                strong
                style={{
                  display: "block",
                  marginBottom: 12,
                  color: "#495057",
                }}
              >
                Data Types
              </Text>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                <Form.Item
                  name="prePopulateConnections"
                  valuePropName="checked"
                  initialValue={true}
                  style={{ marginBottom: 0 }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <Switch
                      size="small"
                      defaultChecked
                      style={{
                        backgroundColor: "#722ed1",
                      }}
                    />
                    <span>Connections</span>
                  </div>
                </Form.Item>

                <Form.Item
                  name="prePopulateFormTemplates"
                  valuePropName="checked"
                  initialValue={true}
                  style={{ marginBottom: 0 }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <Switch
                      size="small"
                      defaultChecked
                      style={{
                        backgroundColor: "#722ed1",
                      }}
                    />
                    <span>Form Templates</span>
                  </div>
                </Form.Item>
              </div>
            </div>
          </div>

          {/* Merchant Import Section */}
          <div
            style={{
              backgroundColor: "#f8f9fa",
              padding: "16px",
              borderRadius: "6px",
              marginBottom: "24px",
              border: "1px solid #dee2e6",
            }}
          >
            <Title level={5} style={{ margin: "0 0 12px 0", color: "#495057" }}>
              Merchant Import
            </Title>
            <Text
              type="secondary"
              style={{ display: "block", marginBottom: 16 }}
            >
              Trigger merchant imports from connected payment processors
            </Text>

            <div
              style={{
                backgroundColor: "white",
                padding: "12px",
                borderRadius: "4px",
                border: "1px solid #e9ecef",
              }}
            >
              <Text
                strong
                style={{
                  display: "block",
                  marginBottom: 12,
                  color: "#495057",
                }}
              >
                Import Sources
              </Text>

              <Form.Item
                name="merchantImportSources"
                initialValue={[]}
                style={{ marginBottom: 0 }}
              >
                <Select
                  mode="multiple"
                  placeholder="Select merchant import sources"
                  style={{ width: "100%" }}
                  options={[
                    { label: "Stripe", value: "stripe" },
                    { label: "Payrix", value: "payrix" },
                  ]}
                />
              </Form.Item>
            </div>
          </div>

          {/* Transaction Import Section */}
          <div
            style={{
              backgroundColor: "#f8f9fa",
              padding: "16px",
              borderRadius: "6px",
              marginBottom: "24px",
              border: "1px solid #dee2e6",
            }}
          >
            <Title level={5} style={{ margin: "0 0 12px 0", color: "#495057" }}>
              Transaction Import
            </Title>
            <Text
              type="secondary"
              style={{ display: "block", marginBottom: 16 }}
            >
              Trigger transaction imports from connected payment processors
            </Text>

            <div
              style={{
                backgroundColor: "white",
                padding: "12px",
                borderRadius: "4px",
                border: "1px solid #e9ecef",
              }}
            >
              <Text
                strong
                style={{
                  display: "block",
                  marginBottom: 12,
                  color: "#495057",
                }}
              >
                Import Sources
              </Text>

              <Form.Item
                name="transactionImportSources"
                initialValue={[]}
                style={{ marginBottom: 0 }}
              >
                <Select
                  mode="multiple"
                  placeholder="Select transaction import sources"
                  style={{ width: "100%" }}
                  options={[
                    { label: "Stripe", value: "stripe" },
                    { label: "Payrix", value: "payrix" },
                  ]}
                />
              </Form.Item>
            </div>
          </div>
        </Form>
      </Drawer>
    </div>
  );
}
