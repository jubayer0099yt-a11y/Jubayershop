import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useWishlist } from '../contexts/WishlistContext';
import { useCart } from '../contexts/CartContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useToast } from '../contexts/ToastContext';
import ProductImage from '../components/ProductImage';

export default function WishlistPage() {
  const { items, removeFromWishlist } = useWishlist();
  const { addItem } = useCart();
  const { lang, t, formatPrice, formatNumber } = useLanguage();
  const { showToast } = useToast();

  const handleMoveToCart = (productId: string) => {
    const product = items.find((p) => p.id === productId);
    if (!product) return;
    addItem(product, 1);
    removeFromWishlist(product.id);
    showToast(`${lang === 'bn' && product.name_bn ? product.name_bn : product.name} — ${t('addedToCart')}`);
  };

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-muted mx-auto flex items-center justify-center">
          <Heart className="w-7 h-7 text-muted-foreground" />
        </div>
        <h1 className="text-2xl font-bold">{t('emptyWishlist')}</h1>
        <p className="text-sm text-muted-foreground">
          {lang === 'bn'
            ? 'পছন্দের পণ্যগুলো সংরক্ষণ করতে হার্ট আইকনে ক্লিক করুন।'
            : 'Tap the heart icon on any product to save it here for later.'}
        </p>
        <Link
          to="/browse"
          className="inline-flex h-11 px-6 items-center gap-2 rounded-full bg-foreground text-background text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition-colors"
        >
          <span>{t('continueShopping')}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-2xl sm:text-3xl font-bold mb-6">
        {t('wishlist')} ({formatNumber(items.length)})
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((product) => {
          const title = lang === 'bn' && product.name_bn ? product.name_bn : product.name;
          return (
            <div
              key={product.id}
              className="rounded-2xl border border-border bg-card overflow-hidden flex flex-col"
            >
              <Link
                to={`/product/${product.id}`}
                className="aspect-square bg-secondary/40 overflow-hidden"
              >
                <ProductImage
                  src={product.image}
                  alt={title}
                  className="w-full h-full object-cover macro-zoom"
                />
              </Link>
              <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">
                    {product.brand || product.category}
                  </p>
                  <Link
                    to={`/product/${product.id}`}
                    className="font-semibold text-base line-clamp-2 hover:text-primary mt-0.5 block"
                  >
                    {title}
                  </Link>
                  <p className="text-base font-bold mt-2 tabular-nums">
                    {formatPrice(product.price)}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleMoveToCart(product.id)}
                    className="flex-1 h-10 rounded-xl bg-foreground text-background text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>{t('moveToCart')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => removeFromWishlist(product.id)}
                    className="w-10 h-10 rounded-xl border border-border flex items-center justify-center text-muted-foreground hover:text-destructive hover:border-destructive/40"
                    aria-label={t('remove')}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
