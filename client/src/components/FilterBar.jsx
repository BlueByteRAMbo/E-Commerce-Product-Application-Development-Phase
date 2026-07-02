import { Search } from 'lucide-react';

const FilterBar = ({ search, setSearch, category, setCategory, minPrice, setMinPrice, maxPrice, setMaxPrice, categories }) => {
  return (
    <div className="card p-4 mb-8" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', backgroundColor: 'var(--color-surface)' }}>

      { }
      <div style={{ flex: '1 1 300px', position: 'relative' }}>
        <div style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }}>
          <Search size={18} />
        </div>
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: '100%', paddingLeft: '2.5rem' }}
        />
      </div>

      { }
      <div style={{ flex: '1 1 150px' }}>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ width: '100%' }}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      { }
      <div className="flex items-center gap-2" style={{ flex: '1 1 200px' }}>
        <input
          type="number"
          placeholder="Min $"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
          style={{ width: '50%' }}
          min="0"
        />
        <span>-</span>
        <input
          type="number"
          placeholder="Max $"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          style={{ width: '50%' }}
          min="0"
        />
      </div>

    </div>
  );
};

export default FilterBar;
