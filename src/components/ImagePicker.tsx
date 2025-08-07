import React, { useState, useMemo } from 'react';
import * as lucideIcons from 'lucide-react';

interface ImagePickerProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
  placeholder?: string;
}

interface LucideIconPickerProps {
  value: string;
  onChange: (iconName: string) => void;
  label?: string;
  placeholder?: string;
}

const UNSPLASH_ACCESS_KEY = import.meta.env.VITE_UNSPLASH_KEY;

const ImagePicker: React.FC<ImagePickerProps> = ({ value, onChange, label, placeholder }) => {
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const handleSearch = async (newPage = 1) => {
    if (!search.trim()) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`https://api.unsplash.com/search/photos?query=${encodeURIComponent(search)}&per_page=20&page=${newPage}&client_id=${UNSPLASH_ACCESS_KEY}`);
      if (!res.ok) throw new Error('Failed to fetch Unsplash images');
      const data = await res.json();
      setResults(data.results || []);
      setTotalPages(data.total_pages ? Math.min(data.total_pages, 5) : 1);
      setPage(newPage);
    } catch (e) {
      setError('Could not fetch images.');
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    setPage(1);
  }, [search]);

  return (
    <div>
      {label && <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>}
      <div className="flex items-center gap-2">
        <input
          type="url"
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder || 'https://example.com/image.jpg'}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
        />
        <button
          type="button"
          className="px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          onClick={() => setShowModal(true)}
        >
          Unsplash Search
        </button>
      </div>
      {value && (
        <div className="mt-2">
          <img src={value} alt="Preview" className="h-20 rounded border object-cover" onError={e => (e.currentTarget.style.display = 'none')} />
        </div>
      )}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full p-6 relative">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-900"
              onClick={() => setShowModal(false)}
            >
              ×
            </button>
            <h2 className="text-lg font-semibold mb-4">Search Unsplash</h2>
            <div className="flex gap-2 mb-4">
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search for images..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                onKeyDown={e => e.key === 'Enter' && handleSearch(1)}
              />
              <button
                className="px-4 py-2 bg-teal-600 text-white rounded hover:bg-teal-700"
                onClick={() => handleSearch(1)}
                disabled={loading}
              >
                Search
              </button>
            </div>
            {error && <div className="text-red-600 mb-2">{error}</div>}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-h-80 overflow-y-auto">
              {results.map(img => (
                <button
                  key={img.id}
                  type="button"
                  className="focus:outline-none"
                  onClick={() => {
                    onChange(img.urls.regular);
                    setShowModal(false);
                  }}
                >
                  <img
                    src={img.urls.thumb}
                    alt={img.alt_description || 'Unsplash'}
                    className="w-full h-24 object-cover rounded hover:ring-2 hover:ring-blue-500"
                  />
                </button>
              ))}
              {loading && <div className="col-span-4 text-center">Loading...</div>}
            </div>
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-4 mt-4">
                <button
                  className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
                  onClick={() => handleSearch(page - 1)}
                  disabled={page <= 1 || loading}
                >
                  Prev
                </button>
                <span className="text-sm text-gray-700">Page {page} of {totalPages}</span>
                <button
                  className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
                  onClick={() => handleSearch(page + 1)}
                  disabled={page >= totalPages || loading}
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const LucideIconPicker: React.FC<LucideIconPickerProps> = ({ value, onChange, label = 'Icon', placeholder = 'Search icons...' }) => {
  const [search, setSearch] = useState('');
  const iconNames = useMemo(() => Object.keys(lucideIcons).filter(name => /^[A-Z]/.test(name)), []);
  const filtered = useMemo(() => iconNames.filter(name => name.toLowerCase().includes(search.toLowerCase())), [iconNames, search]);
  const iconMap = lucideIcons as unknown as Record<string, React.ComponentType<any>>;
  const IconComponent = value && iconMap[value] ? iconMap[value] : null;

  return (
    <div>
      {label && <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>}
      <input
        type="text"
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3 py-2 border border-gray-300 rounded-md mb-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
      />
      <div className="max-h-40 overflow-y-auto border border-gray-200 rounded-md bg-white mb-2">
        {filtered.slice(0, 50).map(name => {
          const Icon = iconMap[name];
          return (
            <button
              key={name}
              type="button"
              className={`flex items-center w-full px-2 py-1 hover:bg-teal-50 ${value === name ? 'bg-teal-100' : ''}`}
              onClick={() => onChange(name)}
            >
              <Icon className="h-5 w-5 mr-2" />
              <span>{name}</span>
            </button>
          );
        })}
        {filtered.length === 0 && <div className="p-2 text-gray-400 text-sm">No icons found</div>}
      </div>
      {IconComponent && (
        <div className="flex items-center mt-2">
          <IconComponent className="h-6 w-6 mr-2 text-teal-600" />
          <span className="text-sm text-gray-700">Selected: {value}</span>
        </div>
      )}
    </div>
  );
};

export { LucideIconPicker };

export default ImagePicker; 