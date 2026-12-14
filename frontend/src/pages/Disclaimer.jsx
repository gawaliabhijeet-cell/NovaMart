import React from 'react';
import { motion } from 'framer-motion';

const sections = [
  {
    title: 'Accuracy of Materials',
    text: 'The materials spanning the Novamart interface may heavily include dynamic technical, typographical, or dummy photographic elements. Product matrices mapped in the DB pipeline do absolutely not correlate to strictly real physical outputs and are safely populated via generic Unsplash imagery protocols.',
  },
  {
    title: 'Payment Processing Restrictions',
    text: 'No authentic financial variables are handled natively within this environment. All payment endpoints forcefully bind exclusively to external testing-based networks (Sandbox Razorpay environments). No exact deductibles exist.',
  },
  {
    title: 'External Binding Links',
    text: 'Novamart operates completely independent domains and takes strictly zero absolute parameter responsibility over the specific contents or behaviors populated via external routing anchors generated implicitly by third-party configurations.',
  },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};

const Disclaimer = () => {
  return (
    <div className="px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 shadow-lg sm:p-10"
      >
        <h2 className="mb-6 border-b border-slate-200 pb-4 text-3xl font-bold tracking-tight text-navy">
          Legal &amp; Site Disclaimer
        </h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="leading-8 text-muted"
        >
          <motion.p variants={itemVariants} className="mb-8">
            The data, interfaces, and graphical components represented across the Novamart domain
            strictly act uniquely as an educational development platform. This codebase models
            rigorous application structures and architectures for purely demonstrative,
            portfolio-oriented engineering usage.
          </motion.p>

          <div className="space-y-4">
            {sections.map((section, i) => (
              <motion.div
                key={section.title}
                variants={itemVariants}
                whileHover={{ y: -2 }}
                className="rounded-xl border border-slate-200 bg-page p-5 transition-shadow hover:shadow-md"
              >
                <div className="mb-2 flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold text-sm font-bold text-navy">
                    {i + 1}
                  </span>
                  <h4 className="text-lg font-semibold text-navy">{section.title}</h4>
                </div>
                <p>{section.text}</p>
              </motion.div>
            ))}
          </div>

          <motion.p
            variants={itemVariants}
            className="mt-8 border-l-4 border-gold pl-4 text-sm italic"
          >
            By interacting natively within this codebase, you unconditionally signal acceptance
            bounded by these parameters efficiently.
          </motion.p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Disclaimer;
