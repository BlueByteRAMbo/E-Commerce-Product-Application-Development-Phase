import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Plus, Edit2, Trash2, Filter, X, ArrowUp, ArrowDown } from 'lucide-react';
import api from '../api/axios';
import Modal from '../components/Modal';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    imageUrls: [''],
    category: '',
    stock: ''
  });

  // Table Filtering and Priority Sorting State
  const [activeMenu, setActiveMenu] = useState(null);
  const [activeFilters, setActiveFilters] = useState({ category: [] });
  const [sortPriority, setSortPriority] = useState([]); // Array of { field: string, order: 'asc'|'desc' }
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/products');
      setProducts(data);
    } catch (err) {
      console.error(err);
      setError('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleOpenModal = (product = null) => {
    if (product) {
      setFormData({
        name: product.name,
        price: product.price,
        description: product.description,
        imageUrls: product.imageUrls && product.imageUrls.length > 0 ? [...product.imageUrls] : [''],
        category: product.category,
        stock: product.stock
      });
      setCurrentProduct(product);
    } else {
      setFormData({
        name: '',
        price: '',
        description: '',
        imageUrls: [''],
        category: '',
        stock: ''
      });
      setCurrentProduct(null);
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => setIsModalOpen(false);
  const handleOpenDeleteModal = (product) => { setCurrentProduct(product); setIsDeleteModalOpen(true); };
  const handleCloseDeleteModal = () => setIsDeleteModalOpen(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUrlChange = (index, value) => {
    const newUrls = [...formData.imageUrls];
    newUrls[index] = value;
    setFormData(prev => ({ ...prev, imageUrls: newUrls }));
  };

  const addImageUrl = () => {
    setFormData(prev => ({ ...prev, imageUrls: [...prev.imageUrls, ''] }));
  };

  const removeImageUrl = (index) => {
    if (formData.imageUrls.length <= 1) return;
    const newUrls = [...formData.imageUrls];
    newUrls.splice(index, 1);
    setFormData(prev => ({ ...prev, imageUrls: newUrls }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanedUrls = formData.imageUrls.filter(url => url.trim() !== '');
    if (cleanedUrls.length === 0) {
      alert("At least one image URL is required");
      return;
    }
    
    const payload = { ...formData, imageUrls: cleanedUrls };

    try {
      if (currentProduct) {
        await api.put(`/products/${currentProduct._id}`, payload);
        toast.success('Product updated successfully');
      } else {
        await api.post('/products', payload);
        toast.success('Product created successfully');
      }
      handleCloseModal();
      fetchProducts(); 
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save product');
    }
  };

  const handleDelete = async () => {
    if (!currentProduct) return;
    try {
      await api.delete(`/products/${currentProduct._id}`);
      toast.success('Product deleted successfully');
      handleCloseDeleteModal();
      fetchProducts(); 
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete product');
    }
  };

  // --- Filtering & Sorting Logic ---
  const uniqueCategories = useMemo(() => [...new Set(products.map(p => p.category))], [products]);

  const toggleCategoryFilter = (cat) => {
    setActiveFilters(prev => {
      const isSelected = prev.category.includes(cat);
      if (isSelected) {
        return { ...prev, category: prev.category.filter(c => c !== cat) };
      } else {
        return { ...prev, category: [...prev.category, cat] };
      }
    });
  };

  const toggleSort = (field) => {
    setSortPriority(prev => {
      const existingIdx = prev.findIndex(s => s.field === field);
      if (existingIdx !== -1) {
        const existing = prev[existingIdx];
        if (existing.order === 'asc') {
          // Change to desc
          const newSort = [...prev];
          newSort[existingIdx] = { ...existing, order: 'desc' };
          return newSort;
        } else {
          // Remove sort entirely
          return prev.filter(s => s.field !== field);
        }
      } else {
        // Add new sort (low to high by default)
        return [...prev, { field, order: 'asc' }];
      }
    });
  };

  const processedProducts = useMemo(() => {
    let result = [...products];
    if (activeFilters.category.length > 0) {
      result = result.filter(p => activeFilters.category.includes(p.category));
    }
    if (sortPriority.length > 0) {
      result.sort((a, b) => {
        for (const sort of sortPriority) {
          let valA = a[sort.field];
          let valB = b[sort.field];
          
          if (typeof valA === 'string') valA = valA.toLowerCase();
          if (typeof valB === 'string') valB = valB.toLowerCase();

          if (valA < valB) return sort.order === 'asc' ? -1 : 1;
          if (valA > valB) return sort.order === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }
    return result;
  }, [products, activeFilters, sortPriority]);

  const renderSortHeader = (label, field) => {
    const sortIdx = sortPriority.findIndex(s => s.field === field);
    const sortInfo = sortPriority[sortIdx];

    return (
      <th className="p-4 font-bold text-muted" style={{ position: 'relative' }}>
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveMenu(activeMenu === field ? null : field)}>
          {label}
          {sortInfo && (
            <span style={{ color: 'var(--color-primary)', fontSize: '0.8rem', backgroundColor: 'rgba(15, 76, 58, 0.1)', padding: '2px 6px', borderRadius: '4px' }}>
              ({sortIdx + 1}) {sortInfo.order === 'asc' ? <ArrowUp size={12} className="inline" /> : <ArrowDown size={12} className="inline" />}
            </span>
          )}
          <Filter size={14} style={{ opacity: 0.5 }} />
        </div>

        {activeMenu === field && (
          <div ref={menuRef} style={{ position: 'absolute', top: '100%', left: '1rem', backgroundColor: 'white', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', padding: '1rem', boxShadow: 'var(--shadow-md)', zIndex: 50, minWidth: '200px' }}>
            
            {field === 'category' && (
              <div className="mb-4">
                <div className="font-bold text-sm mb-2">Filter by Category</div>
                <div style={{ maxHeight: '150px', overflowY: 'auto' }}>
                  {uniqueCategories.map(cat => (
                    <label key={cat} className="flex items-center gap-2 mb-2 text-sm cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={activeFilters.category.includes(cat)} 
                        onChange={() => toggleCategoryFilter(cat)}
                      />
                      {cat}
                    </label>
                  ))}
                </div>
              </div>
            )}

            <div className="font-bold text-sm mb-2">Sort Priority</div>
            <div className="flex flex-col gap-2">
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input 
                  type="radio" 
                  name={`sort-${field}`} 
                  checked={sortInfo?.order === 'asc'}
                  onChange={() => {
                    if (!sortInfo) toggleSort(field);
                    else setSortPriority(prev => prev.map(s => s.field === field ? { ...s, order: 'asc' } : s));
                  }}
                />
                {field === 'category' ? 'A to Z' : 'Low to High'}
              </label>
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input 
                  type="radio" 
                  name={`sort-${field}`} 
                  checked={sortInfo?.order === 'desc'}
                  onChange={() => {
                    if (!sortInfo) {
                      setSortPriority(prev => [...prev, { field, order: 'desc' }]);
                    } else {
                      setSortPriority(prev => prev.map(s => s.field === field ? { ...s, order: 'desc' } : s));
                    }
                  }}
                />
                {field === 'category' ? 'Z to A' : 'High to Low'}
              </label>
              
              {sortInfo && (
                <button 
                  className="text-danger text-sm mt-2 flex items-center gap-1"
                  onClick={() => setSortPriority(prev => prev.filter(s => s.field !== field))}
                >
                  <X size={14} /> Clear Sort
                </button>
              )}
            </div>
          </div>
        )}
      </th>
    );
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1>Inventory Management</h1>
        <button className="btn btn-primary" onClick={() => handleOpenModal()}>
          <Plus size={18} style={{ marginRight: '0.5rem' }} /> Add Product
        </button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p className="text-danger">{error}</p>
      ) : (
        <div className="card overflow-visible">
          <div style={{ overflowX: 'auto', overflowY: 'visible' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead style={{ backgroundColor: '#F9FAFB', borderBottom: '1px solid var(--color-border)' }}>
                <tr>
                  <th className="p-4 font-bold text-muted">Image</th>
                  <th className="p-4 font-bold text-muted">Name</th>
                  {renderSortHeader('Category', 'category')}
                  {renderSortHeader('Price', 'price')}
                  {renderSortHeader('Stock', 'stock')}
                  <th className="p-4 font-bold text-muted text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {processedProducts.map((product) => (
                  <tr key={product._id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                    <td className="p-4">
                      <img src={product.imageUrls?.[0] || product.imageUrl} alt={product.name} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: 'var(--radius-sm)' }} />
                    </td>
                    <td className="p-4 font-bold">{product.name}</td>
                    <td className="p-4">{product.category}</td>
                    <td className="p-4">${product.price.toFixed(2)}</td>
                    <td className="p-4">{product.stock}</td>
                    <td className="p-4 text-right">
                      <button 
                        onClick={() => handleOpenModal(product)}
                        className="btn btn-outline mr-2"
                        style={{ padding: '0.25rem 0.5rem' }}
                      >
                        <Edit2 size={16} />
                      </button>
                      <button 
                        onClick={() => handleOpenDeleteModal(product)}
                        className="btn btn-danger"
                        style={{ padding: '0.25rem 0.5rem' }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Modal isOpen={isModalOpen} onClose={handleCloseModal} title={currentProduct ? 'Edit Product' : 'Add New Product'}>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4" style={{ maxHeight: '70vh', overflowY: 'auto', paddingRight: '1rem' }}>
          <div>
            <label className="font-bold mb-1 block text-sm">Product Name</label>
            <input type="text" name="name" value={formData.name} onChange={handleInputChange} required style={{ width: '100%' }} />
          </div>
          <div className="flex gap-4">
            <div style={{ flex: 1 }}>
              <label className="font-bold mb-1 block text-sm">Price ($)</label>
              <input type="number" name="price" value={formData.price} onChange={handleInputChange} required min="0" step="0.01" style={{ width: '100%' }} />
            </div>
            <div style={{ flex: 1 }}>
              <label className="font-bold mb-1 block text-sm">Stock</label>
              <input type="number" name="stock" value={formData.stock} onChange={handleInputChange} required min="0" style={{ width: '100%' }} />
            </div>
          </div>
          <div>
            <label className="font-bold mb-1 block text-sm">Category</label>
            <input type="text" name="category" value={formData.category} onChange={handleInputChange} required style={{ width: '100%' }} />
          </div>
          
          <div>
            <label className="font-bold mb-1 block text-sm flex justify-between items-center">
              Product Images
              <button type="button" onClick={addImageUrl} className="text-primary" style={{ fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '2px' }}>
                <Plus size={14}/> Add Link
              </button>
            </label>
            {formData.imageUrls.map((url, index) => (
              <div key={index} className="flex gap-2 mb-2">
                <input 
                  type="url" 
                  value={url} 
                  onChange={(e) => handleImageUrlChange(index, e.target.value)} 
                  required={index === 0} 
                  placeholder={`Image URL ${index + 1}`}
                  style={{ flexGrow: 1 }} 
                />
                {formData.imageUrls.length > 1 && (
                  <button type="button" onClick={() => removeImageUrl(index)} className="btn btn-outline" style={{ padding: '0 0.5rem', borderColor: 'var(--color-danger)', color: 'var(--color-danger)' }}>
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            ))}
          </div>

          <div>
            <label className="font-bold mb-1 block text-sm">Description</label>
            <textarea name="description" value={formData.description} onChange={handleInputChange} required rows="3" style={{ width: '100%', resize: 'vertical' }}></textarea>
          </div>
          <div className="flex justify-end gap-2 mt-4 pt-4" style={{ borderTop: '1px solid var(--color-border)' }}>
            <button type="button" className="btn btn-outline" onClick={handleCloseModal}>Cancel</button>
            <button type="submit" className="btn btn-primary">{currentProduct ? 'Update Product' : 'Create Product'}</button>
          </div>
        </form>
      </Modal>

      <Modal isOpen={isDeleteModalOpen} onClose={handleCloseDeleteModal} title="Confirm Deletion">
        <div>
          <p className="mb-6">Are you sure you want to delete <strong>{currentProduct?.name}</strong>? This action cannot be undone.</p>
          <div className="flex justify-end gap-2">
            <button className="btn btn-outline" onClick={handleCloseDeleteModal}>Cancel</button>
            <button className="btn btn-danger" onClick={handleDelete}>Yes, Delete</button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AdminDashboard;
