import { Navigate, Route, Routes } from 'react-router-dom';
import Header from './components/Header.jsx';
import Home from './pages/Home.jsx';
import Auth from './pages/Auth.jsx';
import Cart from './pages/Cart.jsx';
import Orders from './pages/Orders.jsx';
import Product from './pages/Product.jsx';
import Admin from './pages/Admin.jsx';
import { PaymentSuccess, PaymentCancel } from './pages/Payment.jsx';
import { useAuth } from './context/AuthContext.jsx';

function Protected({ children, admin = false }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="container-shell py-24 text-center text-zinc-500">Loading account…</div>;
  if (!user) return <Navigate to="/login" replace/>;
  if (admin && user.role !== 'admin') return <Navigate to="/" replace/>;
  return children;
}

export default function App() {
  return <div className="min-h-screen bg-ink text-zinc-100"><Header/><Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/login" element={<Auth/>}/>
    <Route path="/register" element={<Auth mode="register"/>}/>
    <Route path="/cart" element={<Cart/>}/>
    <Route path="/product/:id" element={<Product/>}/>
    <Route path="/orders" element={<Protected><Orders/></Protected>}/>
    <Route path="/admin" element={<Protected admin><Admin/></Protected>}/>
    <Route path="/payment/success" element={<Protected><PaymentSuccess/></Protected>}/>
    <Route path="/payment/cancel" element={<PaymentCancel/>}/>
    <Route path="*" element={<main className="container-shell py-24 text-center"><h1 className="text-3xl font-black">Page not found</h1></main>}/>
  </Routes><footer className="border-t border-white/10 py-8 text-center text-xs text-zinc-600">© {new Date().getFullYear()} Demo-ecommerce. Built for demo use.</footer></div>;
}
