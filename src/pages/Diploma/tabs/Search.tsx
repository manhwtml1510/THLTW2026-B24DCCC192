import {
  Card,
  Input,
  Button,
  List,
  DatePicker,
  message
} from "antd";
import { useState } from "react";
import moment from "moment";

interface Props {
  data: any;
  setData: React.Dispatch<React.SetStateAction<any>>;
}

const Search: React.FC<Props> = ({ data, setData }) => {

  const [diplomaNumber, setDiplomaNumber] = useState("");
  const [registerNumber, setRegisterNumber] = useState("");
  const [studentId, setStudentId] = useState("");
  const [name, setName] = useState("");
  const [dob, setDob] = useState<any>();

  const [result, setResult] = useState<any[]>([]);

  const search = () => {

    const conditions = [
      diplomaNumber,
      registerNumber,
      studentId,
      name,
      dob
    ].filter(Boolean);

    if (conditions.length < 2) {
      message.error("Nhập ít nhất 2 điều kiện");
      return;
    }

    const res = data.diplomas.filter((d: any) => {

      return (
        (!diplomaNumber || d.diplomaNumber.includes(diplomaNumber)) &&
        (!registerNumber || String(d.registerNumber) === registerNumber) &&
        (!studentId || d.studentId.includes(studentId)) &&
        (!name || d.name.toLowerCase().includes(name.toLowerCase())) &&
        (!dob || d.dob === dob.format("YYYY-MM-DD"))
      );

    });

    setResult(res);

    // ===== GHI LOG =====
    const logs = res.map((d: any) => ({
      decisionId: d.decisionId,
      time: Date.now()
    }));

    setData({
      ...data,
      searchLogs: [...(data.searchLogs || []), ...logs]
    });

  };

  const getDecision = (id: number) =>
    data.decisions.find((d: any) => d.id === id);

  const countSearch = (decisionId: number) => {
    return (data.searchLogs || []).filter(
      (l: any) => l.decisionId === decisionId
    ).length;
  };

  return (
    <Card title="Tra cứu văn bằng">

      <Input
        placeholder="Số hiệu văn bằng"
        value={diplomaNumber}
        onChange={(e) => setDiplomaNumber(e.target.value)}
        style={{ marginBottom: 10 }}
      />

      <Input
        placeholder="Số vào sổ"
        value={registerNumber}
        onChange={(e) => setRegisterNumber(e.target.value)}
        style={{ marginBottom: 10 }}
      />

      <Input
        placeholder="Mã sinh viên"
        value={studentId}
        onChange={(e) => setStudentId(e.target.value)}
        style={{ marginBottom: 10 }}
      />

      <Input
        placeholder="Họ tên"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ marginBottom: 10 }}
      />

      <DatePicker
        placeholder="Ngày sinh"
        style={{ width: "100%", marginBottom: 10 }}
        value={dob}
        onChange={setDob}
      />

      <Button type="primary" onClick={search} block>
        Tra cứu
      </Button>

      <List
        style={{ marginTop: 20 }}
        bordered
        dataSource={result}
        locale={{ emptyText: "Không có kết quả" }}
        renderItem={(item: any) => {

          const decision = getDecision(item.decisionId);

          return (
            <List.Item>
              <div>

                <b>Số hiệu:</b> {item.diplomaNumber} <br />
                <b>Số vào sổ:</b> {item.registerNumber} <br />
                <b>SV:</b> {item.studentId} - {item.name} <br />
                <b>Ngày sinh:</b> {item.dob} <br />

                <b>Quyết định:</b> {decision?.number} <br />
                <b>Ngày QĐ:</b> {decision?.date} <br />

                <b>Lượt tra cứu QĐ:</b> {countSearch(item.decisionId)}

              </div>
            </List.Item>
          );
        }}
      />

    </Card>
  );
};

export default Search;