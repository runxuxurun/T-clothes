import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { loadList, saveList } from '../lib/storage';

interface AppContextValue {
  favorites: string[];
  following: string[];
  isFavorite: (productId: string) => boolean;
  toggleFavorite: (productId: string) => void;
  isFollowing: (storeId: string) => boolean;
  toggleFollow: (storeId: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>(() =>
    loadList('favorites'),
  );
  const [following, setFollowing] = useState<string[]>(() => loadList('following'));

  const toggleFavorite = useCallback((productId: string) => {
    setFavorites((current) => {
      const next = current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId];
      saveList('favorites', next);
      return next;
    });
  }, []);

  const toggleFollow = useCallback((storeId: string) => {
    setFollowing((current) => {
      const next = current.includes(storeId)
        ? current.filter((id) => id !== storeId)
        : [...current, storeId];
      saveList('following', next);
      return next;
    });
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      favorites,
      following,
      isFavorite: (productId) => favorites.includes(productId),
      toggleFavorite,
      isFollowing: (storeId) => following.includes(storeId),
      toggleFollow,
    }),
    [favorites, following, toggleFavorite, toggleFollow],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
