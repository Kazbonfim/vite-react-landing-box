import axios from "axios";

const baseURL = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, "");

export const api = axios.create({ baseURL: baseURL || undefined });

const DEMO_API = "https://jsonplaceholder.typicode.com";

function getClient() {
  return baseURL ? api : axios.create({ baseURL: DEMO_API });
}

export type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

export async function fetchPosts(): Promise<Post[]> {
  const { data } = await getClient().get<Post[]>("/posts?_limit=5");
  return data;
}

export async function fetchPost(id: number): Promise<Post> {
  const { data } = await getClient().get<Post>(`/posts/${id}`);
  return data;
}
