import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer}>
      <button className={styles.backToTop} onClick={scrollToTop}>
        Back to top
      </button>

      <div className={styles.main}>
        <div className={styles.inner}>
          <div className={styles.column}>
            <h4 className={styles.heading}>Get to Know Us</h4>
            <Link to="/products" className={styles.link}>All Products</Link>
            <Link to="/products?category=electronics" className={styles.link}>Electronics</Link>
            <Link to="/products?category=books" className={styles.link}>Books</Link>
            <Link to="/products?category=clothing" className={styles.link}>Clothing</Link>
          </div>
          <div className={styles.column}>
            <h4 className={styles.heading}>Shop By Category</h4>
            <Link to="/products?category=home-kitchen" className={styles.link}>Home & Kitchen</Link>
            <Link to="/products?category=sports-outdoors" className={styles.link}>Sports & Outdoors</Link>
            <Link to="/products?category=toys-games" className={styles.link}>Toys & Games</Link>
          </div>
          <div className={styles.column}>
            <h4 className={styles.heading}>Your Account</h4>
            <Link to="/login" className={styles.link}>Sign In</Link>
            <Link to="/cart" className={styles.link}>Your Cart</Link>
            <Link to="/orders" className={styles.link}>Your Orders</Link>
          </div>
          <div className={styles.column}>
            <h4 className={styles.heading}>Help</h4>
            <span className={styles.link}>Customer Service</span>
            <span className={styles.link}>Returns & Refunds</span>
            <span className={styles.link}>Shipping Info</span>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.inner}>
          <Link to="/" className={styles.bottomLogo}>
            Store<span className={styles.logoDot}>.co</span>
          </Link>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} Store.co — Demo project. Not affiliated with Amazon.
          </p>
        </div>
      </div>
    </footer>
  );
}
