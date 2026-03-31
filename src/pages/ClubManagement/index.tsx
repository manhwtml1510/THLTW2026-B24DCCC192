import { Tabs } from "antd";
import Club from "./tabs/Club";
import Application from "./tabs/Application";
import Member from "./tabs/Member";
import Dashboard from "./tabs/Dashboard";
import { useState, useEffect } from "react";

const { TabPane } = Tabs;

export default () => {

  const [data, setData] = useState(() => {
    const saved = localStorage.getItem("clubData");
    return saved
      ? JSON.parse(saved)
      : {
          clubs: [],
          applications: [],
          members: [],
          histories: []
        };
  });

  useEffect(() => {
    localStorage.setItem("clubData", JSON.stringify(data));
  }, [data]);

  return (
    <Tabs defaultActiveKey="1">

      <TabPane tab="CLB" key="1">
        <Club data={data} setData={setData}/>
      </TabPane>

      <TabPane tab="Đơn đăng ký" key="2">
        <Application data={data} setData={setData}/>
      </TabPane>

      <TabPane tab="Thành viên" key="3">
        <Member data={data} setData={setData}/>
      </TabPane>

      <TabPane tab="Dashboard" key="4">
        <Dashboard data={data}/>
      </TabPane>

    </Tabs>
  );
}