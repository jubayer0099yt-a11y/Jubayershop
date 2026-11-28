import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Minus, Plus, ShoppingBag, Tag, ArrowRight } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useToast } from '../contexts/ToastContext';
import { store } from '../services/store';
import { Coupon } from '../types';
import ProductImage from '../components/ProductImage';

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeItem } = useCart();
  const { lang, t, formatPrice, formatNumber } = useLanguage();
  const { showToast } = useToast();

  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);

  const freeThreshold = 1000;
  const qualifiesFreeShipping =
    subtotal >= freeThreshold || appliedCoupon?.type === 'free_delivery';
  const baseDelivery = items.length === 0 ? 0 : qualifiesFreeShipping ? 0 : 60;

  let discount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.type === 'fixed') {
      discount = appliedCoupon.value;
    } else if (appliedCoupon.type === 'percentage') {
      const pct = Math.round((subtotal * appliedCoupon.value) / 100);
      discount = appliedCoupon.max_discount ? Math.min(pct, appliedCoupon.max_discount) : pct;
    }
  }
  const total = Math.max(0, subtotal - discount) + baseDelivery;

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (!code) return;
    const allCoupons = await store.entities.Coupon.list();
    const match = allCoupons.find((c) => c.code.toUpperCase() === code && c.active);
    if (!match) {
      showToast(lang === 'bn' ? 'সঠিক কুপন কোড নয়' : 'Invalid or inactive coupon code', 'error');
      return;
    }
    if (match.min_order && subtotal < match.min_order) {
      showToast(
        lang === 'bn'
          ? `ন্যূনতম ${formatPrice(match.min_order)} অর্ডার প্রয়োজন`
          : `Minimum order ${formatPrice(match.min_order)} required`,
        'error',
      );
      return;
    }
    setAppliedCoupon(match);
    try {
      sessionStorage.setItem('kb_active_coupon', JSON.stringify(match));
    } catch {
      // ignore
    }
    showToast(`${match.code} applied!`);
  };

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-muted mx-auto flex items-center justify-center">
          <ShoppingBag className="w-7 h-7 text-muted-foreground" />
        </div>
        <h1 className="text-2xl font-bold">{t('emptyCart')}</h1>
        <p className="text-sm text-muted-foreground">
          {lang === 'bn'
            ? 'আপনার পছন্দের পণ্যগুলো কার্টে যোগ করুন।'
            : 'Explore our curated collection and add items to your bag.'}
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
        {t('cart')} ({formatNumber(items.reduce((s, i) => s + i.quantity, 0))})
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-4">
          {items.map((item) => {
            const title = lang === 'bn' && item.name_bn ? item.name_bn : item.name;
            return (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-2xl border border-border bg-card"
              >
                <Link
                  to={`/product/${item.product_id}`}
                  className="w-24 h-24 rounded-xl overflow-hidden bg-secondary/50 shrink-0"
                >
                  <ProductImage
                    src={item.image}
                    alt={title}
                    className="w-full h-full object-cover"
                  />
                </Link>

                <div className="flex-1 min-w-0 space-y-1">
                  <Link
                    to={`/product/${item.product_id}`}
                    className="font-semibold text-base hover:text-primary line-clamp-1"
                  >
                    {title}
                  </Link>
                  {(item.size || item.color) && (
                    <p className="text-xs text-muted-foreground">
                      {[item.size, item.color].filter(Boolean).join(' · ')}
                    </p>
                  )}
                  <p className="text-sm font-bold tabular-nums">{formatPrice(item.price)}</p>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4">
                  <div className="flex items-center border border-border rounded-lg h-9">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-8 h-full flex items-center justify-center hover:bg-muted"
                      aria-label="Decrease"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm font-semibold tabular-nums">
                      {formatNumber(item.quantity)}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-full flex items-center justify-center hover:bg-muted"
                      aria-label="Increase"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <p className="w-24 text-right font-bold text-sm tabular-nums">
                    {formatPrice(item.price * item.quantity)}
                  </p>

                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="p-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                    aria-label={t('remove')}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary Card */}
        <aside className="lg:col-span-4 rounded-2xl border border-border bg-card p-6 space-y-5 sticky top-28">
          <h2 className="font-bold text-lg">{t('orderSummary')}</h2>

          <form onSubmit={handleApplyCoupon} className="flex gap-2">
            <div className="relative flex-1">
              <Tag className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                placeholder="WELCOME50"
                className="w-full h-10 pl-9 pr-3 rounded-lg border border-border bg-background text-sm uppercase font-mono focus:outline-none focus:border-primary"
              />
            </div>
            <button
              type="submit"
              className="h-10 px-4 rounded-lg bg-secondary text-foreground text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              {t('applyCoupon')}
            </button>
          </form>

          {appliedCoupon && (
            <div className="flex items-center justify-between text-xs px-3 py-2 rounded-lg bg-accent/10 text-accent font-medium">
              <span>{appliedCoupon.code} applied</span>
              <button
                type="button"
                onClick={() => {
                  setAppliedCoupon(null);
                  sessionStorage.removeItem('kb_active_coupon');
                }}
                className="underline"
              >
                {t('remove')}
              </button>
            </div>
          )}

          <div className="space-y-2.5 text-sm border-t border-border pt-4 tabular-nums">
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t('subtotal')}</span>
              <span className="font-medium">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t('deliveryCharge')}</span>
              <span className="font-medium">
                {baseDelivery === 0 ? t('free') : formatPrice(baseDelivery)}
              </span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-accent">
                <span>{t('discount')}</span>
                <span className="font-medium">-{formatPrice(discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-base font-bold pt-3 border-t border-border">
              <span>{t('total')}</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>

          <Link
            to="/checkout"
            className="w-full h-12 rounded-xl gold-gradient text-black font-bold text-sm flex items-center justify-center gap-2 hover:opacity-95 transition-opacity shadow-md"
          >
            <span>{t('proceedCheckout')}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </aside>
      </div>
    </div>
  );
}
