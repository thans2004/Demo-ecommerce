import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import api from '../api.js';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext.jsx';

export default function Cart() {
  const { user } = useAuth();
  const [cart, setCart] = useState({ items: [] });
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  async function load() {
    if (!user) return;
    try { const { data } = await api.get('/cart'); setCart(data.cart); }
    catch (error) { toast.error(error.response?.data?.message || 'Unable to load cart'); }
  }
  useEffect(() => { load(); }, [user]);

  async function update(id, quantity) {
    try {
      if (quantity < 1) await api.delete(`/cart/items/${id}`);
      else await api.patch(`/cart/items/${id}`, { quantity });
      await load();
    } catch (error) { toast.error(error.response?.data?.message || 'Could not update cart'); }
  }
  async function checkout() {
    setBusy(true);
    try {
      const { data } = await api.post('/orders/checkout');
      window.location.assign(data.checkoutUrl);
    } catch (error) { toast.error(error.response?.data?.message || 'Checkout could not start'); setBusy(false); }
  }
  if (!user) return <main className="container-shell py-24 text-center"><h1 className="text-3xl font-black">Your cart awaits</h1><p className="mt-3 text-zinc-500">Sign in to view your cart.</p><Link to="/login" className="mt-6 inline-block rounded-full bg-lime-400 px-6 py-3 font-bold text-black">Sign in</Link></main>;
  const total = cart.items.reduce((sum, item) => sum + (item.product?.price || 0) * item.quantity, 0);
  return (
    <main className="container-shell min-h-[70vh] py-12">
      <h1 className="text-3xl font-black text-white">Your cart</h1>
      {!cart.items.length ? <div className="py-20 text-center text-zinc-500">Your cart is empty. <Link to="/" className="text-lime-300">Explore products</Link></div> :
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
          <div className="space-y-3">{cart.items.map(item => item.product && <div key={item.product._id} className="flex gap-4 rounded-2xl border border-white/10 bg-panel p-4">
            <img src={item.product.image} alt="" className="h-24 w-24 rounded-xl object-cover"/>
            <div className="min-w-0 flex-1"><h3 className="font-bold text-white">{item.product.name}</h3><p className="mt-1 text-sm text-zinc-500">₹{item.product.price.toLocaleString('en-IN')}</p>
              <div className="mt-3 flex items-center gap-3"><button onClick={() => update(item.product._id, item.quantity - 1)} className="rounded-lg bg-white/10 p-1.5"><Minus size={14}/></button><span>{item.quantity}</span><button onClick={() => update(item.product._id, item.quantity + 1)} className="rounded-lg bg-white/10 p-1.5"><Plus size={14}/></button><button onClick={() => update(item.product._id, 0)} className="ml-auto text-zinc-500 hover:text-red-400"><Trash2 size={17}/></button></div>
            </div>
          </div>)}</div>
          <aside className="h-fit rounded-2xl border border-white/10 bg-panel p-6"><h2 className="text-lg font-bold">Order summary</h2><div className="mt-5 flex justify-between text-zinc-400"><span>Subtotal</span><span>₹{total.toLocaleString('en-IN')}</span></div><div className="mt-4 flex justify-between border-t border-white/10 pt-4 text-lg font-black"><span>Total</span><span>₹{total.toLocaleString('en-IN')}</span></div><button onClick={checkout} disabled={busy} className="mt-6 w-full rounded-xl bg-lime-400 py-3 font-black text-black disabled:opacity-50">{busy ? 'Redirecting…' : 'Checkout securely'}</button><p className="mt-3 text-center text-xs text-zinc-600">Secure Stripe test checkout</p></aside>
        </div>}
    </main>
  );
}
