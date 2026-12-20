import { Router } from 'express';
import Stripe from 'stripe';
import Cart from '../models/Cart.js';
import Order from '../models/Order.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = Router();
const stripe = () => {
  if (!process.env.STRIPE_SECRET_KEY) throw new Error('Stripe is not configured. Add STRIPE_SECRET_KEY.');
  return new Stripe(process.env.STRIPE_SECRET_KEY);
};

router.post('/checkout', protect, async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    if (!cart?.items.length) return res.status(400).json({ message: 'Your cart is empty' });
    const validItems = cart.items.filter(i => i.product && i.product.stock >= i.quantity);
    if (validItems.length !== cart.items.length) return res.status(400).json({ message: 'Some products are unavailable or out of stock' });
    const items = validItems.map(i => ({ product: i.product._id, name: i.product.name, image: i.product.image, price: i.product.price, quantity: i.quantity }));
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const order = await Order.create({ user: req.user._id, items, total, status: 'pending_payment', paymentStatus: 'pending' });
    const origin = process.env.CLIENT_URL?.split(',')[0]?.trim() || 'http://localhost:5173';
    const session = await stripe().checkout.sessions.create({
      mode: 'payment',
      line_items: items.map(i => ({ price_data: { currency: 'inr', product_data: { name: i.name }, unit_amount: Math.round(i.price * 100) }, quantity: i.quantity })),
      success_url: `${origin}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/payment/cancel`,
      metadata: { orderId: order._id.toString(), userId: req.user._id.toString() }
    });
    order.stripeSessionId = session.id;
    await order.save();
    res.json({ checkoutUrl: session.url, orderId: order._id });
  } catch (error) { next(error); }
});

router.get('/my', protect, async (req, res, next) => {
  try { res.json({ orders: await Order.find({ user: req.user._id }).sort({ createdAt: -1 }) }); }
  catch (error) { next(error); }
});

router.get('/', protect, adminOnly, async (req, res, next) => {
  try { res.json({ orders: await Order.find().populate('user', 'name email').sort({ createdAt: -1 }) }); }
  catch (error) { next(error); }
});

router.patch('/:id/status', protect, adminOnly, async (req, res, next) => {
  try {
    const allowed = ['processing', 'shipped', 'delivered', 'cancelled'];
    if (!allowed.includes(req.body.status)) return res.status(400).json({ message: 'Invalid order status' });
    const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json({ order });
  } catch (error) { next(error); }
});

// Client calls this after redirect. Stripe's API is queried server-side; never trust query parameters alone.
router.get('/verify/:sessionId', protect, async (req, res, next) => {
  try {
    const session = await stripe().checkout.sessions.retrieve(req.params.sessionId);
    const order = await Order.findOne({ stripeSessionId: session.id, user: req.user._id });
    if (!order) return res.status(404).json({ message: 'Order not found' });
    if (session.payment_status === 'paid') {
      order.paymentStatus = 'paid';
      order.status = 'processing';
      await order.save();
      await Cart.findOneAndUpdate({ user: req.user._id }, { $set: { items: [] } });
    }
    res.json({ order });
  } catch (error) { next(error); }
});
export default router;
