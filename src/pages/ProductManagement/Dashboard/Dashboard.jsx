import React, { useMemo } from 'react';
import { Row, Col, Card, Statistic, Progress, Badge, Space } from 'antd';
import {
  ShoppingOutlined,
  DollarOutlined,
  FileTextOutlined,
  BarChartOutlined,
} from '@ant-design/icons';

/* ===== DỮ LIỆU MẪU ===== */
const products = [
  { id: 1, price: 25000000, quantity: 15 },
  { id: 2, price: 30000000, quantity: 8 },
  { id: 3, price: 22000000, quantity: 20 },
  { id: 4, price: 18000000, quantity: 5 },
];

const orders = [
  { id: 'DH001', status: 'Hoàn thành', totalAmount: 25000000 },
  { id: 'DH002', status: 'Chờ xử lý', totalAmount: 18000000 },
  { id: 'DH003', status: 'Hoàn thành', totalAmount: 30000000 },
  { id: 'DH004', status: 'Đã hủy', totalAmount: 12000000 },
];

const Dashboard = () => {
  /* ===== TÍNH TOÁN THỐNG KÊ ===== */
  const stats = useMemo(() => {
    const totalProducts = products.length;

    const inventoryValue = products.reduce(
      (sum, p) => sum + p.price * p.quantity,
      0,
    );

    const totalOrders = orders.length;

    const revenue = orders
      .filter(o => o.status === 'Hoàn thành')
      .reduce((sum, o) => sum + o.totalAmount, 0);

    const countStatus = status =>
      orders.filter(o => o.status === status).length;

    return {
      totalProducts,
      inventoryValue,
      totalOrders,
      revenue,
      completed: countStatus('Hoàn thành'),
      processing: countStatus('Chờ xử lý'),
      canceled: countStatus('Đã hủy'),
    };
  }, []);

  const percent = count =>
    stats.totalOrders === 0
      ? 0
      : Math.round((count / stats.totalOrders) * 100);

  return (
    <div style={{ padding: 24 }}>
      <h2>📊 Dashboard tổng quan</h2>

      {/* ===== CARD THỐNG KÊ ===== */}
      <Row gutter={16}>
        <Col span={6}>
          <Card>
            <Statistic
              title="Tổng sản phẩm"
              value={stats.totalProducts}
              prefix={<ShoppingOutlined />}
            />
          </Card>
        </Col>

        <Col span={6}>
          <Card>
            <Statistic
              title="Giá trị tồn kho"
              value={stats.inventoryValue}
              prefix={<DollarOutlined />}
              formatter={v => v.toLocaleString()}
            />
          </Card>
        </Col>

        <Col span={6}>
          <Card>
            <Statistic
              title="Tổng đơn hàng"
              value={stats.totalOrders}
              prefix={<FileTextOutlined />}
            />
          </Card>
        </Col>

        <Col span={6}>
          <Card>
            <Statistic
              title="Doanh thu"
              value={stats.revenue}
              prefix={<BarChartOutlined />}
              formatter={v => v.toLocaleString()}
            />
          </Card>
        </Col>
      </Row>

      {/* ===== TRẠNG THÁI ĐƠN HÀNG ===== */}
      <Card title="Trạng thái đơn hàng" style={{ marginTop: 24 }}>
        <Space direction="vertical" style={{ width: '100%' }}>
          <Badge color="green" text={`Hoàn thành: ${stats.completed}`} />
          <Progress percent={percent(stats.completed)} status="success" />

          <Badge color="blue" text={`Chờ xử lý: ${stats.processing}`} />
          <Progress percent={percent(stats.processing)} />

          <Badge color="red" text={`Đã hủy: ${stats.canceled}`} />
          <Progress percent={percent(stats.canceled)} status="exception" />
        </Space>
      </Card>
    </div>
  );
};

export default Dashboard;
