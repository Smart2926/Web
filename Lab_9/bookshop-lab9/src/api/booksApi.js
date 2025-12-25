import axiosClient from "./axiosClient";

export async function getBooks(params = {}) {
  const { data } = await axiosClient.get("/books", { params });
  return data;
}

export async function getBookById(id) {
  const { data } = await axiosClient.get(`/books/${id}`);
  return data;
}
