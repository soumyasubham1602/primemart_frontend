import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productService, categoryService } from '../services/api';
import { ProductCard } from '../components/ProductCard';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { EmptyState } from '../components/EmptyState';

export const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalPages, setTotalPages] = useState(0);

  const categoryIdParam = searchParams.get('categoryId') || '';
  const searchParam = searchParams.get('search') || '';
  const minPriceParam = searchParams.get('minPrice') || '';
  const maxPriceParam = searchParams.get('maxPrice') || '';
  const sortByParam = searchParams.get('sortBy') || 'newest';
  const pageParam = parseInt(searchParams.get('page') || '0', 10);

  useEffect(() => {
    categoryService.getCategories().then(res => setCategories(res.data)).catch(console.error);
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const res = await productService.getProducts({
          categoryId: categoryIdParam || undefined,
          search: searchParam || undefined,
          minPrice: minPriceParam || undefined,
          maxPrice: maxPriceParam || undefined,
          sortBy: sortByParam,
          page: pageParam,
          size: 12
        });
        setProducts(res.data.content);
        setTotalPages(res.data.totalPages);
      } catch (err) {
        console.error("Failed to load products", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [categoryIdParam, searchParam, minPriceParam, maxPriceParam, sortByParam, pageParam]);

  const updateParam = (key, val) => {
    const newParams = new URLSearchParams(searchParams);
    if (val) {
      newParams.set(key, val);
    } else {
      newParams.delete(key);
    }
    newParams.set('page', '0');
    setSearchParams(newParams);
  };

  const handleResetFilters = () => {
    setSearchParams({});
  };

  return (
    <div>
      <h1 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '1.5rem', color: 'var(--text-color)' }}>
        Explore Products
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '2rem', alignItems: 'start' }}>
        {/* Filter Sidebar */}
        <aside className="card" style={{ padding: '1.25rem', position: 'sticky', top: '90px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-color)' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '700' }}>Filter & Sort</h3>
            <button onClick={handleResetFilters} style={{ fontSize: '0.8rem', color: 'var(--primary-color)', fontWeight: '600' }}>
              Reset All
            </button>
          </div>

          {/* Search */}
          <div className="form-group">
            <label className="form-label">Search Query</label>
            <input
              type="text"
              className="form-control"
              placeholder="Product name..."
              value={searchParam}
              onChange={(e) => updateParam('search', e.target.value)}
            />
          </div>

          {/* Category */}
          <div className="form-group">
            <label className="form-label">Category</label>
            <select
              className="form-control"
              value={categoryIdParam}
              onChange={(e) => updateParam('categoryId', e.target.value)}
            >
              <option value="">All Categories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          {/* Sorting */}
          <div className="form-group">
            <label className="form-label">Sort By</label>
            <select
              className="form-control"
              value={sortByParam}
              onChange={(e) => updateParam('sortBy', e.target.value)}
            >
              <option value="newest">Newest Arrivals</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>

          {/* Price Range */}
          <div className="form-group">
            <label className="form-label">Price Range ($)</label>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <input
                type="number"
                className="form-control"
                placeholder="Min"
                value={minPriceParam}
                onChange={(e) => updateParam('minPrice', e.target.value)}
              />
              <span>-</span>
              <input
                type="number"
                className="form-control"
                placeholder="Max"
                value={maxPriceParam}
                onChange={(e) => updateParam('maxPrice', e.target.value)}
              />
            </div>
          </div>
        </aside>

        {/* Product Grid Area */}
        <main>
          {loading ? (
            <LoadingSpinner text="Fetching products..." />
          ) : products.length === 0 ? (
            <EmptyState
              title="No matching products found"
              description="Try modifying your search query or price range filters."
              actionText="Reset Filters"
              actionLink="#"
              onAction={handleResetFilters}
            />
          ) : (
            <>
              <div className="grid-products">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '2.5rem' }}>
                  <button
                    disabled={pageParam === 0}
                    onClick={() => updateParam('page', (pageParam - 1).toString())}
                    className="btn btn-sm btn-outline"
                  >
                    ← Previous
                  </button>
                  <span style={{ display: 'flex', alignItems: 'center', padding: '0 0.8rem', fontSize: '0.9rem', fontWeight: '600' }}>
                    Page {pageParam + 1} of {totalPages}
                  </span>
                  <button
                    disabled={pageParam >= totalPages - 1}
                    onClick={() => updateParam('page', (pageParam + 1).toString())}
                    className="btn btn-sm btn-outline"
                  >
                    Next →
                  </button>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
};
