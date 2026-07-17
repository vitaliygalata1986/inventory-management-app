import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import ProductCard from '../../components/ProductCard/ProductCard';
import {
  getProductStatusLabel,
  getProductStatusModifier,
} from '../../utils/productStatus';

import {
  fetchProducts,
  clearDeleteError,
  deleteProductById,
} from '../../features/products/productsSlice';

import './ProductsPage.css';

const ProductsPage = () => {
  const [productToDelete, setProductToDelete] = useState(null);
  const dispatch = useDispatch();

  const {
    items: products,
    loading,
    error,
    deleteLoading,
    deleteError,
  } = useSelector((state) => state.products);

  const handleOpenDeleteModal = (product) => {
    dispatch(clearDeleteError());
    setProductToDelete(product);
  };

  const handleCloseDeleteModal = () => {
    if (deleteLoading) {
      return;
    }

    dispatch(clearDeleteError());
    setProductToDelete(null);
  };

  const handleConfirmDelete = async () => {
    if (!productToDelete) {
      return;
    }

    const resultAction = await dispatch(deleteProductById(productToDelete.id));

    if (deleteProductById.fulfilled.match(resultAction)) {
      setProductToDelete(null);
    }
  };

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <section className="products-page">
      <h1 className="products-page__title">Продукты / {products.length}</h1>

      {loading && (
        <div className="alert alert-secondary" role="status">
          Загрузка продуктов...
        </div>
      )}

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="products-page__list d-flex flex-column gap-3">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onDelete={handleOpenDeleteModal}
            />
          ))}
        </div>
      )}

      {productToDelete && (
        <div className="product-delete-modal">
          <button
            className="product-delete-modal__backdrop"
            type="button"
            aria-label="Закрыть окно подтверждения"
            disabled={deleteLoading}
            onClick={handleCloseDeleteModal}
          />

          <div
            className="product-delete-modal__dialog animate__animated animate__zoomIn"
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-product-title"
          >
            <button
              className="product-delete-modal__close btn rounded-circle"
              type="button"
              aria-label="Закрыть окно"
              disabled={deleteLoading}
              onClick={handleCloseDeleteModal}
            >
              <i className="bi bi-x-lg" aria-hidden="true" />
            </button>

            <h2
              id="delete-product-title"
              className="product-delete-modal__title"
            >
              Вы уверены, что хотите удалить этот продукт?
            </h2>

            <div className="product-delete-modal__content">
              <div className="product-delete-modal__product">
                <span
                  className={`product-delete-modal__status-dot product-delete-modal__status-dot--${getProductStatusModifier(
                    productToDelete.status?.name,
                  )}`}
                  aria-hidden="true"
                />

                {productToDelete.photoUrl ? (
                  <img
                    className="product-delete-modal__image"
                    src={productToDelete.photoUrl}
                    alt={productToDelete.title}
                  />
                ) : (
                  <div
                    className="product-delete-modal__image"
                    aria-hidden="true"
                  />
                )}

                <div className="product-delete-modal__info">
                  <div className="product-delete-modal__product-title">
                    {productToDelete.title}
                  </div>

                  <div className="product-delete-modal__serial">
                    {productToDelete.serialNumber}
                  </div>
                </div>

                <div
                  className={`product-delete-modal__product-status product-delete-modal__product-status--${getProductStatusModifier(
                    productToDelete.status?.name,
                  )}`}
                >
                  {getProductStatusLabel(productToDelete.status?.name)}
                </div>
              </div>
            </div>

            {deleteError && (
              <div
                className="product-delete-modal__error alert alert-danger mb-0"
                role="alert"
              >
                {deleteError}
              </div>
            )}

            <div className="product-delete-modal__actions">
              <button
                className="product-delete-modal__cancel btn"
                type="button"
                disabled={deleteLoading}
                onClick={handleCloseDeleteModal}
              >
                Отменить
              </button>

              <button
                className="product-delete-modal__confirm btn"
                type="button"
                disabled={deleteLoading}
                onClick={handleConfirmDelete}
              >
                <i className="bi bi-trash" aria-hidden="true" />

                <span>{deleteLoading ? 'Удаление...' : 'Удалить'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ProductsPage;
