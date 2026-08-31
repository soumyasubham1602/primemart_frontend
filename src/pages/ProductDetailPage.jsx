import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { productService, reviewService } from '../services/api';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { LoadingSpinner } from '../components/LoadingSpinner';

export const ProductDetailPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [addingCart, setAddingCart] = useState(false);

  // Review Form state
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewMsg, setReviewMsg] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [prodRes, revRes] = await Promise.all([
          productService.getProductById(id),
          reviewService.getReviews(id)
        ]);
        setProduct(prodRes.data);
        setReviews(revRes.data);
      } catch (err) {
        console.error("Failed to load product details", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleAddToCart = async () => {
    setAddingCart(true);
    try {
      await addToCart(product.id, quantity);
      alert("Product added to cart!");
    } catch (err) {
      alert(err.message || 'Failed to add to cart');
    } finally {
      setAddingCart(false);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      alert("Please log in to submit a review.");
      return;
    }
    setReviewSubmitting(true);
    try {
      const res = await reviewService.addReview(product.id, { rating, comment });
      setReviews([res.data, ...reviews]);
      setComment('');
      setReviewMsg('Review submitted successfully!');
      setTimeout(() => setReviewMsg(''), 3000);
      
      // refresh product to update rating
      const updatedProd = await productService.getProductById(id);
      setProduct(updatedProd.data);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setReviewSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner text="Loading product details..." />;
  if (!product) return <div style={{ textAlign: 'center', padding: '4rem' }}>Product not found.</div>;

  const isSaved = isInWishlist(product.id);

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
      {/* Breadcrumb */}
      <div style={{ fontSize: '0.9rem', color: 'var(--muted-color)', marginBottom: '1.5rem' }}>
        <Link to="/">Home</Link> / <Link to="/products">Products</Link> / <span style={{ color: 'var(--text-color)' }}>{product.name}</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3rem', marginBottom: '3.5rem' }}>
        {/* Product Image */}
        <div className="card" style={{ padding: '1rem', textAlign: 'center' }}>
          <img
            src={product.imageUrl || 'https://via.placeholder.com/500'}
            alt={product.name}
            style={{ width: '100%', maxHeight: '420px', objectFit: 'contain', borderRadius: 'var(--radius-md)' }}
          />
        </div>

        {/* Product Meta */}
        <div>
          <span className="badge badge-primary" style={{ marginBottom: '0.5rem' }}>
            {product.categoryName}
          </span>

          <h1 style={{ fontSize: '2.25rem', fontWeight: '800', margin: '0.5rem 0', lineHeight: '1.2' }}>
            {product.name}
          </h1>

          <p style={{ fontSize: '0.95rem', color: 'var(--muted-color)', marginBottom: '1rem' }}>
            Brand: <strong style={{ color: 'var(--text-color)' }}>{product.brand || 'ShopSphere'}</strong>
          </p>

          {/* Rating */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
            <span style={{ color: '#f59e0b', fontSize: '1.1rem', fontWeight: '700' }}>★ {product.rating ? product.rating.toFixed(1) : '4.5'}</span>
            <span style={{ color: 'var(--muted-color)', fontSize: '0.9rem' }}>({reviews.length} customer reviews)</span>
          </div>

          {/* Price Tag */}
          <div style={{ padding: '1rem 1.25rem', backgroundColor: 'var(--primary-light)', borderRadius: 'var(--radius-md)', display: 'inline-block', marginBottom: '1.5rem' }}>
            {product.discountPrice ? (
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem' }}>
                <span style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--primary-color)' }}>
                  ${product.discountPrice.toFixed(2)}
                </span>
                <span style={{ fontSize: '1.1rem', textDecoration: 'line-through', color: 'var(--muted-color)' }}>
                  ${product.price.toFixed(2)}
                </span>
                <span className="badge badge-danger">Sale</span>
              </div>
            ) : (
              <span style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--primary-color)' }}>
                ${product.price ? product.price.toFixed(2) : '0.00'}
              </span>
            )}
          </div>

          <p style={{ color: 'var(--text-color)', lineHeight: '1.6', marginBottom: '1.5rem' }}>
            {product.description}
          </p>

          {/* Availability */}
          <div style={{ marginBottom: '1.5rem' }}>
            <span style={{ fontWeight: '600', marginRight: '0.5rem' }}>Stock Status:</span>
            {product.stockQuantity > 0 ? (
              <span className="badge badge-success">In Stock ({product.stockQuantity} available)</span>
            ) : (
              <span className="badge badge-danger">Out of Stock</span>
            )}
          </div>

          {/* Quantity Selector & Action Buttons */}
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)' }}>
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                style={{ padding: '0.5rem 1rem', fontSize: '1.2rem', fontWeight: 'bold' }}
              >
                -
              </button>
              <span style={{ padding: '0.5rem 1rem', fontWeight: '600' }}>{quantity}</span>
              <button
                onClick={() => setQuantity(Math.min(product.stockQuantity, quantity + 1))}
                style={{ padding: '0.5rem 1rem', fontSize: '1.2rem', fontWeight: 'bold' }}
              >
                +
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={addingCart || product.stockQuantity === 0}
              className="btn btn-primary"
              style={{ flex: 1, padding: '0.85rem 1.5rem' }}
            >
              {addingCart ? 'Adding...' : 'Add to Cart 🛒'}
            </button>

            <button
              onClick={() => toggleWishlist(product.id)}
              className="btn btn-outline"
              style={{ color: isSaved ? 'var(--error-color)' : 'inherit', borderColor: isSaved ? 'var(--error-color)' : 'var(--border-color)' }}
            >
              {isSaved ? '♥ Wishlisted' : '♡ Add to Wishlist'}
            </button>
          </div>
        </div>
      </div>

      {/* Customer Reviews Section */}
      <section className="card" style={{ padding: '2rem', marginBottom: '3rem' }}>
        <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1.5rem' }}>
          Customer Reviews ({reviews.length})
        </h3>

        {/* Add Review Form */}
        {user ? (
          <form onSubmit={handleReviewSubmit} style={{ backgroundColor: 'var(--background-color)', padding: '1.25rem', borderRadius: 'var(--radius-md)', marginBottom: '2rem' }}>
            <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '0.75rem' }}>Write a Review</h4>
            {reviewMsg && <div className="alert alert-success">{reviewMsg}</div>}
            
            <div className="form-group" style={{ marginBottom: '0.75rem' }}>
              <label className="form-label">Rating</label>
              <select className="form-control" value={rating} onChange={(e) => setRating(parseInt(e.target.value, 10))}>
                <option value="5">★★★★★ (5 Stars - Excellent)</option>
                <option value="4">★★★★☆ (4 Stars - Very Good)</option>
                <option value="3">★★★☆☆ (3 Stars - Average)</option>
                <option value="2">★★☆☆☆ (2 Stars - Poor)</option>
                <option value="1">★☆☆☆☆ (1 Star - Terrible)</option>
              </select>
            </div>

            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label className="form-label">Comment</label>
              <textarea
                className="form-control"
                rows="3"
                placeholder="Share your thoughts about this product..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                required
              />
            </div>

            <button type="submit" disabled={reviewSubmitting} className="btn btn-sm btn-primary">
              {reviewSubmitting ? 'Submitting...' : 'Submit Review'}
            </button>
          </form>
        ) : (
          <div style={{ backgroundColor: 'var(--background-color)', padding: '1rem', borderRadius: 'var(--radius-sm)', marginBottom: '2rem', textAlign: 'center' }}>
            Please <Link to="/login" style={{ color: 'var(--primary-color)', fontWeight: '600' }}>log in</Link> to write a review.
          </div>
        )}

        {/* Reviews List */}
        {reviews.length === 0 ? (
          <p style={{ color: 'var(--muted-color)' }}>No reviews yet. Be the first to review this product!</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {reviews.map((rev) => (
              <div key={rev.id} style={{ paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                  <strong style={{ fontSize: '0.95rem' }}>{rev.userName}</strong>
                  <span style={{ color: '#f59e0b', fontSize: '0.9rem' }}>{'★'.repeat(rev.rating)}{'☆'.repeat(5 - rev.rating)}</span>
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-color)', lineHeight: '1.5' }}>{rev.comment}</p>
                <span style={{ fontSize: '0.75rem', color: 'var(--muted-color)' }}>
                  {rev.createdAt ? new Date(rev.createdAt).toLocaleDateString() : 'Recently'}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
