import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import ProductCard from "../components/ProductCard";

const EASE = [0.22, 1, 0.36, 1];

const SkeletonCard = () => (
  <div className="overflow-hidden rounded-2xl border border-navy/10 bg-white">
    <div className="aspect-square animate-pulse bg-navy/5" />
    <div className="space-y-3 p-5">
      <div className="h-4 w-3/4 animate-pulse rounded bg-navy/10" />
      <div className="h-4 w-1/3 animate-pulse rounded bg-gold/30" />
    </div>
  </div>
);

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const reduce = useReducedMotion();
  const featuredRef = useRef(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch("/api/products");
      if (!res.ok) throw new Error("Request failed");
      const data = await res.json();
      setProducts(data.slice(0, 4)); // Featured products
    } catch (err) {
      console.error(err);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Hero: the one orchestrated page-load moment.
  const hero = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
  };
  const heroItem = {
    hidden: { opacity: 0, y: reduce ? 0 : 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
  };

  // Grid: cards rise in as the section scrolls into view.
  const grid = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
  };
  const cardIn = {
    hidden: { opacity: 0, y: reduce ? 0 : 32 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
  };

  return (
    <>
    <div className="min-h-screen bg-page">
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gold/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-white/5 blur-3xl"
        />

        <motion.div
          variants={hero}
          initial="hidden"
          animate="show"
          className="relative mx-auto max-w-6xl px-6 py-24 sm:py-32"
        >
          <motion.h1
            variants={heroItem}
            className="max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-6xl"
          >
            Welcome to ShopNest
          </motion.h1>

          <motion.span
            variants={{
              hidden: { scaleX: reduce ? 1 : 0 },
              show: { scaleX: 1, transition: { duration: 0.9, ease: EASE } },
            }}
            style={{ originX: 0 }}
            className="mt-6 block h-0.5 w-28 rounded-full bg-gold"
          />

          <motion.p
            variants={heroItem}
            className="mt-6 max-w-xl text-lg leading-relaxed text-white/70"
          >
            Discover the best products at unbeatable prices.
          </motion.p>

          <motion.div variants={heroItem} className="mt-10">
            <motion.button
              type="button"
              onClick={() =>
                featuredRef.current?.scrollIntoView({
                  behavior: reduce ? "auto" : "smooth",
                  block: "start",
                })
              }
              whileHover={reduce ? undefined : { scale: 1.03 }}
              whileTap={reduce ? undefined : { scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
              className="rounded-full bg-gold px-8 py-3.5 font-semibold text-navy shadow-[0_12px_30px_-10px_rgba(245,180,0,0.6)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
            >
              Shop featured products
            </motion.button>
          </motion.div>
        </motion.div>
      </section>

      {/* Featured products */}
      <section
        ref={featuredRef}
        className="mx-auto max-w-6xl scroll-mt-6 px-6 py-16 sm:py-24"
      >
        <div className="mb-10">
          <h2 className="text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
            Featured products
          </h2>
          <span className="mt-4 block h-0.5 w-16 rounded-full bg-gold" />
        </div>

        {loading ? (
          <div
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
            aria-busy="true"
            aria-label="Loading products"
          >
            {Array.from({ length: 4 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-sale/20 bg-white p-10 text-center">
            <p className="font-semibold text-navy">We couldn't load products.</p>
            <p className="mt-1 text-sm text-muted">
              Check your connection and try again.
            </p>
            <button
              type="button"
              onClick={fetchProducts}
              className="mt-5 rounded-full bg-navy px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
            >
              Try again
            </button>
          </div>
        ) : products.length === 0 ? (
          <p className="rounded-2xl border border-navy/10 bg-white p-10 text-center text-muted">
            No products are available yet. Check back soon.
          </p>
        ) : (
          <motion.div
            variants={grid}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {products.map((product) => (
              <motion.div
                key={product._id}
                variants={cardIn}
                whileHover={reduce ? undefined : { y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </section>
    </div>
    </>
  );
};

export default Home;
