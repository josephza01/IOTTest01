import { useState } from 'react';
import { Link, useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import api from '../utils/api';
import styles from './Checkout.module.css';

function formatPrice(price) {
  return Number(price).toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
  });
}

export default function Checkout() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { items, loading, subtotal, clearCart } = useCart();

  const [form, setForm] = useState({
    shipping_name: '',
    shipping_address: '',
    shipping_city: '',
    shipping_state: '',
    shipping_zip: '',
  });
  const [errors, setErrors] = useState({});
  const [placing, setPlacing] = useState(false);
  const [formError, setFormError] = useState(null);
  const [placedOrder, setPlacedOrder] = useState(null);

  if (!isAuthenticated) {
    return <Navigate to={`/login?redirect=/checkout`} replace />;
  }

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner" />
      </div>
    );
  }

  if (placedOrder) {
    return (
      <div className="container">
        <div className={styles.confirmation}>
          <div className={styles.confirmIcon}>✓</div>
          <h1 className={styles.confirmTitle}>Order Confirmed!</h1>
          <p className={styles.confirmText}>
            Thank you for your purchase. Your order{' '}
            <strong>#{placedOrder.id}</strong> is being processed.
          </p>
          <div className={styles.confirmSummary}>
            <span>Order total</span>
            <strong>{formatPrice(placedOrder.total)}</strong>
          </div>
          <div className={styles.confirmActions}>
            <Link to="/orders" className="btn btn-primary btn-lg">
              View your orders
            </Link>
            <Link to="/products" className="btn btn-secondary btn-lg">
              Continue shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container">
        <div className={styles.confirmation}>
          <h1 className={styles.confirmTitle}>Your cart is empty</h1>
          <p className={styles.confirmText}>
            Add items to your cart before checking out.
          </p>
          <Link to="/products" className="btn btn-primary btn-lg">
            Browse products
          </Link>
        </div>
      </div>
    );
  }

  const shipping = subtotal > 25 ? 0 : 6.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const next = {};
    if (!form.shipping_name.trim()) next.shipping_name = 'Full name is required';
    if (!form.shipping_address.trim()) next.shipping_address = 'Street address is required';
    if (!form.shipping_city.trim()) next.shipping_city = 'City is required';
    if (!form.shipping_state.trim()) next.shipping_state = 'State is required';
    if (!/^\d{5}(-\d{4})?$/.test(form.shipping_zip.trim()))
      next.shipping_zip = 'Enter a valid ZIP code';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setPlacing(true);
    setFormError(null);
    try {
      const order = await api.placeOrder(form);
      clearCart();
      setPlacedOrder(order);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setFormError(err.message);
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div className={`container ${styles.checkout}`}>
      <h1 className={styles.title}>Checkout</h1>
      <div className={styles.layout}>
        <div className={styles.formPanel}>
          <h2 className={styles.sectionTitle}>1. Shipping Address</h2>
          {formError && <div className="alert alert-error">{formError}</div>}
          <form onSubmit={handleSubmit} noValidate>
            <div className={styles.formGrid}>
              <div className="form-group">
                <label className="form-label" htmlFor="shipping_name">Full name</label>
                <input
                  id="shipping_name"
                  name="shipping_name"
                  type="text"
                  className="form-input"
                  placeholder="Jane Doe"
                  value={form.shipping_name}
                  onChange={handleChange}
                  autoComplete="name"
                />
                {errors.shipping_name && <p className="form-error">{errors.shipping_name}</p>}
              </div>
              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label className="form-label" htmlFor="shipping_address">Address</label>
                <input
                  id="shipping_address"
                  name="shipping_address"
                  type="text"
                  className="form-input"
                  placeholder="123 Main Street, Apt 4B"
                  value={form.shipping_address}
                  onChange={handleChange}
                  autoComplete="street-address"
                />
                {errors.shipping_address && <p className="form-error">{errors.shipping_address}</p>}
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="shipping_city">City</label>
                <input
                  id="shipping_city"
                  name="shipping_city"
                  type="text"
                  className="form-input"
                  placeholder="Seattle"
                  value={form.shipping_city}
                  onChange={handleChange}
                  autoComplete="address-level2"
                />
                {errors.shipping_city && <p className="form-error">{errors.shipping_city}</p>}
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="shipping_state">State</label>
                <input
                  id="shipping_state"
                  name="shipping_state"
                  type="text"
                  className="form-input"
                  placeholder="WA"
                  value={form.shipping_state}
                  onChange={handleChange}
                  autoComplete="address-level1"
                />
                {errors.shipping_state && <p className="form-error">{errors.shipping_state}</p>}
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="shipping_zip">ZIP code</label>
                <input
                  id="shipping_zip"
                  name="shipping_zip"
                  type="text"
                  className="form-input"
                  placeholder="98101"
                  value={form.shipping_zip}
                  onChange={handleChange}
                  autoComplete="postal-code"
                />
                {errors.shipping_zip && <p className="form-error">{errors.shipping_zip}</p>}
              </div>
            </div>

            <h2 className={styles.sectionTitle}>2. Payment</h2>
            <div className="alert alert-info">
              Demo checkout — no real payment is processed. Your order will be
              confirmed once you place it.
            </div>
            <div className={styles.mockPayment}>
              <span className={styles.mockCard}>💳</span>
              <div>
                <p className={styles.mockTitle}>Mock Payment</p>
                <p className={styles.mockSub}>Demo mode — charges are simulated.</p>
              </div>
            </div>

            <div className={styles.submitRow}>
              <button
                type="submit"
                className="btn btn-primary btn-lg"
                disabled={placing}
              >
                {placing ? 'Placing order…' : `Place your order · ${formatPrice(total)}`}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate('/cart')}
              >
                Back to cart
              </button>
            </div>
          </form>
        </div>

        <aside className={styles.summary}>
          <h2 className={styles.sectionTitle}>Order Summary</h2>
          <div className={styles.summaryBox}>
            {items.map((item) => (
              <div className={styles.summaryItem} key={item.id}>
                <div className={styles.summaryThumb}>
                  <img src={item.image_url} alt={item.name} />
                  <span className={styles.qtyBadge}>{item.quantity}</span>
                </div>
                <span className={styles.summaryName}>{item.name}</span>
                <span className={styles.summaryPrice}>
                  {formatPrice(item.price * item.quantity)}
                </span>
              </div>
            ))}
            <hr className={styles.divider} />
            <div className={styles.totals}>
              <div className={styles.totalRow}>
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className={styles.totalRow}>
                <span>Shipping</span>
                <span>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
              </div>
              <div className={styles.totalRow}>
                <span>Tax (est.)</span>
                <span>{formatPrice(tax)}</span>
              </div>
              <div className={`${styles.totalRow} ${styles.grandTotal}`}>
                <span>Order total</span>
                <strong>{formatPrice(total)}</strong>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
