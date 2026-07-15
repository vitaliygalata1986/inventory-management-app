import OrderCard from '../../components/OrderCard/OrderCard';

import './OrdersPage.css';

const OrdersPage = () => {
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

        <h1 className="orders-page__title mb-0">Приходы / 3</h1>
      </div>

      <div className="orders-page__list d-flex flex-column gap-3">
        <OrderCard
          title="June Equipment Delivery"
          productCount={1}
          shortDate="13 / 07"
          formattedDate="13 / Июл / 2026"
          totalUsd="350.00"
          totalUah="14500.00"
        />
      </div>
    </section>
  );
};

export default OrdersPage;
