import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import styles from './Cart.module.css';

function formatPrice(price) {
  return Number(price).toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
  });
}

export default function Cart() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const {
    items,
    loading,
    updateQuantity,
    removeItem,
    subtotal,
    itemCount,
  } = useCart();

  if (!isAuthenticated) {
    return (
      <div className="container">
        <div className={styles.prompt}>
          <h1 className={styles.promptTitle}>Your Amazon-cart is empty</h1>
          <p className={styles.promptText}>
            Sign in to see the items you've added to your cart.
          </p>
          <Link to={`/login?redirect=/cart`} className="btn btn-primary btn-lg">
            Sign in to view your cart
          </Link>
          <Link to="/products" className="btn btn-secondary btn-lg">
            Continue shopping
          </Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container">
        <div className={styles.prompt}>
          <h1 className={styles.promptTitle}>Your cart is empty</h1>
          <p className={styles.promptText}>
            Browse our catalog and find something you'll love.
          </p>
          <Link to="/products" className="btn btn-primary btn-lg">
            Start shopping
          </Link>
        </div>
      </div>
    );
  }

  const shipping = subtotal > 25 ? 0 : 6.99;

  return (
    <div className={`container ${styles.cart}`}>
      <div className={styles.headingRow}>
        <h1 className={styles.title}>Shopping Cart</h1>
        <span className={styles.count}>
          {itemCount} {itemCount === 1 ? 'item' : 'items'}
        </span>
      </div>

      <div className={styles.layout}>
        <div className={styles.itemsPanel}>
          <div className={styles.itemsList}>
            {items.map((item) => (
              <div className={styles.item} key={item.id}>
                <Link to={`/products/${item.product_id}`} className={styles.itemImageLink}>
                  <img
                    src={item.image_url}
                    alt={item.name}
                    className={styles.itemImage}
                  />
                </Link>
                <div className={styles.itemInfo}>
                  <Link
                    to={`/products/${item.product_id}`}
                    className={styles.itemTitle}
                  >
                    {item.name}
                  </Link>
                  <p className={styles.itemAvailability}>In Stock</p>
                  <div className={styles.itemControls}>
                    <div className={styles.qtyControl}>
                      <button
                        className={styles.qtyBtn}
                        onClick={() => {
                          if (item.quantity > 1) {
                            updateQuantity(item.id, item.quantity - 1);
                          }
                        }}
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className={styles.qtyValue}>{item.quantity}</span>
                      <button
                        className={styles.qtyBtn}
                        onClick={() => {
                          if (item.quantity < item.stock) {
                            updateQuantity(item.id, item.quantity + 1);
                          }
                        }}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                    <button
                      className={styles.deleteBtn}
                      onClick={() => removeItem(item.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
                <div className={styles.itemPrice}>{formatPrice(item.price)}</div>
              </div>
            ))}
          </div>

          <div className={styles.subtotalRow}>
            <span>Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'}):</span>
            <strong>{formatPrice(subtotal)}</strong>
          </div>
        </div>

        <aside className={styles.summary}>
          <div className={styles.summaryBox}>
            <p className={styles.summarySubtotal}>
              Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'}):{' '}
              <strong>{formatPrice(subtotal)}</strong>
            </p>
            <p className={styles.shippingNote}>
              {shipping === 0
                ? 'Your order qualifies for FREE shipping!'
                : `Shipping: ${formatPrice(shipping)} — free over $25`}
            </p>
            <button
              className="btn btn-primary btn-block btn-lg"
              onClick={() => navigate('/checkout')}
            >
              Proceed to Checkout
            </button>
            <Link to="/products" className={styles.continueLink}>
              ← Continue shopping
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
