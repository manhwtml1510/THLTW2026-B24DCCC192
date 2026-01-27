import React, { useEffect } from 'react';
import { Modal, Form, Input, InputNumber, Select } from 'antd';

const ProductFormModal = ({ visible, onCancel, onSubmit, initialValues }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (visible && initialValues) {
      form.setFieldsValue(initialValues);
    }
    if (visible && !initialValues) {
      form.resetFields();
    }
  }, [visible, initialValues]);

  return (
    <Modal
      title={initialValues ? 'Sửa sản phẩm' : 'Thêm sản phẩm'}
      visible={visible}
      onCancel={onCancel}
      onOk={() => form.submit()}
      destroyOnClose
    >
      <Form layout="vertical" form={form} onFinish={onSubmit}>
        <Form.Item name="name" label="Tên sản phẩm" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item name="category" label="Danh mục" rules={[{ required: true }]}>
          <Select>
            <Select.Option value="Laptop">Laptop</Select.Option>
            <Select.Option value="Điện thoại">Điện thoại</Select.Option>
            <Select.Option value="Máy tính bảng">Máy tính bảng</Select.Option>
          </Select>
        </Form.Item>

        <Form.Item name="price" label="Giá" rules={[{ required: true }]}>
          <InputNumber style={{ width: '100%' }} />
        </Form.Item>

        <Form.Item name="quantity" label="Số lượng" rules={[{ required: true }]}>
          <InputNumber style={{ width: '100%' }} />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ProductFormModal;
