import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import StarRating from '../components/StarRating';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import api from '../utils/api';
import styles from './ProductDetail.module.css';

function formatPrice(price) {
  return price.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
  });
}

const REVIEW_BUCKETS = [
  { stars: 5, pct: 62 },
  { stars: 4, pct: 24 },
  { stars: 3, pct: 8 },
  { stars: 2, pct: 3 },
  { stars: 1, pct: 3 },
];

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [adding, setAdding] = useState(false);
  const [addMsg, setAddMsg] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    api.getProduct(id)
      .then((data) => {
        setProduct(data);
        setQuantity(1);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      navigate(`/login?redirect=/products/${id}`);
      return;
    }
    setAdding(true);
    setAddMsg(null);
    try {
      await addToCart(product.id, quantity);
      setAddMsg({ type: 'success', text: 'Added to cart!' });
    } catch (err) {
      setAddMsg({ type: 'error', text: err.message });
    } finally {
      setAdding(false);
    }
  };

  const handleBuyNow = async () => {
    if (!isAuthenticated) {
      navigate(`/login?redirect=/products/${id}`);
      return;
    }
    setAdding(true);
    try {
      await addToCart(product.id, quantity);
      navigate('/checkout');
    } catch (err) {
      setAddMsg({ type: 'error', text: err.message });
      setAdding(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container">
        <div className="alert alert-error">{error || 'Product not found'}</div>
        <Link to="/products" className="btn btn-primary">Back to products</Link>
      </div>
    );
  }

  const inStock = product.stock > 0;

  return (
    <div className={`container ${styles.detail}`}>
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span className={styles.separator}>›</span>
        <Link to={`/products?category=${product.category_slug || ''}`}>
          {product.category_name || 'Products'}
        </Link>
        <span className={styles.separator}>›</span>
        <span className={styles.current}>{product.name}</span>
      </nav>

      <div className={styles.layout}>
        {/* Gallery */}
        <div className={styles.gallery}>
          <div className={styles.mainImageWrap}>
            <img
              src={product.image_url}
              alt={product.name}
              className={styles.mainImage}
            />
          </div>
        </div>

        {/* Info */}
        <div className={styles.info}>
          <h1 className={styles.title}>{product.name}</h1>
          <div className={styles.ratingRow}>
            <StarRating rating={product.rating} count={product.review_count} />
            <span className={styles.ratingValue}>{product.rating}</span>
          </div>
          <hr className={styles.divider} />
          <div className={styles.priceRow}>
            <span className={styles.price}>{formatPrice(Number(product.price))}</span>
            {product.rating >= 4.5 && (
              <span className={`badge badge-danger ${styles.dealBadge}`}>Deal of the Day</span>
            )}
          </div>
          <p className={styles.availability}>
            {inStock ? (
              <>
                <span className={styles.inStock}>In Stock</span>
                {product.stock < 20 && (
                  <span className={styles.lowStock}>
                    Only {product.stock} left — order soon.
                  </span>
                )}
              </>
            ) : (
              <span className={styles.outOfStock}>Currently unavailable</span>
            )}
          </p>
          <p className={styles.description}>{product.description}</p>

          <div className={styles.quantityRow}>
            <label className={styles.quantityLabel} htmlFor="quantity">
              Quantity:
            </label>
            <select
              id="quantity"
              className="form-select"
              style={{ width: 'auto' }}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              disabled={!inStock}
            >
              {Array.from({ length: Math.min(10, product.stock) }, (_, i) => i + 1).map(
                (n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                )
              )}
            </select>
          </div>

          {addMsg && (
            <div className={`alert ${addMsg.type === 'success' ? 'alert-success' : 'alert-error'}`}>
              {addMsg.text}
            </div>
          )}

          <div className={styles.actions}>
            <button
              className="btn btn-buy btn-block"
              onClick={handleAddToCart}
              disabled={!inStock || adding}
            >
              {adding ? 'Adding…' : 'Add to Cart'}
            </button>
            <button
              className={`btn btn-primary btn-block ${styles.buyNow}`}
              onClick={handleBuyNow}
              disabled={!inStock || adding}
            >
              Buy Now
            </button>
          </div>
        </div>

        {/* Right rail */}
        <div className={styles.rail}>
          <div className={styles.shipBox}>
            <div className={styles.shipRow}>
              <span className={styles.shipIcon}>🚚</span>
              <span className={styles.shipText}>Free delivery</span>
            </div>
            <span className={styles.shipSub}>
              Get it by <strong>Friday</strong>
            </span>
            <span className={styles.shipSub}>
              Ships from and sold by <strong>Store.co</strong>
            </span>
          </div>
          <div className={styles.shipBox}>
            <span className={styles.returnTitle}>Return Policy</span>
            <span className={styles.shipSub}>Free 30-day returns</span>
          </div>
        </div>
      </div>

      {/* Reviews summary */}
      <section className={styles.reviews}>
        <h2 className={styles.reviewsTitle}>Customer Reviews</h2>
        <div className={styles.reviewsBody}>
          <div className={styles.reviewsSummary}>
            <span className={styles.bigRating}>{product.rating}</span>
            <span className={styles.bigStars}>
              <StarRating rating={product.rating} showCount={false} size="lg" />
            </span>
            <span className={styles.reviewCount}>
              {product.review_count.toLocaleString()} ratings
            </span>
          </div>
          <div className={styles.bars}>
            {REVIEW_BUCKETS.map((bucket) => (
              <div className={styles.barRow} key={bucket.stars}>
                <span className={styles.barLabel}>{bucket.stars} star</span>
                <div className={styles.barTrack}>
                  <div
                    className={styles.barFill}
                    style={{ width: `${bucket.pct}%` }}
                  />
                </div>
                <span className={styles.barPct}>{bucket.pct}%</span>
              </div>
            ))}
          </div>
          <p className={styles.reviewsNote}>
            Ratings distribution is representative sample data for this demo.
          </p>
        </div>
      </section>
    </div>
  );
}
