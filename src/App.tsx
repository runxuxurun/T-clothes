import { useEffect } from 'react';
import {
  HashRouter,
  Outlet,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import BottomNav from './components/BottomNav';
import Discover from './pages/Discover';
import Nearby from './pages/Nearby';
import MyTypes from './pages/MyTypes';
import Profile from './pages/Profile';
import ItemDetails from './pages/ItemDetails';
import ShopProfile from './pages/ShopProfile';
import AiTryOn from './pages/AiTryOn';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

function NavLayout() {
  return (
    <div className="app-shell">
      <main className="page">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<NavLayout />}>
          <Route path="/" element={<Discover />} />
          <Route path="/nearby" element={<Nearby />} />
          <Route path="/types" element={<MyTypes />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
        <Route path="/item/:id" element={<ItemDetails />} />
        <Route path="/shop/:id" element={<ShopProfile />} />
        <Route path="/try-on/:id" element={<AiTryOn />} />
        <Route path="*" element={<Discover />} />
      </Routes>
    </HashRouter>
  );
}
