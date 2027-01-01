import { NavLink } from 'react-router-dom';
import Icon from './Icon';
import styles from './BottomNav.module.css';

const items = [
  { to: '/', label: 'Discover', icon: 'compass' as const },
  { to: '/nearby', label: 'Nearby', icon: 'pin' as const },
  { to: '/types', label: 'My Types', icon: 'sparkles' as const },
  { to: '/profile', label: 'Profile', icon: 'user' as const },
];

export default function BottomNav() {
  return (
    <nav className={styles.nav} aria-label="Primary">
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === '/'}
          className={({ isActive }) =>
            `${styles.item} ${isActive ? styles.active : ''}`
          }
        >
          <Icon name={item.icon} size={24} />
          <span>{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
