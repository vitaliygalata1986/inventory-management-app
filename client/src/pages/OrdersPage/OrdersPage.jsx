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
        <article className="order-card">
          <button
            className="order-card__title btn p-0 text-start"
            type="button"
          >
            June Equipment Delivery
          </button>

          <div className="order-card__products d-flex align-items-center gap-3">
            <div className="order-card__products-icon">
              <i className="bi bi-list-ul" aria-hidden="true" />
            </div>
            <div>
              <div className="order-card__products-count">1</div>
              <div className="order-card__products-label">Продукт</div>
            </div>
          </div>

          <div className="order-card__date">
            <div className="order-card__date-short">13 / 07</div>
            <div>13 / Июл / 2026</div>
          </div>

          <div className="order-card__price">
            <div className="order-card__price-secondary">350.00 $</div>
            <div className="order-card__price-primary">14500.00 UAH</div>
          </div>

          <button
            className="order-card__delete btn"
            type="button"
            aria-label="Удалить приход"
          >
            <i className="bi bi-trash" />
          </button>
        </article>
      </div>
    </section>
  );
};

export default OrdersPage;
