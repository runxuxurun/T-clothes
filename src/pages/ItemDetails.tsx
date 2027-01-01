import { useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getProduct, productsByStore } from '../data/products';
import { getStore } from '../data/stores';
import { formatDistance, formatPrice } from '../lib/format';
import { useApp } from '../context/AppContext';
import Icon from '../components/Icon';
import HeartButton from '../components/HeartButton';
import ProductCard from '../components/ProductCard';
import styles from './ItemDetails.module.css';

function Section({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={styles.section}>
      <button
        type="button"
        className={`${styles.sectionBtn} ${open ? styles.open : ''}`}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {title}
        <Icon name="chevron-down" size={20} />
      </button>
      {open && <div className={styles.sectionContent}>{children}</div>}
    </div>
  );
}

export default function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useApp();
  const product = id ? getProduct(id) : undefined;
  const store = product ? getStore(product.storeId) : undefined;
  const alternatives = useMemo(
    () =>
      product
        ? productsByStore(product.storeId)
            .filter((item) => item.id !== product.id && !item.sold)
            .slice(0, 2)
        : [],
    [product],
  );

  if (!product || !store) {
    return (
      <div className={styles.page}>
        <div style={{ padding: 24 }}>
          <button type="button" className="icon-btn" aria-label="Back" onClick={() => navigate(-1)}>
            <Icon name="back" size={22} />
          </button>
          <p style={{ marginTop: 20, color: 'var(--secondary)' }}>
            This piece isn’t available anymore.
          </p>
        </div>
      </div>
    );
  }

  const openDirections = () => {
    window.open(store.mapsUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className={styles.page}>
      <div className={styles.gallery}>
        <div className={styles.galleryTrack}>
          {product.images.map((image, imageIndex) => (
            <div className={styles.galleryItem} key={`${image}-${imageIndex}`}>
              <img
                className={styles.galleryImage}
                src={image}
                alt={`${product.name} — photo ${imageIndex + 1}`}
              />
            </div>
          ))}
        </div>
        <div className={styles.topbar}>
          <button
            type="button"
            className="icon-btn icon-btn--ghost"
            aria-label="Back"
            onClick={() => navigate(-1)}
          >
            <Icon name="back" size={22} />
          </button>
          <HeartButton
            active={isFavorite(product.id)}
            onToggle={() => toggleFavorite(product.id)}
          />
        </div>
        {product.images.length > 1 && (
          <div className={styles.dots} aria-hidden="true">
            {product.images.map((_, imageIndex) => (
              <span key={imageIndex} className={`${styles.dot} ${imageIndex === 0 ? styles.active : ''}`} />
            ))}
          </div>
        )}
      </div>

      <div className={styles.body}>
        <div className={styles.priceRow}>
          <p className={styles.price}>{formatPrice(product.price)}</p>
          {product.isDemo && (
            <span className={`${styles.demoBadge} pill pill--light`}>Demo listing</span>
          )}
        </div>
        <h1 className={styles.name}>{product.name}</h1>
        <div className={styles.meta}>
          <span className="pill pill--fog">{product.category}</span>
          <span className="pill">{product.condition}</span>
          <span className="pill">
            {product.sizeLabel ? `Size ${product.sizeLabel}` : 'Size unknown'}
          </span>
        </div>

        {product.sold && (
          <p className={`${styles.notice} ${styles.noticeWarn}`}>
            <Icon name="x" size={18} />
            This piece has sold. Check the shop’s current rack or the
            alternatives below.
          </p>
        )}
        {!product.sold && product.stockUnknown && (
          <p className={styles.notice}>
            <Icon name="pin" size={18} />
            Stock isn’t confirmed right now. Message or call the shop before
            heading over — one-of-one pieces move fast.
          </p>
        )}

        <button
          type="button"
          className={styles.store}
          onClick={() => navigate(`/shop/${store.id}`)}
        >
          <img className={styles.storeAvatar} src={store.avatar} alt="" />
          <span className={styles.storeInfo}>
            <span className={styles.storeName}>{store.name}</span>
            <span className={styles.storeMeta}>
              <span>{formatDistance(product.distanceMi)} away</span>
              <span aria-hidden="true">·</span>
              <span>{store.hours[0].hours}</span>
            </span>
          </span>
          <span className={styles.storeAction}>
            View shop
            <Icon name="chevron-right" size={16} />
          </span>
        </button>

        <div className={styles.sections}>
          <Section title="Size & Fit" defaultOpen>
            <p>
              {product.sizeLabel
                ? `Labeled size ${product.sizeLabel}.`
                : 'Labeled size is unknown — ask the shop to check.'}
            </p>
            {product.measurements && product.measurements.length > 0 && (
              <table className={styles.measureTable}>
                <thead>
                  <tr>
                    <th>Measurement</th>
                    <th>Value</th>
                  </tr>
                </thead>
                <tbody>
                  {product.measurements.map((measurement) => (
                    <tr key={measurement.label}>
                      <td>
                        {measurement.label}
                        {measurement.note ? ` · ${measurement.note}` : ''}
                      </td>
                      <td>{measurement.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            {product.fitNote && <p>{product.fitNote}</p>}
            <p className={styles.note}>
              Flat measurements are taken with the garment laid flat. Body
              measurements are labeled as “fits”. Missing numbers mean the shop
              hasn’t confirmed them — use the question path rather than guessing.
            </p>
          </Section>

          <Section title="Condition & Flaws">
            <p>Condition: {product.condition}.</p>
            {product.material && <p>Material: {product.material}.</p>}
            {product.flaws && product.flaws.length > 0 && (
              <ul className={styles.list}>
                {product.flaws.map((flaw) => (
                  <li key={flaw}>{flaw}</li>
                ))}
              </ul>
            )}
          </Section>

          <Section title="Description">
            <p>{product.description}</p>
            <p className={styles.note}>
              Updated {product.updatedAt}. Tags: {product.tags.join(', ')}.
            </p>
          </Section>
        </div>
      </div>

      {product.sold && alternatives.length > 0 && (
        <div className={styles.alternatives}>
          <h2 className={styles.altTitle}>More from {store.name}</h2>
          <div className={styles.altGrid}>
            {alternatives.map((item) => (
              <ProductCard key={item.id} product={item} compact />
            ))}
          </div>
        </div>
      )}

      <div className={styles.actionBar}>
        {product.sold ? (
          <button
            type="button"
            className="btn btn--primary btn--block"
            onClick={() => navigate(`/shop/${store.id}`)}
          >
            See more from {store.name}
          </button>
        ) : (
          <>
            <button
              type="button"
              className="btn btn--primary"
              onClick={openDirections}
            >
              <Icon name="maps" size={18} />
              Get Directions
            </button>
            {product.tryOn.available && (
              <button
                type="button"
                className="btn btn--outline"
                onClick={() => navigate(`/try-on/${product.id}`)}
              >
                AI Try-On
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
