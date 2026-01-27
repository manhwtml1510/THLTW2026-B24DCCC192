import React from 'react';
import { Table, Button, Tag, Space } from 'antd';

const OrderTable = ({ data, onView, onEdit }) => {
  const columns = [
    { title: 'Mã đơn', dataIndex: 'id' },
    { title: 'Khách hàng', dataIndex: 'customer' },
    { title: 'Ngày', dataIndex: 'date' },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      render: s => (
        <Tag color={s === 'Đã thanh toán' ? 'green' : 'orange'}>
          {s}
        </Tag>
      ),
    },
    {
      title: 'Tổng tiền',
      dataIndex: 'total',
      render: v => v.toLocaleString(),
    },
    {
      title: 'Thao tác',
      render: (_, r) => (
        <Space>
          <Button onClick={() => onView(r)}>Xem</Button>
          <Button type="primary" onClick={() => onEdit(r)}>Sửa</Button>
        </Space>
      ),
    },
  ];

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={data}
      pagination={{ pageSize: 5 }}
    />
  );
};

export default OrderTable;
