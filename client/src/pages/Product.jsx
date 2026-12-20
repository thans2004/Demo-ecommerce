import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api.js';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext.jsx';

export default function Product() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { user } = useAuth();
  useEffect(() => { api.get(`/products/${id}`).then(({ data }) => setProduct(data.product)).catch(e => toast.error(e.response?.data?.message || 'Product not found')); }, [id]);
  async function add() {
    if (!user) return toast.error('Sign in first');
    try { await api.post('/cart/items', { productId: product._id, quantity: 1 }); toast.success('Added to cart'); }
    catch (e) { toast.error(e.response?.data?.message || 'Unable to add product'); }
  }
  if (!product) return <main className="container-shell py-24 text-center text-zinc-500">Loading product…</main>;
  return <main className="container-shell grid min-h-[70vh] items-center gap-10 py-12 md:grid-cols-2"><img src={product.image} alt={product.name} className="aspect-square w-full rounded-3xl object-cover"/><div><p className="text-xs font-bold uppercase tracking-widest text-lime-400">{product.category}</p><h1 className="mt-3 text-4xl font-black text-white">{product.name}</h1><p className="mt-5 leading-7 text-zinc-400">{product.description}</p><p className="mt-7 text-3xl font-black">₹{product.price.toLocaleString('en-IN')}</p><p className="mt-2 text-sm text-zinc-500">{product.stock} available</p><button onClick={add} className="mt-8 rounded-full bg-lime-400 px-8 py-3 font-black text-black">Add to cart</button></div></main>;
}
