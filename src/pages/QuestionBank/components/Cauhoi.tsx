import { Card, Input, Select, Button, List, message, Tooltip, Popconfirm } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { useState } from "react";

interface Props {
  data: any;
  setData: React.Dispatch<React.SetStateAction<any>>;
}

const difficulties = ["Dễ","Trung bình","Khó","Rất khó"];

const Cauhoi: React.FC<Props> = ({ data, setData }) => {

  const [subjectId,setSubjectId] = useState<string>();
  const [blockId,setBlockId] = useState<string>();
  const [difficulty,setDifficulty] = useState<string>();
  const [content,setContent] = useState("");

  const [editingId,setEditingId] = useState<string | null>(null);

  const saveQuestion = () => {

    if(!subjectId){
      message.error("Vui lòng chọn môn học");
      return;
    }

    if(!difficulty){
      message.error("Vui lòng chọn độ khó");
      return;
    }

    if(!content.trim()){
      message.error("Vui lòng nhập nội dung câu hỏi");
      return;
    }

    if(editingId){

      const updated = data.questions.map((q:any)=>
        q.id === editingId
          ? { ...q, subjectId, blockId, difficulty, content }
          : q
      );

      setData({
        ...data,
        questions: updated
      });

      message.success("Cập nhật câu hỏi thành công");

      setEditingId(null);

    }else{

      const newQuestion = {
        id:Date.now().toString(),
        subjectId,
        blockId,
        difficulty,
        content
      };

      setData({
        ...data,
        questions:[...data.questions,newQuestion]
      });

      message.success("Thêm câu hỏi thành công");

    }

    setContent("");
  };

  const editQuestion = (q:any) => {

    setEditingId(q.id);
    setSubjectId(q.subjectId);
    setBlockId(q.blockId);
    setDifficulty(q.difficulty);
    setContent(q.content);

  };

  const deleteQuestion = (id:string) => {

    const newList = data.questions.filter((q:any)=>q.id !== id);

    setData({
      ...data,
      questions:newList
    });

    message.success("Đã xóa câu hỏi");

  };

  const totalQuestions = data.questions.length;

  const easyCount = data.questions.filter((q:any)=>q.difficulty==="Dễ").length;

  const mediumCount = data.questions.filter((q:any)=>q.difficulty==="Trung bình").length;

  const hardCount = data.questions.filter((q:any)=>q.difficulty==="Khó").length;

  const veryHardCount = data.questions.filter((q:any)=>q.difficulty==="Rất khó").length;

  return(
    <Card title="Quản lý câu hỏi">

      <Select
        placeholder="Chọn môn học"
        style={{width:"100%", marginBottom:10}}
        value={subjectId}
        onChange={setSubjectId}
      >
        {data.subjects.map((s: any) =>
          <Select.Option key={s.id} value={s.id}>
            {s.name}
          </Select.Option>
        )}
      </Select>

      <Select
        placeholder="Chọn khối kiến thức"
        style={{width:"100%", marginBottom:10}}
        value={blockId}
        onChange={setBlockId}
      >
        {data.knowledgeBlocks.map((b: any) =>
          <Select.Option key={b.id} value={b.id}>
            {b.name}
          </Select.Option>
        )}
      </Select>

      <Select
        placeholder="Chọn độ khó"
        style={{width:"100%", marginBottom:10}}
        value={difficulty}
        onChange={setDifficulty}
      >
        {difficulties.map(d=>
          <Select.Option key={d}>{d}</Select.Option>
        )}
      </Select>

      <Input.TextArea
        placeholder="Nhập nội dung câu hỏi"
        value={content}
        style={{marginBottom:10}}
        onChange={(e)=>setContent(e.target.value)}
      />

      <Button type="primary" onClick={saveQuestion} block>
        {editingId ? "Cập nhật câu hỏi" : "Thêm câu hỏi"}
      </Button>

      <div style={{marginTop:20, marginBottom:10}}>
        <b>Tổng số câu hỏi:</b> {totalQuestions}
        <br/>
        <b>Dễ:</b> {easyCount} | 
        <b> Trung bình:</b> {mediumCount} | 
        <b> Khó:</b> {hardCount} | 
        <b> Rất khó:</b> {veryHardCount}
      </div>

      <List
        bordered
        dataSource={data.questions}
        locale={{ emptyText:"Chưa có câu hỏi"}}
        renderItem={(item: any)=>{

          const subject = data.subjects.find(
            (s: any)=> s.id === item.subjectId
          );

          return(
            <List.Item

              actions={[

                <Tooltip title="Sửa câu hỏi">
                  <Button
                    icon={<EditOutlined />}
                    onClick={()=>editQuestion(item)}
                  />
                </Tooltip>,

                <Popconfirm
                  title="Bạn có chắc muốn xóa câu hỏi?"
                  onConfirm={()=>deleteQuestion(item.id)}
                >
                  <Tooltip title="Xóa câu hỏi">
                    <Button danger icon={<DeleteOutlined />} />
                  </Tooltip>
                </Popconfirm>

              ]}

            >
              {subject?.name || "Không rõ môn"} - {item.content} ({item.difficulty})

            </List.Item>
          )
        }}
      />

    </Card>
  )
}

export default Cauhoi;