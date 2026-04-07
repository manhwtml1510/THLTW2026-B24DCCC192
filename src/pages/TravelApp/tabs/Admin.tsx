import {
  Card,
  Table,
  Button,
  Modal,
  Form,
  Input,
  InputNumber,
  Upload,
  message,
  Row,
  Col
} from "antd";
import { useState } from "react";
import { UploadOutlined } from "@ant-design/icons";

const Admin = ({ data, setData }: any) => {

  const [visible, setVisible] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form] = Form.useForm();

  const formatDate = (dateStr: string) => {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    return d.toLocaleDateString("vi-VN");
  };

  const formatMoney = (value: number) => {
    return value?.toLocaleString("vi-VN", {
      style: "currency",
      currency: "VND"
    }) || "0 ₫";
  };

  const save = (v: any) => {

    const newItem = {
      id: editing?.id || Date.now(),
      name: v.name,
      description: v.description,
      visitTime: v.visitTime,
      rating: v.rating,
      image: v.image?.file?.thumbUrl || v.image,
      cost: {
        food: v.food,
        transport: v.transport,
        hotel: v.hotel
      }
    };

    if (editing) {
      setData({
        ...data,
        destinations: (data?.destinations || []).map((d: any) =>
          d.id === editing.id ? newItem : d
        )
      });
      message.success("Cập nhật thành công");
    } else {
      setData({
        ...data,
        destinations: [...(data?.destinations || []), newItem]
      });
      message.success("Thêm thành công");
    }

    setVisible(false);
    setEditing(null);
    form.resetFields();
  };

  const remove = (id: number) => {
    setData({
      ...data,
      destinations: (data?.destinations || []).filter((d: any) => d.id !== id)
    });
  };

  const tripsByMonth: any = {};

  (data?.trips || []).forEach((t: any) => {
    const month = t.createdAt
      ? new Date(t.createdAt).toLocaleDateString("vi-VN", {
          month: "2-digit",
          year: "numeric"
        })
      : "Không rõ";
    tripsByMonth[month] = (tripsByMonth[month] || 0) + 1;
  });

  const popular: any = {};

  (data?.trips || []).forEach((t: any) => {
    (t.days || []).forEach((d: any) => {
      (d.destinations || []).forEach((id: number) => {
        popular[id] = (popular[id] || 0) + 1;
      });
    });
  });

  let totalRevenue = 0;
  let food = 0;
  let transport = 0;
  let hotel = 0;

  (data?.trips || []).forEach((t: any) => {
    (t.days || []).forEach((d: any) => {
      (d.destinations || []).forEach((id: number) => {

        const dest = (data?.destinations || []).find((x: any) => x.id === id);

        if (dest) {
          food += dest.cost.food;
          transport += dest.cost.transport;
          hotel += dest.cost.hotel;
          totalRevenue +=
            dest.cost.food +
            dest.cost.transport +
            dest.cost.hotel;
        }

      });
    });
  });

  return (
    <div>

      <Card title="Quản lý điểm đến">

        <Button
          type="primary"
          onClick={() => {
            setVisible(true);
            setEditing(null);
          }}
        >
          Thêm điểm đến
        </Button>

        <Table
          style={{ marginTop: 20 }}
          rowKey="id"
          dataSource={data?.destinations || []}
          columns={[
            {
              title: "Ảnh",
              render: (r) => (
                <img src={r.image} width={60} />
              )
            },
            { title: "Tên", dataIndex: "name" },
            { title: "Rating", dataIndex: "rating" },
            {
              title: "Chi phí",
              render: (r) =>
                formatMoney(
                  r.cost.food + r.cost.transport + r.cost.hotel
                )
            },
            {
              title: "Thao tác",
              render: (r) => (
                <>
                  <Button
                    onClick={() => {
                      setEditing(r);
                      setVisible(true);
                      form.setFieldsValue({
                        ...r,
                        food: r.cost.food,
                        transport: r.cost.transport,
                        hotel: r.cost.hotel
                      });
                    }}
                  >
                    Sửa
                  </Button>

                  <Button danger onClick={() => remove(r.id)}>
                    Xóa
                  </Button>
                </>
              )
            }
          ]}
        />

      </Card>

      <Modal
        visible={visible}
        footer={null}
        onCancel={() => setVisible(false)}
      >
        <Form form={form} onFinish={save} layout="vertical">

          <Form.Item name="name" label="Tên" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="description" label="Mô tả">
            <Input.TextArea />
          </Form.Item>

          <Form.Item name="visitTime" label="Thời gian tham quan (giờ)">
            <InputNumber style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item name="rating" label="Rating">
            <InputNumber min={1} max={5} style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item name="food" label="Chi phí ăn">
            <InputNumber style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item name="transport" label="Chi phí di chuyển">
            <InputNumber style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item name="hotel" label="Chi phí lưu trú">
            <InputNumber style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item name="image" label="Ảnh">
            <Upload listType="picture" maxCount={1}>
              <Button icon={<UploadOutlined />}>Upload</Button>
            </Upload>
          </Form.Item>

          <Button type="primary" htmlType="submit" block>
            Lưu
          </Button>

        </Form>
      </Modal>

      <Row gutter={20} style={{ marginTop: 20 }}>

        <Col span={12}>
          <Card title="Lịch trình theo tháng">
            {Object.keys(tripsByMonth).map((m) => (
              <p key={m}>{m}: {tripsByMonth[m]}</p>
            ))}
          </Card>
        </Col>

        <Col span={12}>
          <Card title="Địa điểm phổ biến">
            {Object.keys(popular).map((id) => {

              const dest = (data?.destinations || []).find((d: any) => d.id == id);

              return (
                <p key={id}>
                  {dest?.name || "Không rõ"}: {popular[id]}
                </p>
              );
            })}
          </Card>
        </Col>

      </Row>

      <Row gutter={20} style={{ marginTop: 20 }}>

        <Col span={12}>
          <Card title="Tổng doanh thu">
            <p>{formatMoney(totalRevenue)}</p>
          </Card>
        </Col>

        <Col span={12}>
          <Card title="Theo hạng mục">
            <p>Ăn: {formatMoney(food)}</p>
            <p>Di chuyển: {formatMoney(transport)}</p>
            <p>Lưu trú: {formatMoney(hotel)}</p>
          </Card>
        </Col>

      </Row>

    </div>
  );
};

export default Admin;