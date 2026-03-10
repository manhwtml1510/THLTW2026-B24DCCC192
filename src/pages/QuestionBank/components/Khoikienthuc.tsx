import { Card, Select, Button, List, Tooltip, Popconfirm, message } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { useState } from "react";

interface Props {
  data: any;
  setData: React.Dispatch<React.SetStateAction<any>>;
}

const defaultBlocks = [
  "Tổng quan",
  "Cơ bản",
  "Chuyên sâu",
  "Ứng dụng",
  "Thực hành"
];

const Khoikienthuc: React.FC<Props> = ({ data, setData }) => {

  const [name, setName] = useState<string | undefined>();
  const [editingId, setEditingId] = useState<string | null>(null);

  const saveBlock = () => {

    if (!name) {
      message.error("Vui lòng nhập tên khối kiến thức");
      return;
    }

    const normalized = name.trim();

    if (!normalized) {
      message.error("Tên khối kiến thức không hợp lệ");
      return;
    }

    if (editingId) {

      const updated = data.knowledgeBlocks.map((b: any) =>
        b.id === editingId
          ? { ...b, name: normalized }
          : b
      );

      setData({
        ...data,
        knowledgeBlocks: updated
      });

      message.success("Cập nhật khối kiến thức thành công");

      setEditingId(null);

    } else {

      const existed = data.knowledgeBlocks.some(
        (b: any) => b.name.toLowerCase() === normalized.toLowerCase()
      );

      if (existed) {
        message.warning("Khối kiến thức đã tồn tại");
        return;
      }

      const newBlock = {
        id: Date.now().toString(),
        name: normalized
      };

      setData({
        ...data,
        knowledgeBlocks: [...data.knowledgeBlocks, newBlock]
      });

      message.success("Thêm khối kiến thức thành công");

    }

    setName(undefined);

  };

  const editBlock = (block: any) => {

    setName(block.name);
    setEditingId(block.id);

  };

  const deleteBlock = (id: string) => {

    const newBlocks = data.knowledgeBlocks.filter(
      (b: any) => b.id !== id
    );

    setData({
      ...data,
      knowledgeBlocks: newBlocks
    });

    message.success("Đã xóa khối kiến thức");

  };

  return (
    <Card title="Danh mục khối kiến thức">

      <Select
        mode="tags"
        allowClear
        placeholder="Chọn hoặc nhập khối kiến thức"
        style={{ width: "100%" }}
        value={name ? [name] : []}
        onChange={(values) => {

          if (values.length > 0) {
            setName(values[values.length - 1]);
          } else {
            setName(undefined);
          }

        }}
      >
        {defaultBlocks.map((item) => (
          <Select.Option key={item} value={item}>
            {item}
          </Select.Option>
        ))}
      </Select>

      <Button
        type="primary"
        onClick={saveBlock}
        style={{ marginTop: 10 }}
        block
      >
        {editingId ? "Cập nhật khối kiến thức" : "Thêm khối kiến thức"}
      </Button>

      <List
        style={{ marginTop: 20 }}
        bordered
        dataSource={data.knowledgeBlocks}
        locale={{ emptyText: "Chưa có khối kiến thức" }}
        renderItem={(item: any) => (

          <List.Item

            actions={[

              <Tooltip title="Sửa khối kiến thức">
                <Button
                  icon={<EditOutlined />}
                  onClick={() => editBlock(item)}
                />
              </Tooltip>,

              <Popconfirm
                title="Bạn có chắc muốn xóa khối kiến thức?"
                onConfirm={() => deleteBlock(item.id)}
              >
                <Tooltip title="Xóa khối kiến thức">
                  <Button
                    danger
                    icon={<DeleteOutlined />}
                  />
                </Tooltip>
              </Popconfirm>

            ]}

          >

            {item.name}

          </List.Item>

        )}
      />

    </Card>
  );
};

export default Khoikienthuc;