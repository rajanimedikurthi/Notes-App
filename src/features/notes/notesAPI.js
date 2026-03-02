//API Layer (Connected to API Gateway)
import axios from "axios";
import { fetchAuthSession } from "aws-amplify/auth";
const API_URL = import.meta.env.VITE_API_URL;

export const fetchNotes = async () => {
  const session = await fetchAuthSession();
  const token = session.tokens.idToken.toString();
  const response = await axios.get(`${API_URL}/notes`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

export const createNote = async (note) => {
  const session = await fetchAuthSession();
  const token = session.tokens.idToken.toString();
  const response = await axios.post(
    `${API_URL}/note`,
    { ...note },
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  return response.data;
};

export const updateNote = async (note) => {
  const session = await fetchAuthSession();
  const token = session.tokens.idToken.toString();

  const response = await axios.put(
    `${API_URL}/note`,
    { ...note },
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  return response.data;
};

export const deleteNote = async (id) => {
  const session = await fetchAuthSession();
  const token = session.tokens.idToken.toString();
  const response = await axios.delete(`${API_URL}/notes/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};
