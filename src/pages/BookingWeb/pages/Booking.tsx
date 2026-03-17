import {
  Card,
  Input,
  Select,
  DatePicker,
  Button,
  List,
  message,
  Tag,
  Tooltip
} from "antd";
import { EditOutlined } from "@ant-design/icons";
import { useState } from "react";
import moment from "moment";

const Booking = ({ data, setData }: any) => {

  const [staffId,setStaffId] = useState<number>();
  const [customerName,setCustomerName] = useState<string>("");
  const [serviceId,setServiceId] = useState<number>();
  const [datetime,setDatetime] = useState<any>();
  const [editingId,setEditingId] = useState<number | null>(null);

  const getBookingsByDay = (staffId:number, date:string) => {
    return data.bookings.filter(
      (b:any)=> b.staffId===staffId && b.date.startsWith(date)
    );
  };

  const isStaffFull = (staff:any, date:string) => {
    const count = getBookingsByDay(staff.id, date).length;
    return count >= staff.maxPerDay;
  };

  const isConflict = (staffId:number, datetime:string) => {
    return data.bookings.some(
      (b:any)=> b.staffId===staffId && b.date === datetime && b.id !== editingId
    );
  };

  const isOutsideWorkingTime = (staff:any, datetime:any) => {
    const [start, end] = staff.workTime.split(" - ");
    const startTime = moment(start, "HH:mm");
    const endTime = moment(end, "HH:mm");
    const selected = moment(datetime.format("HH:mm"), "HH:mm");
    return selected.isBefore(startTime) || selected.isAfter(endTime);
  };

  const getDisabledTime = () => {

    if(!staffId) return {};

    const staff = data.staffs.find((s:any)=>s.id===staffId);
    if(!staff) return {};

    const [start, end] = staff.workTime.split(" - ");

    const startHour = parseInt(start.split(":")[0]);
    const startMinute = parseInt(start.split(":")[1]);

    const endHour = parseInt(end.split(":")[0]);
    const endMinute = parseInt(end.split(":")[1]);

    return {
      disabledHours: () => {
        const hours = [];
        for(let i=0;i<24;i++){
          if(i < startHour || i > endHour){
            hours.push(i);
          }
        }
        return hours;
      },

      disabledMinutes: (selectedHour:number) => {

        if(selectedHour === startHour){
          return Array.from({length: startMinute}, (_,i)=>i);
        }

        if(selectedHour === endHour){
          return Array.from({length: 60-endMinute-1}, (_,i)=>i+endMinute+1);
        }

        return [];
      }
    };
  };

  const saveBooking = () => {

    if(!customerName.trim() || !staffId || !serviceId || !datetime){
      message.error("Vui lòng nhập đầy đủ thông tin");
      return;
    }

    const staff = data.staffs.find((s:any)=>s.id===staffId);
    if(!staff){
      message.error("Không tìm thấy nhân viên");
      return;
    }

    const dateStr = datetime.format("YYYY-MM-DD");
    const fullTime = datetime.format("YYYY-MM-DD HH:mm");

    if(isStaffFull(staff, dateStr)){
      message.error("Nhân viên đã đạt giới hạn khách trong ngày");
      return;
    }

    if(isConflict(staffId, fullTime)){
      message.error("Trùng lịch!");
      return;
    }

    if(isOutsideWorkingTime(staff, datetime)){
      message.error(`Chỉ được đặt trong giờ làm: ${staff.workTime}`);
      return;
    }

    if(editingId){
      setData({
        ...data,
        bookings:data.bookings.map((b:any)=>
          b.id===editingId
            ? { ...b, customerName, staffId, serviceId, date:fullTime }
            : b
        )
      });
      message.success("Cập nhật lịch thành công");
    }else{
      const newBooking = {
        id:Date.now(),
        customerName,
        staffId,
        serviceId,
        date:fullTime,
        status:"pending"
      };

      setData({
        ...data,
        bookings:[...data.bookings,newBooking]
      });

      message.success("Đặt lịch thành công");
    }

    setEditingId(null);
    setStaffId(undefined);
    setServiceId(undefined);
    setDatetime(null);
    setCustomerName("");
  };

  const editBooking = (b:any) => {

    if(b.status !== "pending"){
      message.warning("Đơn đã được xác nhận thì không thể sửa");
      return;
    }

    setEditingId(b.id);
    setStaffId(b.staffId);
    setServiceId(b.serviceId);
    setDatetime(moment(b.date, "YYYY-MM-DD HH:mm"));
    setCustomerName(b.customerName);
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

  return(
    <Card title="Quản lý lịch hẹn">

      <Input
        placeholder="Tên khách hàng"
        value={customerName}
        onChange={e=>setCustomerName(e.target.value)}
        style={{width:"100%", marginBottom:10}}
      />

      <Select
        placeholder="Chọn nhân viên"
        style={{width:"100%", marginBottom:10}}
        value={staffId}
        onChange={setStaffId}
      >
        {data.staffs.map((s:any)=>{

          const today = moment().format("YYYY-MM-DD");
          const full = isStaffFull(s, today);

          return(
            <Select.Option key={s.id} value={s.id} disabled={full}>
              {s.name} {full ? "(Đã full)" : ""}
            </Select.Option>
          )
        })}
      </Select>

      <Select
        placeholder="Chọn dịch vụ"
        style={{width:"100%", marginBottom:10}}
        value={serviceId}
        onChange={setServiceId}
      >
        {data.services.map((s:any)=>(
          <Select.Option key={s.id} value={s.id}>
            {s.name}
          </Select.Option>
        ))}
      </Select>

      <DatePicker
        showTime={{
          format:"HH:mm",
          ...getDisabledTime()
        }}
        format="YYYY-MM-DD HH:mm"
        style={{width:"100%", marginBottom:10}}
        value={datetime}
        onChange={setDatetime}
      />

      <Button type="primary" onClick={saveBooking} block>
        {editingId ? "Cập nhật lịch" : "Đặt lịch"}
      </Button>

      <List
        style={{marginTop:20}}
        bordered
        dataSource={data.bookings}
        renderItem={(b:any)=>{

          const staff = data.staffs.find((s:any)=>s.id===b.staffId);
          const service = data.services.find((s:any)=>s.id===b.serviceId);

          return(
            <List.Item
              actions={[
                <Tooltip title="Sửa">
                  <Button
                    icon={<EditOutlined />}
                    onClick={()=>editBooking(b)}
                  />
                </Tooltip>
              ]}
            >
              <div>
                <b>{b.customerName}</b><br/>
                <b>{staff?.name}</b> - {service?.name}<br/>
                {b.date}<br/>
                {getStatusTag(b.status)}
              </div>
            </List.Item>
          )
        }}
      />

    </Card>
  );
};

export default Booking;