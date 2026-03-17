// index.tsx
import { Tabs } from "antd";
import { useStore } from "./store";

import StaffService from "./pages/Staff";
import Booking from "./pages/Booking";
import Review from "./pages/Review";
import Dashboard from "./pages/Dashboard";

const { TabPane } = Tabs;
const BookingApp = () => {
  const store = useStore();

  return(
    <Tabs defaultActiveKey="1" size="large">

      <TabPane tab="Quản lý nhân viên & dịch vụ" key="1">
        <StaffService {...store}/>
      </TabPane>

      <TabPane tab="Quản lý lịch hẹn" key="2">
        <Booking {...store}/>
      </TabPane>

      <TabPane tab="Đánh giá" key="3">
        <Review {...store}/>
      </TabPane>

      <TabPane tab="Dashboard" key="4">
        <Dashboard {...store}/>
      </TabPane>

    </Tabs>
  )
};

export default BookingApp;