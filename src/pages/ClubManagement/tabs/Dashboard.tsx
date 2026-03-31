import { Card, Row, Col, Statistic } from "antd";
import { Column } from "@ant-design/plots";

const Dashboard = ({ data }: any) => {

  const totalClubs = data.clubs.length;
  const totalApps = data.applications.length;

  const pending = data.applications.filter((a:any)=>a.status==="pending").length;
  const approved = data.applications.filter((a:any)=>a.status==="approved").length;
  const rejected = data.applications.filter((a:any)=>a.status==="rejected").length;

  const chartData: any[] = [];

  data.clubs.forEach((club:any)=>{

    const apps = data.applications.filter((a:any)=>a.clubId===club.id);

    const p = apps.filter((a:any)=>a.status==="pending").length;
    const a = apps.filter((a:any)=>a.status==="approved").length;
    const r = apps.filter((a:any)=>a.status==="rejected").length;

    chartData.push(
      { club: club.name, type: "Pending", value: p },
      { club: club.name, type: "Approved", value: a },
      { club: club.name, type: "Rejected", value: r }
    );
  });

  // ===== CONFIG CHART =====
  const config = {
    data: chartData,
    isGroup: true,
    xField: "club",
    yField: "value",
    seriesField: "type",
    columnStyle: {
      radius: [4, 4, 0, 0]
    }
  };

  return (
    <div>

      {/* ===== THỐNG KÊ ===== */}
      <Row gutter={16}>

        <Col span={6}>
          <Card>
            <Statistic title="Số CLB" value={totalClubs} />
          </Card>
        </Col>

        <Col span={6}>
          <Card>
            <Statistic title="Tổng đơn" value={totalApps} />
          </Card>
        </Col>

        <Col span={6}>
          <Card>
            <Statistic title="Pending" value={pending} />
          </Card>
        </Col>

        <Col span={6}>
          <Card>
            <Statistic title="Approved" value={approved} />
          </Card>
        </Col>

      </Row>

      <Row gutter={16} style={{ marginTop: 16 }}>

        <Col span={6}>
          <Card>
            <Statistic title="Rejected" value={rejected} />
          </Card>
        </Col>

      </Row>

      {/* ===== CHART ===== */}
      <Card title="Thống kê đơn theo CLB" style={{ marginTop: 20 }}>
        <Column {...config} />
      </Card>

    </div>
  );
};

export default Dashboard;