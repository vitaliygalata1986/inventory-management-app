import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

export const getOrders = async () => {
  const response = await axios.get(`${API_URL}/orders`);

  return response.data;
};

export const getOrderById = async (id) => {
  const response = await axios.get(`${API_URL}/orders/${id}`);
  return response.data;
};

export const deleteOrder = async (id) => {
  const response = await axios.delete(`${API_URL}/orders/${id}`);

  return response.data;
};
