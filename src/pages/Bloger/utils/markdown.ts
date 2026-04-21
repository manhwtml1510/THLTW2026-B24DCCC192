// Chuẩn hóa markdown (tránh lỗi syntax khi lưu)
export const normalizeMarkdown = (content: string): string => {
  if (!content) return "";

  return content
    .replace(/\r\n/g, "\n") // chuẩn hóa xuống dòng
    .trim();
};

// Escape markdown khi cần render an toàn
export const escapeMarkdown = (content: string): string => {
  if (!content) return "";

  return content
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
};

// Tạo đoạn tóm tắt (dùng cho Card)
export const getExcerpt = (content: string, length = 120): string => {
  if (!content) return "";

  // bỏ markdown syntax cơ bản
  const plain = content
    .replace(/[#_*`>\-\[\]\(\)]/g, "")
    .replace(/\n/g, " ");

  return plain.length > length
    ? plain.slice(0, length) + "..."
    : plain;
};

// Lấy danh sách heading (nếu sau này làm TOC)
export const extractHeadings = (content: string) => {
  const lines = content.split("\n");

  return lines
    .filter((line) => line.startsWith("#"))
    .map((line) => ({
      level: line.match(/^#+/)?.[0].length || 1,
      text: line.replace(/^#+\s*/, ""),
    }));
};