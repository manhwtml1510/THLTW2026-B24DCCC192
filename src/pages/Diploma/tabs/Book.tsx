import { Card, InputNumber, Button, Table, Modal, Space, message } from "antd";
import { useState } from "react";
import { ColumnsType } from "antd/es/table";

interface Props {
  data: any;
  setData: React.Dispatch<React.SetStateAction<any>>;
}

const Book: React.FC<Props> = ({ data, setData }) => {
  const [visible, setVisible] = useState(false);
  const [year, setYear] = useState<number | undefined>();

  const addBook = () => {
    if (!year) {
      message.error("Vui lòng nhập năm");
      return;
    }

    const existed = data.books.some((b: any) => b.year === year);
    if (existed) {
      message.warning("Sổ đã tồn tại");
      return;
    }

    const newBook = {
      year,
      currentIndex: 0
    };

    setData({
      ...data,
      books: [...data.books, newBook]
    });

    setVisible(false);
    setYear(undefined);
  };

  const deleteBook = (year: number) => {
    setData({
      ...data,
      books: data.books.filter((b: any) => b.year !== year)
    });
  };
  const columns: ColumnsType<any> = [
    {
      title: "Năm",
      dataIndex: "year",
      align: "center"
    },
    {
      title: "Số vào sổ",
      dataIndex: "currentIndex",
      align: "center"
    },
    {
      title: "Hành động",
      align: "center",
      render: (record: any) => (
        <Button danger onClick={() => deleteBook(record.year)}>
          Xóa
        </Button>
      )
    }
  ];

  return (
    <Card title="Sổ văn bằng">

  <Space style={{ width: "100%", justifyContent: "flex-end" }}>
    <Button type="primary" onClick={() => setVisible(true)}>
      Tạo sổ
    </Button>
  </Space>

      <Table
        style={{ marginTop: 20 }}
        dataSource={data.books}
        columns={columns}
        rowKey="year"
        pagination={{ pageSize: 5 }}
      />

      <Modal
        title="Tạo sổ"
        visible={visible}
        onOk={addBook}
        onCancel={() => setVisible(false)}
      >
        <InputNumber
          style={{ width: "100%" }}
          placeholder="Nhập năm"
          value={year}
          onChange={(v) => setYear(v ?? undefined)}
        />
      </Modal>

    </Card>
  );
};

export default Book;