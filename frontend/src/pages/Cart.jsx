import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { removeFromCart, addToCart } from '../redux/cartSlice';

const formatINR = (n) =>
  n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const Cart = () => {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  const handleUpdateQty = (item, qty) => {
    if (qty > 0) {
      dispatch(addToCart({ ...item, qty }));
    }
  };

  const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const totalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <motion.h2
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-8 text-3xl font-bold tracking-tight text-navy"
      >
        Shopping Cart
      </motion.h2>

      {cartItems.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="mb-4 text-6xl"
          >
            🛒
          </motion.div>
          <p className="mb-6 text-lg text-muted">Your cart is empty.</p>
          <Link to="/shop">
            <motion.span
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-block rounded-lg bg-gold px-6 py-3 font-semibold text-navy shadow-sm"
            >
              Go Shopping
            </motion.span>
          </Link>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Items */}
          <div className="space-y-4 lg:col-span-2">
            <AnimatePresence initial={false}>
              {cartItems.map((item) => (
                <motion.div
                  key={item.productId}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -80, transition: { duration: 0.25 } }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  whileHover={{ y: -2 }}
                  className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:gap-6 sm:p-5"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="h-24 w-24 flex-shrink-0 rounded-xl bg-page object-cover sm:h-28 sm:w-28"
                  />

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="text-lg font-semibold text-navy">{item.name}</h4>
                        <p className="mt-1 text-muted">₹{formatINR(item.price)}</p>
                      </div>
                      <p className="hidden font-semibold text-navy sm:block">
                        ₹{formatINR(item.price * item.qty)}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center overflow-hidden rounded-lg border border-slate-200">
                        <motion.button
                          whileTap={{ scale: 0.85 }}
                          onClick={() => handleUpdateQty(item, item.qty - 1)}
                          disabled={item.qty <= 1}
                          className="px-3 py-1.5 text-lg text-navy transition hover:bg-page disabled:cursor-not-allowed disabled:opacity-40"
                          aria-label="Decrease quantity"
                        >
                          −
                        </motion.button>
                        <motion.span
                          key={item.qty}
                          initial={{ scale: 1.3, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="min-w-[2.5rem] text-center font-semibold text-navy"
                        >
                          {item.qty}
                        </motion.span>
                        <motion.button
                          whileTap={{ scale: 0.85 }}
                          onClick={() => handleUpdateQty(item, item.qty + 1)}
                          className="px-3 py-1.5 text-lg text-navy transition hover:bg-page"
                          aria-label="Increase quantity"
                        >
                          +
                        </motion.button>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleRemove(item.productId)}
                        className="text-sm font-medium text-sale transition hover:underline"
                      >
                        Remove
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Summary */}
          <motion.aside
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-24"
          >
            <h3 className="mb-4 text-xl font-bold text-navy">Order Summary</h3>

            <div className="flex justify-between border-b border-slate-100 pb-4 text-muted">
              <span>Items</span>
              <span className="font-medium text-navy">{totalItems}</span>
            </div>

            <div className="flex items-center justify-between py-4">
              <span className="text-lg font-semibold text-navy">Total</span>
              <motion.span
                key={totalPrice}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-2xl font-bold text-navy"
              >
                ₹{formatINR(totalPrice)}
              </motion.span>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/checkout')}
              className="w-full rounded-lg bg-gold px-6 py-3 font-semibold text-navy shadow-sm transition hover:brightness-95"
            >
              Proceed to Checkout
            </motion.button>

            <Link
              to="/shop"
              className="mt-4 block text-center text-sm font-medium text-muted transition hover:text-navy"
            >
              ← Continue shopping
            </Link>
          </motion.aside>
        </div>
      )}
    </div>
  );
};

export default Cart;
