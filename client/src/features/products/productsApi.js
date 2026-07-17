import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

export const getProducts = async (typeId = '') => {
  const params = typeId ? { typeId } : {};

  const response = await axios.get(`${API_URL}/products`, {
    params,
  });

  return response.data;
};

export const deleteProduct = async (id) => {
  await axios.delete(`${API_URL}/products/${id}`);

  return id;
};
