import { Table, Input, Select, Row, Col, Card, Button, Popconfirm, message } from "antd";
import { useState } from "react";
import CourseForm from "./CourseForm";

const CourseManager = ({ data, setData }: any) => {

  const courses = data.courses;

  const [keyword, setKeyword] = useState("");
  const [teacher, setTeacher] = useState<string>();
  const [status, setStatus] = useState<string>();
  const [sort, setSort] = useState<string>();
  const [editing, setEditing] = useState<any>(null);
  const [visible, setVisible] = useState(false);

  const filtered = courses
    .filter((c: any) =>
      c.name.toLowerCase().includes(keyword.toLowerCase())
    )
    .filter((c: any) =>
      (!teacher || c.teacher === teacher) &&
      (!status || c.status === status)
    )
    .sort((a: any, b: any) => {
      if (sort === "students") return b.students - a.students;
      return 0;
    });

  const teachers = [...new Set(courses.map((c: any) => c.teacher))];

  const handleSubmit = (values: any) => {
    
    values.teacher = Array.isArray(values.teacher)
     ? values.teacher[0] : values.teacher;

    let newCourses;

    if (editing) {
      newCourses = courses.map((c: any) =>
        c.id === editing.id ? { ...c, ...values } : c
      );
    } else {
      newCourses = [
        ...courses,
        {
          ...values,
          id: courses.length > 0
            ? Math.max(...courses.map((c: any) => c.id)) + 1 : 1
        }
      ];
    }

    setData({
      ...data,
      courses: newCourses
    });

    setVisible(false);
    setEditing(null);
  };

  const handleDelete = (record: any) => {

    if (record.students > 0) {
      message.error("Không thể xóa khóa học đã có học viên!");
      return;
    }

    const newCourses = courses.filter((c: any) => c.id !== record.id);

    setData({
      ...data,
      courses: newCourses
    });

    message.success("Đã xóa khóa học");
  };

  const columns = [
    { title: "ID", dataIndex: "id" },
    { title: "Tên khóa học", dataIndex: "name" },
    { title: "Giảng viên", dataIndex: "teacher" },
    { title: "Học viên", dataIndex: "students" },
    {
      title: "Trạng thái",
      dataIndex: "status",
      render: (v: string) => {
        if (v === "open") return "Đang mở";
        if (v === "closed") return "Đã kết thúc";
        return "Tạm dừng";
      }
    },
    {
      title: "Hành động",
      render: (_: any, record: any) => (
        <>
          <Button
            style={{ marginRight: 8 }}
            onClick={() => {
              setEditing(record);
              setVisible(true);
            }}
          >
            Sửa
          </Button>

          <Popconfirm
            title="Bạn có chắc muốn xóa?"
            okText="Xóa"
            cancelText="Hủy"
            onConfirm={() => handleDelete(record)}
          >
            <Button danger>Xóa</Button>
          </Popconfirm>
        </>
      )
    }
  ];

  return (
    <Card title="Quản lý khóa học">

      <Button
        type="primary"
        style={{ marginBottom: 20}}
        onClick={() => {
          setEditing(null);
          setVisible(true);
        }}
      >
        Thêm khóa học
      </Button>

      <Row gutter={10} style={{ marginBottom: 20 }}>

        <Col>
          <Input
            placeholder="Tìm tên khóa học"
            onChange={(e) => setKeyword(e.target.value)}
          />
        </Col>

        <Col>
          <Select
            placeholder="Giảng viên"
            style={{ width: 150 }}
            allowClear
            onChange={setTeacher}
          >
            {teachers.map((t: any) => (
              <Select.Option key={t} value={t}>
                {t}
              </Select.Option>
            ))}
          </Select>
        </Col>

        <Col>
          <Select
            placeholder="Trạng thái"
            style={{ width: 150 }}
            allowClear
            onChange={setStatus}
          >
            <Select.Option value="open">Đang mở</Select.Option>
            <Select.Option value="closed">Đã kết thúc</Select.Option>
            <Select.Option value="paused">Tạm dừng</Select.Option>
          </Select>
        </Col>

        <Col>
          <Select
            placeholder="Sắp xếp"
            style={{ width: 150 }}
            allowClear
            onChange={setSort}
          >
            <Select.Option value="students">
              Số học viên
            </Select.Option>
          </Select>
        </Col>

      </Row>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={filtered}
      />

      <CourseForm
        visible={visible}
        editing={editing}
        courses={courses}
        onSubmit={handleSubmit}
        onCancel={() => {
          setVisible(false);
          setEditing(null);
        }}
      />

    </Card>
  );
};

export default CourseManager;