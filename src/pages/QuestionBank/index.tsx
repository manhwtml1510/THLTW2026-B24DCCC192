import React, { useEffect, useState } from "react";
import { Tabs } from "antd";

import KnowledgeTab from "./components/Khoikienthuc";
import SubjectTab from "./components/Monhoc";
import QuestionTab from "./components/Cauhoi";
import ExamTab from "./components/Dethi";

const STORAGE_KEY = "question_bank_data";

const QuestionBank = () => {

  const [data, setData] = useState({
    knowledgeBlocks: [],
    subjects: [],
    questions: [],
    exams: []
  });

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) setData(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  return (
    <Tabs defaultActiveKey="1">

      <Tabs.TabPane tab="Khối kiến thức" key="1">
        <KnowledgeTab data={data} setData={setData}/>
      </Tabs.TabPane>

      <Tabs.TabPane tab="Môn học" key="2">
        <SubjectTab data={data} setData={setData}/>
      </Tabs.TabPane>

      <Tabs.TabPane tab="Câu hỏi" key="3">
        <QuestionTab data={data} setData={setData}/>
      </Tabs.TabPane>

      <Tabs.TabPane tab="Đề thi" key="4">
        <ExamTab data={data} setData={setData}/>
      </Tabs.TabPane>

    </Tabs>
  );
};

export default QuestionBank;