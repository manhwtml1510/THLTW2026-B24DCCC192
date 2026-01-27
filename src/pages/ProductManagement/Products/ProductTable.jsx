import React from 'react';
import { Table, Button, Tag, Space } from 'antd';

const getStatus = (q) => {
  if (q === 0) return { text: 'Hết hàng', color: 'red' };
  if (q <= 10) return { text: 'Sắp hết', color: 'orange' };
  return { text: 'Còn hàng', color: 'green' };
};

const ProductTable = ({ data, onEdit, onDelete }) => {
  const columns = [
    { title: 'STT', render: (_, __, i) => i + 1 },
    { title: 'Tên sản phẩm', dataIndex: 'name', sorter: (a,b)=>a.name.localeCompare(b.name) },
    { title: 'Danh mục', dataIndex: 'category' },
    { title: 'Giá', dataIndex: 'price', sorter:(a,b)=>a.price-b.price,
      render:v=>v.toLocaleString() },
    { title: 'Tồn kho', dataIndex: 'quantity' },
    {
      title: 'Trạng thái',
      render: (_, r) => {
        const s = getStatus(r.quantity);
        return <Tag color={s.color}>{s.text}</Tag>;
      }
    },
    {
      title: 'Thao tác',
      render: (_, r) => (
        <Space>
          <Button type="primary" onClick={()=>onEdit(r)}>Sửa</Button>
          <Button onClick={()=>onDelete(r.id)}>Xóa</Button>
        </Space>
      )
    }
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

export default ProductTable;
