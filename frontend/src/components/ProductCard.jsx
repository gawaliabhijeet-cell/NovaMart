import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const formatINR = (n) =>
  Number(n).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const ProductCard = ({ product }) => {
  const outOfStock = product.stock === 0;
  const lowStock = product.stock > 0 && product.stock <= 5;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      whileHover={{ y: -6 }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl"
    >
      {/* Image */}
      <Link
        to={`/product/${product._id}`}
        className="relative block aspect-square overflow-hidden bg-page"
      >
        <img
          src={product.imageUrl}
          alt={product.name}
          loading="lazy"
          className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 ${
            outOfStock ? 'grayscale' : ''
          }`}
        />

        {product.category && (
          <span className="absolute left-3 top-3 rounded-full bg-navy/90 px-3 py-1 text-xs font-medium text-white backdrop-blur">
            {product.category}
          </span>
        )}

        {outOfStock && (
          <span className="absolute right-3 top-3 rounded-full bg-sale px-3 py-1 text-xs font-semibold text-white">
            Out of Stock
          </span>
        )}
        {lowStock && (
          <span className="absolute right-3 top-3 rounded-full bg-sale px-3 py-1 text-xs font-semibold text-white">
            Only {product.stock} left
          </span>
        )}
      </Link>

      {/* Info */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-2 text-lg font-semibold leading-snug text-navy">
          {product.name}
        </h3>

        <p className="mt-2 text-xl font-bold text-navy">₹{formatINR(product.price)}</p>

        <Link to={`/product/${product._id}`} className="mt-auto pt-4">
          <motion.span
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-gold px-4 py-2.5 font-semibold text-navy shadow-sm transition hover:brightness-95"
          >
            View Details
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </motion.span>
        </Link>
      </div>
    </motion.div>
  );
};

export default ProductCard;
