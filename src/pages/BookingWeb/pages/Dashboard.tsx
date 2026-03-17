import {
  Card,
  Row,
  Col,
  Statistic,
  Button,
  Modal,
  List,
  Tag,
  Tooltip,
  message
} from "antd";
import { EyeOutlined, EditOutlined } from "@ant-design/icons";
import { useState } from "react";

const Dashboard = ({ data, setData }: any) => {

  const [openPending,setOpenPending] = useState(false);
  const [openConfirmed,setOpenConfirmed] = useState(false);
  const [openDone,setOpenDone] = useState(false);
  const [openDetail,setOpenDetail] = useState(false);
  const [selected,setSelected] = useState<any>(null);

  const total = data.bookings.length;

  const pending = data.bookings.filter((b:any)=>b.status==="pending");
  const confirmed = data.bookings.filter((b:any)=>b.status==="confirmed");
  const done = data.bookings.filter((b:any)=>b.status==="done");

  const getService = (id:number) => data.services.find((s:any)=>s.id===id);
  const getStaff = (id:number) => data.staffs.find((s:any)=>s.id===id);

  const updateStatus = (id:number, status:string) => {
    setData({
      ...data,
      bookings:data.bookings.map((b:any)=>
        b.id===id ? { ...b, status } : b
      )
    });
    message.success("Cập nhật thành công");
  };

  const getStatusTag = (status:string) => {
    switch(status){
      case "pending": return <Tag color="orange">Chờ duyệt</Tag>;
      case "confirmed": return <Tag color="blue">Xác nhận</Tag>;
      case "done": return <Tag color="green">Hoàn thành</Tag>;
      case "cancel": return <Tag color="red">Hủy</Tag>;
      default: return status;
    }
  };

  const getReview = (bookingId:number) => {
    return (data.reviews || []).find((r:any)=>r.bookingId===bookingId);
  };

  const serviceRevenue: any = {};
  const staffRevenue: any = {};

  data.bookings
    .filter((b:any)=>b.status==="done")
    .forEach((b:any)=>{

      const service = getService(b.serviceId);
      const staff = getStaff(b.staffId);
      const price = Number(service?.price || 0);

      if(service){
        if(!serviceRevenue[service.name]) serviceRevenue[service.name] = 0;
        serviceRevenue[service.name] += price;
      }

      if(staff){
        if(!staffRevenue[staff.name]) staffRevenue[staff.name] = 0;
        staffRevenue[staff.name] += price;
      }
    });

  return(
    <div>

      <Row gutter={16}>

        <Col span={6}>
          <Card><Statistic title="Tổng đơn" value={total} /></Card>
        </Col>

        <Col span={6}>
          <Card>
            <Statistic title="Chờ duyệt" value={pending.length} />
            <Button type="primary" onClick={()=>setOpenPending(true)}>
              Xem chi tiết
            </Button>
          </Card>
        </Col>

        <Col span={6}>
          <Card>
            <Statistic title="Đã xác nhận" value={confirmed.length} />
            <Button type="primary" onClick={()=>setOpenConfirmed(true)}>
              Xem chi tiết
            </Button>
          </Card>
        </Col>

        <Col span={6}>
          <Card>
            <Statistic title="Hoàn thành" value={done.length} />
            <Button type="primary" onClick={()=>setOpenDone(true)}>
              Xem chi tiết
            </Button>
          </Card>
        </Col>

      </Row>

      <Modal visible={openPending} onCancel={()=>setOpenPending(false)} footer={null} title="Chờ duyệt">
        <List
          dataSource={pending}
          renderItem={(b:any)=>(
            <List.Item
              actions={[
                <Button type = "primary" onClick={()=>updateStatus(b.id,"confirmed")}>Xác nhận</Button>,
                <Button danger onClick={()=>updateStatus(b.id,"cancel")}>Hủy</Button>
              ]}
            >
              {b.customerName}
            </List.Item>
          )}
        />
      </Modal>

      <Modal visible={openConfirmed} onCancel={()=>setOpenConfirmed(false)} footer={null} title="Đã xác nhận">
        <List
          dataSource={confirmed}
          renderItem={(b:any)=>(
            <List.Item
              actions={[
                <Button type="primary" onClick={()=>updateStatus(b.id,"done")}>
                  Hoàn thành
                </Button>,
                <Button danger onClick={()=>updateStatus(b.id,"cancel")}>
                  Hủy
                </Button>
              ]}
            >
              {b.customerName}
            </List.Item>
          )}
        />
      </Modal>

      <Modal visible={openDone} onCancel={()=>setOpenDone(false)} footer={null} title="Đã hoàn thành">
        <List
          dataSource={done}
          renderItem={(b:any)=>{

            const review = getReview(b.id);

            return(
              <List.Item
                actions={[
                  <Tooltip title="Xem đánh giá">
                    <Button
                      icon={<EditOutlined />}
                      onClick={()=>{
                        setSelected({ booking:b, review });
                        setOpenDetail(true);
                      }}
                    />
                  </Tooltip>
                ]}
              >
                {b.customerName}
              </List.Item>
            )
          }}
        />
      </Modal>

      <Modal visible={openDetail} onCancel={()=>setOpenDetail(false)} footer={null} title="Đánh giá">

        {selected && (
          <div>
            {selected.review ? (
              <>
                <p><b>Số sao:</b> {selected.review.rating}</p>
                <p><b>Nội dung:</b> {selected.review.content}</p>
                <p><b>Phản hồi:</b> {selected.review.reply || "Chưa phản hồi"}</p>
              </>
            ) : (
              <p>Chưa có đánh giá nào</p>
            )}
          </div>
        )}

      </Modal>

      <Row gutter={16} style={{marginTop:20}}>

        <Col span={12}>
          <Card title="Doanh thu theo dịch vụ">
            {Object.keys(serviceRevenue).map(key=>(
              <p key={key}>
              {key}: {serviceRevenue[key].toLocaleString("vi-VN")} VNĐ</p>
            ))}
          </Card>
        </Col>

        <Col span={12}>
          <Card title="Doanh thu theo nhân viên">
            {Object.keys(staffRevenue).map(key=>(
              <p key={key}>
              {key}: {staffRevenue[key].toLocaleString("vi-VN")} VNĐ</p>
            ))}
          </Card>
        </Col>

      </Row>

    </div>
  );
};

export default Dashboard;