import { useState, useEffect, useCallback } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import api from '../utils/api';
import styles from './Products.module.css';

const PAGE_SIZE = 12;
const PRICE_RANGES = [
  { label: 'Under $25', min: null, max: 25 },
  { label: '$25 – $50', min: 25, max: 50 },
  { label: '$50 – $100', min: 50, max: 100 },
  { label: '$100 – $250', min: 100, max: 250 },
  { label: '$250 and above', min: 250, max: null },
];

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || '';
  const sort = searchParams.get('sort') || 'created_at';
  const order = searchParams.get('order') || 'desc';
  const page = parseInt(searchParams.get('page') || '1', 10);
  const minPrice = searchParams.get('min_price') || '';
  const maxPrice = searchParams.get('max_price') || '';

  useEffect(() => {
    api.getCategories()
      .then(setCategories)
      .catch(console.error);
  }, []);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = {};
      if (search) params.search = search;
      if (category) params.category = category;
      if (sort) params.sort = sort;
      if (order) params.order = order;
      if (minPrice) params.min_price = minPrice;
      if (maxPrice) params.max_price = maxPrice;
      params.page = page;
      params.limit = PAGE_SIZE;

      const data = await api.getProducts(params);
      setProducts(data.products);
      setPagination(data.pagination);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [search, category, sort, order, page, minPrice, maxPrice]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const updateParams = (updates) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (value === '' || value === null || value === undefined) {
        next.delete(key);
      } else {
        next.set(key, value);
      }
    });
    if (!('page' in updates)) next.set('page', '1');
    setSearchParams(next);
  };

  const handleSortChange = (e) => {
    const value = e.target.value;
    const [newSort, newOrder] = value.split(':');
    updateParams({ sort: newSort, order: newOrder });
  };

  const handleCategoryChange = (slug) => {
    updateParams({ category: slug || '', search: '' });
  };

  const handlePriceRange = (range) => {
    updateParams({ min_price: range.min || '', max_price: range.max || '' });
  };

  const handlePageChange = (newPage) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set('page', String(newPage));
      return next;
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const sortValue = `${sort}:${order}`;
  const activeRange = PRICE_RANGES.find(
    (r) =>
      (r.min === null || r.min === parseFloat(minPrice)) &&
      (r.max === null || r.max === parseFloat(maxPrice))
  ) || null;

  return (
    <div className={`container ${styles.products}`}>
      <div className={styles.layout}>
        {/* Sidebar */}
        <aside className={styles.sidebar}>
          <div className={styles.sidebarSection}>
            <h3 className={styles.sidebarTitle}>Category</h3>
            <button
              className={`${styles.categoryItem} ${!category ? styles.active : ''}`}
              onClick={() => handleCategoryChange('')}
            >
              All Categories
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                className={`${styles.categoryItem} ${category === cat.slug ? styles.active : ''}`}
                onClick={() => handleCategoryChange(cat.slug)}
              >
                {cat.name}
                <span className={styles.categoryCount}>{cat.product_count}</span>
              </button>
            ))}
          </div>

          <div className={styles.sidebarSection}>
            <h3 className={styles.sidebarTitle}>Price</h3>
            {PRICE_RANGES.map((range) => (
              <button
                key={range.label}
                className={`${styles.categoryItem} ${activeRange === range ? styles.active : ''}`}
                onClick={() => handlePriceRange(range)}
              >
                {range.label}
              </button>
            ))}
          </div>
        </aside>

        {/* Main */}
        <section className={styles.main}>
          <div className={styles.toolbar}>
            <div className={styles.resultsInfo}>
              {search ? (
                <>
                  Results for <strong className={styles.searchTerm}>"{search}"</strong>
                </>
              ) : (
                <span>{category ? categories.find((c) => c.slug === category)?.name || 'Category' : 'All Products'}</span>
              )}
              <span className={styles.resultCount}>{pagination.total} results</span>
            </div>

            <div className={styles.sortWrap}>
              <label className={styles.sortLabel} htmlFor="sort-select">Sort by</label>
              <select
                id="sort-select"
                className="form-select"
                style={{ width: 'auto' }}
                value={sortValue}
                onChange={handleSortChange}
              >
                <option value="created_at:desc">Newest Arrivals</option>
                <option value="rating:desc">Avg. Customer Review</option>
                <option value="price:asc">Price: Low to High</option>
                <option value="price:desc">Price: High to Low</option>
                <option value="review_count:desc">Most Reviewed</option>
                <option value="name:asc">Name: A–Z</option>
              </select>
            </div>
          </div>

          {error && <div className="alert alert-error">{error}</div>}

          {loading ? (
            <div className="loading-spinner">
              <div className="spinner" />
            </div>
          ) : products.length === 0 ? (
            <div className={styles.empty}>
              <h2 className={styles.emptyTitle}>No products found</h2>
              <p className={styles.emptyText}>
                Try adjusting your search or filters to find what you're looking for.
              </p>
              <Link to="/products" className="btn btn-primary">
                Clear all filters
              </Link>
            </div>
          ) : (
            <>
              <div className={styles.productGrid}>
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {pagination.pages > 1 && (
                <nav className={styles.pagination} aria-label="Product pages">
                  <button
                    className={`btn btn-secondary btn-sm ${page <= 1 ? styles.disabled : ''}`}
                    onClick={() => handlePageChange(page - 1)}
                    disabled={page <= 1}
                  >
                    ← Previous
                  </button>
                  <div className={styles.pageNumbers}>
                    {Array.from({ length: pagination.pages }, (_, i) => i + 1)
                      .filter(
                        (p) =>
                          p === 1 ||
                          p === pagination.pages ||
                          Math.abs(p - page) <= 2
                      )
                      .map((p, idx, arr) => (
                        <span key={p}>
                          {idx > 0 && arr[idx - 1] !== p - 1 && <span className={styles.ellipsis}>…</span>}
                          <button
                            className={`${styles.pageBtn} ${p === page ? styles.pageActive : ''}`}
                            onClick={() => handlePageChange(p)}
                          >
                            {p}
                          </button>
                        </span>
                      ))}
                  </div>
                  <button
                    className={`btn btn-secondary btn-sm ${page >= pagination.pages ? styles.disabled : ''}`}
                    onClick={() => handlePageChange(page + 1)}
                    disabled={page >= pagination.pages}
                  >
                    Next →
                  </button>
                </nav>
              )}
            </>
          )}
        </section>
      </div>
    </div>
  );
}
