import {
  Card,
  Input,
  Button,
  List,
  InputNumber,
  Row,
  Col,
  TimePicker,
  Tooltip,
  Popconfirm
} from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { useState } from "react";
import moment from "moment";

const Staff = ({ data, setData }: any) => {

  const [name,setName] = useState("");
  const [max,setMax] = useState("");
  const [workTime,setWorkTime] = useState<any>([]);
  const [editingStaff,setEditingStaff] = useState<any>(null);

  const [serviceName,setServiceName] = useState("");
  const [price,setPrice] = useState<number>(0);
  const [duration,setDuration] = useState<number>(0);
  const [editingService,setEditingService] = useState<any>(null);

  const formatCurrency = (value: number) => {
    if (!value) return "";
    return value.toLocaleString("vi-VN");
  };

  const formatDuration = (minutes: number) => {
    if (minutes < 60) return `${minutes} phút`;
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return `${h} tiếng ${m > 0 ? m + " phút" : ""}`;
  };

  const saveStaff = () => {

    if(!name || !workTime.length) return;

    const newStaff = {
      id: editingStaff?.id || Date.now(),
      name,
      maxPerDay:max,
      workTime: `${workTime[0].format("HH:mm")} - ${workTime[1].format("HH:mm")}`
    };

    if(editingStaff){
      setData({
        ...data,
        staffs:data.staffs.map((s:any)=> s.id===editingStaff.id ? newStaff : s)
      });
    }else{
      setData({
        ...data,
        staffs:[...data.staffs,newStaff]
      });
    }

    setName("");
    setMax("");
    setWorkTime([]);
    setEditingStaff(null);
  };

  const deleteStaff = (id:number) => {
    setData({
      ...data,
      staffs:data.staffs.filter((s:any)=>s.id!==id)
    });
  };

  const saveService = () => {

    if(!serviceName || !price || !duration) return;

    const newService = {
      id: editingService?.id || Date.now(),
      name:serviceName,
      price,
      duration
    };

    if(editingService){
      setData({
        ...data,
        services:data.services.map((s:any)=> s.id===editingService.id ? newService : s)
      });
    }else{
      setData({
        ...data,
        services:[...data.services,newService]
      });
    }

    setServiceName("");
    setPrice(0);
    setDuration(0);
    setEditingService(null);
  };

  const deleteService = (id:number) => {
    setData({
      ...data,
      services:data.services.filter((s:any)=>s.id!==id)
    });
  };

  return(
    <Row gutter={20}>

      <Col span={12}>
        <Card title="Nhân viên">

          <Input
            placeholder="Nhập tên nhân viên"
            value={name}
            onChange={e=>setName(e.target.value)}
            style={{marginBottom:10}}
          />

          <div style={{marginBottom:10}}>
            <b>Số khách tối đa/ngày:</b>
            <InputNumber
              style={{marginLeft:10}}
              value={max}
              onChange={(v)=>setMax("" + v)}
            />
          </div>

          <div style={{marginBottom:10}}>
            <b>Từ:</b>
            <TimePicker
              format="HH:mm"
              value={workTime[0]}
              onChange={(v)=>setWorkTime([v, workTime[1]])}
              style={{margin: "0 10px"}}
            />
            <b>Đến:</b>
            <TimePicker
              format="HH:mm"
              value={workTime[1]}
              onChange={(v)=>setWorkTime([workTime[0], v])}
              style={{marginLeft:10}}
            />
          </div>

          <Button type="primary" onClick={saveStaff} block>
            {editingStaff ? "Cập nhật" : "Thêm nhân viên"}
          </Button>

          <List
            style={{marginTop:20}}
            bordered
            pagination={{ pageSize:10 }}
            dataSource={data.staffs}
            renderItem={(item:any)=>(
              <List.Item
                actions={[
                  <Tooltip title="Sửa">
                    <Button
                      icon={<EditOutlined />}
                      onClick={()=> {
                        setEditingStaff(item);
                        setName(item.name);
                        setMax(item.maxPerDay);
                        const time = item.workTime.split(" - ");
                        setWorkTime([
                          moment(time[0],"HH:mm"),
                          moment(time[1],"HH:mm")
                        ]);
                      }}
                    />
                  </Tooltip>,
                  <Popconfirm
                    title="Xóa nhân viên?"
                    onConfirm={()=>deleteStaff(item.id)}
                  >
                    <Tooltip title="Xóa">
                      <Button danger icon={<DeleteOutlined />} />
                    </Tooltip>
                  </Popconfirm>
                ]}
              >
                <div>
                  <b>{item.name}</b><br/>
                  Tối đa: {item.maxPerDay} khách<br/>
                  Giờ làm: {item.workTime}
                </div>
              </List.Item>
            )}
          />

        </Card>
      </Col>

      <Col span={12}>
        <Card title="Dịch vụ">

          <Input
            placeholder="Tên dịch vụ"
            value={serviceName}
            onChange={e=>setServiceName(e.target.value)}
            style={{marginBottom:10}}
          />

          <InputNumber
            style={{width:"100%", marginBottom:10}}
            placeholder="Giá (VNĐ)"
            value={price}
            formatter={(value)=>`${formatCurrency(Number(value))}`}
            parser={(value)=>Number(value?.replace(/\D/g,""))}
            onChange={(v)=>setPrice(Number(v))}
          />

          <InputNumber
            style={{width:"100%", marginBottom:10}}
            placeholder="Thời gian (phút)"
            value={duration}
            onChange={(v)=>setDuration(Number(v))}
          />

          <Button type="primary" onClick={saveService} block>
            {editingService ? "Cập nhật" : "Thêm dịch vụ"}
          </Button>

          <List
            style={{marginTop:20}}
            bordered
            pagination={{ pageSize:10 }}
            dataSource={data.services}
            renderItem={(item:any)=>(
              <List.Item
                actions={[
                  <Tooltip title="Sửa">
                    <Button
                      icon={<EditOutlined />}
                      onClick={()=> {
                        setEditingService(item);
                        setServiceName(item.name);
                        setPrice(item.price);
                        setDuration(item.duration);
                      }}
                    />
                  </Tooltip>,
                  <Popconfirm
                    title="Xóa dịch vụ?"
                    onConfirm={()=>deleteService(item.id)}
                  >
                    <Tooltip title="Xóa">
                      <Button danger icon={<DeleteOutlined />} />
                    </Tooltip>
                  </Popconfirm>
                ]}
              >
                <div>
                  <b>{item.name}</b><br/>
                  Giá: {formatCurrency(item.price)} VNĐ<br/>
                  Thời gian: {formatDuration(item.duration)}
                </div>
              </List.Item>
            )}
          />

        </Card>
      </Col>

    </Row>
  );
};

export default Staff;