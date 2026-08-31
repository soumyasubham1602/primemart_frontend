import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productService, categoryService } from '../services/api';
import { ProductCard } from '../components/ProductCard';
import { LoadingSpinner } from '../components/LoadingSpinner';

export const HomePage = () => {
  const [categories, setCategories] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catRes, featRes] = await Promise.all([
          categoryService.getCategories(),
          productService.getFeaturedProducts()
        ]);
        setCategories(catRes.data);
        setFeaturedProducts(featRes.data);
      } catch (err) {
        console.error("Failed to load home page data", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section style={{
        backgroundColor: 'var(--secondary-color)',
        color: '#ffffff',
        padding: '4rem 1.5rem',
        borderRadius: 'var(--radius-lg)',
        marginBottom: '3rem',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '2rem',
        alignItems: 'center'
      }}>
        <div>
          <span style={{ backgroundColor: 'rgba(59, 130, 246, 0.2)', color: 'var(--primary-color)', padding: '0.4rem 0.8rem', borderRadius: 'var(--radius-full)', fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px' }}>
            New Season Arrivals
          </span>
          <h1 style={{ fontSize: '2.75rem', fontWeight: '800', lineHeight: '1.2', margin: '1rem 0 1rem', letterSpacing: '-1px' }}>
            Upgrade Your Lifestyle with <span style={{ color: 'var(--primary-color)' }}>ShopSphere</span>
          </h1>
          <p style={{ color: 'var(--muted-color)', fontSize: '1.1rem', marginBottom: '2rem', lineHeight: '1.6' }}>
            Explore premium electronics, stylish fashion, footwear, and home accessories at unbeatable prices.
          </p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <Link to="/products" className="btn btn-primary" style={{ padding: '0.85rem 2rem', fontSize: '1rem' }}>
              Shop Now →
            </Link>
          </div>
        </div>

        <div style={{ textAlign: 'center' }}>
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80"
            alt="E-Commerce Hero Banner"
            style={{ width: '100%', maxHeight: '380px', objectFit: 'cover', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-lg)' }}
          />
        </div>
      </section>

      {/* Categories Section */}
      <section style={{ marginBottom: '3.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--text-color)' }}>Browse Categories</h2>
          <Link to="/products" style={{ color: 'var(--primary-color)', fontWeight: '600' }}>View All →</Link>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : (
          <div className="grid-categories">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/products?categoryId=${cat.id}`}
                className="card"
                style={{ padding: '1.25rem', textAlign: 'center', transition: 'transform var(--transition-fast)' }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <img
                  src={cat.image || 'https://via.placeholder.com/150'}
                  alt={cat.name}
                  style={{ width: '70px', height: '70px', borderRadius: '50%', objectFit: 'cover', margin: '0 auto 0.75rem' }}
                />
                <h3 style={{ fontSize: '1rem', fontWeight: '600', color: 'var(--text-color)' }}>{cat.name}</h3>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Featured Products Section */}
      <section style={{ marginBottom: '3.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--text-color)' }}>Featured Products</h2>
          <Link to="/products" style={{ color: 'var(--primary-color)', fontWeight: '600' }}>Explore All Products →</Link>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : (
          <div className="grid-products">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Promotional Offer Banner */}
      <section style={{
        backgroundColor: '#1e293b',
        color: '#ffffff',
        borderRadius: 'var(--radius-md)',
        padding: '2.5rem',
        textAlign: 'center',
        background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
        border: '1px solid var(--border-color)'
      }}>
        <h3 style={{ fontSize: '1.75rem', fontWeight: '800', marginBottom: '0.5rem' }}>Special Offer — Save Up To 40%</h3>
        <p style={{ color: 'var(--muted-color)', marginBottom: '1.5rem' }}>Use code <strong>SHOPSPHERE40</strong> at checkout on select audio and footwear gear.</p>
        <Link to="/products" className="btn btn-primary">
          Explore Deals
        </Link>
      </section>
    </div>
  );
};
