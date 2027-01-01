import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Category } from '../types';
import { products } from '../data/products';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import Icon from '../components/Icon';
import styles from './MyTypes.module.css';

type Filter = Category | 'All';

const categories: Filter[] = [
  'All',
  'Dresses',
  'Jackets',
  'Tops',
  'Bottoms',
  'Accessories',
];

export default function MyTypes() {
  const navigate = useNavigate();
  const { favorites } = useApp();
  const [filter, setFilter] = useState<Filter>('All');

  const saved = useMemo(
    () => products.filter((product) => favorites.includes(product.id)),
    [favorites],
  );

  const visible = useMemo(
    () =>
      filter === 'All'
        ? saved
        : saved.filter((product) => product.category === filter),
    [filter, saved],
  );

  const topTags = useMemo(() => {
    const counts = new Map<string, number>();
    saved.forEach((product) =>
      product.tags.forEach((tag) =>
        counts.set(tag, (counts.get(tag) ?? 0) + 1),
      ),
    );
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([tag]) => tag);
  }, [saved]);

  const hasEnoughData = saved.length >= 2;

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>My Types</h1>
        <span className={styles.count}>
          {saved.length} {saved.length === 1 ? 'save' : 'saves'}
        </span>
      </header>

      <div className={styles.chips} role="group" aria-label="Filter saved items">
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

      {visible.length > 0 ? (
        <div className={styles.grid}>
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className={styles.empty}>
          <span className={styles.emptyIcon}>
            <Icon name={saved.length === 0 ? 'heart' : 'sparkles'} size={28} />
          </span>
          <p className={styles.emptyTitle}>
            {saved.length === 0 ? 'Your rack is empty' : 'Nothing in this type'}
          </p>
          <p className={styles.emptyText}>
            {saved.length === 0
              ? 'Swipe right or tap the heart on Discover to save pieces you like. They’ll show up here.'
              : 'No saved pieces match this filter. Try another type.'}
          </p>
          {saved.length === 0 && (
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => navigate('/')}
            >
              Start discovering
            </button>
          )}
        </div>
      )}

      <section className={styles.insight}>
        <span className={styles.insightOrb} aria-hidden="true" />
        <p className={styles.insightLabel}>Your type, so far</p>
        {hasEnoughData ? (
          <>
            <h2 className={styles.insightTitle}>
              You keep coming back to these.
            </h2>
            <p className={styles.insightText}>
              Based only on what you’ve actually saved — no made-up profile. Your
              most-saved tags are below.
            </p>
            <div className={styles.tags}>
              {topTags.map((tag) => (
                <span key={tag} className="pill pill--fog">
                  {tag}
                </span>
              ))}
            </div>
            <div className={styles.cta}>
              <button
                type="button"
                className="btn btn--primary btn--block"
                onClick={() => navigate('/')}
              >
                Find more like this
              </button>
            </div>
          </>
        ) : (
          <>
            <h2 className={styles.insightTitle}>Save a few more pieces.</h2>
            <p className={styles.insightText}>
              We’ll read your type from the tags on pieces you actually save —
              once there are at least two, not before.
            </p>
            <div className={styles.cta}>
              <button
                type="button"
                className="btn btn--primary btn--block"
                onClick={() => navigate('/')}
              >
                Keep swiping
              </button>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
