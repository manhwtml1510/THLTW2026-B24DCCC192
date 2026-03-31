import {
  Card,
  Table,
  Select,
  Button,
  Modal,
  message
} from "antd";
import { useState } from "react";

const Member = ({ data, setData }: any) => {

  const [clubFilter, setClubFilter] = useState<number>();
  const [selectedRows, setSelectedRows] = useState<any[]>([]);
  const [visible, setVisible] = useState(false);
  const [targetClub, setTargetClub] = useState<number>();

  const members = data.applications
    .filter((a: any) => a.status === "approved")
    .map((a: any) => ({
      id: a.id,
      name: a.name,
      email: a.email,
      phone: a.phone,
      gender: a.gender,
      address: a.address,
      talent: a.talent,
      clubId: a.clubId
    }));

  const filtered = clubFilter
    ? members.filter((m: any) => m.clubId === clubFilter)
    : members;

  const changeClub = () => {

    if (!targetClub) {
      message.error("Chọn CLB cần chuyển đến");
      return;
    }

    const ids = selectedRows.map(r => r.id);

    setData({
      ...data,
      applications: data.applications.map((a: any) =>
        ids.includes(a.id)
          ? { ...a, clubId: targetClub }
          : a
      )
    });

    message.success(`Đã chuyển ${ids.length} thành viên`);
    setVisible(false);
    setSelectedRows([]);
  };

  return (
    <Card title="Thành viên CLB">

      <Select
        placeholder="Lọc theo CLB"
        style={{ width: 250, marginBottom: 10 }}
        allowClear
        onChange={setClubFilter}
      >
        {data.clubs.map((c: any) => (
          <Select.Option key={c.id} value={c.id}>
            {c.name}
          </Select.Option>
        ))}
      </Select>

      {selectedRows.length > 0 && (
        <Button
          type="primary"
          style={{ marginLeft: 10 }}
          onClick={() => setVisible(true)}
        >
          Chuyển CLB ({selectedRows.length})
        </Button>
      )}

      <Table
        rowKey="id"
        dataSource={filtered}
        style={{ marginTop: 10 }}

        rowSelection={{
          onChange: (_, rows) => setSelectedRows(rows)
        }}

        columns={[
          { title: "Họ tên", align: "center", dataIndex: "name" },
          { title: "Email", align: "center", dataIndex: "email" },
          { title: "SĐT", align: "center", dataIndex: "phone" },
          { title: "Giới tính", align: "center", dataIndex: "gender" },
          { title: "Địa chỉ", align: "center", dataIndex: "address" },
          { title: "Sở trường", align: "center", dataIndex: "talent" },

          {
            title: "CLB",
            align: "center",
            render: (r) =>
              data.clubs.find((c: any) => c.id === r.clubId)?.name
          }
        ]}
      />

      <Modal
        visible={visible}
        onCancel={() => setVisible(false)}
        onOk={changeClub}
        title={`Chuyển ${selectedRows.length} thành viên`}
      >
        <Select
          placeholder="Chọn CLB mới"
          style={{ width: "100%" }}
          onChange={setTargetClub}
        >
          {data.clubs.map((c: any) => (
            <Select.Option key={c.id} value={c.id}>
              {c.name}
            </Select.Option>
          ))}
        </Select>
      </Modal>

    </Card>
  );
};

export default Member;