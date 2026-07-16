import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { getProducts } from './productsApi';

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (typeId = '', { rejectWithValue }) => {
    try {
      return await getProducts(typeId);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Не удалось загрузить продукты',
      );
    }
  },
);

const initialState = {
  items: [],
  loading: false,
  error: null,
  selectedTypeId: '',
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSelectedTypeId: (state, action) => {
      state.selectedTypeId = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Не удалось загрузить продукты';
      });
  },
});

export const { setSelectedTypeId } = productsSlice.actions;

export default productsSlice.reducer;
