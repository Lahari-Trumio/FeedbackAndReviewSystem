import axios from "axios";

const API_URL = "http://localhost:8080/feedback";

// create feedback
export const createFeedback = (feedback) => {
  return axios.post(API_URL, feedback);
};

// get all feedback
export const getAllFeedback = () => {
  return axios.get(API_URL);
};

// update feedback status
export const updateStatus = (id, status) => {
  return axios.put(`${API_URL}/${id}?status=${status}`);
};
