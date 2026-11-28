import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, Copy, Package, ArrowRight } from 'lucide-react';
import { Order } from '../types';
import { store } from '../services/store';
import { useLanguage } from '../contexts/LanguageContext';
import { useToast } from '../contexts/ToastContext';

export default function OrderSuccessPage() {
  const { id } = useParams<{ id: string }>();
  const { t, formatPrice } = useLanguage();
  const { showToast } = useToast();
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (!id) return;
    void store.entities.Order.get(id).then(setOrder);
  }, [id]);

  const copyTracking = async () => {
    if (!order) return;
    try {
      await navigator.clipboard.writeText(order.tracking_id);
      showToast('Tracking ID copied', 'info');
    } catch {
      // ignore
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
      <div className="rounded-3xl border border-border bg-card p-8 sm:p-10 text-center space-y-6 shadow-sm">
        <div className="w-16 h-16 rounded-full bg-accent/15 text-accent mx-auto flex items-center justify-center">
          <CheckCircle2 className="w-9 h-9" />
        </div>

        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">{t('orderPlacedSuccessfully')}</h1>
          <p className="text-sm text-muted-foreground mt-2">
            Thank you for shopping with Kinetic Bazaar. Your parcel is being prepared.
          </p>
        </div>

        {order && (
          <div className="rounded-2xl bg-secondary/60 border border-border p-5 text-left space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">{t('trackingId')}</span>
              <button
                type="button"
                onClick={copyTracking}
                className="inline-flex items-center gap-1.5 font-mono font-bold text-primary hover:underline"
              >
                <span>#{order.tracking_id}</span>
                <Copy className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">{t('estimatedDelivery')}</span>
              <span className="font-medium tabular-nums">{order.estimated_delivery}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">{t('paymentMethod')}</span>
              <span className="font-medium uppercase">{order.payment_method}</span>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-border font-bold text-base tabular-nums">
              <span>{t('total')}</span>
              <span>{formatPrice(order.total)}</span>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/orders"
            className="h-11 px-6 rounded-full bg-foreground text-background text-sm font-semibold inline-flex items-center gap-2 hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            <Package className="w-4 h-4" />
            <span>{t('trackOrder')}</span>
          </Link>
          <Link
            to="/browse"
            className="h-11 px-6 rounded-full border border-border text-sm font-semibold inline-flex items-center gap-2 hover:bg-muted transition-colors"
          >
            <span>{t('continueShopping')}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
