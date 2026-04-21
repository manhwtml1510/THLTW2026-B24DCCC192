import {
  ProTable,
  ModalForm,
  ProFormText,
  ProFormSelect,
  ProFormTextArea,
  ProColumns,
} from "@ant-design/pro-components";
import { Button, Tag, Popconfirm, message } from "antd";
import { useState } from "react";
import {
  getPosts,
  addPost,
  updatePost,
  deletePost,
  Post,
} from "../services/postService";
import { normalizeMarkdown } from "../utils/markdown";

export default () => {
  const [data, setData] = useState<Post[]>(getPosts());
  const [editing, setEditing] = useState<Post | null>(null);
  const [open, setOpen] = useState(false);

  const reload = () => setData(getPosts());

  const columns: ProColumns<Post>[] = [
    {
      title: "Tiêu đề",
      dataIndex: "title",
    },
    {
      title: "Trạng thái",
      dataIndex: "status",
      valueEnum: {
        draft: { text: "Nháp" },
        published: { text: "Đã đăng" },
      },
      render: (_, record) => (
        <Tag color={record.status === "published" ? "green" : "orange"}>
          {record.status === "published" ? "Đã đăng" : "Nháp"}
        </Tag>
      ),
    },
    {
      title: "Thẻ",
      dataIndex: "tags",
      render: (_, record) =>
        record.tags.map((t) => <Tag key={t}>{t}</Tag>),
    },
    {
      title: "Lượt xem",
      dataIndex: "views",
      search: false,
    },
    {
      title: "Ngày tạo",
      dataIndex: "createdAt",
      search: false,
      render: (v) => new Date(v as string).toLocaleDateString(),
    },
    {
      title: "Hành động",
      valueType: "option",
      render: (_, record) => [
        <Button
          key="edit"
          type="link"
          onClick={() => {
            setEditing({
              ...record,
              tags: record.tags.join(", "),
            } as any);
            setOpen(true);
          }}
        >
          Sửa
        </Button>,

        <Popconfirm
          key="delete"
          title="Xóa bài viết?"
          onConfirm={() => {
            deletePost(record.id);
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
      <ProTable<Post>
        rowKey="id"
        columns={columns}
        dataSource={data}
        search={{
          labelWidth: "auto",
        }}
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
            + Thêm bài
          </Button>,
        ]}
      />

      <ModalForm
        title={editing ? "Sửa bài" : "Thêm bài"}
        open={open}
        onOpenChange={setOpen}
        initialValues={editing || {}}
        onFinish={async (values: any) => {
          const payload = {
            ...values,
            title: values.title.trim(),
            slug: values.slug.trim(),
            content: normalizeMarkdown(values.content || ""),
            tags: values.tags
              ? values.tags
                  .split(",")
                  .map((t: string) => t.trim())
                  .filter((t: string) => t)
              : [],
            author: "Admin",
          };

          if (editing) {
            updatePost(editing.id, payload);
            message.success("Đã cập nhật");
          } else {
            addPost(payload);
            message.success("Đã thêm");
          }

          reload();
          return true;
        }}
      >
        <ProFormText
          name="title"
          label="Tiêu đề"
          rules={[{ required: true, message: "Nhập tiêu đề" }]}
        />

        <ProFormText
          name="slug"
          label="Slug"
          rules={[{ required: true, message: "Nhập slug" }]}
        />

        <ProFormText
          name="thumbnail"
          label="Ảnh đại diện (URL)"
        />

        <ProFormTextArea
          name="content"
          label="Nội dung (Markdown)"
          fieldProps={{ rows: 6 }}
        />

        <ProFormText
          name="tags"
          label="Thẻ (cách nhau bằng dấu phẩy)"
        />

        <ProFormSelect
          name="status"
          label="Trạng thái"
          options={[
            { value: "draft", label: "Nháp" },
            { value: "published", label: "Đã đăng" },
          ]}
          rules={[{ required: true }]}
        />
      </ModalForm>
    </>
  );
};