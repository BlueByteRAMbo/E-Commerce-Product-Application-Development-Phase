import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="card flex items-center p-4" style={{ gap: '1rem', border: 'none', borderBottom: '1px solid var(--color-border)', borderRadius: 0 }}>
      <img
        src={item.imageUrls?.[0] || item.imageUrl}
        alt={item.name}
        style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: 'var(--radius-sm)' }}
      />

      <div style={{ flexGrow: 1 }}>
        <h4 className="font-bold">{item.name}</h4>
        <p className="text-muted text-sm">${item.price.toFixed(2)}</p>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => updateQuantity(item._id, item.qty - 1)}
          disabled={item.qty <= 1}
          style={{ padding: '0.25rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--color-bg)' }}
        >
          <Minus size={16} />
        </button>
        <span style={{ width: '2rem', textAlign: 'center', fontWeight: 600 }}>{item.qty}</span>
        <button
          onClick={() => updateQuantity(item._id, item.qty + 1)}
          style={{ padding: '0.25rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--color-bg)' }}
        >
          <Plus size={16} />
        </button>
      </div>

      <div style={{ width: '80px', textAlign: 'right', fontWeight: 'bold' }}>
        ${(item.price * item.qty).toFixed(2)}
      </div>

      <button
        onClick={() => removeFromCart(item._id)}
        style={{ color: 'var(--color-danger)', padding: '0.5rem' }}
        aria-label="Remove item"
      >
        <Trash2 size={20} />
      </button>
    </div>
  );
};

export default CartItem;
