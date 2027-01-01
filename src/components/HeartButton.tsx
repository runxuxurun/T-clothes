import Icon from './Icon';
import styles from './HeartButton.module.css';

interface HeartButtonProps {
  active: boolean;
  onToggle: () => void;
  label?: string;
  className?: string;
}

export default function HeartButton({
  active,
  onToggle,
  label = 'Save to My Types',
  className = '',
}: HeartButtonProps) {
  return (
    <button
      type="button"
      className={`${styles.button} ${active ? styles.active : ''} ${className}`}
      aria-pressed={active}
      aria-label={active ? 'Saved. Tap to remove' : label}
      onClick={(event) => {
        event.stopPropagation();
        onToggle();
      }}
    >
      <Icon name={active ? 'heart-filled' : 'heart'} size={20} />
    </button>
  );
}
