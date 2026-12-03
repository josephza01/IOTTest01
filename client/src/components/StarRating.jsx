import styles from './StarRating.module.css';

export default function StarRating({ rating = 0, count = 0, size = 'md', showCount = true }) {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.3;

  for (let i = 0; i < 5; i++) {
    if (i < fullStars) {
      stars.push('full');
    } else if (i === fullStars && hasHalf) {
      stars.push('half');
    } else {
      stars.push('empty');
    }
  }

  return (
    <div className={`${styles.rating} ${styles[size]}`}>
      <div className={styles.stars} title={`${rating} out of 5 stars`}>
        {stars.map((type, i) => (
          <svg key={i} className={`${styles.star} ${styles[type]}`} viewBox="0 0 24 24" fill="none">
            {type === 'half' ? (
              <>
                <defs>
                  <linearGradient id={`half-${i}`}>
                    <stop offset="50%" stopColor="var(--color-star)" />
                    <stop offset="50%" stopColor="var(--color-star-empty)" />
                  </linearGradient>
                </defs>
                <path
                  d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                  fill={`url(#half-${i})`}
                />
              </>
            ) : (
              <path
                d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                fill={type === 'full' ? 'var(--color-star)' : 'var(--color-star-empty)'}
              />
            )}
          </svg>
        ))}
      </div>
      {showCount && count > 0 && (
        <span className={styles.count}>{count.toLocaleString()}</span>
      )}
    </div>
  );
}
