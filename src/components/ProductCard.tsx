import { useNavigate } from 'react-router-dom';
import type { Product } from '../types';
import { getStore } from '../data/stores';
import { formatDistance, formatPrice } from '../lib/format';
import { useApp } from '../context/AppContext';
import HeartButton from './HeartButton';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

export default function ProductCard({
  product,
  compact = false,
}: ProductCardProps) {
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useApp();
  const store = getStore(product.storeId);

  return (
    <button
      type="button"
      className={styles.card}
      onClick={() => navigate(`/item/${product.id}`)}
      aria-label={`${product.name}, ${formatPrice(product.price)}`}
    >
      <span className={styles.imageWrap}>
        <img
          className={styles.image}
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
        />
        {product.sold && <span className={styles.soldOverlay}>Sold</span>}
        <HeartButton
          className={styles.heart}
          active={isFavorite(product.id)}
          onToggle={() => toggleFavorite(product.id)}
        />
      </span>
      <span className={styles.body}>
        <span className={styles.name}>{product.name}</span>
        {!compact && (
          <span className={styles.meta}>
            <span>{product.condition}</span>
            <span aria-hidden="true">·</span>
            <span>{product.sizeLabel ?? 'Size unknown'}</span>
          </span>
        )}
        <span className={styles.price}>{formatPrice(product.price)}</span>
        {store && (
          <span className={styles.store}>
            {store.name} · {formatDistance(product.distanceMi)}
          </span>
        )}
      </span>
    </button>
  );
}
