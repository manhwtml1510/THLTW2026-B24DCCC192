import { Tag } from "antd";

export default ({ tags, activeTag, setActiveTag }: any) => {
  return (
    <div style={{ margin: "16px 0" }}>
      <Tag
        color={!activeTag ? "blue" : ""}
        onClick={() => setActiveTag(null)}
        style={{ cursor: "pointer" }}
      >
        All
      </Tag>

      {tags.map((t: string) => (
        <Tag
          key={t}
          color={activeTag === t ? "blue" : ""}
          onClick={() => setActiveTag(t)}
          style={{ cursor: "pointer" }}
        >
          {t}
        </Tag>
      ))}
    </div>
  );
};