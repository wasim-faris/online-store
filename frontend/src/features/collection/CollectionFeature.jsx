import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, ChevronDown, X } from 'lucide-react';
import { productService } from '../../services/productService';
import { useAsync } from '../../hooks/useAsync';
import ProductCard from '../../components/ui/ProductCard';
import SectionTitle from '../../components/ui/SectionTitle';
import Drawer from '../../components/common/Drawer';
import Button from '../../components/common/Button';
import { ProductGridSkeleton } from '../../components/ui/LoadingSkeleton';
import { StaggerContainer, StaggerItem, FadeUp } from '../../components/animations';

const sortOptions = [
  { label: 'Newest', value: 'newest' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
  { label: 'Best Rating', value: 'rating' },
];

const sizes = ['XS', 'S', 'M', 'L', 'XL'];

export default function CollectionFeature() {
  const { data: allProducts, loading, error } = useAsync(
    () => productService.getProducts(),
    []
  );

  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('newest');
  const [category, setCategory] = useState('All');
  const [filterOpen, setFilterOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [priceRange, setPriceRange] = useState(200);
  const [visibleCount, setVisibleCount] = useState(8);

  // Derive categories dynamically from loaded products
  const categories = useMemo(() => {
    if (!allProducts) return [{ id: 'all', name: 'All', count: 0 }];
    const counts = allProducts.reduce((acc, p) => {
      acc[p.category] = (acc[p.category] || 0) + 1;
      return acc;
    }, {});
    return [
      { id: 'all', name: 'All', count: allProducts.length },
      ...Object.entries(counts).map(([name, count], i) => ({ id: i + 1, name, count })),
    ];
  }, [allProducts]);

  const filtered = useMemo(() => {
    let result = [...(allProducts || [])];
    if (search) result = result.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase()));
    if (category !== 'All') result = result.filter((p) => p.category === category);
    if (selectedSizes.length) result = result.filter((p) => p.sizes.some((s) => selectedSizes.includes(s)));
    result = result.filter((p) => p.price <= priceRange);
    if (sort === 'price_asc') result.sort((a, b) => a.price - b.price);
    else if (sort === 'price_desc') result.sort((a, b) => b.price - a.price);
    else if (sort === 'rating') result.sort((a, b) => b.rating - a.rating);
    return result;
  }, [allProducts, search, sort, category, selectedSizes, priceRange]);

  const toggleSize = (s) => setSelectedSizes((prev) => prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]);

  return (
    <div className="container-custom py-12">
      <FadeUp>
        <SectionTitle eyebrow="Browse Our Range" title="The Collection" />
      </FadeUp>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        {/* Search */}
        <div className="relative flex-1">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search dresses..."
            className="w-full pl-10 pr-4 py-3 border border-border rounded-sm text-sm font-sans focus:border-brown focus:ring-1 focus:ring-brown/20 transition-all bg-white"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary">
              <X size={14} />
            </button>
          )}
        </div>

        {/* Sort dropdown */}
        <div className="relative">
          <button
            onClick={() => setSortOpen(!sortOpen)}
            className="flex items-center gap-2 px-5 py-3 border border-border rounded-sm text-sm font-sans text-text-secondary hover:border-brown transition-colors bg-white whitespace-nowrap"
          >
            {sortOptions.find((o) => o.value === sort)?.label}
            <ChevronDown size={14} className={`transition-transform ${sortOpen ? 'rotate-180' : ''}`} />
          </button>
          {sortOpen && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute right-0 top-full mt-1 bg-white border border-border rounded-sm shadow-card-hover z-50 min-w-[180px]"
            >
              {sortOptions.map((o) => (
                <button
                  key={o.value}
                  onClick={() => { setSort(o.value); setSortOpen(false); }}
                  className={`w-full text-left px-4 py-3 text-sm font-sans hover:bg-brown-50 hover:text-brown transition-colors ${sort === o.value ? 'text-brown font-medium' : 'text-text-secondary'}`}
                >
                  {o.label}
                </button>
              ))}
            </motion.div>
          )}
        </div>

        {/* Filter button */}
        <button
          onClick={() => setFilterOpen(true)}
          className="flex items-center gap-2 px-5 py-3 border border-border rounded-sm text-sm font-sans text-text-secondary hover:border-brown transition-colors bg-white whitespace-nowrap"
        >
          <SlidersHorizontal size={14} />
          Filters
          {(selectedSizes.length > 0 || priceRange < 200) && (
            <span className="w-4 h-4 bg-brown text-white text-[9px] rounded-full flex items-center justify-center">
              {selectedSizes.length + (priceRange < 200 ? 1 : 0)}
            </span>
          )}
        </button>
      </div>

      {/* Category pills */}
      <div className="flex gap-2 flex-wrap mb-8">
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setCategory(c.name)}
            className={`px-4 py-2 text-xs font-sans font-medium rounded-full border transition-all ${
              category === c.name
                ? 'bg-brown text-white border-brown'
                : 'bg-white text-text-secondary border-border hover:border-brown hover:text-brown'
            }`}
          >
            {c.name} ({c.count})
          </button>
        ))}
      </div>

      {/* Results count */}
      <p className="text-sm font-sans text-text-secondary mb-6">
        {loading ? 'Loading...' : `${filtered.length} ${filtered.length === 1 ? 'result' : 'results'}`}
      </p>

      {/* Grid */}
      {error ? (
        <div className="text-center py-24">
          <p className="font-serif text-2xl text-text-primary mb-3">Unable to load products</p>
          <p className="text-text-secondary font-sans text-sm">{error}</p>
        </div>
      ) : loading ? (
        <ProductGridSkeleton count={8} />
      ) : filtered.length === 0 ? (
        <div className="text-center py-24">
          <p className="font-serif text-2xl text-text-primary mb-3">No dresses found</p>
          <p className="text-text-secondary font-sans text-sm">Try adjusting your search or filters.</p>
          <button onClick={() => { setSearch(''); setCategory('All'); setSelectedSizes([]); setPriceRange(200); }} className="mt-6 text-brown font-sans text-sm underline underline-offset-2">
            Clear all filters
          </button>
        </div>
      ) : (
        <>
          <StaggerContainer className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-8">
            {filtered.slice(0, visibleCount).map((p) => (
              <StaggerItem key={p.id}>
                <ProductCard product={p} />
              </StaggerItem>
            ))}
          </StaggerContainer>

          {visibleCount < filtered.length && (
            <div className="text-center mt-12">
              <Button variant="secondary" onClick={() => setVisibleCount((v) => v + 8)}>
                Load More
              </Button>
            </div>
          )}
        </>
      )}

      {/* Filter Drawer */}
      <Drawer isOpen={filterOpen} onClose={() => setFilterOpen(false)} title="Filter Products" side="left" width="max-w-xs">
        <div className="p-6 flex flex-col gap-8">
          {/* Category */}
          <div>
            <h4 className="text-xs font-medium font-sans tracking-[0.15em] uppercase text-text-primary mb-4">Category</h4>
            <div className="flex flex-col gap-2">
              {categories.map((c) => (
                <label key={c.id} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="radio"
                    name="category"
                    checked={category === c.name}
                    onChange={() => setCategory(c.name)}
                    className="w-4 h-4 accent-brown"
                  />
                  <span className="text-sm font-sans text-text-secondary group-hover:text-brown transition-colors">{c.name}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Size */}
          <div>
            <h4 className="text-xs font-medium font-sans tracking-[0.15em] uppercase text-text-primary mb-4">Size</h4>
            <div className="flex flex-wrap gap-2">
              {sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => toggleSize(s)}
                  className={`w-10 h-10 flex items-center justify-center text-xs font-sans border rounded-sm transition-all ${
                    selectedSizes.includes(s) ? 'bg-brown text-white border-brown' : 'border-border text-text-secondary hover:border-brown hover:text-brown'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Price */}
          <div>
            <h4 className="text-xs font-medium font-sans tracking-[0.15em] uppercase text-text-primary mb-4">
              Max Price: ${priceRange}
            </h4>
            <input
              type="range"
              min={40}
              max={200}
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="w-full accent-brown"
            />
            <div className="flex justify-between text-xs text-text-secondary font-sans mt-1">
              <span>$40</span><span>$200</span>
            </div>
          </div>

          <Button
            fullWidth
            variant="secondary"
            onClick={() => { setSelectedSizes([]); setPriceRange(200); setCategory('All'); setFilterOpen(false); }}
          >
            Clear Filters
          </Button>
          <Button fullWidth onClick={() => setFilterOpen(false)}>Apply</Button>
        </div>
      </Drawer>
    </div>
  );
}
