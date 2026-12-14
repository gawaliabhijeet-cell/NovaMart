import React, { useState, useContext, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { AuthContext } from "../context/AuthContext";

const EASE = [0.22, 1, 0.36, 1];

const inputClass =
  "w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-navy placeholder:text-muted/60 transition-all duration-200 focus:border-gold focus:outline-none focus:ring-4 focus:ring-gold/20";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const redirectTimer = useRef(null);

  useEffect(() => () => clearTimeout(redirectTimer.current), []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        login(data);
        setSuccess(true);
        // Let the person read the OTP notice before moving on.
        redirectTimer.current = setTimeout(() => navigate("/"), 2600);
      } else {
        setError(data.message || "Registration failed. Please try again.");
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
        className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-gold/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -right-32 h-96 w-96 rounded-full bg-navy/10 blur-3xl"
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

        <AnimatePresence mode="wait" initial={false}>
          {success ? (
            <motion.div
              key="success"
              role="status"
              initial={{ opacity: 0, y: reduce ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="py-6 text-center"
            >
              <div className="relative mx-auto mb-7 flex h-20 w-20 items-center justify-center">
                <span className="absolute inset-0 rounded-full bg-navy shadow-[0_16px_36px_-12px_rgba(23,35,59,0.6)]" />
                <svg
                  viewBox="0 0 52 52"
                  className="relative h-10 w-10"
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
                    transition={{ duration: 0.6, ease: EASE, delay: 0.2 }}
                  />
                </svg>
              </div>
              <h1 className="text-2xl font-semibold tracking-tight text-navy">
                Registration successful
              </h1>
              <p className="mx-auto mt-3 max-w-xs leading-relaxed text-muted">
                Check your email for your welcome OTP. Taking you to the store now.
              </p>
            </motion.div>
          ) : (
            <motion.div key="form" exit={{ opacity: 0, y: reduce ? 0 : -10 }} transition={{ duration: 0.25 }}>
              <motion.div variants={item}>
                <h1 className="text-3xl font-semibold tracking-tight text-navy">
                  Create your account
                </h1>
                <p className="mt-2 text-muted">Join ShopNest in a few seconds.</p>
              </motion.div>

              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <motion.div variants={item}>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-navy">
                    Full name
                  </label>
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className={inputClass}
                  />
                </motion.div>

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
                      autoComplete="new-password"
                      placeholder="Create a password"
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
                    {submitting ? "Creating account..." : "Create account"}
                  </motion.button>
                </motion.div>
              </form>

              <motion.p variants={item} className="mt-8 text-center text-sm text-muted">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-semibold text-navy underline decoration-gold decoration-2 underline-offset-4 transition-colors hover:text-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  Log in
                </Link>
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </main>
  );
};

export default Register;
