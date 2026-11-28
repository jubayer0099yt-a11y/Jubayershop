import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, Download, RotateCcw, X, Check, Eye } from 'lucide-react';
import { Order, OrderStatus } from '../types';
import { store } from '../services/store';
import { useLanguage } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';
import { useToast } from '../contexts/ToastContext';
import ProductImage from '../components/ProductImage';
import ConfirmDialog from '../components/ConfirmDialog';

const TRACKING_STEPS: OrderStatus[] = [
  'pending',
  'confirmed',
  'processing',
  'shipped',
  'out_for_delivery',
  'delivered',
];

export default function OrdersPage() {
  const { lang, t, formatPrice } = useLanguage();
  const { addItem } = useCart();
  const { showToast } = useToast();

  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [cancelTarget, setCancelTarget] = useState<Order | null>(null);

  useEffect(() => {
    const unsub = store.entities.Order.subscribe((rows) => {
      setOrders(rows);
      setLoading(false);
    }, '-created_date');
    return unsub;
  }, []);

  const handleReorder = async (order: Order) => {
    for (const item of order.items) {
      const prod = await store.entities.Product.get(item.product_id);
      if (prod) {
        addItem(prod, item.quantity, { size: item.size, color: item.color });
      }
    }
    showToast(lang === 'bn' ? 'পণ্য কার্টে যোগ হয়েছে' : 'Order items added to your bag');
  };

  const handleConfirmCancel = async () => {
    if (!cancelTarget) return;
    const updated = await store.entities.Order.update(cancelTarget.id, {
      status: 'cancelled',
    });
    if (updated && selectedOrder?.id === cancelTarget.id) {
      setSelectedOrder(updated);
    }
    setCancelTarget(null);
    showToast(lang === 'bn' ? 'অর্ডার বাতিল করা হয়েছে' : 'Order cancelled', 'info');
  };

  const handleDownloadInvoice = (order: Order) => {
    const lines = [
      'KINETIC BAZAAR — OFFICIAL INVOICE',
      `Tracking ID: #${order.tracking_id}`,
      `Date: ${order.created_date.slice(0, 10)}`,
      `Customer: ${order.customer_name} (${order.customer_phone})`,
      `Address: ${order.address}, ${order.district}`,
      '----------------------------------------',
      ...order.items.map(
        (i) => `${i.name} x${i.quantity} — BDT ${i.price * i.quantity}`,
      ),
      '----------------------------------------',
      `Subtotal: BDT ${order.subtotal}`,
      `Delivery: BDT ${order.delivery_charge}`,
      `Discount: -BDT ${order.discount}`,
      `Total: BDT ${order.total}`,
      `Payment: ${order.payment_method.toUpperCase()} (${order.payment_status})`,
    ].join('\n');

    const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `invoice-${order.tracking_id}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(lang === 'bn' ? 'ইনভয়েস ডাউনলোড হয়েছে' : 'Invoice downloaded');
  };

  const statusBadgeClass = (status: OrderStatus) => {
    if (status === 'delivered') return 'bg-accent/15 text-accent';
    if (status === 'cancelled' || status === 'returned') {
      return 'bg-destructive/15 text-destructive';
    }
    return 'bg-primary/15 text-primary';
  };

  const statusLabel = (status: OrderStatus) => {
    const map: Record<OrderStatus, string> = {
      pending: t('pending'),
      confirmed: t('confirmed'),
      processing: t('processing'),
      shipped: t('shipped'),
      out_for_delivery: t('outForDelivery'),
      delivered: t('delivered'),
      cancelled: t('cancelled'),
      returned: t('returned'),
    };
    return map[status] || status;
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-4">
        <div className="h-32 rounded-2xl bg-muted animate-pulse" />
        <div className="h-32 rounded-2xl bg-muted animate-pulse" />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold">{t('myOrders')}</h1>
        <Link to="/browse" className="text-sm font-semibold text-primary hover:underline">
          {t('continueShopping')}
        </Link>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-2xl border border-border bg-card p-12 text-center space-y-3">
          <Package className="w-10 h-10 text-muted-foreground mx-auto opacity-50" />
          <p className="font-semibold">
            {lang === 'bn' ? 'এখনো কোনো অর্ডার নেই' : 'No orders placed yet'}
          </p>
          <Link
            to="/browse"
            className="inline-flex h-10 px-5 items-center rounded-full bg-primary text-primary-foreground text-sm font-semibold"
          >
            {t('shopNow')}
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="rounded-2xl border border-border bg-card p-5 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-border">
                <div className="space-y-0.5">
                  <p className="font-mono font-bold text-sm">#{order.tracking_id}</p>
                  <p className="text-xs text-muted-foreground tabular-nums">
                    {order.created_date.slice(0, 10)} · {order.district}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold ${statusBadgeClass(
                      order.status,
                    )}`}
                  >
                    {statusLabel(order.status)}
                  </span>
                  <span className="font-bold text-base tabular-nums">
                    {formatPrice(order.total)}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3 overflow-x-auto no-scrollbar">
                  {order.items.slice(0, 3).map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 shrink-0">
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-muted">
                        <ProductImage
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="text-xs">
                        <p className="font-medium max-w-[160px] truncate">{item.name}</p>
                        <p className="text-muted-foreground">x{item.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleReorder(order)}
                    className="h-9 px-3.5 rounded-lg border border-border text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-muted"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{t('reorder')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedOrder(order)}
                    className="h-9 px-3.5 rounded-lg bg-foreground text-background text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>{t('orderDetails')}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-card text-card-foreground border border-border p-6 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-border">
              <div>
                <h2 className="font-bold text-lg">{t('orderDetails')}</h2>
                <p className="font-mono text-xs text-muted-foreground">
                  #{selectedOrder.tracking_id}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="p-1.5 rounded-lg hover:bg-muted"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 6-step Tracking Timeline */}
            {selectedOrder.status !== 'cancelled' && selectedOrder.status !== 'returned' && (
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center">
                {TRACKING_STEPS.map((stepKey, idx) => {
                  const currentIdx = TRACKING_STEPS.indexOf(selectedOrder.status);
                  const done = currentIdx >= idx;
                  return (
                    <div key={stepKey} className="space-y-1.5">
                      <div
                        className={`w-7 h-7 rounded-full mx-auto flex items-center justify-center text-xs font-bold ${
                          done
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        {done ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                      </div>
                      <p className="text-[11px] font-medium leading-tight">
                        {statusLabel(stepKey)}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="space-y-3 divide-y divide-border">
              {selectedOrder.items.map((item, idx) => (
                <div key={idx} className="pt-3 first:pt-0 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-muted shrink-0">
                      <ProductImage
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{item.name}</p>
                      <p className="text-xs text-muted-foreground">
                        Qty {item.quantity} · {formatPrice(item.price)}
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-bold tabular-nums">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="rounded-xl bg-secondary/50 p-4 text-sm space-y-1.5 tabular-nums">
              <div className="flex justify-between">
                <span className="text-muted-foreground">{t('deliveryAddress')}</span>
                <span className="text-right font-medium">
                  {selectedOrder.address}, {selectedOrder.district}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">{t('subtotal')}</span>
                <span>{formatPrice(selectedOrder.subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">{t('deliveryCharge')}</span>
                <span>{formatPrice(selectedOrder.delivery_charge)}</span>
              </div>
              <div className="flex justify-between font-bold text-base pt-2 border-t border-border">
                <span>{t('total')}</span>
                <span>{formatPrice(selectedOrder.total)}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              {['pending', 'confirmed'].includes(selectedOrder.status) ? (
                <button
                  type="button"
                  onClick={() => setCancelTarget(selectedOrder)}
                  className="h-9 px-4 rounded-lg border border-destructive/40 text-destructive text-xs font-semibold hover:bg-destructive/10"
                >
                  {t('cancelOrder')}
                </button>
              ) : (
                <span />
              )}

              <button
                type="button"
                onClick={() => handleDownloadInvoice(selectedOrder)}
                className="h-9 px-4 rounded-lg bg-primary text-primary-foreground text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{t('downloadInvoice')}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(cancelTarget)}
        title={t('cancelOrder')}
        description={
          lang === 'bn'
            ? 'আপনি কি নিশ্চিতভাবে এই অর্ডারটি বাতিল করতে চান?'
            : 'Are you sure you want to cancel this order?'
        }
        onConfirm={handleConfirmCancel}
        onCancel={() => setCancelTarget(null)}
      />
    </div>
  );
}
