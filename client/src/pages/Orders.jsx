import { useEffect, useState } from 'react';
import api from '../api.js';
import toast from 'react-hot-toast';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  useEffect(() => { api.get('/orders/my').then(({ data }) => setOrders(data.orders)).catch(e => toast.error(e.response?.data?.message || 'Could not load orders')); }, []);
  return <main className="container-shell min-h-[70vh] py-12"><h1 className="text-3xl font-black text-white">Your orders</h1><div className="mt-8 space-y-4">{orders.map(order => <article key={order._id} className="rounded-2xl border border-white/10 bg-panel p-5"><div className="flex flex-wrap justify-between gap-2"><span className="font-bold text-white">Order #{order._id.slice(-8)}</span><span className="rounded-full bg-lime-400/10 px-3 py-1 text-xs font-bold capitalize text-lime-300">{order.status.replace('_', ' ')}</span></div><p className="mt-2 text-sm text-zinc-500">{new Date(order.createdAt).toLocaleString()}</p><div className="mt-4 flex justify-between"><span className="text-sm text-zinc-400">{order.items.reduce((s, i) => s + i.quantity, 0)} item(s) · Payment {order.paymentStatus}</span><strong>₹{order.total.toLocaleString('en-IN')}</strong></div></article>)}{!orders.length && <p className="py-16 text-center text-zinc-500">No orders yet.</p>}</div></main>;
}
