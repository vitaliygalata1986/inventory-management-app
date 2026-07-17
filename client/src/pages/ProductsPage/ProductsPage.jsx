import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import DeleteModal from '../../components/DeleteModal/DeleteModal';
import ProductCard from '../../components/ProductCard/ProductCard';

import {
  getProductStatusLabel,
  getProductStatusModifier,
} from '../../utils/productStatus';

import {
  clearDeleteError,
  deleteProductById,
  fetchProducts,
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
    if (!productToDelete || deleteLoading) {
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
        <DeleteModal
          title="Вы уверены, что хотите удалить этот продукт?"
          titleId="delete-product-title"
          loading={deleteLoading}
          error={deleteError}
          onClose={handleCloseDeleteModal}
          onConfirm={handleConfirmDelete}
        >
          <div className="delete-modal__item">
            <span
              className={`delete-modal__status-dot delete-modal__status-dot--${getProductStatusModifier(
                productToDelete.status?.name,
              )}`}
              aria-hidden="true"
            />

            {productToDelete.photoUrl ? (
              <img
                className="delete-modal__image"
                src={productToDelete.photoUrl}
                alt={productToDelete.title}
              />
            ) : (
              <div className="delete-modal__image" aria-hidden="true" />
            )}

            <div className="delete-modal__info">
              <div className="delete-modal__item-title">
                {productToDelete.title}
              </div>

              <div className="delete-modal__item-meta">
                {productToDelete.serialNumber}
              </div>
            </div>

            <div
              className={`delete-modal__item-status delete-modal__item-status--${getProductStatusModifier(
                productToDelete.status?.name,
              )}`}
            >
              {getProductStatusLabel(productToDelete.status?.name)}
            </div>
          </div>
        </DeleteModal>
      )}
    </section>
  );
};

export default ProductsPage;
