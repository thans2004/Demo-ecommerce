import { useEffect, useState } from 'react';
import { Search, Sparkles } from 'lucide-react';
import api from '../api.js';
import ProductCard from '../components/ProductCard.jsx';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('newest');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    api.get('/products', { params: { search, category, sort } })
      .then(({ data }) => { if (active) { setProducts(data.products); setError(''); } })
      .catch(err => { if (active) setError(err.response?.data?.message || 'Could not load products. Check backend and API URL.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [search, category, sort]);

  const categories = ['All', 'Electronics', 'Fashion', 'Home', 'Stationery', 'Fitness', 'Lifestyle', 'Accessories'];
  return (
    <main className="container-shell pb-20">
      <section className="relative my-8 overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-zinc-900 via-[#151b12] to-black px-7 py-14 sm:px-12 sm:py-20">
        <div className="pointer-events-none absolute -right-12 -top-24 h-80 w-80 rounded-full bg-lime-400/10 blur-3xl"/>
        <div className="relative max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-lime-300/20 bg-lime-300/10 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-lime-300"><Sparkles size={14}/> Curated for everyday</span>
          <h1 className="mt-6 text-5xl font-black leading-[1.04] tracking-tight text-white sm:text-7xl">Find your next <span className="text-lime-400">favorite.</span></h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-zinc-400">Thoughtful essentials. Clean design. A better everyday, one good find at a time.</p>
          <a href="#catalog" className="mt-8 inline-flex rounded-full bg-lime-400 px-6 py-3 font-extrabold text-black transition hover:bg-lime-300">Explore collection</a>
        </div>
      </section>

      <section id="catalog" className="scroll-mt-24">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div><p className="text-xs font-bold uppercase tracking-[.2em] text-lime-400">The collection</p><h2 className="mt-2 text-3xl font-black text-white">Shop all products</h2></div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="flex items-center gap-2 rounded-xl border border-white/10 bg-panel px-3 py-2.5"><Search size={17} className="text-zinc-500"/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..." className="w-full bg-transparent text-sm outline-none sm:w-48"/></label>
            <select value={sort} onChange={e => setSort(e.target.value)} className="rounded-xl border border-white/10 bg-panel px-3 py-2.5 text-sm text-zinc-200"><option value="newest">Newest</option><option value="price_asc">Price: low to high</option><option value="price_desc">Price: high to low</option></select>
          </div>
        </div>
        <div className="mb-7 flex flex-wrap gap-2">{categories.map(item => <button key={item} onClick={() => setCategory(item)} className={`rounded-full px-4 py-2 text-xs font-bold transition ${category === item ? 'bg-lime-400 text-black' : 'border border-white/10 bg-panel text-zinc-400 hover:text-white'}`}>{item}</button>)}</div>
        {error && <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">{error}</div>}
        {loading ? <p className="py-16 text-center text-zinc-500">Loading collection…</p> : products.length ? <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">{products.map(product => <ProductCard key={product._id} product={product}/>)}</div> : !error && <p className="py-16 text-center text-zinc-500">No products found.</p>}
      </section>
    </main>
  );
}
