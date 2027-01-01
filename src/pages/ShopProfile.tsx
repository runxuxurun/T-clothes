import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getStore } from '../data/stores';
import { productsByStore } from '../data/products';
import { useApp } from '../context/AppContext';
import type { Category } from '../types';
import Icon from '../components/Icon';
import ProductCard from '../components/ProductCard';
import styles from './ShopProfile.module.css';

type Filter = Category | 'All';

export default function ShopProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isFollowing, toggleFollow } = useApp();
  const store = id ? getStore(id) : undefined;
  const [filter, setFilter] = useState<Filter>('All');

  const items = useMemo(
    () => (store ? productsByStore(store.id) : []),
    [store],
  );

  const categories = useMemo<Filter[]>(
    () => [
      'All',
      ...Array.from(new Set(items.map((item) => item.category))),
    ],
    [items],
  );

  const visible = useMemo(
    () =>
      filter === 'All'
        ? items
        : items.filter((item) => item.category === filter),
    [filter, items],
  );

  if (!store) {
    return (
      <div className={styles.page}>
        <div style={{ padding: 20 }}>
          <button
            type="button"
            className="icon-btn"
            aria-label="Back"
            onClick={() => navigate(-1)}
          >
            <Icon name="back" size={22} />
          </button>
          <p style={{ marginTop: 20, color: 'var(--secondary)' }}>
            This shop isn’t available.
          </p>
        </div>
      </div>
    );
  }

  const openMaps = () =>
    window.open(store.mapsUrl, '_blank', 'noopener,noreferrer');

  const share = async () => {
    const text = `${store.name} on T-clothes`;
    if (navigator.share) {
      try {
        await navigator.share({ title: store.name, text, url: store.mapsUrl });
      } catch {
        // User dismissed the share sheet.
      }
    } else {
      try {
        await navigator.clipboard.writeText(store.mapsUrl);
      } catch {
        // Clipboard unavailable; nothing else to do.
      }
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.topbar}>
        <button
          type="button"
          className="icon-btn"
          aria-label="Back"
          onClick={() => navigate(-1)}
        >
          <Icon name="back" size={22} />
        </button>
        <button
          type="button"
          className="icon-btn"
          aria-label="Share shop"
          onClick={share}
        >
          <Icon name="share" size={20} />
        </button>
      </div>

      <div className={styles.hero}>
        <div className={styles.identity}>
          <img className={styles.avatar} src={store.avatar} alt="" />
          <div>
            <h1 className={styles.name}>{store.name}</h1>
            {store.tagline && <p className={styles.tagline}>{store.tagline}</p>}
          </div>
        </div>

        <div className={styles.heroActions}>
          <button
            type="button"
            className={`btn ${isFollowing(store.id) ? 'btn--outline' : 'btn--primary'}`}
            aria-pressed={isFollowing(store.id)}
            onClick={() => toggleFollow(store.id)}
          >
            {isFollowing(store.id) ? 'Following' : 'Follow'}
          </button>
          <button type="button" className="btn btn--outline" onClick={openMaps}>
            <Icon name="maps" size={17} />
            Directions
          </button>
        </div>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statValue}>{store.distanceMi} mi</span>
            <span className={styles.statLabel}>away · demo</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>{store.hours[0].days}</span>
            <span className={styles.statLabel}>{store.hours[0].hours}</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>{items.length}</span>
            <span className={styles.statLabel}>on the rack</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>1-of-1</span>
            <span className={styles.statLabel}>each piece</span>
          </div>
        </div>

        <p className={styles.about}>{store.description}</p>

        <div className={styles.detailRows}>
          <span className={styles.detailRow}>
            <Icon name="pin" size={18} />
            {store.address} ({store.isDemo ? 'demo address' : store.city})
          </span>
          <span className={styles.detailRow}>
            <Icon name="compass" size={18} />
            {store.hours.map((row) => `${row.days} ${row.hours}`).join(' · ')}
          </span>
          {store.phone && (
            <a className={styles.detailRow} href={`tel:${store.phone.replace(/[^+\d]/g, '')}`}>
              <Icon name="phone" size={18} />
              {store.phone}
            </a>
          )}
          {store.instagram && (
            <span className={styles.detailRow}>
              <Icon name="share" size={18} />
              {store.instagram}
            </span>
          )}
        </div>
      </div>

      <div className={styles.chips} role="group" aria-label="Filter this shop’s pieces">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className="chip"
            aria-pressed={filter === category}
            onClick={() => setFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className={styles.sectionHead}>
        <h2 className={styles.sectionTitle}>The rack</h2>
        <span className={styles.count}>{visible.length} pieces</span>
      </div>

      {visible.length > 0 ? (
        <div className={styles.grid}>
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className={styles.empty}>Nothing in this type right now.</p>
      )}

      {store.isDemo && (
        <p className={styles.demoNote}>
          Demo storefront: names, hours, distances and inventory are a concept
          preview and not verified live stock. Always confirm with the shop
          before visiting.
        </p>
      )}
    </div>
  );
}
