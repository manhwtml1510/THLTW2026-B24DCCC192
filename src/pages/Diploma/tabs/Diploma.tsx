import {
  Card,
  Button,
  Table,
  Modal,
  Form,
  Input,
  Select,
  DatePicker,
  InputNumber,
  message,
  Popconfirm
} from "antd";
import { useState } from "react";
import moment from "moment";
import type { ColumnsType } from "antd/es/table";

interface DiplomaItem {
  id: number;
  year: number;
  registerNumber: number;
  diplomaNumber: string;
  studentId: string;
  name: string;
  dob: string;
  decisionId: number;
  extraFields: any;
}

const Diploma = ({ data, setData }: any) => {
  const [visible, setVisible] = useState(false);
  const [form] = Form.useForm();

  const getNextNumber = (year: number) => {
    const book = data.books.find((b: any) => b.year === year);
    return book ? book.currentIndex + 1 : 1;
  };

  const saveDiploma = (values: any) => {
    const registerNumber = getNextNumber(values.year);

    const extraRaw = values.extra || {};
    const extra: any = {};

    data.fields.forEach((f: any) => {
      let val = extraRaw[f.id];

      if (f.type === "date" && val) {
        val = val.format("YYYY-MM-DD");
      }

      extra[f.name] = val;
    });

    const newDiploma: DiplomaItem = {
      id: Date.now(),
      year: values.year,
      registerNumber,
      diplomaNumber: values.diplomaNumber,
      studentId: values.studentId,
      name: values.name,
      dob: values.dob.format("YYYY-MM-DD"),
      decisionId: values.decisionId,
      extraFields: extra
    };

    setData((prev: any) => ({
      ...prev,
      diplomas: [...prev.diplomas, newDiploma],
      books: prev.books.map((b: any) =>
        b.year === values.year
          ? { ...b, currentIndex: b.currentIndex + 1 }
          : b
      )
    }));

    message.success("Thêm thành công");
    setVisible(false);
    form.resetFields();
  };

  const deleteDiploma = (id: number) => {
    setData((prev: any) => ({
      ...prev,
      diplomas: prev.diplomas.filter((d: any) => d.id !== id)
    }));
  };

  const dynamicColumns = data.fields.map((f: any) => ({
    title: f.name,
    align: "center" as const,
    render: (_: any, record: any) => {
      const val = record.extraFields?.[f.name];

      if (f.type === "date" && val) {
        return moment(val).format("DD/MM/YYYY");
      }

      return val ?? "-";
    }
  }));

  const columns: ColumnsType<DiplomaItem> = [
    { title: "Số vào sổ", dataIndex: "registerNumber", align: "center" },
    { title: "Số hiệu", dataIndex: "diplomaNumber", align: "center" },
    {
      title: "Sinh viên",
      align: "center",
      render: (_, r) => `${r.studentId} - ${r.name}`
    },
    { title: "Ngày sinh", dataIndex: "dob", align: "center" },
    ...dynamicColumns,
    { title: "Năm", dataIndex: "year", align: "center" },
    {
      title: "Hành động",
      align: "center",
      render: (_, r) => (
        <Popconfirm title="Xóa?" onConfirm={() => deleteDiploma(r.id)}>
          <Button danger>Xóa</Button>
        </Popconfirm>
      )
    }
  ];

  return (
    <Card title="Văn bằng">
      <Button type="primary" onClick={() => setVisible(true)}>
        Thêm
      </Button>

      <Table
        dataSource={data.diplomas}
        columns={columns}
        rowKey="id"
        style={{ marginTop: 20 }}
      />

      <Modal
        visible={visible}
        footer={null}
        destroyOnClose
        onCancel={() => setVisible(false)}
      >
        <Form form={form} onFinish={saveDiploma} layout="vertical">

          <Form.Item name="year" label="Năm" rules={[{ required: true }]}>
            <Select>
              {data.books.map((b: any) => (
                <Select.Option key={b.year} value={b.year}>
                  {b.year}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item name="decisionId" label="Quyết định" rules={[{ required: true }]}>
            <Select>
              {data.decisions.map((d: any) => (
                <Select.Option key={d.id} value={d.id}>
                  {d.number}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item name="diplomaNumber" label="Số hiệu" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="studentId" label="Mã SV" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="name" label="Họ tên" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="dob" label="Ngày sinh" rules={[{ required: true }]}>
            <DatePicker style={{ width: "100%" }} />
          </Form.Item>

          {data.fields.map((f: any) => {

            let inputNode = null;

            if (f.type === "string") {
              inputNode = <Input />;
            }

            if (f.type === "number") {
              inputNode = <InputNumber style={{ width: "100%" }} />;
            }

            if (f.type === "date") {
              inputNode = <DatePicker style={{ width: "100%" }} />;
            }

            return (
              <Form.Item
                key={f.id}
                name={["extra", f.id]}
                label={f.name}
                rules={[
                  {
                    validator: (_, value) => {
                      if (value === undefined || value === null || value === "") {
                        return Promise.reject("Không được để trống");
                      }
                      return Promise.resolve();
                    }
                  }
                ]}
              >
                {inputNode}
              </Form.Item>
            );
          })}

          <Button htmlType="submit" type="primary" block>
            Lưu
          </Button>

        </Form>
      </Modal>
    </Card>
  );
};

export default Diploma;