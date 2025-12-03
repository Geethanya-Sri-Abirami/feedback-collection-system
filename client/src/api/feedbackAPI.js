import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/feedback",
});

export const submitFeedback = (data) => API.post("/", data);
export const getFeedbacks = () => API.get("/");
