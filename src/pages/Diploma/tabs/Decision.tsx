import {
  Card,
  Input,
  Button,
  Table,
  Modal,
  DatePicker,
  Select,
  Form,
  message,
  Space,
  Popconfirm
} from "antd";
import { ColumnsType } from "antd/es/table";
import { useState } from "react";

interface DecisionItem {
  id: number;
  number: string;
  date: string;
  desc?: string;
  year: number;
  views: number;
}
interface Props {
  data: {
    books: any[];
    decisions: DecisionItem[];
  };
  setData: React.Dispatch<React.SetStateAction<any>>;
}

const Decision: React.FC<Props> = ({ data, setData }) => {
  const [visible, setVisible] = useState(false);
  const [form] = Form.useForm();

  const addDecision = (values: any) => {
    const newDecision: DecisionItem = {
      id: Date.now(),
      number: values.number,
      date: values.date.format("YYYY-MM-DD"),
      desc: values.desc,
      year: values.year,
      views: 0
    };

    setData((prev: any) => ({
      ...prev,
      decisions: [...prev.decisions, newDecision]
    }));

    message.success("Thêm quyết định thành công");
    setVisible(false);
    form.resetFields();
  };

  const deleteDecision = (id: number) => {
    setData((prev: any) => ({
      ...prev,
      decisions: prev.decisions.filter((d: DecisionItem) => d.id !== id)
    }));

    message.success("Đã xóa");
  };

  const columns: ColumnsType<DecisionItem> = [
    {
      title: "Số QĐ",
      dataIndex: "number",
      align: "center",
      width: 120
    },
    {
      title: "Ngày",
      dataIndex: "date",
      align: "center"
    },
    {
      title: "Trích yếu",
      dataIndex: "desc",
      align: "center",
      render: (text: string) => text || "-"
    },
    {
      title: "Năm",
      dataIndex: "year",
      align: "center"
    },
    {
      title: "Lượt tra cứu",
      dataIndex: "views",
      align: "center"
    },
    {
      title: "Hành động",
      align: "center",
      render: (record: DecisionItem) => (
        <Popconfirm
          title="Xóa quyết định này?"
          onConfirm={() => deleteDecision(record.id)}
        >
          <Button danger>Xóa</Button>
        </Popconfirm>
      )
    }
  ];

  return (
    <Card title="Quyết định tốt nghiệp">

        <Space style={{ width: "100%", justifyContent: "flex-end" }}>
        <Button type="primary" onClick={() => setVisible(true)}>
            Thêm quyết định
        </Button>
        </Space>

      <Table
        style={{ marginTop: 20 }}
        dataSource={data.decisions}
        columns={columns}
        rowKey="id"
        pagination={{
          pageSize: 5,
          showSizeChanger: true
        }}
      />

      <Modal
        title="Thêm quyết định"
        visible={visible}
        onCancel={() => setVisible(false)}
        footer={null}
      >
        <Form form={form} onFinish={addDecision} layout="vertical">

          <Form.Item
            name="number"
            label="Số quyết định"
            rules={[{ required: true, message: "Nhập số quyết định" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="date"
            label="Ngày ban hành"
            rules={[{ required: true, message: "Chọn ngày" }]}
          >
            <DatePicker style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item name="desc" label="Trích yếu">
            <Input />
          </Form.Item>

          <Form.Item
            name="year"
            label="Chọn năm"
            rules={[{ required: true, message: "Chọn năm" }]}
          >
            <Select placeholder="Chọn sổ văn bằng">
              {data.books.map((b: any) => (
                <Select.Option key={b.year} value={b.year}>
                  Năm {b.year}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Button htmlType="submit" type="primary" block>
            Lưu
          </Button>

        </Form>
      </Modal>

    </Card>
  );
};

export default Decision;