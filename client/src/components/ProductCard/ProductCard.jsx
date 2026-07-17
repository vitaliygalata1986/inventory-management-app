import {
  getProductStatusLabel,
  getProductStatusModifier,
} from '../../utils/productStatus';

import { getProductConditionLabel } from '../../utils/productCondition';
import {
  formatLongDate,
  formatShortDate,
  formatWarrantyDate,
} from '../../utils/date';

import './ProductCard.css';

const ProductCard = ({ product, onDelete }) => {
  const statusModifier = getProductStatusModifier(product.status?.name);

  const usdPrice = product.prices?.find((price) => price.symbol === 'USD');
  const uahPrice = product.prices?.find((price) => price.symbol === 'UAH');

  return (
    <article className="product-card">
      <span
        className={`product-card__status-dot product-card__status-dot--${statusModifier}`}
      />

      <img
        className="product-card__image"
        src={product.photoUrl}
        alt={product.title}
      />

      <div className="product-card__info">
        <div className="product-card__title">{product.title}</div>
        <div className="product-card__serial">{product.serialNumber}</div>
      </div>

      <div
        className={`product-card__status product-card__status--${statusModifier}`}
      >
        {getProductStatusLabel(product.status?.name)}
      </div>

      <div className="product-card__guarantee">
        <div>с {formatWarrantyDate(product.guarantee?.start)}</div>

        <div>по {formatWarrantyDate(product.guarantee?.end)}</div>
      </div>

      <div className="product-card__condition">
        {getProductConditionLabel(product.condition?.name)}
      </div>

      <div className="product-card__price">
        <div className="product-card__price-secondary">
          {usdPrice?.value ?? '0.00'} $
        </div>

        <div className="product-card__price-primary">
          <span>{uahPrice?.value ?? '0.00'}</span>
          <span className="product-card__price-currency">UAH</span>
        </div>
      </div>

      <div className="product-card__type">
        <div>{product.type?.name}</div>
        <div className="product-card__specification">
          {product.specification}
        </div>
      </div>

      <div className="product-card__order">
        <div className="product-card__order-title">{product.order?.title}</div>
      </div>

      <div className="product-card__order-date">
        <div className="product-card__order-date-short">
          {formatShortDate(product.date)}
        </div>

        <div className="product-card__order-date-long">
          {formatLongDate(product.date)}
        </div>
      </div>

      <button
        className="product-card__delete btn"
        type="button"
        aria-label={`Удалить продукт ${product.title}`}
        onClick={() => onDelete?.(product)}
      >
        <i className="bi bi-trash" aria-hidden="true" />
      </button>
    </article>
  );
};

export default ProductCard;
