import React, { useState, useContext } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { AuthContext } from '../context/AuthContext';
import { clearCart } from '../redux/cartSlice';

const formatINR = (n) =>
  n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const inputClass =
  'w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-navy placeholder:text-muted/60 transition focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40';

const containerVariants = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
const fieldVariants = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } };

const Checkout = () => {
  const { user } = useContext(AuthContext);
  const cartItems = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [address, setAddress] = useState({
    fullName: '', street: '', city: '', postalCode: '', country: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  const updateField = (name) => (e) => setAddress({ ...address, [name]: e.target.value });

  const saveOrder = async (paymentId) => {
    const saveOrderRes = await fetch('/api/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${user.token}`
      },
      body: JSON.stringify({
        items: cartItems,
        totalAmount: totalPrice,
        address,
        paymentId
      })
    });
    if (saveOrderRes.ok) {
      dispatch(clearCart());
      navigate('/ordersuccess');
    } else {
      setError('Order saving failed. Please try again.');
    }
  };

  const bypassPayment = async () => {
    await saveOrder('bypass_txn_' + Date.now());
  };

  const handlePayment = async () => {
    setError('');
    setLoading(true);
    try {
      const orderRes = await fetch('/api/payment/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: totalPrice })
      });
      const orderData = await orderRes.json();

      if (!orderRes.ok) {
        // Razorpay unconfigured exception handler
        const fallback = window.confirm(
          'Razorpay keys unconfigured on backend. Use Student Bypass Mode to place test order?'
        );
        if (fallback) {
          return await bypassPayment();
        }
        setError('Payment failed to initialize. Please try again.');
        return;
      }

      if (!window.Razorpay) {
        setError('Razorpay failed to load. Check your internet connection and refresh.');
        return;
      }

      const options = {
        key: orderData.keyId || import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'Novamart',
        description: 'Test Transaction',
        order_id: orderData.id,
        handler: async function (response) {
          setLoading(true);
          try {
            const verifyRes = await fetch('/api/payment/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(response)
            });
            if (verifyRes.ok) {
              await saveOrder(response.razorpay_payment_id);
            } else {
              setError('Payment verification failed.');
            }
          } catch (err) {
            console.error(err);
            setError('Something went wrong after payment. Please contact support.');
          } finally {
            setLoading(false);
          }
        },
        prefill: {
          name: address.fullName,
          email: user?.email,
          contact: '9999999999'
        },
        theme: {
          color: '#F5B400'
        }
      };

      const rzp1 = new window.Razorpay(options);
      rzp1.open();
    } catch (err) {
      console.error(err);
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    handlePayment();
  };

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-2xl border border-slate-200 bg-white px-6 py-14 shadow-sm"
        >
          <div className="mb-4 text-5xl">🛒</div>
          <p className="mb-6 text-lg text-muted">Your cart is empty.</p>
          <Link
            to="/shop"
            className="inline-block rounded-lg bg-gold px-6 py-3 font-semibold text-navy transition hover:brightness-95"
          >
            Go Shopping
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <motion.h2
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-8 text-3xl font-bold tracking-tight text-navy"
      >
        Checkout
      </motion.h2>

      <AnimatePresence>
        {!user && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-6 overflow-hidden"
          >
            <div className="rounded-lg border border-gold/50 bg-gold/10 px-4 py-3 text-navy">
              Please{' '}
              <Link to="/login" className="font-semibold underline">
                log in
              </Link>{' '}
              to place your order.
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Shipping form */}
        <motion.form
          id="checkout-form"
          onSubmit={handleSubmit}
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-2"
        >
          <motion.h3 variants={fieldVariants} className="mb-6 text-xl font-bold text-navy">
            Shipping Address
          </motion.h3>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <motion.div variants={fieldVariants} className="sm:col-span-2">
              <label className="mb-1.5 block text-sm font-medium text-navy">Full Name</label>
              <input type="text" placeholder="Full Name" required value={address.fullName} onChange={updateField('fullName')} className={inputClass} />
            </motion.div>

            <motion.div variants={fieldVariants} className="sm:col-span-2">
              <label className="mb-1.5 block text-sm font-medium text-navy">Street</label>
              <input type="text" placeholder="Street" required value={address.street} onChange={updateField('street')} className={inputClass} />
            </motion.div>

            <motion.div variants={fieldVariants}>
              <label className="mb-1.5 block text-sm font-medium text-navy">City</label>
              <input type="text" placeholder="City" required value={address.city} onChange={updateField('city')} className={inputClass} />
            </motion.div>

            <motion.div variants={fieldVariants}>
              <label className="mb-1.5 block text-sm font-medium text-navy">Postal Code</label>
              <input type="text" placeholder="Postal Code" required value={address.postalCode} onChange={updateField('postalCode')} className={inputClass} />
            </motion.div>

            <motion.div variants={fieldVariants} className="sm:col-span-2">
              <label className="mb-1.5 block text-sm font-medium text-navy">Country</label>
              <input type="text" placeholder="Country" required value={address.country} onChange={updateField('country')} className={inputClass} />
            </motion.div>
          </div>
        </motion.form>

        {/* Summary */}
        <motion.aside
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-24"
        >
          <h3 className="mb-4 text-xl font-bold text-navy">Order Summary</h3>

          <ul className="max-h-64 space-y-3 overflow-y-auto border-b border-slate-100 pb-4">
            {cartItems.map((item) => (
              <li key={item.productId} className="flex items-center gap-3">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="h-12 w-12 flex-shrink-0 rounded-lg bg-page object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-navy">{item.name}</p>
                  <p className="text-xs text-muted">Qty {item.qty}</p>
                </div>
                <p className="text-sm font-semibold text-navy">
                  ₹{formatINR(item.price * item.qty)}
                </p>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-between py-4">
            <span className="text-lg font-semibold text-navy">Total to Pay</span>
            <span className="text-2xl font-bold text-navy">₹{formatINR(totalPrice)}</span>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-sale"
              >
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            type="submit"
            form="checkout-form"
            disabled={loading}
            whileHover={loading ? {} : { scale: 1.02 }}
            whileTap={loading ? {} : { scale: 0.98 }}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-gold px-6 py-3 font-semibold text-navy shadow-sm transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-navy/30 border-t-navy" />
                Processing...
              </>
            ) : (
              'Pay Now'
            )}
          </motion.button>

          <Link
            to="/cart"
            className="mt-4 block text-center text-sm font-medium text-muted transition hover:text-navy"
          >
            ← Back to cart
          </Link>
        </motion.aside>
      </div>
    </div>
  );
};

export default Checkout;
