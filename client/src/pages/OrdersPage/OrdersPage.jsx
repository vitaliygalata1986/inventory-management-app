import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import OrderCard from '../../components/OrderCard/OrderCard';
import { fetchOrders } from '../../features/orders/ordersSlice';

import { formatLongDate, formatShortDate } from '../../utils/date';

import './OrdersPage.css';

const OrdersPage = () => {
  const dispatch = useDispatch();

  const {
    items: orders,
    loading,
    error,
  } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  return (
    <section className="orders-page">
      <div className="orders-page__header d-flex align-items-center gap-2">
        <button
          className="orders-page__add-button btn rounded-circle"
          type="button"
          aria-label="Добавить приход"
        >
          <i className="bi bi-plus-lg" aria-hidden="true" />
        </button>

        <h1 className="orders-page__title mb-0">Приходы / {orders.length}</h1>
      </div>

      {loading && (
        <div className="alert alert-secondary" role="status">
          Загрузка приходов...
        </div>
      )}

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="orders-page__list d-flex flex-column gap-3">
          {orders.map((order) => (
            <OrderCard
              key={order.id}
              title={order.title}
              productCount={order.productCount}
              shortDate={formatShortDate(order.createdAt)}
              formattedDate={formatLongDate(order.createdAt)}
              totalUsd={order.totalUsd}
              totalUah={order.totalUah}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default OrdersPage;
