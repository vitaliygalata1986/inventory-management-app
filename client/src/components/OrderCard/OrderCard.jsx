import './OrderCard.css';

const OrderCard = ({
  title,
  productCount,
  shortDate,
  formattedDate,
  totalUsd,
  totalUah,
}) => {
  return (
    <article className="order-card">
      <button className="order-card__title btn p-0 text-start" type="button">
        {title}
      </button>

      <div className="order-card__products d-flex align-items-center gap-3">
        <div className="order-card__products-icon">
          <i className="bi bi-list-ul" aria-hidden="true" />
        </div>

        <div>
          <div className="order-card__products-count">{productCount}</div>
          <div className="order-card__products-label">
            {productCount === 1 ? 'Продукт' : 'Продукта'}
          </div>
        </div>
      </div>

      <div className="order-card__date">
        <div className="order-card__date-short">{shortDate}</div>
        <div>{formattedDate}</div>
      </div>

      <div className="order-card__price">
        <div className="order-card__price-secondary">{totalUsd} $</div>
        <div className="order-card__price-primary">{totalUah} UAH</div>
      </div>

      <button
        className="order-card__delete btn"
        type="button"
        aria-label={`Удалить приход ${title}`}
      >
        <i className="bi bi-trash" />
      </button>
    </article>
  );
};

export default OrderCard;
