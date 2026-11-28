import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { Product } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';
import { useToast } from '../contexts/ToastContext';
import ProductImage from './ProductImage';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { lang, t, formatPrice, formatNumber } = useLanguage();
  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { showToast } = useToast();

  const title = lang === 'bn' && product.name_bn ? product.name_bn : product.name;
  const wishlisted = isInWishlist(product.id);
  const hasDiscount =
    product.regular_price !== undefined && product.regular_price > product.price;
  const discountPct = hasDiscount
    ? Math.round(((product.regular_price! - product.price) / product.regular_price!) * 100)
    : 0;

  const statusTag =
    product.stock <= 0
      ? t('outOfStock')
      : discountPct > 0
        ? `-${formatNumber(discountPct)}%`
        : product.is_new_arrival
          ? t('new')
          : product.is_best_seller
            ? t('hot')
            : null;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (product.stock <= 0) return;
    addItem(product, 1);
    showToast(`${title} — ${t('addedToCart')}`);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleWishlist(product);
    showToast(
      added
        ? lang === 'bn'
          ? 'উইশলিস্টে সংরক্ষিত'
          : 'Saved to wishlist'
        : lang === 'bn'
          ? 'উইশলিস্ট থেকে সরানো হয়েছে'
          : 'Removed from wishlist',
      'info',
    );
  };

  return (
    <Link
      to={`/product/${product.id}`}
      className="group flex flex-col bg-card rounded-2xl border border-border/80 overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:border-primary/40"
    >
      <div className="relative aspect-square w-full bg-secondary/50 overflow-hidden">
        <ProductImage
          src={product.image}
          alt={title}
          className="w-full h-full object-cover macro-zoom"
        />

        {statusTag && (
          <span className="absolute top-3 left-3 px-2 py-0.5 text-[11px] font-semibold tracking-wider uppercase rounded bg-background/90 text-foreground border border-border/60 backdrop-blur-sm">
            {statusTag}
          </span>
        )}

        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-label={t('wishlist')}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-background/85 backdrop-blur-sm border border-border/60 flex items-center justify-center text-foreground hover:text-destructive transition-colors"
        >
          <Heart
            className={`w-4 h-4 ${wishlisted ? 'fill-destructive text-destructive' : ''}`}
          />
        </button>

        <button
          type="button"
          onClick={handleQuickAdd}
          disabled={product.stock <= 0}
          aria-label={t('addToCart')}
          className="absolute bottom-3 right-3 h-9 px-3 rounded-full bg-foreground text-background text-xs font-semibold flex items-center gap-1.5 opacity-95 md:opacity-0 md:group-hover:opacity-100 transition-all hover:bg-primary hover:text-primary-foreground disabled:opacity-40 shadow-md"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span className="whitespace-nowrap">{t('addToCart')}</span>
        </button>
      </div>

      <div className="p-4 flex flex-col flex-1 justify-between gap-2.5">
        <div>
          <div className="flex items-center justify-between gap-2 text-[12px] uppercase tracking-wider text-muted-foreground mb-1">
            <span className="truncate">{product.brand || product.category}</span>
            <span className="inline-flex items-center gap-1 shrink-0 tabular-nums">
              <Star className="w-3 h-3 fill-primary text-primary" />
              {formatNumber(product.rating.toFixed(1))}
            </span>
          </div>
          <h3 className="text-[15px] font-semibold text-foreground leading-snug line-clamp-2 group-hover:text-primary transition-colors">
            {title}
          </h3>
        </div>

        <div className="flex items-baseline justify-between gap-2 pt-1 border-t border-border/50">
          <div className="flex items-baseline gap-2 tabular-nums">
            <span className="text-base font-bold text-foreground">
              {formatPrice(product.price)}
            </span>
            {hasDiscount && (
              <span className="text-xs text-muted-foreground line-through">
                {formatPrice(product.regular_price!)}
              </span>
            )}
          </div>
          <span className="text-[11px] text-muted-foreground whitespace-nowrap">
            {product.stock > 0 ? t('inStock') : t('outOfStock')}
          </span>
        </div>
      </div>
    </Link>
  );
}
