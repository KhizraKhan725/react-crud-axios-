import axios from "axios";

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

// GET all posts
export const getPost = () => {
  return api.get("/posts");
};

// CREATE new post
export const createPost = (data) => {
  return api.post("/posts", data);
};

// UPDATE existing post
export const updatePost = (id, data) => {
  return api.put(`/posts/${id}`, data);
};

// DELETE post
export const deletePost = (id) => {
  return api.delete(`/posts/${id}`);
};