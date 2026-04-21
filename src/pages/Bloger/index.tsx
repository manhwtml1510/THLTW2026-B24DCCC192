import { useEffect, useMemo, useState } from "react";
import { Row, Col, Pagination, Empty } from "antd";
import PostCard from "./components/PostCard";
import SearchBar from "./components/SearchBar";
import TagFilter from "./components/TagFilter";
import debounce from "./utils/debounce";
import { getPosts, Post } from "./services/postService";

export default () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [keyword, setKeyword] = useState("");
  const [tag, setTag] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const data = getPosts().filter((p) => p.status === "published");
    setPosts(data);
  }, []);

  const handleSearch = useMemo(
    () =>
      debounce((value: string) => {
        setKeyword(value);
      }, 300),
    []
  );

  const filtered = useMemo(() => {
    let data = [...posts];

    if (keyword) {
      const k = keyword.toLowerCase();
      data = data.filter(
        (p) =>
          p.title.toLowerCase().includes(k) ||
          p.content.toLowerCase().includes(k)
      );
    }

    if (tag) {
      data = data.filter((p) => p.tags.includes(tag));
    }

    return data;
  }, [posts, keyword, tag]);

  useEffect(() => {
    setPage(1);
  }, [keyword, tag]);

  const pageSize = 9;
  const display = filtered.slice((page - 1) * pageSize, page * pageSize);

  const allTags = Array.from(new Set(posts.flatMap((p) => p.tags)));

  return (
    <div>
      <SearchBar onSearch={handleSearch} />
      <TagFilter tags={allTags} activeTag={tag} setActiveTag={setTag} />

      <Row gutter={[16, 16]}>
        {display.length > 0 ? (
          display.map((post) => (
            <Col span={8} key={post.id}>
              <PostCard post={post} />
            </Col>
          ))
        ) : (
          <Empty description="Không có bài viết" />
        )}
      </Row>

      <Pagination
        current={page}
        pageSize={pageSize}
        total={filtered.length}
        onChange={setPage}
        style={{ marginTop: 20, textAlign: "center" }}
      />
    </div>
  );
};