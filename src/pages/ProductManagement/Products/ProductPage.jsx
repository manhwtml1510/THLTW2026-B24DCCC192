import React, { useState, useMemo } from 'react';
import { Button, Input, Space, message, Select } from 'antd';
import ProductTable from './ProductTable';
import ProductFormModal from './ProductFormModal';

const { Option } = Select;

const initialProducts = [
 { id: 1, name: 'Laptop Dell XPS 13', category: 'Laptop', price: 25000000, quantity: 15 },
 { id: 2, name: 'iPhone 15 Pro Max', category: 'Điện thoại', price: 30000000, quantity: 8 },
 { id: 3, name: 'Samsung Galaxy S24', category: 'Điện thoại', price: 22000000, quantity: 20 },
 { id: 4, name: 'iPad Air M2', category: 'Máy tính bảng', price: 18000000, quantity: 5 },
 { id: 5, name: 'MacBook Air M3', category: 'Laptop', price: 28000000, quantity: 12 },
 { id: 6, name: 'AirPods Pro 2', category: 'Phụ kiện', price: 6000000, quantity: 0 },
 { id: 7, name: 'Samsung Galaxy Tab S9', category: 'Máy tính bảng', price: 15000000, quantity: 7 },
 { id: 8, name: 'Logitech MX Master 3', category: 'Phụ kiện', price: 2500000, quantity: 25 },
];

const ProductPage = () => {
  const [products, setProducts] = useState(initialProducts);
  const [searchText, setSearchText] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // ➕ / ✏️ ADD + EDIT
  const handleSubmit = (values) => {
    if (editingProduct) {
      setProducts(products.map(p =>
        p.id === editingProduct.id ? { ...p, ...values } : p
      ));
      message.success('Cập nhật sản phẩm thành công');
    } else {
      setProducts([...products, { id: Date.now(), ...values }]);
      message.success('Thêm sản phẩm thành công');
    }
    setModalVisible(false);
    setEditingProduct(null);
  };

  const handleDelete = (id) => {
    setProducts(products.filter(p => p.id !== id));
    message.success('Xóa sản phẩm thành công');
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setModalVisible(true);
  };

  // 🔍 Search + Filter
  const filteredProducts = useMemo(() => {
    return products.filter(p =>
      p.name.toLowerCase().includes(searchText.toLowerCase()) &&
      (categoryFilter ? p.category === categoryFilter : true)
    );
  }, [products, searchText, categoryFilter]);

  return (
    <>
      <Space style={{ marginBottom: 16 }}>
        <Input
          placeholder="Tìm theo tên"
          onChange={e => setSearchText(e.target.value)}
          style={{ width: 200 }}
        />
        <Select
          placeholder="Danh mục"
          allowClear
          style={{ width: 180 }}
          onChange={v => setCategoryFilter(v)}
        >
          <Option value="Laptop">Laptop</Option>
          <Option value="Điện thoại">Điện thoại</Option>
          <Option value="Máy tính bảng">Máy tính bảng</Option>
        </Select>

        <Button
          type="primary"
          onClick={() => {
            setEditingProduct(null);
            setModalVisible(true);
          }}
        >
          Thêm sản phẩm
        </Button>
      </Space>

      <ProductTable
        data={filteredProducts}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <ProductFormModal
        visible={modalVisible}
        onCancel={() => setModalVisible(false)}
        onSubmit={handleSubmit}
        initialValues={editingProduct}
      />
    </>
  );
};

export default ProductPage;
