import Layout from './presentation/components/Layout';
import KitchenStats from './presentation/pages/KitchenStats';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider } from './presentation/context/AuthContext';
import { CartProvider } from './presentation/context/CartContext';
import LoginPage from './presentation/pages/LoginPage';
import RegisterPage from './presentation/pages/RegisterPage';
import Dashboard from './presentation/pages/Dashboard';
import MenuPage from './presentation/pages/MenuPage';
import CartPage from './presentation/pages/CartPage';
import KitchenPage from './presentation/pages/KitchenPage';
import ProfilePage from './presentation/pages/ProfilePage';
import OrdersPage from './presentation/pages/OrdersPage';
import ProtectedRoute from './presentation/components/ProtectedRoute';
import './index.css';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Protected Routes wrapped in Layout */}
            <Route element={<Layout><ProtectedRoute><Outlet /></ProtectedRoute></Layout>}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/menu" element={<MenuPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/kitchen" element={<KitchenPage />} />
              <Route path="/kitchen/stats" element={<KitchenStats />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/orders" element={<OrdersPage />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
