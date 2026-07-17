import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { getProductTypes } from './productTypesApi';

export const fetchProductTypes = createAsyncThunk(
  'productTypes/fetchProductTypes',
  async (_, { rejectWithValue }) => {
    try {
      return await getProductTypes();
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Не удалось загрузить типы продуктов',
      );
    }
  },
);

const initialState = {
  items: [],
  loading: false,
  error: null,
};

const productTypesSlice = createSlice({
  name: 'productTypes',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProductTypes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductTypes.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchProductTypes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Не удалось загрузить типы продуктов';
      });
  },
});

export default productTypesSlice.reducer;
