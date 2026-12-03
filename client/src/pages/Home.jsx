import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import api from '../utils/api';
import styles from './Home.module.css';

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.getFeaturedProducts(),
      api.getCategories(),
    ])
      .then(([featuredData, categoriesData]) => {
        setFeatured(featuredData);
        setCategories(categoriesData);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner" />
      </div>
    );
  }

  return (
    <div className={styles.home}>
      {/* Hero Banner */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Discover <span className={styles.heroHighlight}>Amazing</span> Deals
          </h1>
          <p className={styles.heroSubtitle}>
            Shop millions of products at unbeatable prices. Free shipping on orders over $25.
          </p>
          <div className={styles.heroActions}>
            <Link to="/products" className="btn btn-buy btn-lg">
              Shop Now
            </Link>
            <Link to="/products?sort=rating&order=desc" className="btn btn-secondary btn-lg">
              Top Rated
            </Link>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <div className={styles.heroCard}>
            <div className={styles.heroCardIcon}>🚚</div>
            <span>Free Shipping</span>
          </div>
          <div className={styles.heroCard}>
            <div className={styles.heroCardIcon}>🔒</div>
            <span>Secure Payment</span>
          </div>
          <div className={styles.heroCard}>
            <div className={styles.heroCardIcon}>↩️</div>
            <span>Easy Returns</span>
          </div>
          <div className={styles.heroCard}>
            <div className={styles.heroCardIcon}>⭐</div>
            <span>Top Quality</span>
          </div>
        </div>
      </section>

      <div className="container">
        {/* Categories */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Shop by Category</h2>
          <div className={styles.categoryGrid}>
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/products?category=${cat.slug}`}
                className={styles.categoryCard}
                id={`category-${cat.slug}`}
              >
                <div className={styles.categoryImage}>
                  <img src={cat.image_url} alt={cat.name} loading="lazy" />
                </div>
                <div className={styles.categoryInfo}>
                  <h3 className={styles.categoryName}>{cat.name}</h3>
                  <span className={styles.categoryCount}>
                    {cat.product_count} products
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Products */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Featured Products</h2>
            <Link to="/products?sort=rating&order=desc" className={styles.seeAll}>
              See all deals →
            </Link>
          </div>
          <div className={styles.productGrid}>
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Promo Banner */}
        <section className={styles.promoBanner}>
          <div className={styles.promoContent}>
            <h2 className={styles.promoTitle}>New Customer?</h2>
            <p className={styles.promoText}>
              Sign up today and get <strong>10% off</strong> your first order!
            </p>
            <Link to="/register" className="btn btn-buy btn-lg">
              Create Account
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
