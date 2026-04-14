import { useEffect, useState } from "react";
import CourseManager from "./tabs/CourseManager";

const STORAGE_KEY = "courses_data";
const VERSION_KEY = "courses_version";
const APP_VERSION = "v1";

const defaultData = {
  courses: [
    {
      id: 1,
      name: "React cơ bản",
      teacher: "Nguyễn Văn A",
      students: 30,
      status: "open",
      description: "<p>React basic</p>"
    },
    {
      id: 2,
      name: "Java Spring Boot",
      teacher: "Trần Văn B",
      students: 0,
      status: "paused",
      description: "<p>Spring Boot</p>"
    },
    {
      id: 3,
      name: "Python nâng cao",
      teacher: "Nguyễn Văn A",
      students: 50,
      status: "closed",
      description: "<p>Python</p>"
    }
  ]
};

export default () => {

  const [data, setData] = useState<any>(defaultData);

  useEffect(() => {
    const savedVersion = localStorage.getItem(VERSION_KEY);
    const stored = localStorage.getItem(STORAGE_KEY);

    if (savedVersion !== APP_VERSION) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultData));
      localStorage.setItem(VERSION_KEY, APP_VERSION);
      setData(defaultData);
    } else if (stored) {
      setData(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  return (
    <CourseManager
      data={data}
      setData={setData}
    />
  );
};