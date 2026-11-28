import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Check, MapPin, CreditCard, User, ArrowRight } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useToast } from '../contexts/ToastContext';
import { BANGLADESH_DISTRICTS, store } from '../services/store';
import { Coupon, PaymentMethod } from '../types';
import ProductImage from '../components/ProductImage';

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const { profile } = useAuth();
  const { lang, t, formatPrice } = useLanguage();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const defaultAddr = profile.addresses.find((a) => a.is_default) || profile.addresses[0];

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    name: defaultAddr?.name || profile.name,
    phone: defaultAddr?.phone || profile.phone,
    email: profile.email,
    address: defaultAddr?.address || '',
    district: defaultAddr?.district || 'Dhaka',
    upazila: defaultAddr?.upazila || '',
    area: defaultAddr?.area || '',
    postal_code: defaultAddr?.postal_code || '',
    delivery_method: (subtotal >= 1000 ? 'free' : 'home') as 'home' | 'express' | 'free',
    payment_method: 'cod' as PaymentMethod,
    transaction_id: '',
    card_last4: '',
  });

  const savedCoupon: Coupon | null = (() => {
    try {
      const raw = sessionStorage.getItem('kb_active_coupon');
      return raw ? (JSON.parse(raw) as Coupon) : null;
    } catch {
      return null;
    }
  })();

  const deliveryCharge =
    form.delivery_method === 'express'
      ? 120
      : subtotal >= 1000 || savedCoupon?.type === 'free_delivery'
        ? 0
        : 60;

  let discount = 0;
  if (savedCoupon) {
    if (savedCoupon.type === 'fixed') discount = savedCoupon.value;
    else if (savedCoupon.type === 'percentage') {
      const pct = Math.round((subtotal * savedCoupon.value) / 100);
      discount = savedCoupon.max_discount ? Math.min(pct, savedCoupon.max_discount) : pct;
    }
  }
  const grandTotal = Math.max(0, subtotal - discount) + deliveryCharge;

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold">{t('emptyCart')}</h1>
        <Link
          to="/browse"
          className="inline-flex h-11 px-6 items-center rounded-full bg-primary text-primary-foreground text-sm font-semibold"
        >
          {t('continueShopping')}
        </Link>
      </div>
    );
  }

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.address.trim()) {
      showToast(
        lang === 'bn'
          ? 'অনুগ্রহ করে নাম, ফোন এবং ঠিকানা পূরণ করুন।'
          : 'Please complete your name, phone number, and delivery address.',
        'error',
      );
      return;
    }
    if (
      ['bkash', 'nagad', 'rocket'].includes(form.payment_method) &&
      !form.transaction_id.trim()
    ) {
      showToast(
        lang === 'bn'
          ? 'মোবাইল পেমেন্ট ট্রানজেকশন আইডি লিখুন।'
          : 'Please enter your mobile banking Transaction ID.',
        'error',
      );
      return;
    }

    setSubmitting(true);
    try {
      const trackingId = `KB${Date.now().toString().slice(-8)}`;
      const estimatedDate = new Date(
        Date.now() + (form.delivery_method === 'express' ? 2 : 4) * 86400000,
      )
        .toISOString()
        .slice(0, 10);

      const created = await store.entities.Order.create({
        tracking_id: trackingId,
        customer_name: form.name.trim(),
        customer_phone: form.phone.trim(),
        customer_email: form.email.trim(),
        address: form.address.trim(),
        district: form.district,
        upazila: form.upazila.trim(),
        area: form.area.trim(),
        postal_code: form.postal_code.trim(),
        delivery_method: form.delivery_method,
        payment_method: form.payment_method,
        transaction_id: form.transaction_id.trim() || undefined,
        payment_status:
          form.payment_method === 'cod'
            ? 'unpaid'
            : form.payment_method === 'card'
              ? 'paid'
              : 'pending',
        status: 'confirmed',
        items: items.map((item) => ({
          product_id: item.product_id,
          name: item.name,
          name_bn: item.name_bn,
          price: item.price,
          quantity: item.quantity,
          image: item.image,
          size: item.size,
          color: item.color,
        })),
        subtotal,
        delivery_charge: deliveryCharge,
        discount,
        coupon_code: savedCoupon?.code,
        total: grandTotal,
        estimated_delivery: estimatedDate,
        created_date: new Date().toISOString(),
      });

      clearCart();
      sessionStorage.removeItem('kb_active_coupon');
      navigate(`/order-success/${created.id}`);
    } catch {
      showToast('Unable to complete order. Please try again.', 'error');
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full h-11 px-3.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-primary transition-colors';

  const paymentOptions: { id: PaymentMethod; label: string; badge: string }[] = [
    { id: 'cod', label: t('cashOnDelivery'), badge: 'COD' },
    { id: 'bkash', label: 'bKash', badge: 'bKash' },
    { id: 'nagad', label: 'Nagad', badge: 'Nagad' },
    { id: 'rocket', label: 'Rocket', badge: 'Rocket' },
    { id: 'card', label: t('cardPayment'), badge: 'CARD' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-2xl sm:text-3xl font-bold mb-6">{t('checkout')}</h1>

      {/* 3-Step Indicator */}
      <div className="flex items-center justify-between max-w-xl mb-8">
        {[
          { num: 1 as const, label: t('customerInfo'), icon: User },
          { num: 2 as const, label: t('deliveryAddress'), icon: MapPin },
          { num: 3 as const, label: t('paymentMethod'), icon: CreditCard },
        ].map((item, idx) => {
          const active = step === item.num;
          const completed = step > item.num;
          return (
            <React.Fragment key={item.num}>
              <button
                type="button"
                onClick={() => setStep(item.num)}
                className="flex items-center gap-2 text-left"
              >
                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border transition-colors ${
                    completed
                      ? 'bg-accent text-accent-foreground border-accent'
                      : active
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'bg-card text-muted-foreground border-border'
                  }`}
                >
                  {completed ? <Check className="w-4 h-4" /> : item.num}
                </span>
                <span
                  className={`hidden sm:inline text-xs font-semibold ${
                    active ? 'text-foreground' : 'text-muted-foreground'
                  }`}
                >
                  {item.label}
                </span>
              </button>
              {idx < 2 && <div className="flex-1 h-px bg-border mx-3" />}
            </React.Fragment>
          );
        })}
      </div>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          {step === 1 && (
            <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
              <h2 className="font-bold text-lg">{t('customerInfo')}</h2>
              <div>
                <label className="block text-xs font-semibold mb-1.5">{t('fullName')}</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1.5">{t('phoneNumber')}</label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="017XX-XXXXXX"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5">{t('emailAddress')}</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="h-10 px-6 rounded-xl bg-foreground text-background text-sm font-semibold inline-flex items-center gap-2 hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <span>{t('deliveryAddress')}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
              <h2 className="font-bold text-lg">{t('deliveryAddress')}</h2>
              <div>
                <label className="block text-xs font-semibold mb-1.5">{t('streetAddress')}</label>
                <input
                  type="text"
                  required
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="House, Road, Block..."
                  className={inputClass}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1.5">{t('district')}</label>
                  <select
                    value={form.district}
                    onChange={(e) => setForm({ ...form, district: e.target.value })}
                    className={inputClass}
                  >
                    {BANGLADESH_DISTRICTS.map((dist) => (
                      <option key={dist} value={dist}>
                        {dist}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5">{t('upazila')}</label>
                  <input
                    type="text"
                    value={form.upazila}
                    onChange={(e) => setForm({ ...form, upazila: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5">{t('area')}</label>
                  <input
                    type="text"
                    value={form.area}
                    onChange={(e) => setForm({ ...form, area: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5">{t('postalCode')}</label>
                  <input
                    type="text"
                    value={form.postal_code}
                    onChange={(e) => setForm({ ...form, postal_code: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="pt-2 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {t('deliveryCharge')}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        delivery_method: subtotal >= 1000 ? 'free' : 'home',
                      })
                    }
                    className={`p-3.5 rounded-xl border text-left transition-colors ${
                      form.delivery_method !== 'express'
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/40'
                    }`}
                  >
                    <p className="text-sm font-semibold">{t('homeDelivery')}</p>
                    <p className="text-xs text-muted-foreground mt-0.5 tabular-nums">
                      {subtotal >= 1000 ? t('freeDelivery') : formatPrice(60)} · 2-3 Days
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, delivery_method: 'express' })}
                    className={`p-3.5 rounded-xl border text-left transition-colors ${
                      form.delivery_method === 'express'
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/40'
                    }`}
                  >
                    <p className="text-sm font-semibold">{t('expressDelivery')}</p>
                    <p className="text-xs text-muted-foreground mt-0.5 tabular-nums">
                      {formatPrice(120)} · 24 Hours (Dhaka)
                    </p>
                  </button>
                </div>
              </div>

              <div className="flex justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="h-10 px-5 rounded-xl border border-border text-sm font-medium hover:bg-muted"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="h-10 px-6 rounded-xl bg-foreground text-background text-sm font-semibold inline-flex items-center gap-2 hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <span>{t('paymentMethod')}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
              <h2 className="font-bold text-lg">{t('paymentMethod')}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {paymentOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setForm({ ...form, payment_method: opt.id })}
                    className={`p-4 rounded-xl border text-left flex items-center justify-between transition-colors ${
                      form.payment_method === opt.id
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/40'
                    }`}
                  >
                    <span className="text-sm font-semibold">{opt.label}</span>
                    <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-secondary">
                      {opt.badge}
                    </span>
                  </button>
                ))}
              </div>

              {['bkash', 'nagad', 'rocket'].includes(form.payment_method) && (
                <div className="p-4 rounded-xl bg-secondary/60 border border-border space-y-3">
                  <p className="text-xs text-muted-foreground">
                    {lang === 'bn'
                      ? `মার্চেন্ট নম্বর 01711-000000 তে ${formatPrice(grandTotal)} সেন্ড মানি বা পেমেন্ট করে TrxID নিচে লিখুন।`
                      : `Send ${formatPrice(grandTotal)} via ${form.payment_method.toUpperCase()} Merchant (01711-000000) and enter the Transaction ID below.`}
                  </p>
                  <input
                    type="text"
                    required
                    value={form.transaction_id}
                    onChange={(e) => setForm({ ...form, transaction_id: e.target.value })}
                    placeholder="TrxID (e.g. TRX9K42M8P)"
                    className={inputClass}
                  />
                </div>
              )}

              {form.payment_method === 'card' && (
                <div className="p-4 rounded-xl bg-secondary/60 border border-border space-y-3">
                  <input
                    type="text"
                    placeholder="Card Number (XXXX XXXX XXXX 4242)"
                    value={form.card_last4}
                    onChange={(e) => setForm({ ...form, card_last4: e.target.value })}
                    className={inputClass}
                  />
                </div>
              )}

              <div className="flex justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="h-10 px-5 rounded-xl border border-border text-sm font-medium hover:bg-muted"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="h-11 px-7 rounded-xl gold-gradient text-black font-bold text-sm hover:opacity-95 transition-opacity disabled:opacity-50 shadow-md"
                >
                  {submitting ? 'Processing...' : t('placeOrder')}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Sticky Order Summary */}
        <aside className="lg:col-span-5 rounded-2xl border border-border bg-card p-6 space-y-4 sticky top-28">
          <h2 className="font-bold text-lg">{t('orderSummary')}</h2>
          <div className="divide-y divide-border max-h-72 overflow-y-auto pr-1">
            {items.map((item) => (
              <div key={item.id} className="py-3 flex items-center gap-3">
                <div className="w-14 h-14 rounded-lg overflow-hidden bg-muted shrink-0">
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
                  <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                </div>
                <span className="text-sm font-semibold tabular-nums">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-2 text-sm border-t border-border pt-4 tabular-nums">
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t('subtotal')}</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t('deliveryCharge')}</span>
              <span>{deliveryCharge === 0 ? t('free') : formatPrice(deliveryCharge)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-accent">
                <span>{t('discount')}</span>
                <span>-{formatPrice(discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-base font-bold pt-3 border-t border-border">
              <span>{t('total')}</span>
              <span>{formatPrice(grandTotal)}</span>
            </div>
          </div>
        </aside>
      </form>
    </div>
  );
}
