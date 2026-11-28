import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Star,
  Heart,
  ShoppingBag,
  Minus,
  Plus,
  Truck,
  ShieldCheck,
  RotateCcw,
  Share2,
  Check,
  ChevronRight,
} from 'lucide-react';
import { Product, Review } from '../types';
import { store } from '../services/store';
import { useLanguage } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';
import { useToast } from '../contexts/ToastContext';
import { useAuth } from '../contexts/AuthContext';
import ProductImage from '../components/ProductImage';
import ProductCard from '../components/ProductCard';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { lang, t, formatPrice, formatNumber } = useLanguage();
  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { showToast } = useToast();
  const { profile } = useAuth();

  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  const [activeImage, setActiveImage] = useState('');
  const [selectedSize, setSelectedSize] = useState<string | undefined>();
  const [selectedColor, setSelectedColor] = useState<string | undefined>();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'specifications' | 'reviews'>(
    'description',
  );

  const [reviewAuthor, setReviewAuthor] = useState(profile.name);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      if (!id) return;
      setLoading(true);
      const item = await store.entities.Product.get(id);
      if (!mounted) return;
      setProduct(item);
      if (item) {
        setActiveImage(item.image);
        setSelectedSize(item.sizes?.[0]);
        setSelectedColor(item.colors?.[0]);
        setQuantity(1);
        const [allProducts, productReviews] = await Promise.all([
          store.entities.Product.list(),
          store.entities.Review.filter({ product_id: item.id }, '-created_date'),
        ]);
        if (!mounted) return;
        setRelated(
          allProducts
            .filter((p) => p.id !== item.id && p.category === item.category)
            .slice(0, 3),
        );
        setReviews(productReviews);
      }
      setLoading(false);
    };
    void load();
    return () => {
      mounted = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="aspect-square rounded-3xl bg-muted animate-pulse" />
          <div className="space-y-4">
            <div className="h-8 w-2/3 bg-muted rounded animate-pulse" />
            <div className="h-6 w-1/3 bg-muted rounded animate-pulse" />
            <div className="h-32 w-full bg-muted rounded animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold">{t('noResults')}</h1>
        <Link
          to="/browse"
          className="inline-flex h-10 px-6 items-center rounded-full bg-primary text-primary-foreground text-sm font-semibold"
        >
          {t('continueShopping')}
        </Link>
      </div>
    );
  }

  const title = lang === 'bn' && product.name_bn ? product.name_bn : product.name;
  const description =
    lang === 'bn' && product.description_bn ? product.description_bn : product.description;
  const gallery = product.images?.length ? product.images : [product.image];
  const wishlisted = isInWishlist(product.id);
  const hasDiscount =
    product.regular_price !== undefined && product.regular_price > product.price;
  const savings = hasDiscount ? product.regular_price! - product.price : 0;

  const handleAddToCart = () => {
    if (product.stock <= 0) return;
    addItem(product, quantity, { size: selectedSize, color: selectedColor });
    showToast(`${title} — ${t('addedToCart')}`);
  };

  const handleBuyNow = () => {
    if (product.stock <= 0) return;
    addItem(product, quantity, { size: selectedSize, color: selectedColor });
    navigate('/checkout');
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast(lang === 'bn' ? 'লিংক কপি হয়েছে' : 'Product link copied', 'info');
    } catch {
      showToast(lang === 'bn' ? 'শেয়ার প্রস্তুত' : 'Share link ready', 'info');
    }
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;
    const created = await store.entities.Review.create({
      product_id: product.id,
      author: reviewAuthor.trim() || 'Guest Customer',
      rating: reviewRating,
      comment: reviewComment.trim(),
      verified_purchase: true,
      helpful_count: 0,
      created_date: new Date().toISOString(),
    });
    setReviews((prev) => [created, ...prev]);
    setReviewComment('');
    showToast(lang === 'bn' ? 'রিভিউ প্রকাশিত হয়েছে' : 'Review submitted!');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 pb-24 md:pb-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-muted-foreground mb-6">
        <Link to="/" className="hover:text-foreground">
          {t('home')}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to={`/browse?category=${product.category}`} className="hover:text-foreground capitalize">
          {product.category}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-foreground font-medium truncate">{title}</span>
      </nav>

      {/* Contiguous Purchase Module */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Sticky Gallery */}
        <div className="lg:col-span-6 lg:sticky lg:top-28 space-y-4">
          <div className="aspect-square rounded-3xl overflow-hidden border border-border bg-secondary/40">
            <ProductImage
              src={activeImage || product.image}
              alt={title}
              className="w-full h-full object-cover"
            />
          </div>
          {gallery.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto no-scrollbar">
              {gallery.map((imgUrl, idx) => (
                <button
                  key={`${imgUrl}-${idx}`}
                  type="button"
                  onClick={() => setActiveImage(imgUrl)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                    activeImage === imgUrl
                      ? 'border-primary shadow-sm'
                      : 'border-border opacity-70 hover:opacity-100'
                  }`}
                >
                  <ProductImage
                    src={imgUrl}
                    alt={`${title} view ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Sticky Purchase Details */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex items-center justify-between gap-2 text-xs uppercase tracking-widest text-muted-foreground mb-2">
              <span>
                {product.brand || 'Kinetic Bazaar'} · {product.sku || 'KB-STD'}
              </span>
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1 hover:text-foreground"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{t('copyLink')}</span>
              </button>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              {title}
            </h1>

            <div className="flex items-center gap-3 mt-3 text-sm">
              <div className="inline-flex items-center gap-1 font-semibold tabular-nums">
                <Star className="w-4 h-4 fill-primary text-primary" />
                <span>{formatNumber(product.rating.toFixed(1))}</span>
              </div>
              <span className="text-muted-foreground">·</span>
              <span className="text-muted-foreground tabular-nums">
                {formatNumber(product.reviews_count + reviews.length)} {t('reviews')}
              </span>
              <span className="text-muted-foreground">·</span>
              <span
                className={`inline-flex items-center gap-1 font-medium ${
                  product.stock > 0 ? 'text-accent' : 'text-destructive'
                }`}
              >
                <Check className="w-3.5 h-3.5" />
                {product.stock > 0
                  ? product.stock < 6
                    ? t('onlyLeft').replace('{n}', formatNumber(product.stock))
                    : t('inStock')
                  : t('outOfStock')}
              </span>
            </div>
          </div>

          {/* Pricing */}
          <div className="p-4 rounded-2xl bg-secondary/50 border border-border flex flex-wrap items-baseline justify-between gap-3 tabular-nums">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold text-foreground">
                {formatPrice(product.price)}
              </span>
              {hasDiscount && (
                <span className="text-base text-muted-foreground line-through">
                  {formatPrice(product.regular_price!)}
                </span>
              )}
            </div>
            {hasDiscount && (
              <span className="text-xs font-semibold text-accent">
                {t('youSaved')} {formatPrice(savings)}
              </span>
            )}
          </div>

          {/* Variant Selectors */}
          {product.sizes && product.sizes.length > 0 && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                {t('selectSize')}: <span className="text-foreground">{selectedSize}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`h-9 px-4 rounded-lg border text-sm font-medium transition-colors ${
                      selectedSize === size
                        ? 'border-primary bg-primary/15 text-foreground'
                        : 'border-border hover:border-primary/40'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.colors && product.colors.length > 0 && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                {t('selectColor')}: <span className="text-foreground">{selectedColor}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className={`h-9 px-4 rounded-lg border text-sm font-medium transition-colors ${
                      selectedColor === color
                        ? 'border-primary bg-primary/15 text-foreground'
                        : 'border-border hover:border-primary/40'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity & Actions */}
          <div className="space-y-3 pt-2">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center border border-border rounded-xl bg-card h-12">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-11 h-full flex items-center justify-center hover:bg-muted rounded-l-xl"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center text-sm font-bold tabular-nums">
                  {formatNumber(quantity)}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(product.stock || 99, q + 1))}
                  className="w-11 h-full flex items-center justify-center hover:bg-muted rounded-r-xl"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className="flex-1 min-w-[160px] h-12 px-6 rounded-xl bg-foreground text-background font-semibold text-sm flex items-center justify-center gap-2 hover:bg-primary hover:text-primary-foreground transition-colors disabled:opacity-40"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{t('addToCart')}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const added = toggleWishlist(product);
                  showToast(
                    added
                      ? lang === 'bn'
                        ? 'উইশলিস্টে যোগ হয়েছে'
                        : 'Saved to wishlist'
                      : lang === 'bn'
                        ? 'উইশলিস্ট থেকে সরানো হয়েছে'
                        : 'Removed from wishlist',
                    'info',
                  );
                }}
                className="w-12 h-12 rounded-xl border border-border bg-card flex items-center justify-center hover:border-primary/50"
                aria-label={t('wishlist')}
              >
                <Heart
                  className={`w-5 h-5 ${wishlisted ? 'fill-destructive text-destructive' : ''}`}
                />
              </button>
            </div>

            <button
              type="button"
              onClick={handleBuyNow}
              disabled={product.stock <= 0}
              className="w-full h-12 rounded-xl gold-gradient text-black font-bold text-sm hover:opacity-95 transition-opacity disabled:opacity-40 shadow-md"
            >
              {t('buyNow')}
            </button>
          </div>

          {/* Delivery & Assurances */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-border text-xs">
            <div className="p-3 rounded-xl bg-card border border-border space-y-1">
              <Truck className="w-4 h-4 text-primary" />
              <p className="font-semibold">{t('fastDelivery')}</p>
              <p className="text-muted-foreground">
                {product.delivery_info || '1-3 days across Bangladesh'}
              </p>
            </div>
            <div className="p-3 rounded-xl bg-card border border-border space-y-1">
              <RotateCcw className="w-4 h-4 text-primary" />
              <p className="font-semibold">{t('easyReturns')}</p>
              <p className="text-muted-foreground">
                {product.return_policy || '7-day easy replacement'}
              </p>
            </div>
            <div className="p-3 rounded-xl bg-card border border-border space-y-1">
              <ShieldCheck className="w-4 h-4 text-primary" />
              <p className="font-semibold">{t('authenticProducts')}</p>
              <p className="text-muted-foreground">
                {product.warranty || 'Official brand warranty'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs: Description / Specifications / Reviews */}
      <div className="mt-14 pt-8 border-t border-border">
        <div className="flex items-center gap-6 border-b border-border mb-6 overflow-x-auto no-scrollbar">
          {(['description', 'specifications', 'reviews'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`pb-3 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              {t(tab)}
              {tab === 'reviews' ? ` (${formatNumber(reviews.length)})` : ''}
            </button>
          ))}
        </div>

        {activeTab === 'description' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
              <p>{description}</p>
            </div>
            {product.features && product.features.length > 0 && (
              <div className="lg:col-span-5 rounded-2xl border border-border bg-card p-5 space-y-3">
                <h3 className="font-semibold text-sm uppercase tracking-wider">
                  {lang === 'bn' ? 'মূল বৈশিষ্ট্যসমূহ' : 'Key Highlights'}
                </h3>
                <ul className="space-y-2 text-sm">
                  {product.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {activeTab === 'specifications' && (
          <div className="max-w-2xl rounded-2xl border border-border bg-card overflow-hidden">
            {product.specifications && Object.keys(product.specifications).length > 0 ? (
              <dl className="divide-y divide-border text-sm">
                {Object.entries(product.specifications).map(([key, val]) => (
                  <div key={key} className="grid grid-cols-3 p-4 gap-4">
                    <dt className="font-medium text-muted-foreground">{key}</dt>
                    <dd className="col-span-2 font-medium text-foreground">{val}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="p-6 text-sm text-muted-foreground">
                {lang === 'bn'
                  ? 'বিস্তারিত স্পেসিফিকেশন শীঘ্রই যুক্ত করা হবে।'
                  : 'Detailed technical specifications are included in the product packaging.'}
              </p>
            )}
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-4">
              {reviews.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  {lang === 'bn'
                    ? 'এখনো কোনো রিভিউ নেই। প্রথম রিভিউটি লিখুন।'
                    : 'No reviews yet. Be the first to share your experience.'}
                </p>
              ) : (
                reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="rounded-2xl border border-border bg-card p-5 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-sm">{rev.author}</p>
                        <p className="text-xs text-muted-foreground">
                          {rev.verified_purchase ? t('verifiedPurchase') : ''}
                        </p>
                      </div>
                      <div className="flex items-center gap-0.5 text-primary">
                        {Array.from({ length: rev.rating }).map((_, idx) => (
                          <Star key={idx} className="w-3.5 h-3.5 fill-primary" />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{rev.comment}</p>
                  </div>
                ))
              )}
            </div>

            <form
              onSubmit={handleSubmitReview}
              className="lg:col-span-5 rounded-2xl border border-border bg-card p-5 space-y-4 h-fit"
            >
              <h3 className="font-bold text-base">{t('writeReview')}</h3>
              <div>
                <label className="block text-xs font-medium mb-1">{t('fullName')}</label>
                <input
                  type="text"
                  value={reviewAuthor}
                  onChange={(e) => setReviewAuthor(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">{t('ratingFilter')}</label>
                <select
                  value={reviewRating}
                  onChange={(e) => setReviewRating(Number(e.target.value))}
                  className="w-full h-10 px-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:border-primary"
                >
                  <option value={5}>5 ★</option>
                  <option value={4}>4 ★</option>
                  <option value={3}>3 ★</option>
                  <option value={2}>2 ★</option>
                  <option value={1}>1 ★</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">
                  {lang === 'bn' ? 'মন্তব্য' : 'Comment'}
                </label>
                <textarea
                  rows={3}
                  required
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  className="w-full p-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:border-primary"
                />
              </div>
              <button
                type="submit"
                className="w-full h-10 rounded-xl bg-foreground text-background text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                {t('save')}
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-14 pt-8 border-t border-border">
          <h2 className="text-2xl font-bold mb-6">{t('relatedProducts')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}

      {/* Mobile Sticky Purchase Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 glass-blade border-t border-border px-4 py-2.5 flex items-center justify-between gap-3">
        <div className="tabular-nums">
          <p className="text-[11px] text-muted-foreground">{t('total')}</p>
          <p className="text-base font-bold">{formatPrice(product.price * quantity)}</p>
        </div>
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={product.stock <= 0}
          className="flex-1 h-10 rounded-xl gold-gradient text-black text-sm font-bold"
        >
          {t('addToCart')}
        </button>
      </div>
    </div>
  );
}
