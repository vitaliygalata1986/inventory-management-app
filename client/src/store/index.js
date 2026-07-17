import { configureStore } from '@reduxjs/toolkit';

import ordersReducer from '../features/orders/ordersSlice';
import productTypesReducer from '../features/productTypes/productTypesSlice';
import productsReducer from '../features/products/productsSlice';

const store = configureStore({
  reducer: {
    orders: ordersReducer,
    products: productsReducer,
    productTypes: productTypesReducer,
  },
});

export default store;
