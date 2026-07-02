import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';

const Cart = () => {
  const { cartItems, cartTotal, itemCount } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8" style={{ minHeight: '50vh' }}>
        <div style={{ backgroundColor: 'var(--color-surface)', padding: '2rem', borderRadius: '50%', marginBottom: '1.5rem', color: 'var(--color-text-muted)' }}>
          <ShoppingBag size={64} />
        </div>
        <h2 className="mb-4">Your cart is empty</h2>
        <p className="text-muted mb-8 text-center" style={{ maxWidth: '400px' }}>
          Looks like you haven't added anything to your cart yet. Browse our products and find something you'll love!
        </p>
        <Link to="/" className="btn btn-primary">
          <ArrowLeft size={18} style={{ marginRight: '0.5rem' }} /> Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-8">Your Shopping Cart</h1>
      
      <div className="grid" style={{ gridTemplateColumns: '1fr', gap: '2rem' }}>
        {}
        <div className="card" style={{ padding: 0 }}>
          <div className="p-4 flex items-center justify-between" style={{ borderBottom: '1px solid var(--color-border)', backgroundColor: '#F9FAFB' }}>
            <span className="font-bold">Product</span>
            <span className="font-bold">Quantity</span>
            <span className="font-bold text-right" style={{ width: '80px' }}>Total</span>
            <span style={{ width: '36px' }}></span>
          </div>
          {cartItems.map((item) => (
            <CartItem key={item._id} item={item} />
          ))}
        </div>

        {}
        <div className="card p-4" style={{ height: 'fit-content', position: 'sticky', top: '100px' }}>
          <h3 className="mb-4" style={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '1rem' }}>Order Summary</h3>
          <div className="flex justify-between mb-2">
            <span className="text-muted">Items ({itemCount})</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between mb-4 pb-4" style={{ borderBottom: '1px solid var(--color-border)' }}>
            <span className="text-muted">Shipping</span>
            <span>Calculated at checkout</span>
          </div>
          <div className="flex justify-between mb-6">
            <span className="font-bold text-lg">Subtotal</span>
            <span className="font-bold text-lg" style={{ color: 'var(--color-primary)' }}>${cartTotal.toFixed(2)}</span>
          </div>
          <button className="btn btn-primary" style={{ width: '100%', padding: '0.75rem', fontSize: '1rem' }}>
            Proceed to Checkout
          </button>
          
          <div className="mt-4 text-center">
            <Link to="/" className="text-sm font-bold" style={{ color: 'var(--color-primary)' }}>
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 992px) {
          .grid { grid-template-columns: 2fr 1fr !important; }
        }
      `}</style>
    </div>
  );
};

export default Cart;
