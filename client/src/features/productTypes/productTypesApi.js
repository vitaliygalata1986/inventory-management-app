import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

export const getProductTypes = async () => {
  const response = await axios.get(`${API_URL}/product-types`);

  return response.data;
};
