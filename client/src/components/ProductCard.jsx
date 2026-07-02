import { useState, useRef } from 'react';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product, onCategoryClick }) => {
  const { addToCart, cartItems } = useCart();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const carouselInterval = useRef(null);

  const [isHovered, setIsHovered] = useState(false);

  const cartItem = cartItems.find(item => item._id === product._id);
  const qtyInCart = cartItem ? cartItem.qty : 0;

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (product.imageUrls && product.imageUrls.length > 1) {
      carouselInterval.current = setInterval(() => {
        setCurrentImageIndex(prev => (prev + 1) % product.imageUrls.length);
      }, 1500);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (carouselInterval.current) {
      clearInterval(carouselInterval.current);
      setCurrentImageIndex(0);
    }
  };

  return (
    <div 
      className="card flex flex-col product-card-hover" 
      style={{ height: '100%', border: '1px solid transparent', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.03)' }}
    >
      <div 
        style={{ position: 'relative', paddingTop: '125%', overflow: 'hidden', backgroundColor: '#F9FAFB' }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div style={{ 
          position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
          display: 'flex', transition: 'transform 0.5s ease-in-out',
          transform: `translateX(-${currentImageIndex * 100}%)`
        }}>
          {(product.imageUrls && product.imageUrls.length > 0 ? product.imageUrls : [product.imageUrl]).map((url, idx) => (
            <img
              key={idx}
              src={url}
              alt={`${product.name} - ${idx + 1}`}
              style={{ 
                flexShrink: 0, width: '100%', height: '100%', objectFit: 'contain', transition: 'transform 0.5s ease',
                transform: isHovered && product.stock > 0 ? 'scale(1.05)' : 'scale(1)',
                filter: product.stock === 0 ? 'grayscale(100%)' : 'none', opacity: product.stock === 0 ? 0.7 : 1
              }}
            />
          ))}
        </div>
        <div 
          onClick={(e) => {
            e.stopPropagation();
            if (onCategoryClick) onCategoryClick(product.category);
          }}
          style={{ 
            position: 'absolute', top: '0.75rem', left: '0.75rem', backgroundColor: 'var(--color-surface)', 
            padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.7rem', fontWeight: 700, 
            textTransform: 'uppercase', letterSpacing: '0.05em', border: '1px solid rgba(0,0,0,0.1)',
            cursor: onCategoryClick ? 'pointer' : 'default', zIndex: 10
          }}
        >
          {product.category}
        </div>
      </div>
      <div className="p-4 flex flex-col justify-between" style={{ flexGrow: 1, backgroundColor: 'var(--color-surface)' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <h3 className="text-lg font-bold" style={{ marginBottom: '0.5rem', lineHeight: '1.3', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{product.name}</h3>
          <p className="text-sm text-muted" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{product.description}</p>
        </div>
        <div className="mt-auto">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xl font-bold" style={{ color: 'var(--color-text)' }}>${product.price.toFixed(2)}</span>
          </div>
          <button
            onClick={() => addToCart(product)}
            className="btn btn-outline"
            style={{ width: '100%', display: 'flex', gap: '0.5rem', padding: '0.75rem', opacity: product.stock === 0 ? 0.5 : 1, cursor: product.stock === 0 ? 'not-allowed' : 'pointer' }}
            disabled={product.stock === 0 || qtyInCart >= product.stock}
          >
            <ShoppingCart size={18} />
            {product.stock === 0 
              ? 'Out of Stock' 
              : qtyInCart >= product.stock 
                ? `Max Stock Reached (${qtyInCart})`
                : qtyInCart > 0 
                  ? `Add to Cart (${qtyInCart})` 
                  : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
