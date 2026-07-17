import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import DeleteModal from '../../components/DeleteModal/DeleteModal';
import OrderCard from '../../components/OrderCard/OrderCard';

import {
  getProductStatusLabel,
  getProductStatusModifier,
} from '../../utils/productStatus';

import {
  clearDeleteError,
  clearSelectedOrder,
  deleteOrderById,
  fetchOrderById,
  fetchOrders,
} from '../../features/orders/ordersSlice';

import { formatLongDate, formatShortDate } from '../../utils/date';

import './OrdersPage.css';

const OrdersPage = () => {
  const [orderToDelete, setOrderToDelete] = useState(null);

  const dispatch = useDispatch();

  const {
    items: orders,
    loading,
    error,
    selectedOrder,
    selectedOrderLoading,
    selectedOrderError,
    selectedOrderId,
    deleteLoading,
    deleteError,
  } = useSelector((state) => state.orders);

  const handleSelectOrder = (id) => {
    dispatch(fetchOrderById(id));
  };

  const handleCloseOrder = () => {
    dispatch(clearSelectedOrder());
  };

  const handleOpenDeleteModal = (order) => {
    dispatch(clearDeleteError());
    setOrderToDelete(order);
  };

  const handleCloseDeleteModal = () => {
    if (deleteLoading) {
      return;
    }

    dispatch(clearDeleteError());
    setOrderToDelete(null);
  };

  const handleConfirmDelete = async () => {
    if (!orderToDelete || deleteLoading) {
      return;
    }

    const resultAction = await dispatch(deleteOrderById(orderToDelete.id));

    if (deleteOrderById.fulfilled.match(resultAction)) {
      setOrderToDelete(null);
    }
  };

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
        <div
          className={`orders-page__workspace ${
            selectedOrderId ? 'orders-page__workspace--opened' : ''
          }`}
        >
          <div className="orders-page__list d-flex flex-column gap-3">
            {orders.map((order) => (
              <OrderCard
                key={order.id}
                id={order.id}
                title={order.title}
                productCount={order.productCount}
                shortDate={formatShortDate(order.createdAt)}
                formattedDate={formatLongDate(order.createdAt)}
                totalUsd={order.totalUsd}
                totalUah={order.totalUah}
                onSelect={handleSelectOrder}
                onDelete={() => handleOpenDeleteModal(order)}
                isSelected={selectedOrderId === order.id}
              />
            ))}
          </div>

          {selectedOrderLoading && (
            <div className="alert alert-secondary" role="status">
              Загрузка выбранного прихода...
            </div>
          )}

          {selectedOrderError && (
            <div className="alert alert-danger" role="alert">
              {selectedOrderError}
            </div>
          )}

          {selectedOrder && !selectedOrderLoading && (
            <aside className="order-details animate__animated animate__fadeInRight">
              <button
                className="order-details__close btn rounded-circle"
                type="button"
                aria-label="Закрыть информацию о приходе"
                onClick={handleCloseOrder}
              >
                <i className="bi bi-x-lg" aria-hidden="true" />
              </button>

              <h2 className="order-details__title">{selectedOrder.title}</h2>

              <button className="order-details__add-product btn" type="button">
                <span className="order-details__add-product-icon">
                  <i className="bi bi-plus-lg" aria-hidden="true" />
                </span>

                <span>Добавить продукт</span>
              </button>

              <div className="order-details__products">
                {selectedOrder.products.map((product) => (
                  <div className="order-product" key={product.id}>
                    <span
                      className={`order-product__status-dot order-product__status-dot--${getProductStatusModifier(
                        product.status?.name,
                      )}`}
                      aria-hidden="true"
                    />

                    {product.photoUrl ? (
                      <img
                        className="order-product__image"
                        src={product.photoUrl}
                        alt={product.title}
                      />
                    ) : (
                      <div
                        className="order-product__image"
                        aria-hidden="true"
                      />
                    )}

                    <div className="order-product__info">
                      <div className="order-product__title">
                        {product.title}
                      </div>

                      <div className="order-product__serial">
                        {product.serialNumber}
                      </div>
                    </div>

                    <div
                      className={`order-product__status order-product__status--${getProductStatusModifier(
                        product.status?.name,
                      )}`}
                    >
                      {getProductStatusLabel(product.status?.name)}
                    </div>

                    <button
                      className="order-product__delete btn"
                      type="button"
                      aria-label={`Удалить продукт ${product.title}`}
                    >
                      <i className="bi bi-trash" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </aside>
          )}
        </div>
      )}

      {orderToDelete && (
        <DeleteModal
          title="Вы уверены, что хотите удалить этот приход?"
          titleId="delete-order-title"
          loading={deleteLoading}
          error={deleteError}
          onClose={handleCloseDeleteModal}
          onConfirm={handleConfirmDelete}
        >
          {orderToDelete.previewProduct ? (
            <div className="delete-modal__item">
              <span
                className={`delete-modal__status-dot delete-modal__status-dot--${getProductStatusModifier(
                  orderToDelete.previewProduct.status?.name,
                )}`}
                aria-hidden="true"
              />

              {orderToDelete.previewProduct.photoUrl ? (
                <img
                  className="delete-modal__image"
                  src={orderToDelete.previewProduct.photoUrl}
                  alt={orderToDelete.previewProduct.title}
                />
              ) : (
                <div className="delete-modal__image" aria-hidden="true" />
              )}

              <div className="delete-modal__info">
                <div className="delete-modal__item-title">
                  {orderToDelete.previewProduct.title}
                </div>

                <div className="delete-modal__item-meta">
                  {orderToDelete.previewProduct.serialNumber}
                </div>
              </div>

              <div
                className={`delete-modal__item-status delete-modal__item-status--${getProductStatusModifier(
                  orderToDelete.previewProduct.status?.name,
                )}`}
              >
                {getProductStatusLabel(
                  orderToDelete.previewProduct.status?.name,
                )}
              </div>
            </div>
          ) : (
            <div className="delete-modal__empty">
              <div className="delete-modal__empty-title">
                {orderToDelete.title}
              </div>

              <div className="delete-modal__empty-meta">
                В этом приходе нет продуктов
              </div>
            </div>
          )}
        </DeleteModal>
      )}
    </section>
  );
};

export default OrdersPage;
