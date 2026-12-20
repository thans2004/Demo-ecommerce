import { useEffect, useState } from 'react';
import api from '../api.js';
import toast from 'react-hot-toast';

export default function Admin() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  async function load() {
    try {
      const [o, p] = await Promise.all([api.get('/orders'), api.get('/products')]);
      setOrders(o.data.orders); setProducts(p.data.products);
    } catch (e) { toast.error(e.response?.data?.message || 'Admin data unavailable'); }
  }
  useEffect(() => { load(); }, []);
  async function changeStatus(id, status) {
    try { await api.patch(`/orders/${id}/status`, { status }); toast.success('Order updated'); load(); }
    catch (e) { toast.error(e.response?.data?.message || 'Update failed'); }
  }
  return <main className="container-shell min-h-[70vh] py-12"><p className="text-xs font-bold uppercase tracking-widest text-lime-400">Control center</p><h1 className="mt-2 text-3xl font-black text-white">Admin dashboard</h1><div className="mt-7 grid gap-4 sm:grid-cols-2"><div className="rounded-2xl border border-white/10 bg-panel p-6"><p className="text-sm text-zinc-500">Products</p><p className="mt-2 text-3xl font-black">{products.length}</p></div><div className="rounded-2xl border border-white/10 bg-panel p-6"><p className="text-sm text-zinc-500">Orders</p><p className="mt-2 text-3xl font-black">{orders.length}</p></div></div><h2 className="mt-10 text-xl font-bold">Order management</h2><div className="mt-4 space-y-3">{orders.map(order => <div key={order._id} className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-panel p-4"><div><p className="font-bold">#{order._id.slice(-8)} · {order.user?.name || 'Customer'}</p><p className="text-sm text-zinc-500">₹{order.total.toLocaleString('en-IN')} · {order.paymentStatus}</p></div><select value={order.status} onChange={e => changeStatus(order._id, e.target.value)} className="rounded-lg border border-white/10 bg-zinc-900 px-3 py-2 text-sm"><option value="pending_payment">Pending payment</option><option value="processing">Processing</option><option value="shipped">Shipped</option><option value="delivered">Delivered</option><option value="cancelled">Cancelled</option></select></div>)}</div></main>;
}
