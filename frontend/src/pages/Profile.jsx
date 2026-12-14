import React, { useEffect, useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { AuthContext } from "../context/AuthContext";

const EASE = [0.22, 1, 0.36, 1];

// Theme-only status styles: navy = done, gold = on its way, muted = waiting, red = problem.
const statusStyles = {
  Delivered: { badge: "bg-navy text-white", dot: "bg-gold" },
  Shipped: { badge: "bg-gold/20 text-navy", dot: "bg-gold" },
  Cancelled: { badge: "bg-sale/10 text-sale", dot: "bg-sale" },
  default: { badge: "bg-muted/10 text-muted", dot: "bg-muted" },
};

const OrderSkeleton = () => (
  <div className="flex items-center justify-between gap-6 rounded-xl border border-navy/10 bg-white p-5">
    <div className="space-y-3">
      <div className="h-4 w-40 animate-pulse rounded bg-navy/10" />
      <div className="h-3 w-28 animate-pulse rounded bg-navy/5" />
      <div className="h-3 w-20 animate-pulse rounded bg-navy/5" />
    </div>
    <div className="h-8 w-24 animate-pulse rounded-full bg-gold/30" />
  </div>
);

const Profile = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    const fetchMyOrders = async () => {
      setLoading(true);
      setError(false);
      try {
        const res = await fetch("/api/orders/myorders", {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        const data = await res.json();
        if (res.ok) {
          setOrders(Array.isArray(data) ? data : []);
        } else {
          // Expired or invalid token: clear the session and bounce to login
          if (res.status === 401) {
            logout();
            navigate("/login");
            return;
          }
          setOrders([]);
          setError(true);
        }
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchMyOrders();
  }, [user, navigate, logout]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (!user) return null;

  const initial = (user.name || user.email || "?").trim().charAt(0).toUpperCase();

  // One orchestrated entrance for the whole page.
  const page = {
    hidden: { opacity: 0, y: reduce ? 0 : 28, scale: reduce ? 1 : 0.985 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: EASE,
        when: "beforeChildren",
        staggerChildren: 0.12,
      },
    },
  };
  const item = {
    hidden: { opacity: 0, y: reduce ? 0 : 14 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
  };
  const list = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08 } },
  };
  const row = {
    hidden: { opacity: 0, y: reduce ? 0 : 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
  };

  return (
    <main className="min-h-screen bg-page px-4 py-10 sm:px-6 sm:py-16">
      <motion.div
        variants={page}
        initial="hidden"
        animate="show"
        className="relative mx-auto max-w-4xl overflow-hidden rounded-2xl border border-navy/10 bg-white p-6 shadow-[0_24px_60px_-24px_rgba(23,35,59,0.25)] sm:p-10"
      >
        {/* Navy top edge with gold segment */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-navy">
          <motion.div
            initial={{ scaleX: reduce ? 1 : 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, ease: EASE, delay: 0.3 }}
            style={{ originX: 0 }}
            className="h-full w-24 bg-gold"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-gold/15 blur-3xl"
        />

        {/* Header */}
        <motion.header
          variants={item}
          className="relative flex flex-col gap-6 border-b border-navy/10 pb-8 sm:flex-row sm:items-start sm:justify-between"
        >
          <div className="flex items-center gap-5">
            <div
              aria-hidden="true"
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-navy text-2xl font-semibold text-gold shadow-[0_12px_28px_-12px_rgba(23,35,59,0.6)]"
            >
              {initial}
            </div>
            <div className="min-w-0">
              <h1 className="text-3xl font-semibold tracking-tight text-navy">
                My profile
              </h1>
              <p className="mt-1 truncate text-muted">{user.name}</p>
              <p className="truncate text-sm text-muted">{user.email}</p>
              {user.role && (
                <span className="mt-3 inline-block rounded-full bg-gold/20 px-3 py-1 text-sm font-medium capitalize text-navy">
                  {user.role} account
                </span>
              )}
            </div>
          </div>

          <motion.button
            type="button"
            onClick={handleLogout}
            whileHover={reduce ? undefined : { scale: 1.03 }}
            whileTap={reduce ? undefined : { scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 22 }}
            className="self-start rounded-full border border-navy/20 px-6 py-2.5 text-sm font-semibold text-navy transition-colors duration-200 hover:border-sale hover:bg-sale hover:text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-sale/30"
          >
            Log out
          </motion.button>
        </motion.header>

        {/* Order history */}
        <section className="relative mt-10" aria-labelledby="order-history">
          <motion.div variants={item} className="mb-6">
            <h2
              id="order-history"
              className="text-2xl font-semibold tracking-tight text-navy"
            >
              Order history
            </h2>
            <span className="mt-3 block h-0.5 w-14 rounded-full bg-gold" />
          </motion.div>

          {loading ? (
            <div className="space-y-4" aria-busy="true" aria-label="Loading your orders">
              <OrderSkeleton />
              <OrderSkeleton />
              <OrderSkeleton />
            </div>
          ) : error ? (
            <motion.div
              variants={item}
              className="rounded-xl border border-sale/20 bg-sale/5 p-8 text-center"
            >
              <p className="font-semibold text-navy">We couldn't load your orders.</p>
              <p className="mt-1 text-sm text-muted">
                Refresh the page to try again.
              </p>
            </motion.div>
          ) : orders.length === 0 ? (
            <motion.div
              variants={item}
              className="rounded-xl border border-dashed border-navy/20 bg-page p-10 text-center"
            >
              <p className="text-muted">You haven't placed any orders yet.</p>
              <motion.div
                whileHover={reduce ? undefined : { scale: 1.03 }}
                whileTap={reduce ? undefined : { scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
                className="mt-5 inline-block"
              >
                <Link
                  to="/shop"
                  className="inline-block rounded-full bg-gold px-7 py-3 font-semibold text-navy shadow-[0_12px_30px_-10px_rgba(245,180,0,0.6)] focus:outline-none focus-visible:ring-4 focus-visible:ring-navy/30"
                >
                  Start shopping
                </Link>
              </motion.div>
            </motion.div>
          ) : (
            <motion.ul variants={list} className="space-y-4">
              {orders.map((order) => {
                const s = statusStyles[order.status] || statusStyles.default;
                return (
                  <motion.li
                    key={order._id}
                    variants={row}
                    whileHover={reduce ? undefined : { y: -3 }}
                    transition={{ type: "spring", stiffness: 300, damping: 24 }}
                    className="group relative flex flex-wrap items-center justify-between gap-5 rounded-xl border border-navy/10 bg-white p-5 transition-shadow duration-300 hover:shadow-[0_16px_40px_-20px_rgba(23,35,59,0.3)]"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-4 h-[calc(100%-2rem)] w-0.5 origin-top scale-y-50 rounded-full bg-gold/40 transition-all duration-500 group-hover:scale-y-100 group-hover:bg-gold"
                    />
                    <div className="pl-2">
                      <p
                        className="font-semibold text-navy"
                        title={`Order ID: ${order._id}`}
                      >
                        Order #{String(order._id).slice(-8)}
                      </p>
                      <p className="mt-1 text-sm text-muted">
                        Placed on{" "}
                        <span className="text-navy">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </span>
                      </p>
                      <p className="mt-1 text-sm text-muted">
                        Total{" "}
                        <strong className="font-semibold tabular-nums text-navy">
                          ₹{Number(order.totalAmount).toFixed(2)}
                        </strong>
                      </p>
                    </div>

                    <span
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${s.badge}`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 rounded-full ${s.dot}`}
                      />
                      {order.status}
                    </span>
                  </motion.li>
                );
              })}
            </motion.ul>
          )}
        </section>
      </motion.div>
    </main>
  );
};

export default Profile;
