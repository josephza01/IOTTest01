import { useState, useEffect } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import styles from './Orders.module.css';

function formatPrice(price) {
  return Number(price).toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
  });
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function Orders() {
  const { isAuthenticated } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isAuthenticated) return;
    api.getOrders()
      .then(setOrders)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return <Navigate to={`/login?redirect=/orders`} replace />;
  }

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner" />
      </div>
    );
  }

  return (
    <div className={`container ${styles.orders}`}>
      <h1 className={styles.title}>Your Orders</h1>

      {error && <div className="alert alert-error">{error}</div>}

      {!loading && orders.length === 0 && (
        <div className={styles.empty}>
          <h2 className={styles.emptyTitle}>No orders yet</h2>
          <p className={styles.emptyText}>
            When you place an order, it will show up here.
          </p>
          <Link to="/products" className="btn btn-primary btn-lg">
            Start shopping
          </Link>
        </div>
      )}

      <div className={styles.orderList}>
        {orders.map((order) => (
          <div className={styles.orderCard} key={order.id}>
            <div className={styles.orderHeader}>
              <div className={styles.orderMeta}>
                <span className={styles.metaLabel}>
                  Order placed{' '}
                  <strong>{formatDate(order.created_at)}</strong>
                </span>
                <span className={styles.metaLabel}>
                  Total{' '}
                  <strong>{formatPrice(order.total)}</strong>
                </span>
                <span className={styles.metaLabel}>
                  Ship to{' '}
                  <strong>{order.shipping_name}</strong>
                </span>
              </div>
              <span className={`badge ${order.status === 'confirmed' ? 'badge-success' : 'badge-primary'}`}>
                {order.status}
              </span>
            </div>

            <div className={styles.orderBody}>
              <div className={styles.orderItems}>
                {order.items.map((item) => (
                  <div className={styles.orderItem} key={item.id}>
                    <Link to={`/products/${item.product_id}`} className={styles.itemImageWrap}>
                      <img src={item.image_url} alt={item.product_name} className={styles.itemImage} />
                    </Link>
                    <div className={styles.itemInfo}>
                      <Link
                        to={`/products/${item.product_id}`}
                        className={styles.itemName}
                      >
                        {item.product_name}
                      </Link>
                      <span className={styles.itemQty}>Qty: {item.quantity}</span>
                    </div>
                    <span className={styles.itemPrice}>
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className={styles.orderShip}>
                <h3 className={styles.shipTitle}>Delivered to</h3>
                <p className={styles.shipName}>{order.shipping_name}</p>
                <p className={styles.shipAddress}>{order.shipping_address}</p>
                <p className={styles.shipAddress}>
                  {order.shipping_city}, {order.shipping_state} {order.shipping_zip}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
