import { Modal, Form, Input, InputNumber, Select, message } from "antd";
import { useEffect } from "react";

const teachers = ["Nguyễn Văn A", "Trần Văn B", "Lê Văn C"];

const CourseForm = ({ visible, onCancel, onSubmit, editing, courses }: any) => {

  const [form] = Form.useForm();

  useEffect(() => {
    if (editing) {
      form.setFieldsValue(editing);
    } else {
      form.resetFields();
    }
  }, [editing]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();

      const isDuplicate = courses.some(
        (c: any) =>
          c.name === values.name && c.id !== editing?.id
      );

      if (isDuplicate) {
        message.error("Tên khóa học đã tồn tại!");
        return;
      }

      onSubmit(values);
      form.resetFields();
    } catch (err) {}
  };

  return (
    <Modal
      title={editing ? "Sửa khóa học" : "Thêm khóa học"}
      visible={visible}
      onCancel={onCancel}
      onOk={handleOk}
    >
      <Form form={form} layout="vertical">

        <Form.Item
          name="name"
          label="Tên khóa học"
          rules={[
            { required: true, message: "Không được để trống mục này" },
            { max: 100, message: "Tối đa 100 ký tự" }
          ]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="teacher"
          label="Giảng viên"
          rules={[{ required: true }]}
        >
          <Select
            mode ="tags"
            placeholder="Chọn hoặc nhập tên giảng viên"
          >
            {teachers.map((t) => (
              <Select.Option key={t} value={t}>
                {t}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          name="students"
          label="Số học viên"
          rules={[{ required: true }]}
        >
          <InputNumber min={0} style={{ width: "100%" }} />
        </Form.Item>

        <Form.Item
          name="Mô tả"
          label="Mô tả"
          rules={[{ required: true }]}
        >
          <Input.TextArea rows={4} />
        </Form.Item>

        <Form.Item
          name="status"
          label="Trạng thái"
          rules={[{ required: true }]}
        >
          <Select>
            <Select.Option value="open">Đang mở</Select.Option>
            <Select.Option value="closed">Đã kết thúc</Select.Option>
            <Select.Option value="paused">Tạm dừng</Select.Option>
          </Select>
        </Form.Item>

      </Form>
    </Modal>
  );
};

export default CourseForm;