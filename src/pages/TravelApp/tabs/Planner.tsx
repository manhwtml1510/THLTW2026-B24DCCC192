import {
  Card,
  Button,
  Select,
  DatePicker,
  List,
  message,
  Row,
  Col,
  Space,
  Typography,
  Divider,
  Popconfirm
} from "antd";
import {
  PlusOutlined,
  DeleteOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  SaveOutlined
} from "@ant-design/icons";
import { useState } from "react";

const { Title, Text } = Typography;

const Planner = ({ data, setData, trip, setTrip }: any) => {

  const [selectedDate, setSelectedDate] = useState<any>(null);
  const [selectedDestination, setSelectedDestination] = useState<number | undefined>(undefined);

  const safeTrip = trip || { id: Date.now(), days: [] };
  const safeDays = safeTrip.days || [];

  const addDay = () => {
    if (!selectedDate) return message.error("Vui lòng chọn ngày");

    const dateStr = selectedDate.format("YYYY-MM-DD");

    if (safeDays.find((d: any) => d.date === dateStr)) {
      return message.warning("Ngày đã tồn tại");
    }

    setTrip({
      ...safeTrip,
      days: [...safeDays, { date: dateStr, destinations: [] }]
    });

    setSelectedDate(null);
  };

  const addDestination = (date: string) => {
    if (!selectedDestination) return message.error("Chọn điểm đến");

    setTrip({
      ...safeTrip,
      days: safeDays.map((d: any) =>
        d.date === date
          ? {
              ...d,
              destinations: [...(d.destinations || []), selectedDestination]
            }
          : d
      )
    });

    setSelectedDestination(undefined);
  };

  const removeDestination = (date: string, id: number) => {
    setTrip({
      ...safeTrip,
      days: safeDays.map((d: any) =>
        d.date === date
          ? {
              ...d,
              destinations: (d.destinations || []).filter((x: any) => x !== id)
            }
          : d
      )
    });
  };

  const move = (date: string, index: number, direction: "up" | "down") => {
    setTrip({
      ...safeTrip,
      days: safeDays.map((d: any) => {
        if (d.date !== date) return d;

        const arr = [...(d.destinations || [])];

        if (direction === "up" && index > 0)
          [arr[index], arr[index - 1]] = [arr[index - 1], arr[index]];

        if (direction === "down" && index < arr.length - 1)
          [arr[index], arr[index + 1]] = [arr[index + 1], arr[index]];

        return { ...d, destinations: arr };
      })
    });
  };

  const calcCost = () => {
    let total = 0;
    safeDays.forEach((d: any) => {
      (d.destinations || []).forEach((id: number) => {
        const dest = data?.destinations?.find((x: any) => x.id === id);
        if (dest) {
          total += dest.cost.food + dest.cost.transport + dest.cost.hotel;
        }
      });
    });
    return total;
  };

  const calcTime = () => {
    let total = 0;
    safeDays.forEach((d: any) => {
      (d.destinations || []).forEach((id: number) => {
        const dest = data?.destinations?.find((x: any) => x.id === id);
        if (dest) total += dest.visitTime;
      });
    });
    return total;
  };

  const saveTrip = () => {
    if (safeDays.length === 0) return message.warning("Chưa có lịch trình");

    const newTrip = {
      ...safeTrip,
      id: Date.now(),
      createdAt: new Date().toISOString()
    };

    setData({
      ...data,
      trips: [...(data.trips || []), newTrip]
    });

    message.success("Đã lưu lịch trình!");
  };

  return (
    <div>

      <Card style={{ marginBottom: 20 }}>
        <Space size="middle">
          <DatePicker value={selectedDate} onChange={setSelectedDate} />
          <Button type="primary" icon={<PlusOutlined />} onClick={addDay}>
            Thêm ngày
          </Button>
        </Space>
      </Card>

      {safeDays.map((day: any) => (
        <Card
          key={day.date}
          title={<Title level={5}>📅 {day.date}</Title>}
          style={{ marginBottom: 16 }}
        >

          <Row gutter={10}>
            <Col flex="auto">
              <Select
                placeholder="Chọn điểm đến"
                style={{ width: "100%" }}
                onChange={setSelectedDestination}
                value={selectedDestination}
              >
                {(data?.destinations || []).map((d: any) => (
                  <Select.Option key={d.id} value={d.id}>
                    {d.name}
                  </Select.Option>
                ))}
              </Select>
            </Col>

            <Col>
              <Button type="primary" icon={<PlusOutlined />} onClick={() => addDestination(day.date)}>
                Thêm
              </Button>
            </Col>
          </Row>

          <List
            style={{ marginTop: 15 }}
            bordered
            dataSource={day.destinations || []}
            renderItem={(id: number, index: number) => {
              const dest = data?.destinations?.find((x: any) => x.id === id);

              return (
                <List.Item
                  actions={[
                    <Button icon={<ArrowUpOutlined />} onClick={() => move(day.date, index, "up")} />,
                    <Button icon={<ArrowDownOutlined />} onClick={() => move(day.date, index, "down")} />,
                    <Popconfirm
                      title="Bạn có chắc muốn xóa địa điểm này?"
                      onConfirm={() => removeDestination(day.date, id)}
                      okText="Xóa"
                      cancelText="Hủy"
                    >
                      <Button danger icon={<DeleteOutlined />} />
                    </Popconfirm>
                  ]}
                >
                  <Text>{dest?.name || "Không xác định"}</Text>
                </List.Item>
              );
            }}
          />

        </Card>
      ))}

      <Card>
        <Title level={5}>📊 Tổng kết</Title>
        <Divider />
        <p><b>Tổng chi phí:</b> {calcCost().toLocaleString()} VNĐ</p>
        <p><b>Tổng thời gian:</b> {calcTime()} giờ</p>
      </Card>

      <Button
        type="primary"
        icon={<SaveOutlined />}
        block
        size="large"
        style={{ marginTop: 20 }}
        onClick={saveTrip}
      >
        Lưu lịch trình
      </Button>

    </div>
  );
};

export default Planner;