import { Card, InputNumber, Row, Col, Alert } from "antd";
import { Pie } from "@ant-design/plots";

const Budget = ({ data, setData, trip }: any) => {

  const budget = data.budget ?? 0;

  const calc = () => {
    if (!trip?.days) {
      return { food: 0, transport: 0, hotel: 0, total: 0 };
    }

    let food = 0;
    let transport = 0;
    let hotel = 0;

    trip.days.forEach((d: any) => {
      d.destinations.forEach((id: number) => {
        const dest = data.destinations.find((x: any) => x.id === id);
        if (dest) {
          food += dest.cost.food;
          transport += dest.cost.transport;
          hotel += dest.cost.hotel;
        }
      });
    });

    return {
      food,
      transport,
      hotel,
      total: food + transport + hotel
    };
  };

  const result = calc();

  const format = (n: number) =>
    n.toLocaleString("vi-VN");

  const chartData = [
    { type: "Ăn uống", value: result.food },
    { type: "Di chuyển", value: result.transport },
    { type: "Lưu trú", value: result.hotel }
  ];

  const config = {
    data: chartData,
    angleField: "value",
    colorField: "type",
    radius: 0.9,
    label: {
      type: "outer",
      content: "{value} {percentage}"
    },
    interactions: [{ type: "element-active" }]
  };

  const renderAlert = () => {
    if (budget <= 0) return null;

    if (result.total > budget) {
      return (
        <Alert
          type="error"
          message="Đã vượt ngân sách!"
          description={`Chi: ${format(result.total)} / ${format(budget)}`}
          showIcon
        />
      );
    }

    if (result.total > budget * 0.8) {
      return (
        <Alert
          type="warning"
          message="Sắp vượt ngân sách"
          description={`Chi: ${format(result.total)} / ${format(budget)}`}
          showIcon
        />
      );
    }

    return (
      <Alert
        type="success"
        message="Ngân sách ổn định"
        description={`Chi: ${format(result.total)} / ${format(budget)}`}
        showIcon
      />
    );
  };

  return (
    <Card title="Quản lý ngân sách">

      <div style={{ marginBottom: 20 }}>
        <b>Nhập ngân sách:</b>
        <InputNumber
          style={{ marginLeft: 10, width: 200 }}
          value={budget}
          onChange={(v) => {
            const value =
              v === null || v === undefined ? 0 : Number(v);

            setData({
              ...data,
              budget: value
            });
          }}
        />
      </div>

      {renderAlert()}

      <Row gutter={20} style={{ marginTop: 20 }}>

        <Col span={12}>
          <Card title="Phân bổ chi phí">
            <Pie {...config} />
          </Card>
        </Col>

        <Col span={12}>
          <Card title="Chi tiết">

            <p>🍔 Ăn uống: {format(result.food)} VNĐ</p>
            <p>🚗 Di chuyển: {format(result.transport)} VNĐ</p>
            <p>🏨 Lưu trú: {format(result.hotel)} VNĐ</p>

            <hr />

            <p><b>Tổng:</b> {format(result.total)} VNĐ</p>

          </Card>
        </Col>

      </Row>

    </Card>
  );
};

export default Budget;