import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext.jsx';

export default function Auth({ mode = 'login' }) {
  const isRegister = mode === 'register';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const { login, register } = useAuth();
  const navigate = useNavigate();

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    try {
      await (isRegister ? register(name, email, password) : login(email, password));
      toast.success(isRegister ? 'Account created' : 'Welcome back');
      navigate('/');
    } catch (error) { toast.error(error.response?.data?.message || 'Authentication failed'); }
    finally { setBusy(false); }
  }

  return (
    <main className="container-shell flex min-h-[75vh] items-center justify-center py-12">
      <form onSubmit={submit} className="w-full max-w-md rounded-3xl border border-white/10 bg-panel p-8 shadow-2xl">
        <p className="text-xs font-bold uppercase tracking-[.2em] text-lime-400">Demo-ecommerce account</p>
        <h1 className="mt-3 text-3xl font-black text-white">{isRegister ? 'Create account' : 'Welcome back'}</h1>
        <p className="mt-2 text-sm text-zinc-500">Sign in to manage your cart and orders.</p>
        {isRegister && <label className="mt-6 block text-sm text-zinc-300">Name<input required value={name} onChange={e => setName(e.target.value)} className="field mt-2" placeholder="Your name"/></label>}
        <label className="mt-5 block text-sm text-zinc-300">Email<input required type="email" value={email} onChange={e => setEmail(e.target.value)} className="field mt-2" placeholder="you@example.com"/></label>
        <label className="mt-5 block text-sm text-zinc-300">Password<input required minLength={8} type="password" value={password} onChange={e => setPassword(e.target.value)} className="field mt-2" placeholder="At least 8 characters"/></label>
        <button disabled={busy} className="mt-7 w-full rounded-xl bg-lime-400 py-3 font-black text-black hover:bg-lime-300 disabled:opacity-50">{busy ? 'Please wait…' : isRegister ? 'Create account' : 'Sign in'}</button>
        <p className="mt-5 text-center text-sm text-zinc-500">{isRegister ? 'Already registered?' : 'New here?'} <Link className="font-bold text-lime-300" to={isRegister ? '/login' : '/register'}>{isRegister ? 'Sign in' : 'Create an account'}</Link></p>
        {!isRegister && <div className="mt-6 rounded-xl bg-white/[0.04] p-3 text-xs leading-6 text-zinc-400">Demo customer: user@demo.com / User@12345<br/>Demo admin: admin@demo.com / Admin@12345</div>}
      </form>
    </main>
  );
}
