import React from 'react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { EmptyState } from '../components/EmptyState';
import { LoadingSpinner } from '../components/LoadingSpinner';

export const WishlistPage = () => {
  const { wishlist, toggleWishlist, loading } = useWishlist();
  const { addToCart } = useCart();

  if (loading) return <LoadingSpinner text="Fetching wishlist..." />;

  if (!wishlist || wishlist.length === 0) {
    return (
      <EmptyState
        title="Your Wishlist is Empty"
        description="Save your favorite items here while browsing so you can purchase them later."
        actionText="Explore Products"
        actionLink="/products"
      />
    );
  }

  const handleMoveToCart = async (productId) => {
    try {
      await addToCart(productId, 1);
      await toggleWishlist(productId);
    } catch (err) {
      alert(err.message || 'Failed to move to cart');
    }
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '1.5rem', color: 'var(--text-color)' }}>
        My Wishlist ({wishlist.length} saved items)
      </h1>

      <div className="grid-products">
        {wishlist.map((item) => (
          <div key={item.id} className="card" style={{ display: 'flex', flexDirection: 'column', padding: '1rem' }}>
            <img
              src={item.imageUrl || 'https://via.placeholder.com/250'}
              alt={item.productName}
              style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', marginBottom: '0.75rem' }}
            />
            <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted-color)', fontWeight: '600' }}>
              {item.productBrand}
            </span>
            <h3 style={{ fontSize: '1rem', fontWeight: '600', margin: '0.25rem 0 0.5rem', color: 'var(--text-color)' }}>
              {item.productName}
            </h3>
            <div style={{ fontSize: '1.1rem', fontWeight: '800', color: 'var(--primary-color)', marginBottom: '1rem' }}>
              ${item.discountPrice ? item.discountPrice.toFixed(2) : item.price.toFixed(2)}
            </div>

            <div style={{ marginTop: 'auto', display: 'flex', gap: '0.5rem' }}>
              <button
                onClick={() => handleMoveToCart(item.productId)}
                className="btn btn-sm btn-primary"
                style={{ flex: 1 }}
              >
                Move to Cart 🛒
              </button>
              <button
                onClick={() => toggleWishlist(item.productId)}
                className="btn btn-sm btn-outline"
                title="Remove"
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
