import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Search,
  ShoppingBag,
  Heart,
  User,
  Menu,
  X,
  Sun,
  Moon,
  Globe,
  Package,
  ShieldCheck,
} from 'lucide-react';
import { Category, Product } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';
import { store } from '../services/store';
import ProductImage from './ProductImage';

interface NavbarProps {
  categories: Category[];
}

export default function Navbar({ categories }: NavbarProps) {
  const { lang, toggleLang, t, formatPrice, formatNumber } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { count: cartCount } = useCart();
  const { count: wishlistCount } = useWishlist();
  const navigate = useNavigate();
  const location = useLocation();

  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setShowSuggestions(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  useEffect(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      setSuggestions([]);
      return;
    }
    const timer = setTimeout(async () => {
      const all = await store.entities.Product.list('-rating');
      const matched = all
        .filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            (p.name_bn && p.name_bn.toLowerCase().includes(q)) ||
            (p.brand && p.brand.toLowerCase().includes(q)) ||
            p.category.toLowerCase().includes(q),
        )
        .slice(0, 5);
      setSuggestions(matched);
      setShowSuggestions(true);
    }, 180);
    return () => clearTimeout(timer);
  }, [query]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setShowSuggestions(false);
    navigate(`/browse?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all border-b ${
        scrolled
          ? 'glass-blade border-border shadow-sm'
          : 'bg-background/95 backdrop-blur-md border-border/70'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="h-16 flex items-center justify-between gap-3">
          {/* Left: Mobile toggle + Brand */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-lg text-foreground hover:bg-muted transition-colors"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <Link to="/" className="flex items-center gap-2.5 shrink-0">
              <div className="w-9 h-9 rounded-lg bg-foreground text-primary flex items-center justify-center font-bold text-lg shadow-sm border border-primary/30">
                K
              </div>
              <div className="leading-tight">
                <span className="block font-bold text-base sm:text-lg tracking-tight text-foreground whitespace-nowrap">
                  {t('brandName')}
                </span>
                <span className="hidden sm:block text-[10px] uppercase tracking-widest text-muted-foreground whitespace-nowrap">
                  {lang === 'bn' ? 'কাইনেটিক বাজার' : 'DHAKA · CURATED'}
                </span>
              </div>
            </Link>
          </div>

          {/* Center: Search Bar */}
          <div ref={searchBoxRef} className="hidden md:block flex-1 max-w-xl relative">
            <form onSubmit={handleSearchSubmit} className="relative">
              <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('searchPlaceholder')}
                className="w-full h-10 pl-10 pr-20 rounded-full bg-secondary/70 border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:bg-card transition-all"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 h-7 px-3 rounded-full bg-foreground text-background text-xs font-semibold hover:bg-primary hover:text-primary-foreground transition-colors whitespace-nowrap"
              >
                {lang === 'bn' ? 'খুঁজুন' : 'Search'}
              </button>
            </form>

            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-2 rounded-2xl border border-border bg-popover text-popover-foreground shadow-xl overflow-hidden z-50">
                {suggestions.map((item) => (
                  <Link
                    key={item.id}
                    to={`/product/${item.id}`}
                    onClick={() => setShowSuggestions(false)}
                    className="flex items-center gap-3 px-4 py-2.5 hover:bg-muted/70 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-lg overflow-hidden bg-muted shrink-0">
                      <ProductImage
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        {lang === 'bn' && item.name_bn ? item.name_bn : item.name}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {item.brand || item.category}
                      </p>
                    </div>
                    <span className="text-sm font-semibold tabular-nums shrink-0">
                      {formatPrice(item.price)}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Right: Utility Actions */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleLang}
              className="h-9 px-2.5 rounded-lg border border-border bg-card text-xs font-semibold text-foreground hover:border-primary/50 flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
              aria-label="Toggle language"
            >
              <Globe className="w-3.5 h-3.5 text-primary" />
              <span>{lang === 'en' ? 'BN' : 'EN'}</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="w-9 h-9 rounded-lg border border-border bg-card flex items-center justify-center text-foreground hover:border-primary/50 transition-colors shrink-0"
              aria-label={t('darkMode')}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-primary" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            <Link
              to="/wishlist"
              className="relative w-9 h-9 rounded-lg border border-border bg-card hidden sm:flex items-center justify-center text-foreground hover:border-primary/50 transition-colors shrink-0"
              aria-label={t('wishlist')}
            >
              <Heart className="w-4 h-4" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {formatNumber(wishlistCount)}
                </span>
              )}
            </Link>

            <Link
              to="/cart"
              className="relative h-9 px-3 rounded-lg border border-border bg-card flex items-center gap-2 text-foreground hover:border-primary/50 transition-colors shrink-0"
              aria-label={t('cart')}
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline text-xs font-semibold whitespace-nowrap">
                {t('cart')}
              </span>
              {cartCount > 0 && (
                <span className="min-w-5 h-5 px-1.5 rounded-full gold-gradient text-black text-[11px] font-bold flex items-center justify-center tabular-nums">
                  {formatNumber(cartCount)}
                </span>
              )}
            </Link>

            <Link
              to="/orders"
              className="hidden lg:flex h-9 px-3 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
            >
              <Package className="w-4 h-4" />
              <span>{t('orders')}</span>
            </Link>

            <Link
              to="/account"
              className="w-9 h-9 rounded-lg border border-border bg-card flex items-center justify-center text-foreground hover:border-primary/50 transition-colors shrink-0"
              aria-label={t('account')}
            >
              <User className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Desktop Sub-Navigation */}
        <nav className="hidden lg:flex items-center justify-between h-10 border-t border-border/50 text-xs">
          <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
            <Link
              to="/"
              className={`font-semibold whitespace-nowrap transition-colors ${
                location.pathname === '/'
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {t('home')}
            </Link>
            <Link
              to="/browse"
              className={`font-semibold whitespace-nowrap transition-colors ${
                location.pathname === '/browse' && !location.search
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {t('browse')}
            </Link>
            {categories.slice(0, 5).map((cat) => (
              <Link
                key={cat.id}
                to={`/browse?category=${cat.slug}`}
                className="text-muted-foreground hover:text-foreground font-medium whitespace-nowrap transition-colors"
              >
                {lang === 'bn' && cat.name_bn ? cat.name_bn : cat.name}
              </Link>
            ))}
            <Link
              to="/browse?filter=deals"
              className="text-primary font-semibold hover:underline whitespace-nowrap"
            >
              {t('dealsOfDay')}
            </Link>
          </div>

          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground font-medium whitespace-nowrap shrink-0"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-primary" />
            <span>{t('adminPanel')}</span>
          </Link>
        </nav>

        {/* Mobile Search Bar */}
        <div className="md:hidden pb-3">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('searchPlaceholder')}
              className="w-full h-9 pl-9 pr-3 rounded-lg bg-secondary/70 border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
            />
          </form>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-72 max-w-[85%] bg-card text-card-foreground h-full border-r border-border flex flex-col z-10 overflow-y-auto">
            <div className="p-4 border-b border-border flex items-center justify-between">
              <span className="font-bold text-base">{t('brandName')}</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 rounded-lg hover:bg-muted"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 space-y-1 flex-1">
              <Link
                to="/"
                className="block px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-muted"
              >
                {t('home')}
              </Link>
              <Link
                to="/browse"
                className="block px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-muted"
              >
                {t('browse')}
              </Link>
              <Link
                to="/browse?filter=deals"
                className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-primary hover:bg-primary/10"
              >
                {t('dealsOfDay')}
              </Link>

              <div className="pt-3 mt-3 border-t border-border">
                <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                  {t('categories')}
                </p>
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/browse?category=${cat.slug}`}
                    className="block px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted"
                  >
                    {lang === 'bn' && cat.name_bn ? cat.name_bn : cat.name}
                  </Link>
                ))}
              </div>

              <div className="pt-3 mt-3 border-t border-border space-y-1">
                <Link
                  to="/orders"
                  className="block px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-muted"
                >
                  {t('myOrders')}
                </Link>
                <Link
                  to="/wishlist"
                  className="block px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-muted"
                >
                  {t('wishlist')} ({formatNumber(wishlistCount)})
                </Link>
                <Link
                  to="/account"
                  className="block px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-muted"
                >
                  {t('account')}
                </Link>
                <Link
                  to="/admin"
                  className="block px-3 py-2.5 rounded-lg text-sm font-medium text-primary hover:bg-primary/10"
                >
                  {t('adminPanel')}
                </Link>
              </div>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}
