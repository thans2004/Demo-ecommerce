import { ShoppingCart, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../api.js';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext.jsx';

export default function ProductCard({ product }) {
  const { user } = useAuth();
  async function addToCart() {
    if (!user) return toast.error('Sign in to add items to your cart');
    try {
      await api.post('/cart/items', { productId: product._id, quantity: 1 });
      toast.success('Added to cart');
    } catch (error) { toast.error(error.response?.data?.message || 'Could not add item'); }
  }
  return (
    <article className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-panel transition duration-300 hover:-translate-y-1 hover:border-lime-400/40 hover:shadow-glow">
      <Link to={`/product/${product._id}`} className="relative block aspect-[4/3] overflow-hidden bg-zinc-900">
        <img src={product.image} alt={product.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105"/>
        {product.featured && <span className="absolute left-3 top-3 rounded-full bg-lime-400 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-black">Featured</span>}
        <span className="absolute bottom-3 right-3 rounded-full bg-black/70 p-2 text-white"><ArrowUpRight size={16}/></span>
      </Link>
      <div className="p-4">
        <p className="text-[11px] font-bold uppercase tracking-[.16em] text-lime-400">{product.category}</p>
        <Link to={`/product/${product._id}`} className="mt-1 block min-h-12 font-semibold text-white hover:text-lime-300">{product.name}</Link>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-lg font-black text-white">₹{product.price.toLocaleString('en-IN')}</span>
          <button onClick={addToCart} className="rounded-xl bg-white/10 p-2.5 text-white transition hover:bg-lime-400 hover:text-black" aria-label="Add to cart"><ShoppingCart size={17}/></button>
        </div>
      </div>
    </article>
  );
}
