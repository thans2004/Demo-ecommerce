import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, UserRound, LogOut, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export default function Header() {
  const { user, logout } = useAuth();
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/85 backdrop-blur-xl">
      <div className="container-shell flex h-18 min-h-[72px] items-center justify-between gap-4">
        <Link to="/" className="text-xl font-black tracking-tight text-white">DEMO<span className="text-lime-400">.</span></Link>
        <nav className="flex items-center gap-5 text-sm text-zinc-300">
          <NavLink to="/" className="hover:text-lime-300">Shop</NavLink>
          {user && <NavLink to="/orders" className="hover:text-lime-300">Orders</NavLink>}
          {user?.role === 'admin' && <NavLink to="/admin" className="flex items-center gap-1 hover:text-lime-300"><ShieldCheck size={15}/> Admin</NavLink>}
          <Link to="/cart" aria-label="Shopping cart" className="rounded-full border border-white/10 p-2.5 hover:border-lime-400/50 hover:text-lime-300"><ShoppingBag size={18}/></Link>
          {user ? <button onClick={logout} className="flex items-center gap-2 hover:text-lime-300"><LogOut size={16}/><span className="hidden sm:inline">Logout</span></button> : <Link to="/login" className="flex items-center gap-2 rounded-full bg-lime-400 px-4 py-2 font-bold text-black hover:bg-lime-300"><UserRound size={16}/> Sign in</Link>}
        </nav>
      </div>
    </header>
  );
}
