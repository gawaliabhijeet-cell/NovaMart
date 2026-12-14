import React, { useEffect, useRef, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { addToCart } from "../redux/cartSlice";

const EASE = [0.22, 1, 0.36, 1];

const ProductDetailSkeleton = () => (
  <div className="mx-auto max-w-6xl px-6 py-10" aria-busy="true" aria-label="Loading product">
    <div className="mb-8 h-4 w-64 animate-pulse rounded bg-navy/10" />
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
      <div className="aspect-square animate-pulse rounded-2xl bg-navy/5" />
      <div className="space-y-5 pt-2">
        <div className="h-10 w-3/4 animate-pulse rounded bg-navy/10" />
        <div className="h-8 w-1/3 animate-pulse rounded bg-gold/30" />
        <div className="h-4 w-full animate-pulse rounded bg-navy/5" />
        <div className="h-4 w-5/6 animate-pulse rounded bg-navy/5" />
        <div className="h-14 w-full animate-pulse rounded-xl bg-navy/10" />
      </div>
    </div>
  </div>
);

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [added, setAdded] = useState(false);
  const dispatch = useDispatch();
  const reduce = useReducedMotion();
  const resetTimer = useRef(null);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setImageLoaded(false);
      try {
        const res = await fetch(`/api/products/${id}`);
        if (!res.ok) throw new Error("Request failed");
        const data = await res.json();
        setProduct(data);
      } catch (error) {
        console.error(error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  const handleAddToCart = () => {
    if (!product || product.stock <= 0) return;
    dispatch(
      addToCart({
        productId: product._id,
        name: product.name,
        price: product.price,
        imageUrl: product.imageUrl,
        qty: 1,
      })
    );
    setAdded(true);
    clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setAdded(false), 2200);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-page">
        <ProductDetailSkeleton />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-page px-6">
        <div className="max-w-md rounded-2xl border border-navy/10 bg-white p-10 text-center">
          <h1 className="text-2xl font-semibold text-navy">Product not found</h1>
          <p className="mt-2 text-muted">
            This product may have been removed or the link is incorrect.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-block rounded-full bg-navy px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
          >
            Back to shop
          </Link>
        </div>
      </div>
    );
  }

  const inStock = product.stock > 0;
  const lowStock = inStock && product.stock <= 5;

  // One orchestrated page-load sequence.
  const info = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.25 } },
  };
  const infoItem = {
    hidden: { opacity: 0, y: reduce ? 0 : 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
  };

  return (
    <div className="min-h-screen bg-page">
      <div className="mx-auto max-w-6xl px-6 py-10">
        {/* Breadcrumb */}
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex flex-wrap items-center gap-x-2 text-sm text-muted"
        >
          <Link to="/" className="transition-colors hover:text-navy">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/shop" className="transition-colors hover:text-navy">
            Shop
          </Link>
          {product.category && (
            <>
              <span aria-hidden="true">/</span>
              <span>{product.category}</span>
            </>
          )}
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="font-medium text-navy">
            {product.name}
          </span>
        </motion.nav>

        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 28, scale: reduce ? 1 : 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="group relative overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-[0_24px_60px_-24px_rgba(23,35,59,0.25)]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 z-10 h-56 w-56 rounded-full bg-gold/20 blur-3xl"
            />
            <div className="aspect-square">
              {!imageLoaded && <div className="absolute inset-0 animate-pulse bg-navy/5" />}
              <img
                src={product.imageUrl}
                alt={product.name}
                onLoad={() => setImageLoaded(true)}
                className={`h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-105 ${
                  imageLoaded ? "opacity-100" : "opacity-0"
                }`}
              />
            </div>
          </motion.div>

          {/* Info */}
          <motion.div variants={info} initial="hidden" animate="show">
            <motion.h1
              variants={infoItem}
              className="text-3xl font-semibold tracking-tight text-navy sm:text-4xl lg:text-5xl"
            >
              {product.name}
            </motion.h1>

            <motion.span
              variants={{
                hidden: { scaleX: reduce ? 1 : 0 },
                show: { scaleX: 1, transition: { duration: 0.9, ease: EASE } },
              }}
              style={{ originX: 0 }}
              className="mt-5 block h-0.5 w-20 rounded-full bg-gold"
            />

            <motion.p
              variants={infoItem}
              className="mt-6 text-4xl font-semibold tabular-nums text-navy"
            >
              ₹{Number(product.price).toFixed(2)}
            </motion.p>

            <motion.div variants={infoItem} className="mt-8">
              <h2 className="text-lg font-semibold text-navy">Product description</h2>
              <p className="mt-2 max-w-prose leading-relaxed text-muted">
                {product.description}
              </p>
            </motion.div>

            <motion.div variants={infoItem} className="mt-10">
              <motion.button
                type="button"
                onClick={handleAddToCart}
                disabled={!inStock}
                whileHover={reduce || !inStock ? undefined : { scale: 1.02 }}
                whileTap={reduce || !inStock ? undefined : { scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 24 }}
                className={`relative flex w-full items-center justify-center overflow-hidden rounded-xl px-6 py-4 text-lg font-semibold shadow-[0_12px_30px_-12px_rgba(23,35,59,0.6)] transition-colors duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-gold/40 disabled:cursor-not-allowed disabled:opacity-50 ${
                  added ? "bg-gold text-navy" : "bg-navy text-white hover:bg-navy/90"
                }`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={added ? "added" : "add"}
                    initial={{ opacity: 0, y: reduce ? 0 : 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: reduce ? 0 : -10 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center gap-2"
                  >
                    {added ? (
                      <>
                        <svg
                          viewBox="0 0 24 24"
                          className="h-5 w-5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M5 12.5l4.5 4.5L19 7.5" />
                        </svg>
                        Added to cart
                      </>
                    ) : inStock ? (
                      "Add to cart"
                    ) : (
                      "Out of stock"
                    )}
                  </motion.span>
                </AnimatePresence>
              </motion.button>
              {/* Announces the result to screen readers */}
              <span className="sr-only" role="status" aria-live="polite">
                {added ? `${product.name} added to your cart` : ""}
              </span>
            </motion.div>

            <motion.p
              variants={infoItem}
              className={`mt-5 flex items-center gap-2 text-sm font-medium ${
                !inStock ? "text-sale" : lowStock ? "text-sale" : "text-navy"
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-2.5 w-2.5 rounded-full ${
                  !inStock ? "bg-sale" : lowStock ? "bg-sale" : "bg-gold"
                }`}
              />
              {!inStock
                ? "Temporarily out of stock"
                : lowStock
                ? `Only ${product.stock} left in stock`
                : `In stock (${product.stock} units available)`}
            </motion.p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
