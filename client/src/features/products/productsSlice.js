import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { getProducts, deleteProduct } from './productsApi';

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

export const deleteProductById = createAsyncThunk(
  'products/deleteProductById',
  async (id, { rejectWithValue }) => {
    try {
      return await deleteProduct(id);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Не удалось удалить продукт',
      );
    }
  },
);

const initialState = {
  items: [],
  loading: false,
  error: null,
  selectedTypeId: '',
  deleteLoading: false,
  deleteError: null,
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSelectedTypeId: (state, action) => {
      state.selectedTypeId = action.payload;
    },
    clearDeleteError: (state) => {
      state.deleteError = null;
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
      })
      .addCase(deleteProductById.pending, (state) => {
        state.deleteLoading = true;
        state.deleteError = null;
      })
      .addCase(deleteProductById.fulfilled, (state, action) => {
        state.deleteLoading = false;
        state.items = state.items.filter(
          (product) => product.id !== action.payload,
        );
      })
      .addCase(deleteProductById.rejected, (state, action) => {
        state.deleteLoading = false;
        state.deleteError = action.payload || 'Не удалось удалить продукт';
      });
  },
});

export const { setSelectedTypeId, clearDeleteError } = productsSlice.actions;

export default productsSlice.reducer;
