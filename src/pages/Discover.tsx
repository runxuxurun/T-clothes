import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Category, Product } from '../types';
import { products } from '../data/products';
import { getStore } from '../data/stores';
import { formatDistance, formatPrice } from '../lib/format';
import { loadJson, saveJson } from '../lib/storage';
import { useApp } from '../context/AppContext';
import Icon from '../components/Icon';
import MatchOverlay from '../components/MatchOverlay';
import styles from './Discover.module.css';

type Filter = Category | 'All';

const categories: Filter[] = [
  'All',
  'Dresses',
  'Jackets',
  'Tops',
  'Bottoms',
  'Accessories',
];

interface SwipeEvent {
  id: string;
  action: 'like' | 'skip';
  wasFavorite: boolean;
}

const isFilter = (value: unknown): value is Filter =>
  typeof value === 'string' &&
  (value === 'All' || categories.slice(1).includes(value as Category));

export default function Discover() {
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useApp();

  const [filter, setFilter] = useState<Filter>(() => {
    const stored = loadJson<unknown>('discover.filter', 'All');
    return isFilter(stored) ? stored : 'All';
  });
  const [index, setIndex] = useState<number>(() => {
    const stored = loadJson<unknown>('discover.index', 0);
    return typeof stored === 'number' && Number.isFinite(stored) ? stored : 0;
  });
  const [history, setHistory] = useState<SwipeEvent[]>([]);
  const [matched, setMatched] = useState<Product | null>(null);
  const [filterOpen, setFilterOpen] = useState(false);

  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [leaving, setLeaving] = useState<'left' | 'right' | null>(null);

  const startRef = useRef<{ x: number; y: number } | null>(null);
  const movedRef = useRef(0);
  const leaveTimer = useRef<number | null>(null);

  const filtered = useMemo(
    () =>
      filter === 'All'
        ? products
        : products.filter((product) => product.category === filter),
    [filter],
  );

  const current = index < filtered.length ? filtered[index] : null;

  useEffect(() => {
    saveJson('discover.filter', filter);
  }, [filter]);

  useEffect(() => {
    const clamped = Math.min(index, Math.max(0, filtered.length - 1));
    saveJson('discover.index', clamped);
  }, [index, filtered.length]);

  useEffect(() => {
    return () => {
      if (leaveTimer.current) window.clearTimeout(leaveTimer.current);
    };
  }, []);

  const commit = useCallback(
    (product: Product, action: 'like' | 'skip', wasFavorite: boolean) => {
      if (action === 'like' && !wasFavorite) {
        toggleFavorite(product.id);
      }
      setHistory((prev) => [...prev, { id: product.id, action, wasFavorite }]);
      setIndex((prev) => prev + 1);
      setMatched(action === 'like' ? product : null);
    },
    [toggleFavorite],
  );

  const swipeOut = useCallback(
    (product: Product, action: 'like' | 'skip') => {
      if (leaving) return;
      const wasFavorite = isFavorite(product.id);
      setLeaving(action === 'like' ? 'right' : 'left');
      leaveTimer.current = window.setTimeout(() => {
        setOffset({ x: 0, y: 0 });
        setDragging(false);
        setLeaving(null);
        commit(product, action, wasFavorite);
      }, 240);
    },
    [commit, isFavorite, leaving],
  );

  const undo = useCallback(() => {
    if (history.length === 0) return;
    const last = history[history.length - 1];
    setHistory((prev) => prev.slice(0, -1));
    setIndex((prev) => Math.max(0, prev - 1));
    if (last.action === 'like' && !last.wasFavorite) {
      toggleFavorite(last.id);
    }
    setMatched(null);
  }, [history, toggleFavorite]);

  const restart = useCallback(() => {
    setIndex(0);
    setHistory([]);
    setMatched(null);
  }, []);

  const clearFilter = useCallback(() => {
    setFilter('All');
    setIndex(0);
    setHistory([]);
  }, []);

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (leaving || matched) return;
    startRef.current = { x: event.clientX, y: event.clientY };
    movedRef.current = 0;
    setDragging(true);
    (event.currentTarget as HTMLDivElement).setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging || !startRef.current) return;
    const dx = event.clientX - startRef.current.x;
    const dy = event.clientY - startRef.current.y;
    movedRef.current = Math.max(movedRef.current, Math.abs(dx) + Math.abs(dy));
    setOffset({ x: dx, y: dy });
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging || !current) return;
    const dx = event.clientX - (startRef.current?.x ?? event.clientX);
    startRef.current = null;
    setDragging(false);
    if (dx > 96) {
      swipeOut(current, 'like');
    } else if (dx < -96) {
      swipeOut(current, 'skip');
    } else {
      setOffset({ x: 0, y: 0 });
    }
  };

  const onClickCard = () => {
    if (movedRef.current < 8 && current) {
      navigate(`/item/${current.id}`);
    }
    movedRef.current = 0;
  };

  const rotate = Math.max(-14, Math.min(14, offset.x / 18));
  const likeOpacity = Math.max(0, Math.min(1, offset.x / 90));
  const nopeOpacity = Math.max(0, Math.min(1, -offset.x / 90));

  const cardClass = [
    styles.card,
    leaving === 'right' ? styles.leaveRight : '',
    leaving === 'left' ? styles.leaveLeft : '',
    leaving ? styles.leaving : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Find your type.</h1>
          <p className={styles.tagline}>Not your situationship.</p>
        </div>
        <div className={styles.headerActions}>
          <button
            type="button"
            className="icon-btn"
            aria-label="Undo last swipe"
            disabled={history.length === 0}
            onClick={undo}
          >
            <Icon name="undo" size={22} />
          </button>
          <button
            type="button"
            className="icon-btn"
            aria-label="Filter"
            aria-expanded={filterOpen}
            onClick={() => setFilterOpen(true)}
          >
            <Icon name="filter" size={22} />
          </button>
        </div>
      </header>

      <section className={styles.deck} aria-live="polite">
        {current ? (
          <div
            className={cardClass}
            style={{
              transform: leaving
                ? undefined
                : `translate(${offset.x}px, ${offset.y}px) rotate(${rotate}deg)`,
              transition: dragging ? 'none' : undefined,
            }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={() => {
              setDragging(false);
              setOffset({ x: 0, y: 0 });
            }}
            onClick={onClickCard}
            role="button"
            tabIndex={0}
            aria-label={`${current.name}, ${formatPrice(current.price)}. Tap for details, swipe to like or skip.`}
            onKeyDown={(event) => {
              if (event.key === 'ArrowRight') swipeOut(current, 'like');
              if (event.key === 'ArrowLeft') swipeOut(current, 'skip');
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                navigate(`/item/${current.id}`);
              }
            }}
          >
            <img className={styles.image} src={current.images[0]} alt={current.name} draggable={false} />
            <span className={styles.scrim} />
            {likeOpacity > 0 && (
              <span
                className={`${styles.badge} ${styles.badgeLike}`}
                style={{ opacity: likeOpacity }}
              >
                Like
              </span>
            )}
            {nopeOpacity > 0 && (
              <span
                className={`${styles.badge} ${styles.badgeNope}`}
                style={{ opacity: nopeOpacity }}
              >
                Nope
              </span>
            )}
            <div className={styles.info}>
              <p className={styles.name}>{current.name}</p>
              <p className={styles.price}>{formatPrice(current.price)}</p>
              <div className={styles.chips}>
                <span className="pill pill--light">
                  {current.sizeLabel ?? 'Size unknown'}
                </span>
                <span className="pill pill--light">{current.condition}</span>
                <span className="pill pill--light">
                  {current.sold
                    ? 'Sold'
                    : current.stockUnknown
                      ? 'Check stock'
                      : 'In store'}
                </span>
              </div>
              <span className={styles.store}>
                <Icon name="pin" size={16} />
                {getStore(current.storeId)?.name} ·{' '}
                {formatDistance(current.distanceMi)} away
              </span>
            </div>
          </div>
        ) : (
          <div className={styles.empty}>
            <span className={styles.emptyIcon}>
              <Icon name="sparkles" size={28} />
            </span>
            <p className={styles.emptyTitle}>
              {filtered.length === 0
                ? 'Nothing here yet'
                : filter === 'All'
                  ? 'You’ve seen them all'
                  : `You’ve seen every ${filter.toLowerCase()} piece`}
            </p>
            <p className={styles.emptyText}>
              {filtered.length === 0
                ? 'No items match this filter right now. Clear it to keep browsing.'
                : filter === 'All'
                ? 'Start over to browse the rack again, or head to My Types to revisit your saves.'
                : 'Start this type over, or clear the filter to see the whole rack.'}
            </p>
            <div className={styles.emptyActions}>
              {filter !== 'All' && (
                <button type="button" className="chip" onClick={clearFilter}>
                  Clear filter
                </button>
              )}
              <button type="button" className="btn btn--primary" onClick={restart}>
                Browse again
              </button>
            </div>
          </div>
        )}
      </section>

      {current && (
        <div className={styles.actions}>
          <button
            type="button"
            className={`${styles.actionBtn} ${styles.actionBtnSkip}`}
            aria-label="Skip"
            disabled={Boolean(leaving)}
            onClick={() => swipeOut(current, 'skip')}
          >
            <Icon name="x" size={26} />
          </button>
          <button
            type="button"
            className={`${styles.actionBtn} ${styles.actionBtnLike}`}
            aria-label="Like and save"
            disabled={Boolean(leaving)}
            onClick={() => swipeOut(current, 'like')}
          >
            <Icon name="heart" size={26} />
          </button>
        </div>
      )}

      {filterOpen && (
        <>
          <button
            type="button"
            className={styles.sheetBackdrop}
            aria-label="Close filters"
            onClick={() => setFilterOpen(false)}
          />
          <div className={styles.sheet} role="dialog" aria-label="Filter items">
            <div className={styles.sheetHeader}>
              <p className={styles.sheetTitle}>Filter by type</p>
              <button
                type="button"
                className="icon-btn"
                aria-label="Close filters"
                onClick={() => setFilterOpen(false)}
              >
                <Icon name="close" size={20} />
              </button>
            </div>
            <div className={styles.chipsWrap}>
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className="chip"
                  aria-pressed={filter === category}
                  onClick={() => {
                    setFilter(category);
                    setIndex(0);
                    setHistory([]);
                    setFilterOpen(false);
                  }}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </>
      )}

      {matched && (
        <MatchOverlay
          product={matched}
          onClose={() => setMatched(null)}
          onViewDetails={() => navigate(`/item/${matched.id}`)}
          onTryOn={() => navigate(`/try-on/${matched.id}`)}
        />
      )}
    </div>
  );
}
