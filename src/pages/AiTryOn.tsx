import { useEffect, useMemo, useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getProduct, products } from '../data/products';
import { useApp } from '../context/AppContext';
import Icon from '../components/Icon';
import ProductCard from '../components/ProductCard';
import styles from './AiTryOn.module.css';

const defaultSwatches = ['#2B4566', '#1A1A1A', '#E3E0D8'];

export default function AiTryOn() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useApp();
  const product = id ? getProduct(id) : undefined;

  const [mode, setMode] = useState<'model' | 'photo'>('model');
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState(0);
  const [saved, setSaved] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const recommendations = useMemo(() => {
    if (!product) return [];
    const sameCategory = products.filter(
      (item) => item.category === product.category && item.id !== product.id,
    );
    const others = products.filter(
      (item) => item.id !== product.id && !sameCategory.includes(item),
    );
    return [...sameCategory, ...others].slice(0, 2);
  }, [product]);

  useEffect(() => {
    return () => {
      if (photoUrl) URL.revokeObjectURL(photoUrl);
    };
  }, [photoUrl]);

  if (!product || !product.tryOn.available) {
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
            AI Try-On isn’t available for this piece yet.
          </p>
        </div>
      </div>
    );
  }

  const onUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    setPhotoUrl(URL.createObjectURL(file));
    setMode('photo');
  };

  const saveLook = () => {
    if (!isFavorite(product.id)) toggleFavorite(product.id);
    setSaved(true);
  };

  const swatches =
    product.colors.length > 0
      ? product.colors.map((color) =>
          color.toLowerCase() === 'black' ? '#1A1A1A' : '#B8A99A',
        )
      : defaultSwatches;

  return (
    <div className={styles.page}>
      <div className={styles.topbar}>
        <div className={styles.titleRow}>
          <button
            type="button"
            className="icon-btn"
            aria-label="Back"
            onClick={() => navigate(-1)}
          >
            <Icon name="back" size={22} />
          </button>
          <h1 className={styles.title}>AI Try-On</h1>
        </div>
        <span className={`${styles.demoPill} pill pill--light`}>Demo Preview</span>
      </div>

      <div className={styles.body}>
        <div className={styles.toggle} role="group" aria-label="Try-on mode">
          <button
            type="button"
            className={`${styles.toggleBtn} ${mode === 'model' ? styles.active : ''}`}
            aria-pressed={mode === 'model'}
            onClick={() => setMode('model')}
          >
            Model Preview
          </button>
          <button
            type="button"
            className={`${styles.toggleBtn} ${mode === 'photo' ? styles.active : ''}`}
            aria-pressed={mode === 'photo'}
            onClick={() => setMode('photo')}
          >
            My Photo
          </button>
        </div>

        <div className={styles.preview}>
          {mode === 'model' || photoUrl ? (
            <>
              <img
                className={styles.previewImage}
                src={photoUrl ?? product.tryOn.modelImage}
                alt={mode === 'model' ? `${product.name} on model` : 'Your uploaded photo'}
              />
              <span className={styles.previewOverlay}>
                {product.name} · {mode === 'model' ? 'Demo model preview' : 'Local preview only'}
              </span>
            </>
          ) : (
            <div className={styles.uploadPrompt}>
              <Icon name="camera" size={30} />
              <p>
                Add a photo to preview this piece on you. It stays on this device
                and is never uploaded.
              </p>
              <button
                type="button"
                className={styles.uploadBtn}
                onClick={() => fileInputRef.current?.click()}
              >
                <Icon name="upload" size={17} />
                Upload photo
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                hidden
                aria-hidden="true"
                onChange={onUpload}
              />
            </div>
          )}
        </div>

        <div className={styles.swatches} role="group" aria-label="Color options">
          {swatches.map((color, index) => (
            <button
              key={color}
              type="button"
              className={`${styles.swatch} ${selectedColor === index ? styles.selected : ''}`}
              style={{ backgroundColor: color }}
              aria-pressed={selectedColor === index}
              aria-label={`Color option ${index + 1}`}
              onClick={() => setSelectedColor(index)}
            />
          ))}
          <span className={styles.swatchLabel}>
            Color {selectedColor + 1} · demo
          </span>
        </div>

        <div className={styles.actions}>
          <button type="button" className="btn btn--dark btn--block" onClick={saveLook}>
            <Icon name="heart" size={18} />
            Save This Look
          </button>
          {saved && (
            <p className={styles.savedNote}>
              Saved to My Types — this is a concept preview, not a real render.
            </p>
          )}
          <button
            type="button"
            className="btn btn--outline btn--block"
            onClick={() => navigate('/')}
          >
            Try Another Item
          </button>
        </div>

        <div className={styles.recommended}>
          <div className={styles.recommendedHead}>
            <h2 className={styles.recommendedTitle}>You might also like</h2>
          </div>
          <div className={styles.recommendedGrid}>
            {recommendations.map((item) => (
              <ProductCard key={item.id} product={item} compact />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
