import React, { useEffect, useState, useContext } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { motion, animate, useReducedMotion } from "framer-motion";
import { AuthContext } from "../context/AuthContext";

const EASE = [0.22, 1, 0.36, 1];

/* ---------- Icons (inline SVG, no extra dependency) ---------- */
const iconPaths = {
  orders: (
    <>
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </>
  ),
  products: (
    <>
      <path d="m7.5 4.27 9 5.15" />
      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
      <path d="m3.3 7 8.7 5 8.7-5" />
      <path d="M12 22V12" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  revenue: (
    <>
      <path d="M6 3h12" />
      <path d="M6 8h12" />
      <path d="m6 13 8.5 8" />
      <path d="M6 13h3" />
      <path d="M9 13c6.667 0 6.667-10 0-10" />
    </>
  ),
  plus: (
    <>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </>
  ),
  truck: (
    <>
      <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
      <path d="M15 18H9" />
      <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
      <circle cx="17" cy="18" r="2" />
      <circle cx="7" cy="18" r="2" />
    </>
  ),
  arrow: (
    <>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </>
  ),
};

const Icon = ({ name, className = "h-5 w-5" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {iconPaths[name]}
  </svg>
);

/* ---------- Config ---------- */
const statConfig = [
  { key: "totalRevenue", label: "Total revenue", icon: "revenue", prefix: "₹", decimals: 2, featured: true },
  { key: "totalOrders", label: "Total orders", icon: "orders" },
  { key: "totalProducts", label: "Total products", icon: "products" },
  { key: "totalUsers", label: "Total users", icon: "users" },
];

const actions = [
  { to: "/admin/add-product", icon: "plus", title: "Add product", desc: "Publish a new item to the shop", primary: true },
  { to: "/admin/products", icon: "products", title: "Manage products", desc: "Edit or remove existing products" },
  { to: "/admin/orders", icon: "truck", title: "Manage orders", desc: "Track and update customer orders" },
  { to: "/admin/users", icon: "users", title: "Users directory", desc: "View registered customers" },
];

const emptyStats = { totalOrders: 0, totalProducts: 0, totalUsers: 0, totalRevenue: 0 };

/* ---------- Count-up number ---------- */
const CountUp = ({ value, prefix = "", decimals = 0 }) => {
  const reduce = useReducedMotion();
  const target = Number(value) || 0;
  const [display, setDisplay] = useState(reduce ? target : 0);

  useEffect(() => {
    if (reduce) {
      setDisplay(target);
      return;
    }
    const controls = animate(0, target, {
      duration: 1.2,
      ease: EASE,
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [target, reduce]);

  return (
    <>
      {prefix}
      {display.toLocaleString("en-IN", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
    </>
  );
};

/* ---------- Page ---------- */
const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const isAdmin = user && user.role === "admin";

  useEffect(() => {
    if (!isAdmin) return;
    let cancelled = false;

    const fetchStats = async () => {
      setError("");
      try {
        const res = await fetch("/api/analytics", {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        const data = await res.json().catch(() => ({}));
        if (cancelled) return;

        if (res.ok) {
          setStats(data);
        } else {
          if (res.status === 401) {
            navigate("/login");
            return;
          }
          setError(data.message || "Could not load metrics.");
          setStats(emptyStats);
        }
      } catch (err) {
        console.error(err);
        if (!cancelled) {
          setError("Could not reach the server.");
          setStats(emptyStats);
        }
      }
    };

    fetchStats();
    return () => {
      cancelled = true;
    };
  }, [isAdmin, user, navigate, reloadKey]);

  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  const retry = () => {
    setStats(null);
    setReloadKey((k) => k + 1);
  };

  const rise = (delay = 0) => ({
    initial: { opacity: 0, y: reduce ? 0 : 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: EASE, delay },
  });

  const grid = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
  const cell = {
    hidden: { opacity: 0, y: reduce ? 0 : 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-berry">
      {/* Header band */}
      <header className="relative overflow-hidden bg-navy">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/15 blur-3xl"
        />
        <motion.div
          {...rise()}
          className="relative mx-auto flex max-w-6xl items-center gap-4 px-4 py-10 sm:px-6 lg:px-8"
        >
          <img
            src="/novamart_logo.svg"
            alt="Novamart"
            className="h-12 w-12 rounded-xl bg-white/5 object-cover ring-1 ring-white/10"
          />
          <div className="min-w-0">
            <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Admin dashboard
            </h1>
            <p className="mt-1 truncate text-white/60">
              Welcome back, <span className="font-medium text-white">{user?.name}</span>
            </p>
          </div>
        </motion.div>
        <div aria-hidden="true" className="h-0.5 bg-brand/80" />
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Error banner */}
        {error && (
          <motion.div
            role="alert"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-brand/40 bg-navy px-4 py-3 text-sm text-white"
          >
            <span>{error}</span>
            <button
              type="button"
              onClick={retry}
              className="rounded-lg border border-white/30 px-3 py-1 font-medium text-white transition-colors hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              Retry
            </button>
          </motion.div>
        )}

        {/* Stats */}
        <section aria-label="Key metrics">
          {stats ? (
            <motion.div
              variants={grid}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
            >
              {statConfig.map(({ key, label, icon, prefix, decimals, featured }) => (
                <motion.div
                  key={key}
                  variants={cell}
                  whileHover={reduce ? undefined : { y: -4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  className={`rounded-2xl border p-6 transition-shadow duration-300 ${
                    featured
                      ? "border-brand/60 bg-navy shadow-[0_20px_44px_-20px_rgba(17,31,53,0.8)]"
                      : "border-white/10 bg-navy shadow-[0_20px_44px_-24px_rgba(17,31,53,0.6)] hover:border-brand/40"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h2
                      className="text-sm font-medium text-white/70"
                    >
                      {label}
                    </h2>
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                        featured ? "bg-brand text-white" : "bg-white/10 text-white"
                      }`}
                    >
                      <Icon name={icon} />
                    </span>
                  </div>
                  <p
                    className="mt-5 text-3xl font-semibold tabular-nums tracking-tight text-white sm:text-4xl"
                  >
                    <CountUp value={stats[key]} prefix={prefix} decimals={decimals} />
                  </p>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
              aria-busy="true"
              aria-label="Loading metrics"
            >
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-36 animate-pulse rounded-2xl border border-white/10 bg-navy/60"
                />
              ))}
            </div>
          )}
        </section>

        {/* Admin controls */}
        <motion.section
          {...rise(0.3)}
          aria-labelledby="admin-controls"
          className="mt-12"
        >
          <div className="mb-6">
            <h2
              id="admin-controls"
              className="text-xl font-semibold tracking-tight text-white"
            >
              Administrative controls
            </h2>
            <span className="mt-3 block h-0.5 w-14 rounded-full bg-navy" />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {actions.map(({ to, icon, title, desc, primary }) => (
              <motion.div
                key={to}
                whileHover={reduce ? undefined : { y: -4 }}
                whileTap={reduce ? undefined : { scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
              >
                <Link
                  to={to}
                  className={`group flex h-full flex-col rounded-2xl border p-5 transition-all duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-navy/60 ${
                    primary
                      ? "border-brand bg-navy text-white shadow-[0_16px_36px_-16px_rgba(17,31,53,0.8)] hover:bg-navy/90"
                      : "border-white/10 bg-navy text-white hover:border-brand/60 hover:shadow-[0_20px_44px_-24px_rgba(17,31,53,0.7)]"
                  }`}
                >
                  <span
                    className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl ${
                      primary ? "bg-brand text-white" : "bg-white/10 text-white"
                    }`}
                  >
                    <Icon name={icon} />
                  </span>
                  <span className="text-base font-semibold">{title}</span>
                  <span
                    className="mt-1 text-sm leading-relaxed text-white/70"
                  >
                    {desc}
                  </span>
                  <span className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-semibold">
                    Open
                    <Icon
                      name="arrow"
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </main>
    </div>
  );
};

export default AdminDashboard;
