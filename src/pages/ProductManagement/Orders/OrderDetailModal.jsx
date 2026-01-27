import React from 'react';
import { Modal, Table } from 'antd';

const OrderDetailModal = ({ visible, onCancel, order }) => {
  if (!order) return null;

  const columns = [
    { title: 'Sản phẩm', dataIndex: 'name' },
    { title: 'Giá', dataIndex: 'price', render:v=>v.toLocaleString() },
    { title: 'Số lượng', dataIndex: 'quantity' },
    {
      title: 'Thành tiền',
      render: (_, r) => (r.price * r.quantity).toLocaleString(),
    },
  ];

  return (
    <Modal
      visible={visible}
      title={`Chi tiết đơn #${order.id}`}
      onCancel={onCancel}
      footer={null}
      width={700}
    >
      <Table
        rowKey="name"
        columns={columns}
        dataSource={order.items}
        pagination={false}
      />
    </Modal>
  );
};

export default OrderDetailModal;
