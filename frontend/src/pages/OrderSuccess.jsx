import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1];

const OrderSuccess = () => {
  const reduce = useReducedMotion();

  const card = {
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

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-page px-4 py-12">
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/15 blur-3xl"
      />

      <motion.div
        variants={card}
        initial="hidden"
        animate="show"
        className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-navy/10 bg-white px-8 py-14 text-center shadow-[0_24px_60px_-24px_rgba(23,35,59,0.3)] sm:px-12"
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

        {/* The memorable moment: a check that draws itself */}
        <motion.div
          variants={{
            hidden: { scale: reduce ? 1 : 0.6, opacity: 0 },
            show: {
              scale: 1,
              opacity: 1,
              transition: { type: "spring", stiffness: 220, damping: 18 },
            },
          }}
          className="relative mx-auto mb-8 flex h-24 w-24 items-center justify-center"
        >
          {/* soft pulse ring */}
          {!reduce && (
            <motion.span
              aria-hidden="true"
              initial={{ scale: 1, opacity: 0.5 }}
              animate={{ scale: 1.7, opacity: 0 }}
              transition={{ duration: 1.4, ease: "easeOut", delay: 0.9 }}
              className="absolute inset-0 rounded-full bg-gold"
            />
          )}
          <span className="absolute inset-0 rounded-full bg-navy shadow-[0_16px_36px_-12px_rgba(23,35,59,0.6)]" />
          <svg
            viewBox="0 0 52 52"
            className="relative h-12 w-12"
            fill="none"
            stroke="#F5B400"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <motion.path
              d="M14 27 L23 36 L39 17"
              initial={{ pathLength: reduce ? 1 : 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.55 }}
            />
          </svg>
        </motion.div>

        <motion.h1
          variants={item}
          className="text-3xl font-semibold tracking-tight text-navy sm:text-4xl"
        >
          Payment successful
        </motion.h1>

        <motion.p
          variants={item}
          className="mx-auto mt-4 max-w-md leading-relaxed text-muted"
        >
          Thank you for your order. We've received your payment and will
          process your shipment shortly.
        </motion.p>

        <motion.div variants={item} className="mt-10">
          <motion.div
            whileHover={reduce ? undefined : { scale: 1.03 }}
            whileTap={reduce ? undefined : { scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 22 }}
            className="inline-block"
          >
            <Link
              to="/shop"
              className="inline-block rounded-full bg-gold px-8 py-3.5 font-semibold text-navy shadow-[0_12px_30px_-10px_rgba(245,180,0,0.6)] focus:outline-none focus-visible:ring-4 focus-visible:ring-navy/30"
            >
              Continue shopping
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
    </main>
  );
};

export default OrderSuccess;
