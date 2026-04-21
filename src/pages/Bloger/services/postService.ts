export interface Post {
  id: number;
  title: string;
  slug: string;
  content: string;
  thumbnail: string;
  tags: string[];
  status: "draft" | "published";
  author: string;
  views: number;
  createdAt: string;
}

const KEY = "blog_posts";

export const getPosts = (): Post[] => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
};

export const savePosts = (posts: Post[]) => {
  localStorage.setItem(KEY, JSON.stringify(posts));
};

export const addPost = (post: Omit<Post, "id" | "views" | "createdAt">) => {
  const posts = getPosts();
  const newPost: Post = {
    ...post,
    id: Date.now(),
    views: 0,
    createdAt: new Date().toISOString(),
  };
  posts.unshift(newPost);
  savePosts(posts);
};

export const updatePost = (id: number, data: Partial<Post>) => {
  const posts = getPosts().map((p) =>
    p.id === id ? { ...p, ...data } : p
  );
  savePosts(posts);
};

export const deletePost = (id: number) => {
  const posts = getPosts().filter((p) => p.id !== id);
  savePosts(posts);
};

export const increaseView = (id: number) => {
  const posts = getPosts().map((p) =>
    p.id === id ? { ...p, views: p.views + 1 } : p
  );
  savePosts(posts);
};