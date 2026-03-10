import { Card, Select, InputNumber, Button, List, message, Tooltip, Modal } from "antd";
import { EyeOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { useState } from "react";

interface Props {
  data: any;
  setData: React.Dispatch<React.SetStateAction<any>>;
}

const Dethi: React.FC<Props> = ({ data, setData }) => {

  const [subjectId,setSubjectId] = useState<string>();

  const [easy,setEasy] = useState(0);
  const [medium,setMedium] = useState(0);
  const [hard,setHard] = useState(0);
  const [veryHard,setVeryHard] = useState(0);

  const [viewModal,setViewModal] = useState(false);
  const [selectedExam,setSelectedExam] = useState<any>(null);

  const randomPick = (arr: any[],n: number) =>
    arr.sort(()=>0.5-Math.random()).slice(0,n);

  // ===== LẤY CÂU HỎI THEO MÔN =====

  const subjectQuestions = subjectId
    ? data.questions.filter((q:any)=>q.subjectId===subjectId)
    : [];

  const easyQ = subjectQuestions.filter((q:any)=>q.difficulty==="Dễ");
  const mediumQ = subjectQuestions.filter((q:any)=>q.difficulty==="Trung bình");
  const hardQ = subjectQuestions.filter((q:any)=>q.difficulty==="Khó");
  const veryHardQ = subjectQuestions.filter((q:any)=>q.difficulty==="Rất khó");

  // ===== TẠO ĐỀ =====

  const generateExam = () => {

    if(!subjectId){
      message.error("Vui lòng chọn môn học");
      return;
    }

    if(
      easyQ.length < easy ||
      mediumQ.length < medium ||
      hardQ.length < hard ||
      veryHardQ.length < veryHard
    ){
      message.error("Không đủ câu hỏi để tạo đề. Vui lòng giảm số câu hoặc thêm câu hỏi.");
      return;
    }

    const examQuestions = [
      ...randomPick(easyQ,easy),
      ...randomPick(mediumQ,medium),
      ...randomPick(hardQ,hard),
      ...randomPick(veryHardQ,veryHard)
    ];

    const newExam = {
      id:Date.now().toString(),
      subjectId,
      questions:examQuestions
    };

    setData({
      ...data,
      exams:[...data.exams,newExam]
    });

    message.success("Tạo đề thi thành công");

  };

  // ===== XÓA =====

  const deleteExam = (id:string) => {

    const newExams = data.exams.filter((e:any)=>e.id!==id);

    setData({
      ...data,
      exams:newExams
    });

    message.success("Đã xóa đề thi");

  };

  // ===== XEM =====

  const viewExam = (exam:any) => {

    setSelectedExam(exam);

    setViewModal(true);

  };

  // ===== SỬA =====

  const editExam = (exam:any) => {

    setSubjectId(exam.subjectId);

    const easyCount = exam.questions.filter((q:any)=>q.difficulty==="Dễ").length;
    const mediumCount = exam.questions.filter((q:any)=>q.difficulty==="Trung bình").length;
    const hardCount = exam.questions.filter((q:any)=>q.difficulty==="Khó").length;
    const veryHardCount = exam.questions.filter((q:any)=>q.difficulty==="Rất khó").length;

    setEasy(easyCount);
    setMedium(mediumCount);
    setHard(hardCount);
    setVeryHard(veryHardCount);

    message.info("Bạn đang chỉnh sửa đề thi. Hãy tạo lại đề.");

  };

  return(

    <Card title="Tạo đề thi">

      <Select
        placeholder="Chọn môn học"
        style={{width:"100%", marginBottom:10}}
        value={subjectId}
        onChange={setSubjectId}
      >
        {data.subjects.map((s: any) => (
          <Select.Option key={s.id} value={s.id}>
            {s.name}
          </Select.Option>
        ))}
      </Select>

      <InputNumber
        style={{width:"100%", marginBottom:10}}
        placeholder="Số câu dễ"
        value={easy}
        onChange={(v)=>setEasy(Number(v ?? 0))}
      />

      <InputNumber
        style={{width:"100%", marginBottom:10}}
        placeholder="Số câu trung bình"
        value={medium}
        onChange={(v)=>setMedium(Number(v ?? 0))}
      />

      <InputNumber
        style={{width:"100%", marginBottom:10}}
        placeholder="Số câu khó"
        value={hard}
        onChange={(v)=>setHard(Number(v ?? 0))}
      />

      <InputNumber
        style={{width:"100%", marginBottom:10}}
        placeholder="Số câu rất khó"
        value={veryHard}
        onChange={(v)=>setVeryHard(Number(v ?? 0))}
      />

      <Button type="primary" onClick={generateExam} block>
        Tạo đề thi
      </Button>

      {/* THỐNG KÊ */}

      <div style={{marginTop:20}}>

        <b>Số câu hỏi hiện có:</b>

        <br/>

        Dễ: {easyQ.length} |
        Trung bình: {mediumQ.length} |
        Khó: {hardQ.length} |
        Rất khó: {veryHardQ.length}

      </div>

      <List
        style={{marginTop:20}}
        bordered
        dataSource={data.exams}
        locale={{ emptyText:"Chưa có đề thi"}}
        renderItem={(exam:any)=>(

          <List.Item
            actions={[

              <Tooltip title="Xem đề thi">
                <Button
                  icon={<EyeOutlined />}
                  onClick={()=>viewExam(exam)}
                />
              </Tooltip>,

              <Tooltip title="Sửa đề thi">
                <Button
                  icon={<EditOutlined />}
                  onClick={()=>editExam(exam)}
                />
              </Tooltip>,

              <Tooltip title="Xóa đề thi">
                <Button
                  danger
                  icon={<DeleteOutlined />}
                  onClick={()=>deleteExam(exam.id)}
                />
              </Tooltip>

            ]}
          >

            Đề thi ({exam.questions.length} câu)

          </List.Item>

        )}
      />

      <Modal
        title="Chi tiết đề thi"
        visible={viewModal}
        footer={null}
        onCancel={()=>setViewModal(false)}
      >

        {selectedExam?.questions.map((q:any,index:number)=>(
          <p key={index}>
            {index+1}. {q.content} ({q.difficulty})
          </p>
        ))}

      </Modal>

    </Card>

  )

}

export default Dethi;