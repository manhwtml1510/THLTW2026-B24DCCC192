import { Card, Tag } from "antd";
import { history } from "umi";
import { Post } from "../services/postService";
import { getExcerpt } from "../utils/markdown";

export default ({ post }: { post: Post }) => {
  return (
    <Card
      hoverable
      onClick={() => history.push(`/blog/detail/${post.id}`)}
      cover={
        <img
          src={post.thumbnail || "https://via.placeholder.com/400x200"}
          height={200}
          style={{ objectFit: "cover" }}
        />
      }
    >
      <h3 style={{ marginBottom: 8 }}>{post.title}</h3>

      <p style={{ color: "#555", minHeight: 48 }}>
        {getExcerpt(post.content, 100)}
      </p>

      <div onClick={(e) => e.stopPropagation()} style={{ marginBottom: 10 }}>
        {post.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>

      <small style={{ color: "#888" }}>
        {new Date(post.createdAt).toLocaleDateString()} - {post.author}
      </small>
    </Card>
  );
};