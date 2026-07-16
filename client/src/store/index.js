import { configureStore } from '@reduxjs/toolkit';

import ordersReducer from '../features/orders/ordersSlice';
import productsReducer from '../features/products/productsSlice';

const store = configureStore({
  reducer: {
    orders: ordersReducer,
    products: productsReducer,
  },
});

export default store;
