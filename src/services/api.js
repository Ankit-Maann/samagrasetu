import axios from "axios";

const API_MAP = {
  student: "https://dummyjson.com/posts",
  adult: "https://dummyjson.com/products",
  social: "https://dummyjson.com/users",
};

export const fetchDataByRole = async (role) => {
  const res = await axios.get(API_MAP[role]);
  return res.data.posts || res.data.products || res.data.users;
};
