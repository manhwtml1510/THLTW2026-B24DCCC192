import { Card, Avatar, Typography, Space } from "antd";
import {
  GithubOutlined,
  FacebookOutlined,
} from "@ant-design/icons";

const { Title, Text } = Typography;

export default () => {
  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: 40 }}>
      <Card
        style={{
          width: 500,
          borderRadius: 16,
          textAlign: "center",
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
        }}
      >
        <Avatar
          size={120}
          src="https://cdn-media.sforum.vn/storage/app/media/Van%20Pham/5/5b/anh-ac-quy-anime-1.jpg"
          style={{ marginBottom: 16 }}
        />

        <Title level={2} style={{ marginBottom: 4 }}>
          Mạnh Nguyễn
        </Title>

        <Text type="secondary" style={{ fontSize: 16 }}>
          Frontend Developer
        </Text>

        <div style={{ marginTop: 20 }}>
          <Text strong>Kỹ năng:</Text>
          <div>
            <Text>React • Ant Design • JavaScript</Text>
          </div>
        </div>

        <Space direction="vertical" style={{ marginTop: 20 }}>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noreferrer"
          >
            <FacebookOutlined /> Facebook
          </a>

          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
          >
            <GithubOutlined /> GitHub
          </a>
        </Space>
      </Card>
    </div>
  );
};