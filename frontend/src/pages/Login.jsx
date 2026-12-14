import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { AuthContext } from "../context/AuthContext";

const EASE = [0.22, 1, 0.36, 1];

const inputClass =
  "w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-navy placeholder:text-muted/60 transition-all duration-200 focus:border-gold focus:outline-none focus:ring-4 focus:ring-gold/20";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const reduce = useReducedMotion();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        login(data);
        navigate("/");
      } else {
        setError(data.message || "Login failed. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setError("We couldn't reach the server. Check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  // One orchestrated entrance: card settles, then its contents follow.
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
        staggerChildren: 0.09,
      },
    },
  };
  const item = {
    hidden: { opacity: 0, y: reduce ? 0 : 12 },
    show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-page px-4 py-12">
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gold/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-navy/10 blur-3xl"
      />

      <motion.div
        variants={card}
        initial="hidden"
        animate="show"
        className="relative w-full max-w-md overflow-hidden rounded-2xl border border-navy/10 bg-white p-8 shadow-[0_24px_60px_-24px_rgba(23,35,59,0.3)] sm:p-10"
      >
        {/* Navy/gold top edge */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-navy">
          <motion.div
            initial={{ scaleX: reduce ? 1 : 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, ease: EASE, delay: 0.3 }}
            style={{ originX: 0 }}
            className="h-full w-24 bg-gold"
          />
        </div>

        <motion.div variants={item}>
          <h1 className="text-3xl font-semibold tracking-tight text-navy">
            Welcome back
          </h1>
          <p className="mt-2 text-muted">Log in to continue shopping.</p>
        </motion.div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate={false}>
          <motion.div variants={item}>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-navy">
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className={inputClass}
            />
          </motion.div>

          <motion.div variants={item}>
            <label htmlFor="password" className="mb-2 block text-sm font-medium text-navy">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className={`${inputClass} pr-16`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute inset-y-0 right-3 my-auto h-8 rounded-md px-2 text-sm font-medium text-muted transition-colors hover:text-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </motion.div>

          <AnimatePresence initial={false}>
            {error && (
              <motion.div
                key="error"
                role="alert"
                initial={{ opacity: 0, height: 0, x: 0 }}
                animate={{
                  opacity: 1,
                  height: "auto",
                  x: reduce ? 0 : [0, -8, 8, -5, 5, 0],
                }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="overflow-hidden"
              >
                <p className="rounded-xl border border-sale/20 bg-sale/5 px-4 py-3 text-sm text-sale">
                  {error}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div variants={item}>
            <motion.button
              type="submit"
              disabled={submitting}
              whileHover={reduce || submitting ? undefined : { scale: 1.02 }}
              whileTap={reduce || submitting ? undefined : { scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 24 }}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy px-6 py-3.5 font-semibold text-white shadow-[0_12px_30px_-12px_rgba(23,35,59,0.6)] transition-colors hover:bg-navy/90 focus:outline-none focus-visible:ring-4 focus-visible:ring-gold/40 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting && (
                <span
                  aria-hidden="true"
                  className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-gold"
                />
              )}
              {submitting ? "Logging in..." : "Log in"}
            </motion.button>
          </motion.div>
        </form>

        <motion.p variants={item} className="mt-8 text-center text-sm text-muted">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="font-semibold text-navy underline decoration-gold decoration-2 underline-offset-4 transition-colors hover:text-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            Register
          </Link>
        </motion.p>
      </motion.div>
    </main>
  );
};

export default Login;
