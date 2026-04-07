import { Layout, Menu } from "antd";
import { useState, useEffect } from "react";
import Home from "./tabs/Home";
import Planner from "./tabs/Planner";
import Budget from "./tabs/Budget";
import Admin from "./tabs/Admin";

const { Header, Content } = Layout;

const STORAGE_KEY = "travel_app";

const defaultData = {
  destinations: [
    {
      id: 1,
      name: "Thành phố Hồ Chí Minh",
      type: "thành phố",
      rating: 5,
      image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482",
      cost: { food: 300000, transport: 500000, hotel: 700000 },
      visitTime: 5
    },
    {
      id: 2,
      name: "Sapa",
      type: "núi",
      rating: 4,
      image: "https://images.unsplash.com/photo-1555921015-5532091f6026",
      cost: { food: 200000, transport: 600000, hotel: 500000 },
      visitTime: 6
    },
    {
      id: 3,
      name: "Hà Nội",
      type: "thành phố",
      rating: 4,
      image: "https://images.unsplash.com/photo-1559599238-308793637427",
      cost: { food: 150000, transport: 200000, hotel: 400000 },
      visitTime: 4
    },
    {
      id: 4,
      name: "Phú Quốc",
      type: "biển",
      rating: 5,
      image: "https://images.unsplash.com/photo-1602002418816-5c0aeef426aa",
      cost: { food: 400000, transport: 1000000, hotel: 900000 },
      visitTime: 6
    },
    {
      id: 5,
      name: "Đà Lạt",
      type: "núi",
      rating: 5,
      image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482",
      cost: { food: 180000, transport: 250000, hotel: 450000 },
      visitTime: 3
    },
    {
      id: 6,
      name: "Hạ Long",
      type: "biển",
      rating: 5,
      image: "https://images.unsplash.com/photo-1528127269322-539801943592",
      cost: { food: 250000, transport: 300000, hotel: 600000 },
      visitTime: 2
    },
    {
      id: 7,
      name: "Hội An",
      type: "thành phố",
      rating: 5,
      image: "https://images.unsplash.com/photo-1555921015-5532091f6026",
      cost: { food: 200000, transport: 200000, hotel: 500000 },
      visitTime: 2
    },
    {
      id: 8,
      name: "Chùa Ba Vàng",
      type: "núi",
      rating: 4,
      image: "https://images.unsplash.com/photo-1609766856923-7b0cfb75f1a1",
      cost: { food: 100000, transport: 200000, hotel: 300000 },
      visitTime: 1
    },
    {
      id: 9,
      name: "Hà Giang",
      type: "núi",
      rating: 5,
      image: "https://images.unsplash.com/photo-1605379399642-870262d3d051",
      cost: { food: 150000, transport: 400000, hotel: 350000 },
      visitTime: 4
    },
    {
      id: 10,
      name: "Ninh Bình",
      type: "núi",
      rating: 5,
      image: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b",
      cost: { food: 150000, transport: 200000, hotel: 400000 },
      visitTime: 2
    },
    {
      id: 11,
      name: "Hang Sơn Đoòng",
      type: "núi",
      rating: 5,
      image: "https://images.unsplash.com/photo-1593642532871-8b12e02d091c",
      cost: { food: 300000, transport: 500000, hotel: 1000000 },
      visitTime: 5
    },
    {
      id: 12,
      name: "Huế",
      type: "thành phố",
      rating: 4,
      image: "https://images.unsplash.com/photo-1586339949916-3e9457bef6d3",
      cost: { food: 180000, transport: 200000, hotel: 450000 },
      visitTime: 2
    }
  ],
  trips: [],
  currentTrip: {
    id: Date.now(),
    days: []
  },
  budget: 0
};

const Index = () => {

  const [page, setPage] = useState("home");

  const [data, setData] = useState<any>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return defaultData;

    const parsed = JSON.parse(saved);

    return {
      ...defaultData,
      ...parsed,
      destinations:
        parsed.destinations && parsed.destinations.length > 0
          ? parsed.destinations
          : defaultData.destinations,
      trips: parsed.trips || [],
      currentTrip: parsed.currentTrip || defaultData.currentTrip,
      budget: parsed.budget ?? 0
    };
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const renderPage = () => {
    switch (page) {

      case "home":
        return <Home data={data} />;

      case "planner":
        return (
          <Planner
            data={data}
            setData={setData}
            trip={data.currentTrip}
            setTrip={(newTrip: any) =>
              setData({
                ...data,
                currentTrip: newTrip
              })
            }
          />
        );

      case "budget":
        return (
          <Budget
            data={data}
            setData={setData}
            trip={data.currentTrip}
          />
        );

      case "admin":
        return (
          <Admin
            data={data}
            setData={setData}
          />
        );

      default:
        return null;
    }
  };

  return (
    <Layout>

      <Header>
        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[page]}
          onClick={(e) => setPage(e.key)}
          items={[
            { key: "home", label: "Du lịch" },
            { key: "planner", label: "Lên lịch" },
            { key: "budget", label: "Ngân sách" },
            { key: "admin", label: "Quản trị" }
          ]}
        />
      </Header>

      <Content style={{ padding: 20 }}>
        {renderPage()}
      </Content>

    </Layout>
  );
};

export default Index;