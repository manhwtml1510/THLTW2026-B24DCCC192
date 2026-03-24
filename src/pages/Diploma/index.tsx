import { Tabs } from "antd";

import BookTab from "./tabs/Book";
import DecisionTab from "./tabs/Decision";
import FieldConfigTab from "./tabs/FieldConfig";
import DiplomaTab from "./tabs/Diploma";
import SearchTab from "./tabs/Search";

import { useEffect, useState } from "react";

const { TabPane } = Tabs;

const STORAGE_KEY = "diploma_app";

const DiplomaPage = () => {

  const [data, setData] = useState<any>({
    books: [],
    decisions: [],
    fields: [],
    diplomas: [],
    searchLogs: []
  });

  // LOAD
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setData(JSON.parse(stored));
    }
  }, []);

  // SAVE
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto" }}>

      <Tabs defaultActiveKey="1">

        <TabPane tab="Sổ văn bằng" key="1">
          <BookTab data={data} setData={setData} />
        </TabPane>

        <TabPane tab="Quyết định" key="2">
          <DecisionTab data={data} setData={setData} />
        </TabPane>

        <TabPane tab="Biểu mẫu" key="3">
          <FieldConfigTab data={data} setData={setData} />
        </TabPane>

        <TabPane tab="Văn bằng" key="4">
          <DiplomaTab data={data} setData={setData} />
        </TabPane>

        <TabPane tab="Tra cứu" key="5">
          <SearchTab data={data} setData={setData} />
        </TabPane>

      </Tabs>

    </div>
  );
};

export default DiplomaPage;