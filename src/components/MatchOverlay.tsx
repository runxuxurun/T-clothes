import { useEffect } from 'react';
import type { Product } from '../types';
import { user } from '../data/user';
import { formatPrice } from '../lib/format';
import Icon from './Icon';
import flame from '../assets/flame.png';
import styles from './MatchOverlay.module.css';

interface MatchOverlayProps {
  product: Product;
  onClose: () => void;
  onViewDetails: () => void;
  onTryOn: () => void;
}

export default function MatchOverlay({
  product,
  onClose,
  onViewDetails,
  onTryOn,
}: MatchOverlayProps) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className={styles.overlay} role="dialog" aria-modal="true" aria-label="It's a match">
      <div className={styles.panel}>
        <div className={styles.topbar}>
          <button
            type="button"
            className="icon-btn icon-btn--ghost"
            aria-label="Close"
            onClick={onClose}
          >
            <Icon name="close" size={20} />
          </button>
        </div>

        <p className={styles.headline}>
          It’s a <em>Match!</em>
        </p>
        <p className={styles.sub}>Saved to My Types. No one has to approve.</p>

        <div className={styles.stage}>
          <img className={styles.avatar} src={user.avatar} alt={user.name} />
          <img className={styles.product} src={product.images[0]} alt={product.name} />
          <img className={styles.flame} src={flame} alt="" aria-hidden="true" />
          <div className={styles.nameTag}>
            <span className={styles.name}>{product.name}</span>
            <span className={styles.price}>{formatPrice(product.price)}</span>
          </div>
        </div>

        <div className={styles.actions}>
          <button type="button" className="btn btn--primary btn--block" onClick={onViewDetails}>
            View Item Details
          </button>
          <button type="button" className="btn btn--outline btn--block" onClick={onClose}>
            Keep Swiping
          </button>
          {product.tryOn.available && (
            <button type="button" className={styles.tryon} onClick={onTryOn}>
              Try it on with AI →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
