import React, { useMemo, useState } from "react";
import {
  Layout,
  Menu,
  Drawer,
  Button,
  message,
  Typography,
  Modal,
  Switch,
  Space,
  Avatar,
  Dropdown,
  notification,
  Select,
} from "antd";
import {
  DashboardOutlined,
  DeploymentUnitOutlined,
  ToolOutlined,
  UserOutlined,
  CrownOutlined,
  DownOutlined,
  TeamOutlined,
  TransactionOutlined,
  AppstoreOutlined,
} from "@ant-design/icons";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import MigrationOperations from "./pages/MigrationOperations";
import Connections from "./pages/Connections";
import Merchants from "./pages/Merchants";
import Transactions from "./pages/Transactions";
import Platforms from "./pages/Platforms";
import {
  ConnectionsProvider,
  useConnections,
} from "./context/ConnectionsContext";
import {
  setupConnections,
  deleteWebhooks,
  simulateMerchants,
  setupForms,
  generateFormLink,
} from "./mock/mockActions";

const { Sider, Header, Content } = Layout;
const { Title, Text } = Typography;
const { Option } = Select;

function AppContent() {
  const [collapsed, setCollapsed] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);
  const [userRole, setUserRole] = useState("admin"); // admin or user
  const [isOnboardModalVisible, setIsOnboardModalVisible] = useState(false);
  const [selectedOnboardProvider, setSelectedOnboardProvider] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { setupMockConnections, getConnectedServices, importedMerchants } =
    useConnections();

  const selectedKey = useMemo(() => {
    if (location.pathname.startsWith("/platforms")) return "platforms";
    if (location.pathname.startsWith("/migration-operations"))
      return "migration";
    if (location.pathname.startsWith("/connections")) return "connections";
    if (location.pathname.startsWith("/merchants")) return "merchants";
    if (location.pathname.startsWith("/transactions")) return "transactions";
    return "dashboard";
  }, [location.pathname]);

  // Redirect users away from admin pages if they don't have access
  React.useEffect(() => {
    if (userRole === "user" && selectedKey === "migration") {
      navigate("/");
    }
  }, [userRole, selectedKey, navigate]);

  const run = async (fn) => {
    try {
      const res = await fn();
      if (res?.link) {
        Modal.success({ title: "Generated Form Link", content: res.link });
        try {
          await navigator.clipboard.writeText(res.link);
          message.info("Link copied");
        } catch {}
      } else {
        notification.success({
          message: "Action Completed",
          description: res?.message || "Operation completed successfully",
          placement: "topRight",
          duration: 4,
        });
      }
    } catch (e) {
      console.error(e);
      notification.error({
        message: "Action Failed",
        description: "An error occurred while performing the action",
        placement: "topRight",
        duration: 4,
      });
    }
  };

  const handleRoleSwitch = (role) => {
    setUserRole(role);
    message.success(`Switched to ${role === "admin" ? "Admin" : "User"} view`);

    // Redirect users away from admin-only pages
    if (role === "user" && selectedKey === "migration") {
      navigate("/");
    }
  };

  const handleOnboardMerchants = () => {
    if (!selectedOnboardProvider) {
      message.warning("Please select a provider first");
      return;
    }

    if (importedMerchants.length === 0) {
      message.warning(
        "No merchants available to onboard. Please import merchants first."
      );
      return;
    }

    notification.success({
      message: "Merchant Onboarding Started",
      description: `Successfully started onboarding ${importedMerchants.length} merchants to ${selectedOnboardProvider}`,
      placement: "topRight",
      duration: 4,
    });

    setIsOnboardModalVisible(false);
    setSelectedOnboardProvider(null);
    setDemoOpen(false);
  };

  const showOnboardModal = () => {
    setIsOnboardModalVisible(true);
  };

  const handleOnboardCancel = () => {
    setIsOnboardModalVisible(false);
    setSelectedOnboardProvider(null);
  };

  const userMenuItems = [
    {
      key: "admin",
      label: (
        <Space>
          <CrownOutlined />
          Admin View
        </Space>
      ),
      onClick: () => handleRoleSwitch("admin"),
    },
    {
      key: "user",
      label: (
        <Space>
          <UserOutlined />
          User View
        </Space>
      ),
      onClick: () => handleRoleSwitch("user"),
    },
  ];

  // Filter menu items based on user role
  const getMenuItems = () => {
    const baseItems = [
      {
        key: "platforms",
        icon: <AppstoreOutlined />,
        label: "Platforms",
        onClick: () => navigate("/platforms"),
      },
      {
        key: "dashboard",
        icon: <DashboardOutlined />,
        label: "Dashboard",
        onClick: () => navigate("/"),
      },
      {
        key: "merchants",
        icon: <TeamOutlined />,
        label: "Merchants",
        onClick: () => navigate("/merchants"),
      },
      {
        key: "transactions",
        icon: <TransactionOutlined />,
        label: "Transactions",
        onClick: () => navigate("/transactions"),
      },
      {
        key: "connections",
        icon: <ToolOutlined />,
        label: "Connections",
        onClick: () => navigate("/connections"),
      },
    ];

    if (userRole === "admin") {
      return [
        baseItems[0], // Platforms
        baseItems[1], // Dashboard
        {
          key: "migration",
          icon: <DeploymentUnitOutlined />,
          label: "Migration Services",
          onClick: () => navigate("/migration-operations"),
        },
        ...baseItems.slice(2, 4), // Merchants, Transactions
        baseItems[4], // Connections
        {
          key: "demo",
          icon: <ToolOutlined />,
          label: "Demo Tools",
          onClick: () => setDemoOpen(true),
        },
      ];
    }

    return baseItems;
  };

  return (
    <Layout className="app-layout">
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={setCollapsed}
        theme="dark"
        width={240}
      >
        <div className="sider-inner">
          <div style={{ padding: 16 }}>
            <Title level={5} style={{ color: "white", margin: 0 }}>
              Preczn
            </Title>
            <Text style={{ color: "rgba(255,255,255,0.65)" }}>
              {collapsed ? "" : "Demo Platform"}
            </Text>
          </div>

          <Menu
            theme="dark"
            mode="inline"
            selectedKeys={[selectedKey]}
            className="menu-top"
            items={getMenuItems()}
          />

          <div className="menu-bottom">
            {/* Demo Tools moved to main menu for better accessibility */}
          </div>
        </div>
      </Sider>

      <Layout>
        <Header className="top-header">
          <div className="header-left">
            <Title level={4} style={{ margin: 0, color: "#262626" }}>
              {selectedKey === "platforms" && "Platforms"}
              {selectedKey === "dashboard" && "Dashboard"}
              {selectedKey === "migration" && "Migration Services"}
              {selectedKey === "connections" && "Connections"}
              {selectedKey === "merchants" && "Merchants"}
              {selectedKey === "transactions" && "Transactions"}
            </Title>
          </div>
          <div className="header-right">
            <Space size="large">
              <div className="role-indicator">
                {userRole === "admin" ? (
                  <Space>
                    <CrownOutlined style={{ color: "#722ed1" }} />
                    <Text strong style={{ color: "#722ed1" }}>
                      Admin Mode
                    </Text>
                  </Space>
                ) : (
                  <Space>
                    <UserOutlined style={{ color: "#52c41a" }} />
                    <Text strong style={{ color: "#52c41a" }}>
                      User Mode
                    </Text>
                  </Space>
                )}
              </div>
              <Dropdown menu={{ items: userMenuItems }} trigger={["click"]}>
                <Button type="text" className="user-dropdown">
                  <Space>
                    <Avatar
                      size="small"
                      icon={
                        userRole === "admin" ? (
                          <CrownOutlined />
                        ) : (
                          <UserOutlined />
                        )
                      }
                      style={{
                        backgroundColor:
                          userRole === "admin" ? "#722ed1" : "#52c41a",
                      }}
                    />
                    Switch Role
                    <DownOutlined />
                  </Space>
                </Button>
              </Dropdown>
            </Space>
          </div>
        </Header>
        <Content
          style={{
            margin: 16,
            background: "#fff",
            padding: 16,
            borderRadius: 8,
          }}
        >
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/platforms" element={<Platforms />} />
            <Route path="/merchants" element={<Merchants />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/connections" element={<Connections />} />
            {userRole === "admin" && (
              <Route
                path="/migration-operations"
                element={<MigrationOperations />}
              />
            )}
            {/* Redirect unauthorized access to dashboard */}
            <Route path="*" element={<Dashboard />} />
          </Routes>
        </Content>
      </Layout>

      <Drawer
        title="Demo Tools"
        placement="bottom"
        height={200}
        onClose={() => setDemoOpen(false)}
        open={demoOpen}
        styles={{
          body: { padding: "24px" },
        }}
      >
        <div className="demo-tool-buttons">
          <Button
            className="demo-btn"
            onClick={() => run(simulateMerchants)}
            size="large"
          >
            Simulate Form Completion
          </Button>
          <Button
            className="demo-btn"
            onClick={showOnboardModal}
            disabled={importedMerchants.length === 0}
            size="large"
          >
            Onboard Merchants
          </Button>
        </div>
      </Drawer>

      <Modal
        title="Onboard Merchants"
        open={isOnboardModalVisible}
        onOk={handleOnboardMerchants}
        onCancel={handleOnboardCancel}
        okText="Start Onboarding"
        cancelText="Cancel"
        okButtonProps={{ disabled: !selectedOnboardProvider }}
      >
        <div style={{ marginBottom: 16 }}>
          <Typography.Paragraph>
            Select a connected service to onboard {importedMerchants.length}{" "}
            imported merchants:
          </Typography.Paragraph>
          <Select
            placeholder="Select a connected service"
            style={{ width: "100%" }}
            value={selectedOnboardProvider}
            onChange={setSelectedOnboardProvider}
          >
            {getConnectedServices().map((service) => (
              <Option key={service.name} value={service.name}>
                {service.name}
              </Option>
            ))}
          </Select>
        </div>
        <Typography.Paragraph type="secondary" style={{ fontSize: "12px" }}>
          This will initiate the onboarding process for all imported merchants
          to the selected service.
        </Typography.Paragraph>
      </Modal>
    </Layout>
  );
}

export default function App() {
  return (
    <ConnectionsProvider>
      <AppContent />
    </ConnectionsProvider>
  );
}
