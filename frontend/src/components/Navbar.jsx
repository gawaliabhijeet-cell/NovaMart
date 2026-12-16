import React, { useContext, useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { AuthContext } from '../context/AuthContext';

const CartIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
    <circle cx="9" cy="21" r="1" />
    <circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" />
  </svg>
);

const MenuIcon = ({ open }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-6 w-6">
    {open ? (
      <>
        <path d="M18 6L6 18" />
        <path d="M6 6l12 12" />
      </>
    ) : (
      <>
        <path d="M3 6h18" />
        <path d="M3 12h18" />
        <path d="M3 18h18" />
      </>
    )}
  </svg>
);

const CartBadge = ({ count }) => (
  <AnimatePresence mode="popLayout">
    {count > 0 && (
      <motion.span
        key={count}
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.4, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 20 }}
        className="ml-1.5 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-gold px-1 text-xs font-bold text-navy"
      >
        {count}
      </motion.span>
    )}
  </AnimatePresence>
);

// Desktop link with a sliding gold underline on the active page
const DesktopLink = ({ to, children }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `relative flex items-center px-3 py-2 text-sm font-medium transition-colors ${
        isActive ? 'text-gold' : 'text-white/80 hover:text-white'
      }`
    }
  >
    {({ isActive }) => (
      <>
        {children}
        {isActive && (
          <motion.span
            layoutId="nav-underline"
            className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded bg-gold"
          />
        )}
      </>
    )}
  </NavLink>
);

const MobileLink = ({ to, onClick, children }) => (
  <NavLink
    to={to}
    onClick={onClick}
    className={({ isActive }) =>
      `flex items-center rounded-lg px-4 py-3 text-base font-medium transition-colors ${
        isActive ? 'bg-white/10 text-gold' : 'text-white/80 hover:bg-white/5 hover:text-white'
      }`
    }
  >
    {children}
  </NavLink>
);

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const cartItems = useSelector((state) => state.cart.cartItems);
  const navigate = useNavigate();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/login');
  };

  const closeMenu = () => setMenuOpen(false);
  const initial = user?.name?.charAt(0)?.toUpperCase() || '?';

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`sticky top-0 z-50 border-b border-white/5 bg-navy/95 backdrop-blur transition-shadow duration-300 ${
        scrolled ? 'shadow-lg shadow-black/20' : ''
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link to="/" onClick={closeMenu} className="group flex items-center gap-2.5">
          <motion.img
            whileHover={{ rotate: -6, scale: 1.08 }}
            transition={{ type: 'spring', stiffness: 300 }}
            src="/novamart_logo.svg"
            alt="Novamart"
            className="h-9 w-9 rounded-lg object-cover drop-shadow-[0_2px_8px_rgba(245,180,0,0.35)]"
          />
          <span className="text-xl font-bold tracking-tight text-white">
            Nova<span className="text-gold">mart</span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          <DesktopLink to="/shop">Shop</DesktopLink>
          <DesktopLink to="/cart">
            <CartIcon />
            <span className="ml-1.5">Cart</span>
            <CartBadge count={cartItems.length} />
          </DesktopLink>

          {user ? (
            <>
              <DesktopLink to="/profile">
                <span className="mr-2 flex h-7 w-7 items-center justify-center rounded-full bg-gold text-xs font-bold text-navy">
                  {initial}
                </span>
                Hi, {user.name}
              </DesktopLink>

              {user.role === 'admin' && (
                <Link
                  to="/admin"
                  className="ml-1 rounded-full border border-gold/60 px-3 py-1 text-xs font-semibold text-gold transition hover:bg-gold hover:text-navy"
                >
                  Admin
                </Link>
              )}

              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={handleLogout}
                className="ml-3 rounded-lg border border-white/20 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10"
              >
                Logout
              </motion.button>
            </>
          ) : (
            <Link to="/login" className="ml-3">
              <motion.span
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="inline-block rounded-lg bg-gold px-5 py-2 text-sm font-semibold text-navy shadow-sm"
              >
                Login
              </motion.span>
            </Link>
          )}
        </div>

        {/* Mobile toggle */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setMenuOpen((o) => !o)}
          className="rounded-lg p-2 text-white md:hidden"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <MenuIcon open={menuOpen} />
        </motion.button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-white/10 md:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              <MobileLink to="/shop" onClick={closeMenu}>Shop</MobileLink>
              <MobileLink to="/cart" onClick={closeMenu}>
                <CartIcon />
                <span className="ml-2">Cart</span>
                <CartBadge count={cartItems.length} />
              </MobileLink>

              {user ? (
                <>
                  <MobileLink to="/profile" onClick={closeMenu}>Hi, {user.name}</MobileLink>
                  {user.role === 'admin' && (
                    <MobileLink to="/admin" onClick={closeMenu}>Admin</MobileLink>
                  )}
                  <button
                    onClick={handleLogout}
                    className="mt-2 w-full rounded-lg border border-white/20 px-4 py-3 text-left text-base font-medium text-white transition hover:bg-white/10"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  onClick={closeMenu}
                  className="mt-2 block rounded-lg bg-gold px-4 py-3 text-center text-base font-semibold text-navy"
                >
                  Login
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
