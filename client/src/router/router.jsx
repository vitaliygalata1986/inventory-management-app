import { Navigate, createBrowserRouter } from 'react-router-dom';

import Layout from '../components/Layout/Layout';
import OrdersPage from '../pages/OrdersPage/OrdersPage';
import ProductsPage from '../pages/ProductsPage/ProductsPage';
import GroupsPage from '../pages/GroupsPage/GroupsPage';
import UsersPage from '../pages/UsersPage/UsersPage';
import SettingsPage from '../pages/SettingsPage/SettingsPage';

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
      {
        path: 'groups',
        element: <GroupsPage />,
      },
      {
        path: 'users',
        element: <UsersPage />,
      },
      {
        path: 'settings',
        element: <SettingsPage />,
      },
    ],
  },
]);

export default router;
