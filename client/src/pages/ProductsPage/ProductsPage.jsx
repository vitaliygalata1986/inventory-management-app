import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import ProductCard from '../../components/ProductCard/ProductCard';
import { fetchProducts } from '../../features/products/productsSlice';

import './ProductsPage.css';

const ProductsPage = () => {
  const dispatch = useDispatch();

  const {
    items: products,
    loading,
    error,
  } = useSelector((state) => state.products);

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
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
};

export default ProductsPage;
