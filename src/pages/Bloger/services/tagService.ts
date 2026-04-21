const KEY = "blog_tags";

export interface Tag {
  id: number;
  name: string;
}

export const getTags = (): Tag[] => {
  return JSON.parse(localStorage.getItem(KEY) || "[]");
};

export const saveTags = (tags: Tag[]) => {
  localStorage.setItem(KEY, JSON.stringify(tags));
};

export const addTag = (name: string) => {
  const tags = getTags();
  tags.push({ id: Date.now(), name });
  saveTags(tags);
};

export const deleteTag = (id: number) => {
  const tags = getTags().filter((t) => t.id !== id);
  saveTags(tags);
};