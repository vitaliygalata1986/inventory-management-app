import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { getOrderById, getOrders, deleteOrder } from './ordersApi';

export const fetchOrders = createAsyncThunk(
  'orders/fetchOrders',
  async (_, { rejectWithValue }) => {
    try {
      return await getOrders();
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Не удалось загрузить приходы',
      );
    }
  },
);

export const fetchOrderById = createAsyncThunk(
  'orders/fetchOrderById',
  async (id, { rejectWithValue }) => {
    try {
      return await getOrderById(id);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Не удалось загрузить приход',
      );
    }
  },
);

export const deleteOrderById = createAsyncThunk(
  'orders/deleteOrderById',
  async (id, { rejectWithValue }) => {
    try {
      await deleteOrder(id);

      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Не удалось удалить приход',
      );
    }
  },
);

const initialState = {
  items: [],
  loading: false,
  error: null,
  deleteLoading: false,
  deleteError: null,
  selectedOrderId: null,
  selectedOrder: null,
  selectedOrderLoading: false,
  selectedOrderError: null,
};

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    clearSelectedOrder: (state) => {
      state.selectedOrder = null;
      state.selectedOrderId = null;
      state.selectedOrderLoading = false;
      state.selectedOrderError = null;
    },
    clearDeleteError: (state) => {
      state.deleteError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Не удалось загрузить приходы';
      })

      .addCase(fetchOrderById.pending, (state, action) => {
        state.selectedOrderLoading = true;
        state.selectedOrderError = null;
        state.selectedOrder = null;
        state.selectedOrderId = action.meta.arg;
      })

      .addCase(fetchOrderById.fulfilled, (state, action) => {
        state.selectedOrderLoading = false;
        state.selectedOrder = action.payload;
      })

      .addCase(fetchOrderById.rejected, (state, action) => {
        state.selectedOrderLoading = false;
        state.selectedOrder = null;
        state.selectedOrderId = null;
        state.selectedOrderError =
          action.payload || 'Не удалось загрузить приход';
      })
      .addCase(deleteOrderById.pending, (state) => {
        state.deleteLoading = true;
        state.deleteError = null;
      })

      .addCase(deleteOrderById.fulfilled, (state, action) => {
        state.deleteLoading = false;

        state.items = state.items.filter(
          (order) => order.id !== action.payload,
        );

        if (state.selectedOrderId === action.payload) {
          state.selectedOrderId = null;
          state.selectedOrder = null;
          state.selectedOrderLoading = false;
          state.selectedOrderError = null;
        }
      })
      .addCase(deleteOrderById.rejected, (state, action) => {
        state.deleteLoading = false;
        state.deleteError = action.payload || 'Не удалось удалить приход';
      });
  },
});
export const { clearSelectedOrder, clearDeleteError } = ordersSlice.actions;
export default ordersSlice.reducer;
