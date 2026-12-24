import React, { useState, useContext, useEffect } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { AuthContext } from '../context/AuthContext';

// Soft dark theme: low glare, easy on the eyes
const inputClass =
  'w-full rounded-lg border border-white/10 bg-[#0E1626] px-4 py-2.5 text-slate-100 placeholder:text-slate-500 [color-scheme:dark] transition focus:border-gold/70 focus:outline-none focus:ring-2 focus:ring-gold/30';

const labelClass = 'mb-1.5 block text-sm font-medium text-slate-200';

const categories = ['Electronics', 'Fashion', 'Home & Kitchen', 'Books', 'Sports'];

const containerVariants = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const fieldVariants = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } };

const AddProduct = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '', description: '', price: '', category: '', stock: ''
  });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Local preview of the selected image
  useEffect(() => {
    if (!image) {
      setPreview('');
      return;
    }
    const url = URL.createObjectURL(image);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [image]);

  // Only admins can see this page
  if (!user || user.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  const updateField = (name) => (e) => setFormData({ ...formData, [name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!image) {
      setError('Please select a product image.');
      return;
    }

    setLoading(true);
    const data = new FormData();
    data.append('name', formData.name);
    data.append('description', formData.description);
    data.append('price', formData.price);
    data.append('category', formData.category);
    data.append('stock', formData.stock);
    data.append('image', image);

    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { Authorization: `Bearer ${user.token}` },
        body: data
      });
      const responseData = await res.json().catch(() => ({}));

      if (res.ok) {
        setSuccess('Product created successfully. Redirecting to the shop...');
        setTimeout(() => navigate('/shop'), 1200);
      } else {
        setError(responseData.message || 'Error creating product.');
      }
    } catch (err) {
      console.error(err);
      setError('Could not reach the server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#0E1626] px-4 py-10 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="mx-auto max-w-2xl rounded-2xl border border-white/10 bg-navy p-6 shadow-2xl shadow-black/30 sm:p-10"
      >
        <div className="mb-8 border-b border-white/10 pb-5">
          <h2 className="text-3xl font-bold tracking-tight text-slate-50">Add New Product</h2>
          <p className="mt-1 text-slate-400">
            Fill in the details and upload an image to publish it in the shop.
          </p>
        </div>

        <motion.form
          onSubmit={handleSubmit}
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="space-y-5"
        >
          <motion.div variants={fieldVariants}>
            <label className={labelClass}>Product Name</label>
            <input
              type="text" required placeholder="e.g. iPhone 15"
              value={formData.name} onChange={updateField('name')}
              className={inputClass}
            />
          </motion.div>

          <motion.div variants={fieldVariants}>
            <label className={labelClass}>Description</label>
            <textarea
              required rows="4" placeholder="Short description of the product"
              value={formData.description} onChange={updateField('description')}
              className={`${inputClass} resize-y`}
            />
          </motion.div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <motion.div variants={fieldVariants}>
              <label className={labelClass}>Price (₹)</label>
              <input
                type="number" required min="0" step="0.01" placeholder="0.00"
                value={formData.price} onChange={updateField('price')}
                className={inputClass}
              />
            </motion.div>

            <motion.div variants={fieldVariants}>
              <label className={labelClass}>Stock Quantity</label>
              <input
                type="number" required min="0" step="1" placeholder="0"
                value={formData.stock} onChange={updateField('stock')}
                className={inputClass}
              />
            </motion.div>
          </div>

          <motion.div variants={fieldVariants}>
            <label className={labelClass}>Category</label>
            <input
              type="text" required list="category-options" placeholder="Choose or type a category"
              value={formData.category} onChange={updateField('category')}
              className={inputClass}
            />
            <datalist id="category-options">
              {categories.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>
          </motion.div>

          {/* Image upload */}
          <motion.div variants={fieldVariants}>
            <label className={labelClass}>Product Image</label>
            <label
              htmlFor="product-image"
              className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gold/40 bg-[#0E1626] px-4 py-6 text-center transition hover:border-gold/70 hover:bg-gold/5"
            >
              {preview ? (
                <>
                  <img src={preview} alt="Preview" className="mb-3 h-40 w-40 rounded-lg object-cover shadow-lg shadow-black/40" />
                  <span className="max-w-full truncate text-sm font-medium text-slate-100">{image.name}</span>
                  <span className="mt-1 text-xs text-slate-400">Click to change the image</span>
                </>
              ) : (
                <>
                  <span className="mb-2 text-4xl">🖼️</span>
                  <span className="font-medium text-slate-100">Click to upload an image</span>
                  <span className="mt-1 text-xs text-slate-400">PNG, JPG or WEBP. Stored on Cloudinary.</span>
                </>
              )}
            </label>
            <input
              id="product-image"
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0] || null)}
              className="sr-only"
            />
          </motion.div>

          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="rounded-lg border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
              >
                {error}
              </motion.div>
            )}
            {success && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="rounded-lg border border-green-400/30 bg-green-500/10 px-4 py-3 text-sm text-green-300"
              >
                {success}
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div variants={fieldVariants} className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
            <Link
              to="/admin"
              className="rounded-lg border border-white/15 px-6 py-3 text-center font-medium text-slate-200 transition hover:bg-white/5"
            >
              Cancel
            </Link>
            <motion.button
              type="submit"
              disabled={loading}
              whileHover={loading ? {} : { scale: 1.02 }}
              whileTap={loading ? {} : { scale: 0.98 }}
              className="flex items-center justify-center gap-2 rounded-lg bg-gold px-8 py-3 font-semibold text-navy shadow-sm transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-navy/30 border-t-navy" />
                  Uploading &amp; Creating...
                </>
              ) : (
                'Publish Product'
              )}
            </motion.button>
          </motion.div>
        </motion.form>
      </motion.div>
    </div>
  );
};

export default AddProduct;
