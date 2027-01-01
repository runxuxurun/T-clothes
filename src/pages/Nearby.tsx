import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { stores } from '../data/stores';
import { formatDistance } from '../lib/format';
import Icon from '../components/Icon';
import styles from './Nearby.module.css';

const radii = [5, 10, 15];

const bounds = {
  minLat: 38.5428,
  maxLat: 38.5462,
  minLng: -121.7412,
  maxLng: -121.7364,
};

function project(lat: number, lng: number) {
  const x =
    ((lng - bounds.minLng) / (bounds.maxLng - bounds.minLng)) * 100;
  const y =
    ((bounds.maxLat - lat) / (bounds.maxLat - bounds.minLat)) * 100;
  return { x, y };
}

export default function Nearby() {
  const navigate = useNavigate();
  const [radius, setRadius] = useState(5);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<string | null>(null);
  const [locationNote, setLocationNote] = useState<string | null>(null);

  const visible = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return stores.filter(
      (store) =>
        store.distanceMi <= radius &&
        (normalized === '' ||
          store.name.toLowerCase().includes(normalized) ||
          store.tagline?.toLowerCase().includes(normalized)),
    );
  }, [radius, query]);

  const locate = () => {
    if (!('geolocation' in navigator)) {
      setLocationNote('Location unavailable. Showing Davis, CA demo distances.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      () => {
        setLocationNote(
          'Location found. Distances are still demo estimates for this preview.',
        );
      },
      () => {
        setLocationNote('Location denied. Showing Davis, CA demo distances.');
      },
      { timeout: 8000 },
    );
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Nearby</h1>
        <button type="button" className={styles.locate} onClick={locate}>
          <Icon name="compass" size={17} />
          Use my location
        </button>
      </header>

      <div className={styles.search}>
        <Icon name="search" size={18} />
        <input
          type="search"
          aria-label="Search shops"
          placeholder="Search shops"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      <div className={styles.radiusRow} role="group" aria-label="Search radius">
        {radii.map((miles) => (
          <button
            key={miles}
            type="button"
            className="chip"
            aria-pressed={radius === miles}
            onClick={() => setRadius(miles)}
          >
            {miles} mi
          </button>
        ))}
      </div>

      <div className={styles.map}>
        <svg
          className={styles.mapSvg}
          viewBox="0 0 390 280"
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-label="Demo map of nearby vintage shops in Davis"
        >
          <rect width="390" height="280" fill="#F1EDE5" />
          <path
            d="M-20 60 C 80 40, 180 90, 420 50"
            stroke="#E5DFD3"
            strokeWidth="14"
            fill="none"
          />
          <path
            d="M-20 150 C 110 130, 230 170, 420 140"
            stroke="#E5DFD3"
            strokeWidth="18"
            fill="none"
          />
          <path
            d="M60 -20 C 80 90, 50 180, 90 300"
            stroke="#E5DFD3"
            strokeWidth="12"
            fill="none"
          />
          <path
            d="M250 -20 C 230 100, 280 190, 250 300"
            stroke="#E5DFD3"
            strokeWidth="10"
            fill="none"
          />
          <ellipse cx="330" cy="70" rx="58" ry="38" fill="#C7D9BB" />
          <path
            d="M-20 300 C 40 230, 120 250, 180 300 Z"
            fill="#80C6DA"
            opacity="0.8"
          />
          {stores.map((store, storeIndex) => {
            const { x, y } = project(store.coordinates.lat, store.coordinates.lng);
            const cx = 20 + x * 0.9;
            const cy = 24 + y * 0.86;
            const active = selected === store.id;
            return (
              <g
                key={store.id}
                className={styles.pin}
                onClick={() => {
                  setSelected(store.id);
                  document
                    .getElementById(`store-${store.id}`)
                    ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }}
              >
                <circle
                  cx={cx}
                  cy={cy - 16}
                  r={active ? 15 : 13}
                  fill={active ? '#211E1B' : '#BA4836'}
                />
                <circle cx={cx} cy={cy - 16} r={4} fill="#FBF9F5" />
                <path
                  d={`M${cx} ${cy - 2} L${cx} ${cy + 16}`}
                  stroke={active ? '#211E1B' : '#BA4836'}
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <text
                  x={cx}
                  y={cy - 11}
                  textAnchor="middle"
                  fill="#FBF9F5"
                  fontSize="11"
                  fontWeight="700"
                >
                  {storeIndex + 1}
                </text>
              </g>
            );
          })}
        </svg>
        <span className={styles.mapLabel}>Demo map — not live traffic or stock</span>
      </div>

      {locationNote && <p className={styles.locationNote}>{locationNote}</p>}

      <div className={styles.list}>
        {visible.length > 0 ? (
          visible.map((store, index) => (
            <button
              key={store.id}
              id={`store-${store.id}`}
              type="button"
              className={styles.storeCard}
              onClick={() => navigate(`/shop/${store.id}`)}
            >
              <span className={styles.number}>{index + 1}</span>
              <img className={styles.avatar} src={store.avatar} alt="" />
              <span className={styles.info}>
                <span className={styles.name}>{store.name}</span>
                <span className={styles.meta}>
                  <span>{formatDistance(store.distanceMi)} away · demo</span>
                  <span aria-hidden="true">·</span>
                  <span>{store.hours[0].hours}</span>
                </span>
              </span>
              <Icon className={styles.arrow} name="chevron-right" size={20} />
            </button>
          ))
        ) : (
          <p className={styles.empty}>No shops match that search or radius.</p>
        )}
      </div>
    </div>
  );
}
