import { useParams, history } from "umi";
import { Button, Tag, Empty, Typography, Divider, Space } from "antd";
import { useEffect, useState } from "react";
import { getPosts, increaseView, Post } from "./services/postService";
import ReactMarkdown from "react-markdown";
import { normalizeMarkdown } from "./utils/markdown";

const { Title, Text } = Typography;

export default () => {
  const { id }: any = useParams();
  const [post, setPost] = useState<Post | null>(null);
  const [related, setRelated] = useState<Post[]>([]);

  useEffect(() => {
    const postId = Number(id);
    if (isNaN(postId)) {
      setPost(null);
      return;
    }

    const posts = getPosts();
    const current = posts.find((p) => p.id === postId);

    if (!current) {
      setPost(null);
      setRelated([]);
      return;
    }

    increaseView(current.id);

    const updatedPosts = getPosts();
    const updatedPost =
      updatedPosts.find((p) => p.id === postId) || current;

    setPost(updatedPost);

    const rel = updatedPosts.filter(
      (p) =>
        p.id !== current.id &&
        p.status === "published" &&
        p.tags.some((t) => current.tags.includes(t))
    );

    setRelated(rel.slice(0, 3));
  }, [id]);

  if (!post) {
    return <Empty description="Không tìm thấy bài viết" />;
  }

  return (
    <div style={{ maxWidth: 820, margin: "40px auto", padding: "0 16px" }}>
      <Button
        type="link"
        onClick={() => history.push("/blog")}
        style={{ marginBottom: 10, padding: 0 }}
      >
        ← Quay lại
      </Button>

      <Title level={1} style={{ marginBottom: 10 }}>
        {post.title}
      </Title>

      <Space style={{ marginBottom: 12 }}>
        <Text type="secondary">{post.author}</Text>
        <Text type="secondary">•</Text>
        <Text type="secondary">
          {new Date(post.createdAt).toLocaleDateString()}
        </Text>
        <Text type="secondary">•</Text>
        <Text type="secondary">{post.views} lượt xem</Text>
      </Space>

      <div style={{ marginBottom: 16 }}>
        {post.tags.map((t) => (
          <Tag key={t} color="blue">
            {t}
          </Tag>
        ))}
      </div>

      {post.thumbnail && (
        <img
          src={post.thumbnail}
          style={{
            width: "100%",
            borderRadius: 12,
            marginBottom: 24,
            maxHeight: 400,
            objectFit: "cover",
          }}
        />
      )}

      <div
        style={{
          fontSize: 16,
          lineHeight: 1.8,
          color: "#333",
        }}
      >
        <ReactMarkdown>{normalizeMarkdown(post.content)}</ReactMarkdown>
      </div>

      {related.length > 0 && (
        <>
          <Divider />

          <Title level={3}>Bài viết liên quan</Title>

          <div>
            {related.map((r) => (
              <div
                key={r.id}
                style={{
                  padding: "10px 0",
                  borderBottom: "1px solid #f0f0f0",
                  cursor: "pointer",
                }}
                onClick={() => history.push(`/blog/detail/${r.id}`)}
              >
                <Text strong style={{ fontSize: 16 }}>
                  {r.title}
                </Text>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};