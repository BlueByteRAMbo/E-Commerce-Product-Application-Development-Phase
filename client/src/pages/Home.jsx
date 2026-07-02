import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';
import FilterBar from '../components/FilterBar';


function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);
  return debouncedValue;
}

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8;

  
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 300);
  
  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);
  
  const [category, setCategory] = useState('All');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [categories, setCategories] = useState(['All']);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        
        if (debouncedSearch) params.append('search', debouncedSearch);
        if (category && category !== 'All') params.append('category', category);
        if (minPrice) params.append('minPrice', minPrice);
        if (maxPrice) params.append('maxPrice', maxPrice);

        const { data } = await api.get(`/products?${params.toString()}`);
        setProducts(data);
        setCurrentPage(1); // Reset to page 1 on new filter results
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [debouncedSearch, category, minPrice, maxPrice]); 

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await api.get('/products/categories');
        setCategories(['All', ...data]);
      } catch (error) {
        console.error('Failed to fetch categories:', error);
      }
    };
    
    fetchCategories(); // initial fetch
    const interval = setInterval(fetchCategories, 15000); // poll every 15s
    return () => clearInterval(interval);
  }, []); 

  return (
    <div>
      <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5rem', color: 'var(--color-primary)' }}>Welcome to CartHub</h1>
        <p className="text-muted text-lg">Discover our premium collection of handpicked products.</p>
      </div>

      <FilterBar 
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        minPrice={minPrice}
        setMinPrice={setMinPrice}
        maxPrice={maxPrice}
        setMaxPrice={setMaxPrice}
        categories={categories}
      />

      {loading ? (
        <div className="flex justify-center py-8">
          <div style={{ width: '40px', height: '40px', border: '4px solid var(--color-border)', borderTopColor: 'var(--color-primary)', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
          <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
        </div>
      ) : error ? (
        <div className="card p-4" style={{ backgroundColor: '#FEE2E2', color: 'var(--color-danger)', borderColor: '#FCA5A5' }}>
          {error}
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-8 text-muted">
          <h2>No products found</h2>
          <p>Try adjusting your filters or search query.</p>
          <button className="btn btn-primary mt-4" onClick={() => {
            setSearch(''); setCategory('All'); setMinPrice(''); setMaxPrice('');
          }}>Clear Filters</button>
        </div>
      ) : (
        <>
          <div className="product-grid">
            {products.slice((currentPage - 1) * productsPerPage, currentPage * productsPerPage).map((product) => (
              <ProductCard key={product._id} product={product} onCategoryClick={setCategory} />
            ))}
          </div>
          
          {products.length > productsPerPage && (
            <div className="flex items-center justify-center gap-4" style={{
              position: 'sticky',
              bottom: '2rem',
              backgroundColor: 'var(--color-surface)',
              padding: '0.75rem 2rem',
              borderRadius: '9999px',
              boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
              width: 'fit-content',
              margin: '2rem auto 0',
              zIndex: 100,
              border: '1px solid var(--color-border)'
            }}>
              <button 
                className="btn btn-outline" 
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
              >
                Previous
              </button>
              <span className="font-bold">
                Page {currentPage} of {Math.ceil(products.length / productsPerPage)}
              </span>
              <button 
                className="btn btn-outline" 
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, Math.ceil(products.length / productsPerPage)))}
                disabled={currentPage === Math.ceil(products.length / productsPerPage)}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Home;
