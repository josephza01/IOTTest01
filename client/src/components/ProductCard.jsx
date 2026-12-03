import { Link } from 'react-router-dom';
import StarRating from './StarRating';
import styles from './ProductCard.module.css';

export default function ProductCard({ product }) {
  const priceWhole = Math.floor(product.price);
  const priceFraction = Math.round((product.price % 1) * 100)
    .toString()
    .padStart(2, '0');

  return (
    <Link to={`/products/${product.id}`} className={styles.card} id={`product-card-${product.id}`}>
      <div className={styles.imageWrap}>
        <img
          src={product.image_url}
          alt={product.name}
          className={styles.image}
          loading="lazy"
        />
        {product.featured && (
          <span className={styles.featuredBadge}>Best Seller</span>
        )}
      </div>
      <div className={styles.info}>
        <h3 className={styles.title}>{product.name}</h3>
        <StarRating rating={product.rating} count={product.review_count} size="sm" />
        <div className={styles.price}>
          <span className={styles.priceSymbol}>$</span>
          <span className={styles.priceWhole}>{priceWhole}</span>
          <span className={styles.priceFraction}>{priceFraction}</span>
        </div>
        {product.stock > 0 ? (
          <p className={styles.inStock}>In Stock</p>
        ) : (
          <p className={styles.outOfStock}>Out of Stock</p>
        )}
        {product.category_name && (
          <span className={styles.category}>{product.category_name}</span>
        )}
      </div>
    </Link>
  );
}
