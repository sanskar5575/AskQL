import axios from "axios";

const API_URL = "http://localhost:8080/api/sql";

export const generateSQL = async (prompt) => {
  const response = await axios.post(
    `${API_URL}/generate`,
    {
      prompt: prompt,
    }
  );

  return response.data;
};

export const explainSQL = async (sql) => {

  const response = await axios.post(
    `${API_URL}/explain`,
    { prompt: sql }
  );

  return response.data;
};