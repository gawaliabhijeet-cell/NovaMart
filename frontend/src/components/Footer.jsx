import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const links = [
  { to: '/about', label: 'About Us' },
  { to: '/return', label: 'Return Policy' },
  { to: '/disclaimer', label: 'Disclaimer' },
];

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mt-auto border-t-4 border-gold bg-navy px-5 py-10"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="text-center md:text-left">
          <h3 className="mb-1 text-2xl font-bold tracking-tight text-gold">Novamart</h3>
          <p className="text-sm text-white/70">Premium E-Commerce Platform.</p>
        </div>

        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {links.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className="group relative text-sm text-white/80 transition-colors hover:text-gold"
            >
              {label}
              <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <div className="text-center text-sm text-white/60 md:text-right">
          &copy; {new Date().getFullYear()} Novamart. All rights reserved.
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
