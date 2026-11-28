import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, Search } from 'lucide-react';
import { Category, Product } from '../types';
import { store } from '../services/store';
import { useLanguage } from '../contexts/LanguageContext';
import ProductCard from '../components/ProductCard';

type SortOption = 'popularity' | 'priceLowHigh' | 'priceHighLow' | 'newest';

export default function BrowsePage() {
  const { lang, t, formatNumber } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const queryParam = searchParams.get('q') || '';
  const categoryParam = searchParams.get('category') || '';
  const specialFilter = searchParams.get('filter') || '';

  const [searchInput, setSearchInput] = useState(queryParam);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('popularity');

  useEffect(() => {
    setSearchInput(queryParam);
  }, [queryParam]);

  useEffect(() => {
    const unsubProd = store.entities.Product.subscribe((rows) => {
      setProducts(rows);
      setLoading(false);
    });
    const unsubCat = store.entities.Category.subscribe((rows) => {
      setCategories(rows);
    }, 'sort_order');

    return () => {
      unsubProd();
      unsubCat();
    };
  }, []);

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next);
  };

  const clearAllFilters = () => {
    setSearchParams({});
    setSearchInput('');
    setMinPrice('');
    setMaxPrice('');
    setMinRating(0);
    setInStockOnly(false);
    setSortBy('popularity');
  };

  const filteredProducts = useMemo(() => {
    const q = queryParam.trim().toLowerCase();
    const minP = minPrice ? Number(minPrice) : 0;
    const maxP = maxPrice ? Number(maxPrice) : Infinity;

    const list = products.filter((p) => {
      if (categoryParam && p.category !== categoryParam) return false;

      if (specialFilter === 'flash' && !p.is_flash_sale) return false;
      if (specialFilter === 'new' && !p.is_new_arrival) return false;
      if (specialFilter === 'best' && !p.is_best_seller) return false;
      if (specialFilter === 'deals') {
        const discounted = p.regular_price && p.regular_price > p.price;
        if (!discounted && !p.is_flash_sale) return false;
      }

      if (q) {
        const hay = [p.name, p.name_bn, p.brand, p.category, ...(p.tags || [])]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }

      if (p.price < minP || p.price > maxP) return false;
      if (minRating > 0 && p.rating < minRating) return false;
      if (inStockOnly && p.stock <= 0) return false;

      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'priceLowHigh') return a.price - b.price;
      if (sortBy === 'priceHighLow') return b.price - a.price;
      if (sortBy === 'newest') {
        return (b.created_date || '').localeCompare(a.created_date || '');
      }
      return b.rating * (b.reviews_count || 1) - a.rating * (a.reviews_count || 1);
    });
  }, [
    products,
    categoryParam,
    specialFilter,
    queryParam,
    minPrice,
    maxPrice,
    minRating,
    inStockOnly,
    sortBy,
  ]);

  const filterPanel = (
    <div className="space-y-6">
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
          {t('categories')}
        </h3>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => updateParam('category', '')}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
              !categoryParam
                ? 'bg-primary/15 text-primary font-semibold'
                : 'text-foreground hover:bg-muted'
            }`}
          >
            {lang === 'bn' ? 'সকল ক্যাটাগরি' : 'All Categories'}
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => updateParam('category', cat.slug)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                categoryParam === cat.slug
                  ? 'bg-primary/15 text-primary font-semibold'
                  : 'text-foreground hover:bg-muted'
              }`}
            >
              {lang === 'bn' && cat.name_bn ? cat.name_bn : cat.name}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-border">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
          {t('priceRange')} (৳)
        </h3>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            min="0"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            placeholder="Min"
            className="h-9 px-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:border-primary"
          />
          <input
            type="number"
            min="0"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            placeholder="Max"
            className="h-9 px-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:border-primary"
          />
        </div>
      </div>

      <div className="pt-4 border-t border-border">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
          {t('ratingFilter')}
        </h3>
        <div className="space-y-1.5">
          {[0, 4, 4.5].map((ratingVal) => (
            <button
              key={ratingVal}
              type="button"
              onClick={() => setMinRating(ratingVal)}
              className={`w-full text-left px-3 py-1.5 rounded-lg text-sm transition-colors ${
                minRating === ratingVal
                  ? 'bg-primary/15 text-primary font-semibold'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              {ratingVal === 0
                ? lang === 'bn'
                  ? 'সব রেটিং'
                  : 'All Ratings'
                : `${formatNumber(ratingVal)}+ ★`}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-border">
        <label className="flex items-center gap-2.5 text-sm cursor-pointer">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="w-4 h-4 accent-primary rounded"
          />
          <span>{t('inStock')}</span>
        </label>
      </div>

      <button
        type="button"
        onClick={clearAllFilters}
        className="w-full h-9 rounded-lg border border-border text-xs font-semibold hover:bg-muted transition-colors"
      >
        {t('clearFilters')}
      </button>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-border">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            {specialFilter === 'deals'
              ? t('dealsOfDay')
              : specialFilter === 'flash'
                ? t('flashSale')
                : specialFilter === 'new'
                  ? t('newArrivals')
                  : specialFilter === 'best'
                    ? t('bestSellers')
                    : t('browse')}
          </h1>
          <p className="text-sm text-muted-foreground mt-1 tabular-nums">
            {formatNumber(filteredProducts.length)}{' '}
            {lang === 'bn' ? 'টি পণ্য পাওয়া গেছে' : 'products available'}
            {queryParam ? ` · "${queryParam}"` : ''}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              updateParam('q', searchInput.trim());
            }}
            className="relative flex-1 sm:flex-initial sm:w-60"
          >
            <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchInput}
              onChange={(e) => {
                setSearchInput(e.target.value);
                if (!e.target.value) updateParam('q', '');
              }}
              placeholder={lang === 'bn' ? 'ফিল্টার খুঁজুন...' : 'Filter keywords...'}
              className="w-full h-9 pl-9 pr-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:border-primary"
            />
          </form>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="h-9 px-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:border-primary"
            aria-label={t('sortBy')}
          >
            <option value="popularity">{t('popularity')}</option>
            <option value="priceLowHigh">{t('priceLowHigh')}</option>
            <option value="priceHighLow">{t('priceHighLow')}</option>
            <option value="newest">{t('newest')}</option>
          </select>

          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden h-9 px-3 rounded-lg border border-border bg-card text-sm font-medium inline-flex items-center gap-1.5"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>{t('filterBy')}</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-28 rounded-2xl border border-border bg-card p-5">
            {filterPanel}
          </div>
        </aside>

        <div className="lg:col-span-9">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="h-96 rounded-2xl border border-border bg-card animate-pulse"
                />
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="rounded-2xl border border-border bg-card p-12 text-center space-y-3">
              <p className="text-lg font-semibold">{t('noResults')}</p>
              <p className="text-sm text-muted-foreground">
                {lang === 'bn'
                  ? 'অন্য কিওয়ার্ড দিয়ে খুঁজুন অথবা ফিল্টার রিসেট করুন।'
                  : 'Try adjusting your search keywords or clearing active filters.'}
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="inline-flex h-10 px-5 items-center rounded-full bg-primary text-primary-foreground text-sm font-semibold"
              >
                {t('clearFilters')}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-[70] lg:hidden flex justify-end">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative w-80 max-w-[85%] h-full bg-card border-l border-border p-5 overflow-y-auto z-10">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-border">
              <span className="font-bold text-base">{t('filterBy')}</span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-1 rounded-lg hover:bg-muted"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {filterPanel}
          </div>
        </div>
      )}
    </div>
  );
}
