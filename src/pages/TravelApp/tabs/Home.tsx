import {
  Card,
  Row,
  Col,
  Select,
  Rate,
  InputNumber
} from "antd";
import { useState } from "react";

const Home = ({ data }: any) => {

  const [type, setType] = useState<string>();
  const [sort, setSort] = useState<string>();
  const [minRating, setMinRating] = useState<number>();
  const [minPrice, setMinPrice] = useState<number>();
  const [maxPrice, setMaxPrice] = useState<number>();

  const filtered = data.destinations
    .filter((d: any) => {

      const price =
        d.cost.food +
        d.cost.transport +
        d.cost.hotel;

      return (
        (!type || d.type === type) &&
        (minRating === undefined || d.rating >= minRating) &&
        (minPrice === undefined || price >= minPrice) &&
        (maxPrice === undefined || price <= maxPrice)
      );
    })
    .sort((a: any, b: any) => {

      if (sort === "rating") return b.rating - a.rating;

      if (sort === "price") {
        const priceA =
          a.cost.food + a.cost.transport + a.cost.hotel;
        const priceB =
          b.cost.food + b.cost.transport + b.cost.hotel;
        return priceA - priceB;
      }

      return 0;
    });

  return (
    <div>

      <style>
        {`
        .travel-card {
          transition: all 0.3s ease;
          border-radius: 12px;
          overflow: hidden;
        }

        .travel-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        }

        .travel-card:hover .card-img {
          transform: scale(1.1);
        }
        `}
      </style>

      <div style={{
        marginBottom: 20,
        display: "flex",
        gap: 10,
        flexWrap: "wrap"
      }}>

        <Select
          placeholder="Sắp xếp"
          style={{ width: 180 }}
          onChange={setSort}
          allowClear
        >
          <Select.Option value="rating">Đánh giá</Select.Option>
          <Select.Option value="price">Giá</Select.Option>
        </Select>

        <Select
          placeholder="Loại hình"
          style={{ width: 180 }}
          onChange={setType}
          allowClear
        >
          <Select.Option value="biển">Biển</Select.Option>
          <Select.Option value="núi">Núi</Select.Option>
          <Select.Option value="thành phố">Thành phố</Select.Option>
        </Select>

        <InputNumber
          placeholder="Đánh giá từ"
          style={{ width: 120 }}
          onChange={(v) =>
            setMinRating(v === null || v === undefined ? undefined : Number(v))
          }
        />

        <InputNumber
          placeholder="Giá từ"
          style={{ width: 140 }}
          onChange={(v) =>
            setMinPrice(v === null || v === undefined ? undefined : Number(v))
          }
        />

        <InputNumber
          placeholder="Giá đến"
          style={{ width: 140 }}
          onChange={(v) =>
            setMaxPrice(v === null || v === undefined ? undefined : Number(v))
          }
        />

      </div>

      <Row gutter={[16, 16]}>
        {filtered.map((d: any) => (
          <Col xs={24} sm={12} md={8} lg={6} key={d.id}>
            <Card
              className="travel-card"
              cover={
                <div style={{ overflow: "hidden" }}>
                  <img
                    src={d.image}
                    alt={d.name}
                    className="card-img"
                    style={{
                      height: 150,
                      width: "100%",
                      objectFit: "cover",
                      transition: "transform 0.4s"
                    }}
                  />
                </div>
              }
            >
              <h3>{d.name}</h3>

              <p>{d.type}</p>

              <Rate disabled value={d.rating} />

              <p style={{
                fontWeight: "bold",
                color: "#f5222d"
              }}>
                💰 {(
                  d.cost.food +
                  d.cost.transport +
                  d.cost.hotel
                ).toLocaleString("vi-VN")} VNĐ
              </p>

            </Card>
          </Col>
        ))}
      </Row>

    </div>
  );
};

export default Home;