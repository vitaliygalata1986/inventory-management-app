import { Navigate, createBrowserRouter } from 'react-router-dom';

import Layout from '../components/Layout/Layout';
import OrdersPage from '../pages/OrdersPage/OrdersPage';
import ProductsPage from '../pages/ProductsPage/ProductsPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    errorElement: <h1>Something went wrong</h1>,
    children: [
      {
        index: true,
        element: <Navigate to="/orders" replace />,
      },
      {
        path: 'orders',
        element: <OrdersPage />,
      },
      {
        path: 'products',
        element: <ProductsPage />,
      },
    ],
  },
]);

export default router;
