import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api from '../api.js';

export function PaymentSuccess() {
  const [params] = useSearchParams();
  const [message, setMessage] = useState('Verifying your payment…');
  useEffect(() => {
    const sessionId = params.get('session_id');
    if (!sessionId) { setMessage('Payment session was not found.'); return; }
    api.get(`/orders/verify/${sessionId}`).then(({ data }) => setMessage(data.order.paymentStatus === 'paid' ? 'Payment successful. Your order is being processed.' : 'Payment is not confirmed yet.'))
      .catch(() => setMessage('We could not verify this payment. Check your orders or contact support.'));
  }, [params]);
  return <main className="container-shell flex min-h-[70vh] flex-col items-center justify-center text-center"><h1 className="text-3xl font-black">Checkout update</h1><p className="mt-4 text-zinc-400">{message}</p><Link to="/orders" className="mt-7 rounded-full bg-lime-400 px-6 py-3 font-bold text-black">View orders</Link></main>;
}
export function PaymentCancel() {
  return <main className="container-shell flex min-h-[70vh] flex-col items-center justify-center text-center"><h1 className="text-3xl font-black">Checkout cancelled</h1><p className="mt-3 text-zinc-500">Your cart is still available.</p><Link to="/cart" className="mt-7 rounded-full bg-lime-400 px-6 py-3 font-bold text-black">Return to cart</Link></main>;
}
