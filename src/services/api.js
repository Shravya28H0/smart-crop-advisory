import axios from "axios";

const API_URL = "http://localhost:8080/api";

export const getAdvisory = async (payload) => {
  return axios.post(`${API_URL}/advisory`, payload);
};