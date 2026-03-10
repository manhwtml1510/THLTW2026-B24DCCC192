import { Card, Input, Button, List, InputNumber, Tooltip, Popconfirm, message } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { useState } from "react";

interface Props {
  data: any;
  setData: React.Dispatch<React.SetStateAction<any>>;
}

const Monhoc: React.FC<Props> = ({ data, setData }) => {

  const [code,setCode] = useState("");
  const [name,setName] = useState("");
  const [credits,setCredits] = useState<number>(3);
  const [editingId,setEditingId] = useState<string | null>(null);

  const saveSubject = () => {

    if(!code || !name){
      message.error("Vui lòng nhập đầy đủ thông tin");
      return;
    }

    if(editingId){

      const updated = data.subjects.map((s:any)=>
        s.id === editingId
          ? { ...s, code, name, credits }
          : s
      );

      setData({
        ...data,
        subjects: updated
      });

      message.success("Cập nhật môn học thành công");

      setEditingId(null);

    }else{

      const newSubject = {
        id:Date.now().toString(),
        code,
        name,
        credits
      };

      setData({
        ...data,
        subjects:[...data.subjects,newSubject]
      });

      message.success("Thêm môn học thành công");

    }

    setCode("");
    setName("");
    setCredits(3);

  };

  const editSubject = (subject:any) => {

    setEditingId(subject.id);
    setCode(subject.code);
    setName(subject.name);
    setCredits(subject.credits);

  };

  const deleteSubject = (id:string) => {

    const newList = data.subjects.filter((s:any)=>s.id !== id);

    setData({
      ...data,
      subjects:newList
    });

    message.success("Đã xóa môn học");

  };

  const totalCredits = data.subjects.reduce(
    (sum:number, s:any)=> sum + Number(s.credits || 0),
    0
  );

  return(
    <Card title="Danh mục môn học">

      <Input
        placeholder="Mã môn"
        value={code}
        onChange={(e)=>setCode(e.target.value)}
        style={{marginBottom:10}}
      />

      <Input
        placeholder="Tên môn"
        value={name}
        onChange={(e)=>setName(e.target.value)}
        style={{marginBottom:10}}
      />

      <div style={{marginBottom:10}}>
        <b>Nhập tín chỉ:</b>
        <InputNumber
          style={{marginLeft:10}}
          value={credits}
          onChange={(v)=>setCredits(Number(v ?? 0))}
        />
      </div>

      <Button type="primary" onClick={saveSubject} block>
        {editingId ? "Cập nhật môn học" : "Thêm môn học"}
      </Button>

      <div style={{marginTop:20, marginBottom:10}}>
        <b>Tổng số tín chỉ:</b> {totalCredits}
      </div>

      <List
        bordered
        dataSource={data.subjects}
        locale={{ emptyText:"Chưa có môn học"}}
        renderItem={(item: any)=>(
          <List.Item
            actions={[

              <Tooltip title="Sửa môn học">
                <Button
                  icon={<EditOutlined />}
                  onClick={()=>editSubject(item)}
                />
              </Tooltip>,

              <Popconfirm
                title="Bạn có chắc muốn xóa môn học?"
                onConfirm={()=>deleteSubject(item.id)}
              >
                <Tooltip title="Xóa môn học">
                  <Button danger icon={<DeleteOutlined />} />
                </Tooltip>
              </Popconfirm>

            ]}
          >

            {item.code} - {item.name} ({item.credits} tín chỉ)

          </List.Item>
        )}
      />

    </Card>
  )
}

export default Monhoc;