import {
  Card,
  Button,
  Table,
  Modal,
  Form,
  Input,
  Select,
  message,
  Tag,
  Popconfirm
} from "antd";
import { useState } from "react";

const Application = ({ data, setData }: any) => {

  const [visible, setVisible] = useState(false);
  const [detail, setDetail] = useState<any>(null);
  const [rejectModal, setRejectModal] = useState(false);
  const [selectedRows, setSelectedRows] = useState<any[]>([]);
  const [currentReject, setCurrentReject] = useState<any>(null);
  const [form] = Form.useForm();

  const save = (v: any) => {
    const newItem = {
      id: Date.now(),
      ...v,
      status: "pending"
    };

    setData({
      ...data,
      applications: [...data.applications, newItem]
    });

    setVisible(false);
    form.resetFields();
  };

  const approve = (item: any) => {
    setData({
      ...data,
      applications: data.applications.map((a: any) =>
        a.id === item.id ? { ...a, status: "approved" } : a
      ),
      members: [
        ...data.members,
        {
          id: Date.now(),
          name: item.name,
          email: item.email,
          phone: item.phone,
          clubId: item.clubId,
          gender: item.gender,
          address: item.address,
          talent: item.talent
        }
      ],
      histories: [
        ...data.histories,
        {
          id: Date.now(),
          applicationId: item.id,
          action: "approved",
          time: new Date().toLocaleString(),
          note: ""
        }
      ]
    });

    message.success("Đã duyệt");
  };

  const reject = (values: any) => {
    setData({
      ...data,
      applications: data.applications.map((a: any) =>
        a.id === currentReject.id
          ? { ...a, status: "rejected", note: values.note }
          : a
      ),
      histories: [
        ...data.histories,
        {
          id: Date.now(),
          applicationId: currentReject.id,
          action: "rejected",
          time: new Date().toLocaleString(),
          note: values.note
        }
      ]
    });

    setRejectModal(false);
    message.success("Đã từ chối");
  };

  const approveMany = () => {

    const ids = selectedRows.map(r => r.id);

    const newHistories = ids.map(id => ({
      id: Date.now() + Math.random(),
      applicationId: id,
      action: "approved",
      time: new Date().toLocaleString(),
      note: ""
    }));

    setData({
      ...data,
      applications: data.applications.map((a: any) =>
        ids.includes(a.id) ? { ...a, status: "approved" } : a
      ),
      histories: [...data.histories, ...newHistories]
    });

    message.success(`Đã duyệt ${ids.length} đơn`);
  };

  const getStatus = (s: string) => {
    if (s === "pending") return <Tag color="orange">Pending</Tag>;
    if (s === "approved") return <Tag color="green">Approved</Tag>;
    if (s === "rejected") return <Tag color="red">Rejected</Tag>;
  };

  const getHistory = (id: number) => {
    return data.histories.filter((h: any) => h.applicationId === id);
  };

  return (
    <Card title="Đơn đăng ký">

      <Button type="primary" onClick={() => setVisible(true)}>
        + Thêm đơn
      </Button>

      {selectedRows.length > 0 && (
        <Button style={{ marginLeft: 10 }} onClick={approveMany}>
          Duyệt {selectedRows.length} đơn
        </Button>
      )}

      <Table
        rowKey="id"
        style={{ marginTop: 20 }}
        dataSource={data.applications}

        rowSelection={{
          onChange: (_, rows) => setSelectedRows(rows)
        }}

        columns={[
          { title: "Họ và Tên", align: "center", dataIndex: "name" },
          { title: "Email", align: "center", dataIndex: "email" },
          { title: "SĐT", align: "center", dataIndex: "phone" },

          { title: "Giới tính", align: "center", dataIndex: "gender" },
          { title: "Địa chỉ", align: "center", dataIndex: "address" },
          { title: "Sở trường", align: "center", dataIndex: "talent" },

          {
            title: "CLB",
            align: "center",
            render: (r) =>
              data.clubs.find((c: any) => c.id === r.clubId)?.name
          },

          {
            title: "Trạng thái",
            align: "center",
            render: (r) => getStatus(r.status)
          },

          {
            title: "Hành động",
            align: "center",
            render: (r) => (
              <>
                <Button onClick={() => setDetail(r)}>Xem</Button>

                {r.status === "pending" && (
                  <>
                    <Button
                      type="primary"
                      onClick={() => approve(r)}
                      style={{ marginLeft: 5 }}
                    >
                      Duyệt
                    </Button>

                    <Button
                      danger
                      style={{ marginLeft: 5 }}
                      onClick={() => {
                        setCurrentReject(r);
                        setRejectModal(true);
                      }}
                    >
                      Từ chối
                    </Button>
                  </>
                )}

                <Popconfirm
                  title="Xóa?"
                  onConfirm={() =>
                    setData({
                      ...data,
                      applications: data.applications.filter(
                        (a: any) => a.id !== r.id
                      )
                    })
                  }
                >
                  <Button danger style={{ marginLeft: 5 }}>
                    Xóa
                  </Button>
                </Popconfirm>
              </>
            )
          }
        ]}
      />

      <Modal visible={visible} footer={null} onCancel={() => setVisible(false)}>
        <Form form={form} onFinish={save} layout="vertical">

          <Form.Item name="name" label="Họ tên" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="email" label="Email" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="phone" label="SĐT" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="gender" label="Giới tính">
            <Select>
              <Select.Option value="Nam">Nam</Select.Option>
              <Select.Option value="Nữ">Nữ</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item name="address" label="Địa chỉ">
            <Input />
          </Form.Item>

          <Form.Item name="talent" label="Sở trường">
            <Input />
          </Form.Item>

          <Form.Item name="clubId" label="CLB" rules={[{ required: true }]}>
            <Select>
              {data.clubs.map((c: any) => (
                <Select.Option key={c.id} value={c.id}>
                  {c.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item name="reason" label="Lý do">
            <Input.TextArea />
          </Form.Item>

          <Button htmlType="submit" type="primary" block>
            Lưu
          </Button>

        </Form>
      </Modal>

      <Modal
        visible={!!detail}
        onCancel={() => setDetail(null)}
        footer={null}
        title="Chi tiết"
      >
        {detail && (
          <>
            <p><b>Tên:</b> {detail.name}</p>
            <p><b>Email:</b> {detail.email}</p>
            <p><b>SĐT:</b> {detail.phone}</p>
            <p><b>Giới tính:</b> {detail.gender}</p>
            <p><b>Địa chỉ:</b> {detail.address}</p>
            <p><b>Sở trường:</b> {detail.talent}</p>
            <p><b>Lý do:</b> {detail.reason}</p>
            <p><b>Trạng thái:</b> {getStatus(detail.status)}</p>

            <h4>Lịch sử</h4>

            {getHistory(detail.id).length === 0 && (
              <p>Chưa có lịch sử</p>
            )}

            {getHistory(detail.id)
              .sort((a: any, b: any) => new Date(a.time).getTime() - new Date(b.time).getTime())
              .map((h: any) => {

                const label =
                  h.action === "approved"
                    ? "Đã duyệt"
                    : h.action === "rejected"
                    ? "Từ chối"
                    : h.action;

                return (
                  <p key={h.id}>
                    <b>{label}</b> - {h.time}
                    {h.note && ` (Lý do: ${h.note})`}
                  </p>
                );
              })}
          </>
        )}
      </Modal>

      <Modal
        visible={rejectModal}
        footer={null}
        onCancel={() => setRejectModal(false)}
        title="Lý do từ chối"
      >
        <Form onFinish={reject} layout="vertical">
          <Form.Item name="note" label="Nhập lý do" rules={[{ required: true }]}>
            <Input.TextArea />
          </Form.Item>

          <Button htmlType="submit" type="primary" block>
            Xác nhận
          </Button>
        </Form>
      </Modal>

    </Card>
  );
};

export default Application;