import React, { useEffect } from 'react';
import { Modal, Form, Input, Select, InputNumber } from 'antd';

const OrderFormModal = ({ visible, onCancel, onSubmit, initialValues }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (visible && initialValues) form.setFieldsValue(initialValues);
    if (visible && !initialValues) form.resetFields();
  }, [visible, initialValues]);

  return (
    <Modal
      title={initialValues ? 'Sửa đơn hàng' : 'Tạo đơn hàng'}
      visible={visible}
      onCancel={onCancel}
      onOk={() => form.submit()}
    >
      <Form form={form} layout="vertical" onFinish={onSubmit}>
        <Form.Item name="customer" label="Khách hàng" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item name="date" label="Ngày" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item name="status" label="Trạng thái" rules={[{ required: true }]}>
          <Select>
            <Select.Option value="Chưa thanh toán">Chưa thanh toán</Select.Option>
            <Select.Option value="Đã thanh toán">Đã thanh toán</Select.Option>
          </Select>
        </Form.Item>

        <Form.Item name="total" label="Tổng tiền" rules={[{ required: true }]}>
          <InputNumber style={{ width: '100%' }} />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default OrderFormModal;
