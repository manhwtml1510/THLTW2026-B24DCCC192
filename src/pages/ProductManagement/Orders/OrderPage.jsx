import React, { useState } from 'react';
import { Button, Space, message } from 'antd';
import OrderTable from './OrderTable.jsx';
import OrderFormModal from './OrderFormModal';
import OrderDetailModal from './OrderDetailModal';

const initialOrders = [
  {
    id: 1,
    customer: 'Nguyễn Văn A',
    date: '2025-01-10',
    status: 'Đã thanh toán',
    total: 55000000,
    items: [
      { name: 'Laptop Dell XPS 13', price: 25000000, quantity: 1 },
      { name: 'iPhone 15 Pro Max', price: 30000000, quantity: 1 },
    ],
  },
  {
    id: 2,
    customer: 'Trần Thị B',
    date: '2025-01-15',
    status: 'Chưa thanh toán',
    total: 22000000,
    items: [
      { name: 'Samsung Galaxy S24', price: 22000000, quantity: 1 },
    ],
  },
];

const OrderPage = () => {
  const [orders, setOrders] = useState(initialOrders);
  const [formVisible, setFormVisible] = useState(false);
  const [detailVisible, setDetailVisible] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  // ➕ Thêm / ✏️ sửa
  const handleSubmit = (values) => {
    if (values.id) {
      setOrders(orders.map(o => (o.id === values.id ? values : o)));
      message.success('Cập nhật đơn hàng thành công');
    } else {
      setOrders([...orders, { ...values, id: Date.now() }]);
      message.success('Thêm đơn hàng thành công');
    }
    setFormVisible(false);
  };

  const handleView = (order) => {
    setSelectedOrder(order);
    setDetailVisible(true);
  };

  return (
    <>
      <Space style={{ marginBottom: 16 }}>
        <Button type="primary" onClick={() => {
          setSelectedOrder(null);
          setFormVisible(true);
        }}>
          Tạo đơn hàng
        </Button>
      </Space>

      <OrderTable
        data={orders}
        onView={handleView}
        onEdit={(o) => {
          setSelectedOrder(o);
          setFormVisible(true);
        }}
      />

      <OrderFormModal
        visible={formVisible}
        onCancel={() => setFormVisible(false)}
        onSubmit={handleSubmit}
        initialValues={selectedOrder}
      />

      <OrderDetailModal
        visible={detailVisible}
        onCancel={() => setDetailVisible(false)}
        order={selectedOrder}
      />
    </>
  );
};

export default OrderPage;
