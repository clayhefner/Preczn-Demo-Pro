import React from "react";
import { Card, Space, Button, Typography, Row, Col, Tooltip } from "antd";
import {
  DatabaseOutlined,
  ImportOutlined,
  SwapOutlined,
  KeyOutlined,
  SecurityScanOutlined,
  FileTextOutlined,
  ArrowRightOutlined,
} from "@ant-design/icons";

const { Title, Paragraph } = Typography;

export default function MigrationOperations() {
  const services = [
    {
      key: "merchant-migration",
      title: "Merchant Import - Processors",
      description: "Migrate merchant data from various payment processors",
      icon: <DatabaseOutlined style={{ fontSize: 24, color: "#1890ff" }} />,
      features: [
        "Cross-platform migration",
        "Real-time sync",
        "Data transformation",
      ],
    },
    {
      key: "merchant-import",
      title: "Merchant Import - SaaS",
      description: "Import merchant profiles directly from SaaS platform",
      icon: <ImportOutlined style={{ fontSize: 24, color: "#52c41a" }} />,
      features: ["Bulk import", "CSV import", "Connection credentials"],
    },
    {
      key: "transaction-migration",
      title: "Transaction Migration",
      description: "Migrate transaction data from various payment processors",
      icon: <SwapOutlined style={{ fontSize: 24, color: "#722ed1" }} />,
      features: ["Historical data", "Real-time sync", "Data integrity checks"],
    },
    {
      key: "token-import",
      title: "Token Import",
      description: "Import and process payment tokens from external sources",
      icon: <KeyOutlined style={{ fontSize: 24, color: "#fa8c16" }} />,
      features: [
        "PCI Compliant Storage",
        "Format conversion",
        "De-duplication",
      ],
    },
    {
      key: "third-party-tokenization",
      title: "3rd Party Tokenization",
      description: "Tokenize payment methods with various payment processors",
      icon: <SecurityScanOutlined style={{ fontSize: 24, color: "#13c2c2" }} />,
      features: [
        "Multi-provider support",
        "Token mapping",
        "PCI compliant tokenization",
      ],
    },
    {
      key: "token-migration-reports",
      title: "Token Migration Reports",
      description:
        "Consolidated Reporting for Token Import and 3rd Party Tokenization",
      icon: <FileTextOutlined style={{ fontSize: 24, color: "#eb2f96" }} />,
      features: ["Consolidated Reports"],
    },
  ];

  const handleServiceClick = (serviceKey) => {
    // Placeholder for future service navigation
    console.log(`Navigating to ${serviceKey}`);
  };

  return (
    <Space direction="vertical" size="large" style={{ width: "100%" }}>
      <Card>
        <Title level={2}>Migration Services</Title>
        <Paragraph>
          Comprehensive migration tools and services for seamless data transfer
          between payment systems.
        </Paragraph>
      </Card>

      <Row gutter={[24, 24]}>
        {services.map((service) => (
          <Col xs={24} md={12} lg={8} key={service.key}>
            <Card
              hoverable
              style={{
                height: "100%",
                cursor: "pointer",
              }}
              onClick={() => handleServiceClick(service.key)}
              actions={[
                <Button
                  type="link"
                  icon={<ArrowRightOutlined />}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleServiceClick(service.key);
                  }}
                >
                  Launch Service
                </Button>,
              ]}
            >
              <div style={{ textAlign: "center", marginBottom: 16 }}>
                {service.icon}
              </div>
              <Title level={4} style={{ textAlign: "center", marginBottom: 8 }}>
                {service.title}
              </Title>
              <Paragraph style={{ textAlign: "center", marginBottom: 16 }}>
                {service.description}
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
                  {service.features.map((feature, index) => (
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
    </Space>
  );
}
