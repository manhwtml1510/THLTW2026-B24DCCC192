import React, { useEffect } from 'react';
import { Modal, Form, Input, DatePicker, Select } from 'antd';
import moment from 'moment';
import { Task } from '../types';

const { Option } = Select;

interface Props {
  visible: boolean;
  onCancel: () => void;
  onSubmit: (values: Task) => void;
  editingTask?: Task | null;
}

const TaskForm: React.FC<Props> = ({
  visible,
  onCancel,
  onSubmit,
  editingTask,
}) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (editingTask) {
      form.setFieldsValue({
        ...editingTask,
        deadline: editingTask.deadline
          ? moment(editingTask.deadline)
          : null,
      });
    } else {
      form.resetFields();
    }
  }, [editingTask]);

  const handleOk = async () => {
    const values = await form.validateFields();

    const formatted: Task = {
      ...editingTask,
      ...values,
      deadline: values.deadline
        ? values.deadline.format('YYYY-MM-DD')
        : undefined,
      id: editingTask?.id || Date.now().toString(),
      createdAt: editingTask?.createdAt || new Date().toISOString(),
      status: editingTask?.status || 'todo',
    };

    onSubmit(formatted);
    form.resetFields();
  };

  return (
    <Modal
      title={editingTask ? 'Chỉnh sửa Task' : 'Thêm Task'}
      visible={visible}
      onCancel={onCancel}
      onOk={handleOk}
      destroyOnClose
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="title"
          label="Tên Task"
          rules={[{ required: true, message: 'Nhập tên task' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item name="description" label="Mô tả">
          <Input.TextArea rows={3} />
        </Form.Item>

        <Form.Item name="deadline" label="Deadline">
          <DatePicker style={{ width: '100%' }} />
        </Form.Item>

        <Form.Item
          name="priority"
          label="Mức độ"
          rules={[{ required: true }]}
        >
          <Select>
            <Option value="high">Cao</Option>
            <Option value="medium">Trung bình</Option>
            <Option value="low">Thấp</Option>
          </Select>
        </Form.Item>

        <Form.Item name="tags" label="Tags">
          <Select mode="tags" placeholder="Nhập tag" />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default TaskForm;