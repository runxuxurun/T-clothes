import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { user as defaultUser } from '../data/user';
import { products } from '../data/products';
import { loadJson, saveJson } from '../lib/storage';
import { useApp } from '../context/AppContext';
import Icon from '../components/Icon';
import ProductCard from '../components/ProductCard';
import styles from './Profile.module.css';

const styleOptions = [
  'Y2K',
  'Denim',
  'Slip dresses',
  'Streetwear',
  '90s',
  'Cozy',
];

const distanceOptions = ['5 mi', '10 mi', '15 mi'];

type EditableProfile = {
  name: string;
  size: string;
  budget: string;
  distance: string;
  styles: string[];
};

export default function Profile() {
  const navigate = useNavigate();
  const { favorites, following } = useApp();
  const [profile, setProfile] = useState<EditableProfile>(() => {
    const stored = loadJson<Partial<EditableProfile>>('profile', {});
    return {
      name: stored.name ?? defaultUser.name,
      size: stored.size ?? defaultUser.size,
      budget: stored.budget ?? defaultUser.budget,
      distance: stored.distance ?? defaultUser.distance,
      styles: stored.styles ?? defaultUser.styles,
    };
  });
  const [editing, setEditing] = useState(false);

  const savedLooks = useMemo(
    () => products.filter((product) => favorites.includes(product.id)),
    [favorites],
  );

  const save = () => {
    saveJson('profile', profile);
    setEditing(false);
  };

  const toggleStyle = (style: string) => {
    setProfile((current) => ({
      ...current,
      styles: current.styles.includes(style)
        ? current.styles.filter((item) => item !== style)
        : [...current.styles, style],
    }));
  };

  return (
    <div className={styles.page}>
      <div className={styles.topbar}>
        <img className={styles.avatar} src={defaultUser.avatar} alt={profile.name} />
        <button
          type="button"
          className="icon-btn"
          aria-label="Edit profile"
          onClick={() => setEditing(true)}
        >
          <Icon name="filter" size={20} />
        </button>
      </div>

      <div className={styles.nameRow}>
        <h1 className={styles.name}>{profile.name}</h1>
      </div>
      <p className={styles.handle}>{defaultUser.handle}</p>
      <p className={styles.bio}>{defaultUser.bio}</p>

      <div className={styles.editRow}>
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => setEditing(true)}
        >
          Edit profile
        </button>
      </div>

      <div className={styles.stats}>
        <div className={styles.stat}>
          <span className={styles.statValue}>{savedLooks.length}</span>
          <span className={styles.statLabel}>Saved looks</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statValue}>{following.length}</span>
          <span className={styles.statLabel}>Following</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statValue}>{profile.styles.length}</span>
          <span className={styles.statLabel}>Types</span>
        </div>
      </div>

      <div className={styles.sectionHead}>
        <h2 className={styles.sectionTitle}>Preferences</h2>
      </div>
      <div className={styles.prefs}>
        <span className="chip chip--active">Size {profile.size}</span>
        <span className="chip">{profile.budget}</span>
        <span className="chip">{profile.distance}</span>
        {profile.styles.map((style) => (
          <span key={style} className="chip">
            {style}
          </span>
        ))}
      </div>

      <div className={styles.sectionHead}>
        <h2 className={styles.sectionTitle}>Saved Looks</h2>
      </div>
      <div className={styles.looksGrid}>
        {savedLooks.length > 0 ? (
          savedLooks.map((product) => (
            <ProductCard key={product.id} product={product} compact />
          ))
        ) : (
          <p className={styles.emptyLooks}>
            Nothing saved yet. Swipe right on Discover to start a look.
          </p>
        )}
        <button
          type="button"
          className={styles.addLook}
          onClick={() => navigate('/')}
        >
          <span className={styles.addLookIcon}>
            <Icon name="plus" size={22} />
          </span>
          Add a look
        </button>
      </div>

      {editing && (
        <>
          <button
            type="button"
            className={styles.sheetBackdrop}
            aria-label="Close editor"
            onClick={() => setEditing(false)}
          />
          <div className={styles.sheet} role="dialog" aria-label="Edit profile">
            <div className={styles.sheetHeader}>
              <p className={styles.sheetTitle}>Edit profile</p>
              <button
                type="button"
                className="icon-btn"
                aria-label="Close editor"
                onClick={() => setEditing(false)}
              >
                <Icon name="close" size={20} />
              </button>
            </div>

            <div className={styles.field}>
              <label htmlFor="profile-name">Name</label>
              <input
                id="profile-name"
                value={profile.name}
                onChange={(event) =>
                  setProfile((current) => ({ ...current, name: event.target.value }))
                }
              />
            </div>
            <div className={styles.field}>
              <label htmlFor="profile-size">Size</label>
              <select
                id="profile-size"
                value={profile.size}
                onChange={(event) =>
                  setProfile((current) => ({ ...current, size: event.target.value }))
                }
              >
                {['XS', 'S', 'M', 'L', 'XL'].map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </div>
            <div className={styles.field}>
              <label htmlFor="profile-budget">Budget</label>
              <select
                id="profile-budget"
                value={profile.budget}
                onChange={(event) =>
                  setProfile((current) => ({ ...current, budget: event.target.value }))
                }
              >
                {['Under $50', 'Under $100', 'Under $200'].map((budget) => (
                  <option key={budget} value={budget}>
                    {budget}
                  </option>
                ))}
              </select>
            </div>
            <div className={styles.field}>
              <label htmlFor="profile-distance">Distance preference</label>
              <select
                id="profile-distance"
                value={profile.distance}
                onChange={(event) =>
                  setProfile((current) => ({ ...current, distance: event.target.value }))
                }
              >
                {distanceOptions.map((distance) => (
                  <option key={distance} value={distance}>
                    {distance}
                  </option>
                ))}
              </select>
            </div>
            <div className={styles.field}>
              <label>Styles</label>
              <div className={styles.styleChips}>
                {styleOptions.map((style) => (
                  <button
                    key={style}
                    type="button"
                    className="chip"
                    aria-pressed={profile.styles.includes(style)}
                    onClick={() => toggleStyle(style)}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>

            <button type="button" className="btn btn--primary btn--block" onClick={save}>
              Save profile
            </button>
          </div>
        </>
      )}
    </div>
  );
}
