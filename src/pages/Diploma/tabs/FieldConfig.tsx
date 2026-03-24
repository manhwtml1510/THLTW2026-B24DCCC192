import {
  Card,
  Button,
  Table,
  Modal,
  Form,
  Input,
  Select,
  message,
  Popconfirm
} from "antd";
import { useState } from "react";
import type { ColumnsType } from "antd/es/table";

interface FieldItem {
  id: number;
  name: string;
  type: "string" | "number" | "date";
}

interface Props {
  data: {
    fields: FieldItem[];
  };
  setData: React.Dispatch<React.SetStateAction<any>>;
}

const FieldConfig: React.FC<Props> = ({ data, setData }) => {
  const [visible, setVisible] = useState(false);
  const [editing, setEditing] = useState<FieldItem | null>(null);
  const [form] = Form.useForm();

  const handleSave = (values: { name: string; type: FieldItem["type"] }) => {
    const name = values.name.trim();

    if (!name) {
      message.error("Tên không được để trống");
      return;
    }

    const existed = data.fields.some(
      (f) =>
        f.name.toLowerCase() === name.toLowerCase() &&
        f.id !== editing?.id
    );

    if (existed) {
      message.warning("Field đã tồn tại");
      return;
    }

    if (editing) {
      setData((prev: any) => ({
        ...prev,
        fields: prev.fields.map((f: FieldItem) =>
          f.id === editing.id ? { ...f, name, type: values.type } : f
        )
      }));
      message.success("Cập nhật thành công");
    } else {
      const newField: FieldItem = {
        id: Date.now(),
        name,
        type: values.type
      };

      setData((prev: any) => ({
        ...prev,
        fields: [...prev.fields, newField]
      }));
      message.success("Thêm thành công");
    }

    setVisible(false);
    setEditing(null);
    form.resetFields();
  };

  const deleteField = (id: number) => {
    setData((prev: any) => ({
      ...prev,
      fields: prev.fields.filter((f: FieldItem) => f.id !== id)
    }));
    message.success("Đã xóa");
  };

  const openEdit = (record: FieldItem) => {
    setEditing(record);
    setVisible(true);
    form.setFieldsValue(record);
  };

  const columns: ColumnsType<FieldItem> = [
    {
      title: "Tên trường",
      dataIndex: "name",
      align: "center"
    },
    {
      title: "Kiểu dữ liệu",
      dataIndex: "type",
      align: "center",
      render: (type: FieldItem["type"]) =>
        type === "string"
          ? "Chuỗi"
          : type === "number"
          ? "Số"
          : "Ngày"
    },
    {
      title: "Hành động",
      align: "center",
      render: (_, record) => (
        <>
          <Button
            onClick={() => openEdit(record)}
            style={{ marginRight: 8 }}
          >
            Sửa
          </Button>
          <Popconfirm
            title="Xóa trường này?"
            onConfirm={() => deleteField(record.id)}
          >
            <Button danger>Xóa</Button>
          </Popconfirm>
        </>
      )
    }
  ];

  return (
    <Card title="Cấu hình biểu mẫu">

      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <Button
          type="primary"
          onClick={() => {
            setVisible(true);
            setEditing(null);
            form.resetFields();
          }}
        >
          Thêm trường
        </Button>
      </div>

      <Table
        style={{ marginTop: 20 }}
        dataSource={data.fields}
        columns={columns}
        rowKey="id"
        pagination={{ pageSize: 5, showSizeChanger: true }}
      />

      <Modal
        title={editing ? "Chỉnh sửa trường" : "Thêm trường"}
        visible={visible}
        onCancel={() => {
          setVisible(false);
          setEditing(null);
        }}
        footer={null}
      >
        <Form form={form} onFinish={handleSave} layout="vertical">

          <Form.Item
            name="name"
            label="Tên trường"
            rules={[
              { required: true, message: "Nhập tên trường" },
              { whitespace: true, message: "Không được để trống" }
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="type"
            label="Kiểu dữ liệu"
            rules={[{ required: true, message: "Chọn kiểu dữ liệu" }]}
          >
            <Select>
              <Select.Option value="string">Chuỗi</Select.Option>
              <Select.Option value="number">Số</Select.Option>
              <Select.Option value="date">Ngày</Select.Option>
            </Select>
          </Form.Item>

          <Button htmlType="submit" type="primary" block>
            {editing ? "Cập nhật" : "Thêm mới"}
          </Button>

        </Form>
      </Modal>

    </Card>
  );
};

export default FieldConfig;