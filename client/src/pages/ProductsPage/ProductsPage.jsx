import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import DeleteModal from '../../components/DeleteModal/DeleteModal';
import ProductCard from '../../components/ProductCard/ProductCard';

import { fetchProductTypes } from '../../features/productTypes/productTypesSlice';

import {
  getProductStatusLabel,
  getProductStatusModifier,
} from '../../utils/productStatus';

import {
  clearDeleteError,
  deleteProductById,
  fetchProducts,
  setSelectedTypeId,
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
    selectedTypeId,
  } = useSelector((state) => state.products);

  const { items: productTypes } = useSelector((state) => state.productTypes);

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
    dispatch(fetchProductTypes());
  }, [dispatch]);

  const handleTypeChange = (event) => {
    const typeId = event.target.value;

    dispatch(setSelectedTypeId(typeId));
    dispatch(fetchProducts(typeId));
  };

  return (
    <section className="products-page">
      <div className="products-page__header d-flex align-items-center gap-4 mb-5">
        <h1 className="products-page__title mb-0">
          Продукты / {products.length}
        </h1>

        <div className="products-page__filter d-flex align-items-center gap-2">
          <label
            htmlFor="product-type-filter"
            className="products-page__filter-label mb-0"
          >
            Тип:
          </label>

          <select
            id="product-type-filter"
            className="form-select products-page__filter-select"
            value={selectedTypeId}
            onChange={handleTypeChange}
          >
            <option value="">Все</option>

            {productTypes.map((type) => (
              <option key={type.id} value={type.id}>
                {type.name}
              </option>
            ))}
          </select>
        </div>
      </div>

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
