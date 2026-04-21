import {
  ProTable,
  ModalForm,
  ProFormText,
  ProColumns,
} from "@ant-design/pro-components";
import { Button, Popconfirm, message } from "antd";
import { useState } from "react";
import {
  getTags,
  addTag,
  deleteTag,
  saveTags,
  Tag as TagType,
} from "../services/tagService";
import { getPosts, savePosts } from "../services/postService";

export default () => {
  const [data, setData] = useState<TagType[]>(getTags());
  const [editing, setEditing] = useState<TagType | null>(null);
  const [open, setOpen] = useState(false);

  const reload = () => setData(getTags());

  const countPosts = (tagName: string) => {
    const posts = getPosts();
    return posts.filter((p) => p.tags.includes(tagName)).length;
  };

  const columns: ProColumns<TagType>[] = [
    {
      title: "Tên tag",
      dataIndex: "name",
    },
    {
      title: "Số bài viết",
      search: false,
      render: (_, record) => countPosts(record.name),
    },
    {
      title: "Hành động",
      valueType: "option",
      render: (_, record) => [
        <Button
          key="edit"
          type="link"
          onClick={() => {
            setEditing(record);
            setOpen(true);
          }}
        >
          Sửa
        </Button>,

        <Popconfirm
          key="delete"
          title="Xóa tag?"
          onConfirm={() => {
            deleteTag(record.id);
            message.success("Đã xóa");
            reload();
          }}
        >
          <Button danger type="link">
            Xóa
          </Button>
        </Popconfirm>,
      ],
    },
  ];

  return (
    <>
      <ProTable<TagType>
        rowKey="id"
        columns={columns}
        dataSource={data}
        search={false}
        pagination={{
          pageSize: 10,
        }}
        toolBarRender={() => [
          <Button
            type="primary"
            onClick={() => {
              setEditing(null);
              setOpen(true);
            }}
          >
            + Thêm tag
          </Button>,
        ]}
      />

      <ModalForm
        title={editing ? "Sửa tag" : "Thêm tag"}
        open={open}
        onOpenChange={setOpen}
        initialValues={editing || {}}
        onFinish={async (values: any) => {
          const tags = getTags();
          const newName = values.name.trim();

          if (!newName) {
            message.error("Tên tag không hợp lệ");
            return false;
          }

          const exists = tags.some(
            (t) =>
              t.name.toLowerCase() === newName.toLowerCase() &&
              t.id !== editing?.id
          );

          if (exists) {
            message.error("Tag đã tồn tại");
            return false;
          }

          if (editing) {
            const oldName = editing.name;

            const updatedTags = tags.map((t) =>
              t.id === editing.id ? { ...t, name: newName } : t
            );
            saveTags(updatedTags);

            const posts = getPosts().map((p) => ({
              ...p,
              tags: p.tags.map((t) =>
                t === oldName ? newName : t
              ),
            }));

            savePosts(posts);

            message.success("Đã cập nhật");
          } else {
            addTag(newName);
            message.success("Đã thêm");
          }

          reload();
          return true;
        }}
      >
        <ProFormText
          name="name"
          label="Tên tag"
          rules={[{ required: true, message: "Nhập tên tag" }]}
        />
      </ModalForm>
    </>
  );
};