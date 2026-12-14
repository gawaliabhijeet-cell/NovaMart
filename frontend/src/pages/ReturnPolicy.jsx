import React from "react";
import { motion, useReducedMotion } from "motion/react";

const clauses = [
  {
    title: "Eligibility for returns",
    body: "To be eligible, an item must be unused, in the same condition you received it, and in its original packaging. A receipt or other proof of purchase is required.",
  },
  {
    title: "Refund processing",
    body: "Once we receive and inspect your return, we'll email you to confirm whether it's approved. Approved refunds go back to your original Razorpay payment method within 5 to 7 business days.",
  },
  {
    title: "Items we can't accept",
    body: "Perishable items, custom software, digital media and items that have been tampered with can't be returned or refunded.",
  },
  {
    title: "Return shipping costs",
    body: "You're responsible for the cost of shipping the item back to us. Restocking fees may apply.",
  },
];

const EASE = [0.22, 1, 0.36, 1];

const ReturnPolicy = () => {
  const reduce = useReducedMotion();

  // One orchestrated sequence: card settles, gold rule draws, clauses follow.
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
        staggerChildren: 0.14,
      },
    },
  };

  const rule = {
    hidden: { scaleX: reduce ? 1 : 0 },
    show: { scaleX: 1, transition: { duration: 0.9, ease: EASE } },
  };

  const item = {
    hidden: { opacity: 0, y: reduce ? 0 : 14 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
  };

  return (
    <section className="bg-page px-4 py-16 sm:px-6 sm:py-24">
      <motion.article
        variants={card}
        initial="hidden"
        animate="show"
        className="relative mx-auto max-w-3xl overflow-hidden rounded-2xl border border-navy/10 bg-white p-8 shadow-[0_24px_60px_-24px_rgba(23,35,59,0.25)] sm:p-12"
      >
        {/* soft gold glow in the corner */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-gold/15 blur-3xl"
        />

        <header className="relative mb-10">
          <h2 className="text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            Return &amp; refund policy
          </h2>
          <motion.span
            variants={rule}
            style={{ originX: 0 }}
            className="mt-5 block h-0.5 w-24 rounded-full bg-gold"
          />
          <motion.p variants={item} className="mt-6 max-w-prose leading-relaxed text-muted">
            At ShopNest, we stand behind the quality of what we sell. If you're
            not satisfied with your purchase, you can start a return within 30
            days of receiving your order.
          </motion.p>
        </header>

        <ol className="relative space-y-3">
          {clauses.map((c, i) => (
            <motion.li
              key={c.title}
              variants={item}
              whileHover={reduce ? undefined : { x: 4 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              className="group relative rounded-xl border border-transparent py-5 pl-6 pr-4 transition-colors duration-300 hover:border-navy/10 hover:bg-page"
            >
              {/* gold bar grows on hover */}
              <span
                aria-hidden="true"
                className="absolute left-0 top-5 h-[calc(100%-2.5rem)] w-0.5 origin-top scale-y-50 rounded-full bg-gold/40 transition-all duration-500 group-hover:scale-y-100 group-hover:bg-gold"
              />
              <h3 className="flex items-baseline gap-3 text-lg font-semibold text-navy">
                <span className="tabular-nums text-gold">{i + 1}.</span>
                {c.title}
              </h3>
              <p className="mt-2 leading-relaxed text-muted">{c.body}</p>
            </motion.li>
          ))}
        </ol>
      </motion.article>
    </section>
  );
};

export default ReturnPolicy;
