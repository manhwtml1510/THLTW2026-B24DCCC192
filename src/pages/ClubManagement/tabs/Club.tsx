import {
  Card,
  Table,
  Button,
  Input,
  Modal,
  Form,
  Switch,
  DatePicker
} from "antd";
import { useState } from "react";
import moment from "moment";

const Club = ({ data, setData }: any) => {

  const [visible, setVisible] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form] = Form.useForm();
  const [search, setSearch] = useState("");

  const [memberModal, setMemberModal] = useState(false);
  const [selectedClub, setSelectedClub] = useState<any>(null);

  const save = (v: any) => {

    const newData = {
      ...v,
      createdAt: v.createdAt.format("YYYY-MM-DD")
    };

    if (editing) {
      setData({
        ...data,
        clubs: data.clubs.map((c: any) =>
          c.id === editing.id ? { ...c, ...newData } : c
        )
      });
    } else {
      setData({
        ...data,
        clubs: [...data.clubs, { id: Date.now(), ...newData }]
      });
    }

    setVisible(false);
    setEditing(null);
    form.resetFields();
  };

  const filtered = data.clubs.filter((c: any) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  const getMembers = (clubId: number) => {
    return data.applications.filter(
      (a: any) => a.status === "approved" && a.clubId === clubId
    );
  };

  return (
    <Card title="Câu lạc bộ">

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 16
        }}
      >
        <Input
          placeholder="Tìm kiếm..."
          style={{ width: 300 }}
          onChange={e => setSearch(e.target.value)}
        />

        <Button
          type="primary"
          size="middle"
          onClick={() => setVisible(true)}
        >
          + Thêm CLB
        </Button>
      </div>

      <Table
        dataSource={filtered}
        rowKey="id"
        style={{ marginTop: 10 }}

        columns={[

          {
            title: "Ảnh",
            align: "center",
            render: (r) =>
              r.avatar ? (
                <img
                  src={r.avatar}
                  style={{ width: 50, height: 50, objectFit: "cover" }}
                />
              ) : "-"
          },

          { title: "Tên", align: "center", dataIndex: "name" },

          {
            title: "Ngày thành lập",
            align: "center",
            render: (r) =>
              r.createdAt
                ? moment(r.createdAt).format("DD/MM/YYYY")
                : "-"
          },

          {
            title: "Mô tả",
            align: "center",
            render: (r) => (
              <div
                dangerouslySetInnerHTML={{ __html: r.description }}
                style={{ maxWidth: 200 }}
              />
            )
          },

          { title: "Chủ nhiệm", align: "center", dataIndex: "leader" },

          {
            title: "Hoạt động",
            align: "center",
            render: (r) => (r.active ? "Có" : "Không")
          },

          {
            title: "Thao tác",
            align: "center",
            render: (r) => (
              <>
                <Button
                  onClick={() => {
                    setEditing(r);
                    setVisible(true);
                    form.setFieldsValue({
                      ...r,
                      createdAt: r.createdAt
                        ? moment(r.createdAt)
                        : null
                    });
                  }}
                >
                  Sửa
                </Button>

                <Button
                  danger
                  style={{ marginLeft: 5 }}
                  onClick={() => {
                    setData({
                      ...data,
                      clubs: data.clubs.filter((c: any) => c.id !== r.id)
                    });
                  }}
                >
                  Xóa
                </Button>

                <Button
                  style={{ marginLeft: 5 }}
                  onClick={() => {
                    setSelectedClub(r);
                    setMemberModal(true);
                  }}
                >
                  Thành viên
                </Button>
              </>
            )
          }

        ]}
      />

      <Modal
        visible={visible}
        onCancel={() => setVisible(false)}
        footer={null}
        destroyOnClose
      >
        <Form form={form} onFinish={save} layout="vertical">

          <Form.Item name="name" label="Tên" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="avatar" label="Ảnh (URL)">
            <Input placeholder="Dán link ảnh..." />
          </Form.Item>

          <Form.Item name="createdAt" label="Ngày thành lập">
            <DatePicker style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item name="description" label="Mô tả">
            <Input.TextArea placeholder="Nhập mô tả..." />
          </Form.Item>

          <Form.Item name="leader" label="Chủ nhiệm">
            <Input />
          </Form.Item>

          <Form.Item name="active" label="Hoạt động" valuePropName="checked">
            <Switch />
          </Form.Item>

          <Button htmlType="submit" type="primary" block>
            Lưu
          </Button>

        </Form>
      </Modal>

      <Modal
        visible={memberModal}
        onCancel={() => setMemberModal(false)}
        footer={null}
        title={`Thành viên CLB: ${selectedClub?.name}`}
      >
        {getMembers(selectedClub?.id).map((m: any) => (
          <p key={m.id}>
            {m.name} - {m.email} - {m.phone}
          </p>
        ))}

        {getMembers(selectedClub?.id).length === 0 && (
          <p>Chưa có thành viên</p>
        )}
      </Modal>

    </Card>
  );
};

export default Club;