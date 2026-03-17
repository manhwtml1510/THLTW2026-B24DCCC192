import {
  Card,
  List,
  Button,
  Modal,
  Rate,
  Input,
  message,
  Tag
} from "antd";
import { useState } from "react";

const { TextArea } = Input;

const Review = ({ data, setData }: any) => {

  const [open,setOpen] = useState(false);
  const [selected,setSelected] = useState<any>(null);
  const [rating,setRating] = useState(5);
  const [content,setContent] = useState("");
  const [reply,setReply] = useState("");

  const getStaff = (id:number)=>data.staffs.find((s:any)=>s.id===id);
  const getService = (id:number)=>data.services.find((s:any)=>s.id===id);

  const doneBookings = data.bookings.filter((b:any)=>b.status==="done");

  const submitReview = () => {

    if(!content.trim()){
      message.error("Nhập nội dung đánh giá");
      return;
    }

    const newReview = {
      id:Date.now(),
      bookingId:selected.id,
      staffId:selected.staffId,
      rating,
      content,
      reply:""
    };

    setData({
      ...data,
      reviews:[...(data.reviews || []), newReview]
    });

    message.success("Đánh giá thành công");

    setOpen(false);
    setContent("");
    setRating(5);
  };

  const submitReply = (reviewId:number) => {

    setData({
      ...data,
      reviews:data.reviews.map((r:any)=>
        r.id===reviewId ? { ...r, reply } : r
      )
    });

    message.success("Đã phản hồi");
    setReply("");
  };

  const getAvgRating = (staffId:number) => {

    const list = (data.reviews || []).filter((r:any)=>r.staffId===staffId);

    if(list.length === 0) return 0;

    const total = list.reduce((sum:number,r:any)=>sum+r.rating,0);
    return (total / list.length).toFixed(1);
  };

  return(
    <Card title="Đánh giá dịch vụ">

      <List
        bordered
        dataSource={doneBookings}
        locale={{emptyText:"Chưa có đơn hoàn thành"}}
        renderItem={(b:any)=>{

          const staff = getStaff(b.staffId);
          const service = getService(b.serviceId);

          const reviewed = (data.reviews || []).some(
            (r:any)=>r.bookingId===b.id
          );

          return(
            <List.Item
              actions={[
                !reviewed && (
                  <Button
                    type="primary"
                    onClick={()=>{
                      setSelected(b);
                      setOpen(true);
                    }}
                  >
                    Đánh giá
                  </Button>
                )
              ]}
            >
              <div>
                <b>{b.customerName}</b><br/>
                {staff?.name} - {service?.name}<br/>
                ⭐ Trung bình NV: {getAvgRating(staff?.id)}<br/>
                <Tag color="green">Hoàn thành</Tag>
              </div>
            </List.Item>
          )
        }}
      />

      <Card title="Danh sách đánh giá" style={{marginTop:20}}>

        <List
          bordered
          dataSource={data.reviews || []}
          locale={{emptyText:"Chưa có đánh giá"}}
          renderItem={(r:any)=>{

            const staff = getStaff(r.staffId);

            return(
              <List.Item>

                <div style={{width:"100%"}}>

                  <b>{staff?.name}</b><br/>
                  <Rate disabled value={r.rating} /><br/>
                  {r.content}

                  <div style={{marginTop:10}}>

                    <b>Phản hồi:</b>

                    {r.reply ? (
                      <p>{r.reply}</p>
                    ) : (
                      <>
                        <Input
                          placeholder="Nhập phản hồi..."
                          value={reply}
                          onChange={(e)=>setReply(e.target.value)}
                        />
                        <Button
                          size="small"
                          onClick={()=>submitReply(r.id)}
                          style={{marginTop:5}}
                        >
                          Gửi
                        </Button>
                      </>
                    )}

                  </div>
                </div>

              </List.Item>
            )
          }}
        />

      </Card>
      <Modal
        title="Đánh giá"
        visible={open}
        onCancel={()=>setOpen(false)}
        onOk={submitReview}
      >
        <p>Chấm sao:</p>
        <Rate value={rating} onChange={setRating} />

        <TextArea
          rows={4}
          placeholder="Nhập đánh giá..."
          value={content}
          onChange={(e)=>setContent(e.target.value)}
          style={{marginTop:10}}
        />
      </Modal>
    </Card>
  );
};

export default Review;