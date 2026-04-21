import { Input } from "antd";

export default ({ onSearch }: any) => {
  return (
    <Input.Search
      placeholder="Tìm kiếm..."
      allowClear
      onChange={(e) => onSearch(e.target.value)}
    />
  );
};