import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  FolderTree,
  ShoppingCart,
  Tag,
  Plus,
  Pencil,
  Trash2,
  ArrowLeft,
  Search,
  RotateCcw,
  Menu,
  X,
} from 'lucide-react';
import { Category, Coupon, Order, OrderStatus, Product } from '../types';
import { store } from '../services/store';
import { useLanguage } from '../contexts/LanguageContext';
import { useToast } from '../contexts/ToastContext';
import { CATALOG_IMAGES } from '../assets/catalogImages';
import ProductImage from '../components/ProductImage';
import ConfirmDialog from '../components/ConfirmDialog';

type AdminTab = 'dashboard' | 'products' | 'categories' | 'orders' | 'coupons';

export default function AdminPage() {
  const { t, formatPrice, formatNumber } = useLanguage();
  const { showToast } = useToast();

  const [tab, setTab] = useState<AdminTab>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [coupons, setCoupons] = useState<Coupon[]>([]);

  const [searchProd, setSearchProd] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('all');

  // Product modal
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [prodForm, setProdForm] = useState({
    name: '',
    name_bn: '',
    brand: '',
    category: 'electronics',
    price: '1000',
    regular_price: '',
    stock: '15',
    sku: '',
    image: CATALOG_IMAGES.smartwatch as string,
    description: '',
    description_bn: '',
    is_featured: true,
    is_flash_sale: false,
    is_new_arrival: true,
    is_best_seller: false,
  });

  // Category modal
  const [catModalOpen, setCatModalOpen] = useState(false);
  const [editingCat, setEditingCat] = useState<Category | null>(null);
  const [catForm, setCatForm] = useState({
    name: '',
    name_bn: '',
    slug: '',
    image: CATALOG_IMAGES.smartwatch as string,
    sort_order: '1',
    is_featured: true,
  });

  // Coupon modal
  const [couponModalOpen, setCouponModalOpen] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState<Coupon | null>(null);
  const [couponForm, setCouponForm] = useState({
    code: '',
    type: 'fixed' as Coupon['type'],
    value: '200',
    min_order: '1000',
    max_discount: '',
    description: '',
    active: true,
  });

  // Confirm delete target
  const [deleteTarget, setDeleteTarget] = useState<{
    kind: 'product' | 'category' | 'coupon';
    id: string;
    label: string;
  } | null>(null);

  useEffect(() => {
    const u1 = store.entities.Product.subscribe(setProducts);
    const u2 = store.entities.Category.subscribe(setCategories, 'sort_order');
    const u3 = store.entities.Order.subscribe(setOrders, '-created_date');
    const u4 = store.entities.Coupon.subscribe(setCoupons);
    return () => {
      u1();
      u2();
      u3();
      u4();
    };
  }, []);

  const totalRevenue = useMemo(
    () =>
      orders
        .filter((o) => o.status !== 'cancelled')
        .reduce((sum, o) => sum + (o.total || 0), 0),
    [orders],
  );

  const lowStockProducts = useMemo(
    () => products.filter((p) => p.stock < 5),
    [products],
  );

  const filteredProducts = useMemo(() => {
    const q = searchProd.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (p.brand && p.brand.toLowerCase().includes(q)) ||
        p.category.toLowerCase().includes(q),
    );
  }, [products, searchProd]);

  const filteredOrders = useMemo(() => {
    if (orderStatusFilter === 'all') return orders;
    return orders.filter((o) => o.status === orderStatusFilter);
  }, [orders, orderStatusFilter]);

  const openAddProduct = () => {
    setEditingProduct(null);
    setProdForm({
      name: '',
      name_bn: '',
      brand: '',
      category: categories[0]?.slug || 'electronics',
      price: '1200',
      regular_price: '',
      stock: '15',
      sku: `KB-${Math.floor(100 + Math.random() * 899)}`,
      image: CATALOG_IMAGES.smartwatch,
      description: '',
      description_bn: '',
      is_featured: true,
      is_flash_sale: false,
      is_new_arrival: true,
      is_best_seller: false,
    });
    setProductModalOpen(true);
  };

  const openEditProduct = (p: Product) => {
    setEditingProduct(p);
    setProdForm({
      name: p.name,
      name_bn: p.name_bn || '',
      brand: p.brand || '',
      category: p.category,
      price: String(p.price),
      regular_price: p.regular_price ? String(p.regular_price) : '',
      stock: String(p.stock),
      sku: p.sku || '',
      image: p.image,
      description: p.description || '',
      description_bn: p.description_bn || '',
      is_featured: Boolean(p.is_featured),
      is_flash_sale: Boolean(p.is_flash_sale),
      is_new_arrival: Boolean(p.is_new_arrival),
      is_best_seller: Boolean(p.is_best_seller),
    });
    setProductModalOpen(true);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name: prodForm.name.trim(),
      name_bn: prodForm.name_bn.trim() || undefined,
      brand: prodForm.brand.trim() || 'Kinetic Bazaar',
      category: prodForm.category,
      price: Number(prodForm.price) || 0,
      regular_price: prodForm.regular_price ? Number(prodForm.regular_price) : undefined,
      stock: Number(prodForm.stock) || 0,
      sku: prodForm.sku.trim(),
      rating: editingProduct?.rating || 4.8,
      reviews_count: editingProduct?.reviews_count || 12,
      image: prodForm.image.trim() || CATALOG_IMAGES.smartwatch,
      description: prodForm.description.trim(),
      description_bn: prodForm.description_bn.trim() || undefined,
      is_featured: prodForm.is_featured,
      is_flash_sale: prodForm.is_flash_sale,
      is_new_arrival: prodForm.is_new_arrival,
      is_best_seller: prodForm.is_best_seller,
    };

    if (editingProduct) {
      await store.entities.Product.update(editingProduct.id, payload);
      showToast('Product updated');
    } else {
      await store.entities.Product.create(payload);
      showToast('Product created');
    }
    setProductModalOpen(false);
  };

  const openAddCategory = () => {
    setEditingCat(null);
    setCatForm({
      name: '',
      name_bn: '',
      slug: '',
      image: CATALOG_IMAGES.smartwatch,
      sort_order: String(categories.length + 1),
      is_featured: true,
    });
    setCatModalOpen(true);
  };

  const openEditCategory = (c: Category) => {
    setEditingCat(c);
    setCatForm({
      name: c.name,
      name_bn: c.name_bn || '',
      slug: c.slug,
      image: c.image || CATALOG_IMAGES.smartwatch,
      sort_order: String(c.sort_order || 1),
      is_featured: Boolean(c.is_featured),
    });
    setCatModalOpen(true);
  };

  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    const slug =
      catForm.slug.trim() ||
      catForm.name
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-');
    const payload = {
      name: catForm.name.trim(),
      name_bn: catForm.name_bn.trim() || undefined,
      slug,
      image: catForm.image.trim(),
      sort_order: Number(catForm.sort_order) || 1,
      is_featured: catForm.is_featured,
    };
    if (editingCat) {
      await store.entities.Category.update(editingCat.id, payload);
      showToast('Category updated');
    } else {
      await store.entities.Category.create(payload);
      showToast('Category created');
    }
    setCatModalOpen(false);
  };

  const openAddCoupon = () => {
    setEditingCoupon(null);
    setCouponForm({
      code: '',
      type: 'fixed',
      value: '200',
      min_order: '1000',
      max_discount: '',
      description: '',
      active: true,
    });
    setCouponModalOpen(true);
  };

  const openEditCoupon = (c: Coupon) => {
    setEditingCoupon(c);
    setCouponForm({
      code: c.code,
      type: c.type,
      value: String(c.value),
      min_order: c.min_order ? String(c.min_order) : '',
      max_discount: c.max_discount ? String(c.max_discount) : '',
      description: c.description || '',
      active: c.active,
    });
    setCouponModalOpen(true);
  };

  const handleSaveCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      code: couponForm.code.trim().toUpperCase(),
      type: couponForm.type,
      value: Number(couponForm.value) || 0,
      min_order: couponForm.min_order ? Number(couponForm.min_order) : undefined,
      max_discount: couponForm.max_discount ? Number(couponForm.max_discount) : undefined,
      description: couponForm.description.trim(),
      active: couponForm.active,
    };
    if (editingCoupon) {
      await store.entities.Coupon.update(editingCoupon.id, payload);
      showToast('Coupon updated');
    } else {
      await store.entities.Coupon.create(payload);
      showToast('Coupon created');
    }
    setCouponModalOpen(false);
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    if (deleteTarget.kind === 'product') {
      await store.entities.Product.delete(deleteTarget.id);
    } else if (deleteTarget.kind === 'category') {
      await store.entities.Category.delete(deleteTarget.id);
    } else {
      await store.entities.Coupon.delete(deleteTarget.id);
    }
    showToast(`${deleteTarget.label} deleted`, 'info');
    setDeleteTarget(null);
  };

  const navItems: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'categories', label: 'Categories', icon: FolderTree },
    { id: 'orders', label: 'Orders', icon: ShoppingCart },
    { id: 'coupons', label: 'Coupons', icon: Tag },
  ];

  const inputClass =
    'w-full h-10 px-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:border-primary';

  const sidebarContent = (
    <div className="flex flex-col h-full p-4 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-bold text-base">{t('brandName')}</p>
          <p className="text-[11px] uppercase tracking-wider text-primary font-semibold">
            {t('adminPanel')}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden p-1.5 rounded-lg hover:bg-muted"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <nav className="space-y-1 flex-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setTab(item.id);
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                active
                  ? 'bg-primary/15 text-primary font-semibold'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="pt-4 border-t border-border space-y-2">
        <button
          type="button"
          onClick={() => {
            store.resetSampleCatalog();
            window.location.reload();
          }}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Demo Catalog</span>
        </button>
        <Link
          to="/"
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-foreground hover:bg-muted"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Storefront</span>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-background text-foreground">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 border-r border-border bg-card shrink-0">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative w-64 bg-card border-r border-border z-10 h-full">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-14 border-b border-border bg-card px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-1.5 rounded-lg hover:bg-muted"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="font-bold text-base capitalize">{tab}</h1>
          </div>

          <Link
            to="/"
            className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Storefront</span>
          </Link>
        </header>

        <main className="p-4 sm:p-6 space-y-6 max-w-6xl w-full">
          {tab === 'dashboard' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="rounded-2xl border border-border bg-card p-5">
                  <p className="text-xs font-medium text-muted-foreground">Products</p>
                  <p className="text-2xl font-bold mt-1 tabular-nums">
                    {formatNumber(products.length)}
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-card p-5">
                  <p className="text-xs font-medium text-muted-foreground">Categories</p>
                  <p className="text-2xl font-bold mt-1 tabular-nums">
                    {formatNumber(categories.length)}
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-card p-5">
                  <p className="text-xs font-medium text-muted-foreground">Orders</p>
                  <p className="text-2xl font-bold mt-1 tabular-nums">
                    {formatNumber(orders.length)}
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-card p-5">
                  <p className="text-xs font-medium text-muted-foreground">Total Revenue</p>
                  <p className="text-2xl font-bold mt-1 tabular-nums text-primary">
                    {formatPrice(totalRevenue)}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="rounded-2xl border border-border bg-card p-5 space-y-3">
                  <h2 className="font-bold text-base">Low Stock Alerts (&lt; 5)</h2>
                  {lowStockProducts.length === 0 ? (
                    <p className="text-sm text-muted-foreground">All items have healthy stock.</p>
                  ) : (
                    <div className="divide-y divide-border">
                      {lowStockProducts.map((p) => (
                        <div key={p.id} className="py-2.5 flex items-center justify-between text-sm">
                          <span className="font-medium truncate pr-4">{p.name}</span>
                          <span className="text-destructive font-bold tabular-nums shrink-0">
                            {p.stock} left
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="rounded-2xl border border-border bg-card p-5 space-y-3">
                  <h2 className="font-bold text-base">Recent Orders</h2>
                  <div className="divide-y divide-border">
                    {orders.slice(0, 5).map((o) => (
                      <div key={o.id} className="py-2.5 flex items-center justify-between text-sm">
                        <div>
                          <p className="font-mono font-semibold text-xs">#{o.tracking_id}</p>
                          <p className="text-xs text-muted-foreground">{o.customer_name}</p>
                        </div>
                        <div className="text-right tabular-nums">
                          <p className="font-bold">{formatPrice(o.total)}</p>
                          <p className="text-xs text-muted-foreground capitalize">{o.status}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {tab === 'products' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={searchProd}
                    onChange={(e) => setSearchProd(e.target.value)}
                    placeholder="Search products..."
                    className="w-full h-10 pl-9 pr-3 rounded-lg border border-border bg-card text-sm focus:outline-none focus:border-primary"
                  />
                </div>
                <button
                  type="button"
                  onClick={openAddProduct}
                  className="h-10 px-4 rounded-xl gold-gradient text-black text-sm font-semibold inline-flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Product</span>
                </button>
              </div>

              <div className="rounded-2xl border border-border bg-card overflow-hidden">
                <div className="divide-y divide-border">
                  {filteredProducts.map((p) => (
                    <div
                      key={p.id}
                      className="p-4 flex flex-wrap sm:flex-nowrap items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-12 h-12 rounded-lg overflow-hidden bg-muted shrink-0">
                          <ProductImage
                            src={p.image}
                            alt={p.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-sm truncate">{p.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {p.brand} · {p.category} · Stock: {p.stock}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span className="font-bold text-sm tabular-nums">
                          {formatPrice(p.price)}
                        </span>
                        <button
                          type="button"
                          onClick={() => openEditProduct(p)}
                          className="p-2 rounded-lg border border-border hover:bg-muted"
                          aria-label={t('edit')}
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setDeleteTarget({ kind: 'product', id: p.id, label: p.name })
                          }
                          className="p-2 rounded-lg border border-border text-destructive hover:bg-destructive/10"
                          aria-label={t('delete')}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'categories' && (
            <div className="space-y-4">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={openAddCategory}
                  className="h-10 px-4 rounded-xl gold-gradient text-black text-sm font-semibold inline-flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Category</span>
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {categories.map((cat) => (
                  <div
                    key={cat.id}
                    className="rounded-2xl border border-border bg-card p-4 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-muted shrink-0">
                        <ProductImage
                          src={cat.image}
                          alt={cat.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-sm truncate">{cat.name}</p>
                        <p className="text-xs text-muted-foreground font-mono">{cat.slug}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEditCategory(cat)}
                        className="p-2 rounded-lg border border-border hover:bg-muted"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setDeleteTarget({ kind: 'category', id: cat.id, label: cat.name })
                        }
                        className="p-2 rounded-lg border border-border text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'orders' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <select
                  value={orderStatusFilter}
                  onChange={(e) => setOrderStatusFilter(e.target.value)}
                  className="h-10 px-3 rounded-lg border border-border bg-card text-sm"
                >
                  <option value="all">All Statuses</option>
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="processing">Processing</option>
                  <option value="shipped">Shipped</option>
                  <option value="out_for_delivery">Out for Delivery</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>

              <div className="rounded-2xl border border-border bg-card divide-y divide-border">
                {filteredOrders.map((order) => (
                  <div
                    key={order.id}
                    className="p-4 flex flex-wrap items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-mono font-bold text-sm">#{order.tracking_id}</p>
                      <p className="text-xs text-muted-foreground">
                        {order.customer_name} · {order.customer_phone} · {order.district}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-sm tabular-nums">
                        {formatPrice(order.total)}
                      </span>
                      <select
                        value={order.status}
                        onChange={async (e) => {
                          await store.entities.Order.update(order.id, {
                            status: e.target.value as OrderStatus,
                          });
                          showToast(`Order #${order.tracking_id} updated`);
                        }}
                        className="h-9 px-2.5 rounded-lg border border-border bg-background text-xs font-medium"
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="out_for_delivery">Out for Delivery</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'coupons' && (
            <div className="space-y-4">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={openAddCoupon}
                  className="h-10 px-4 rounded-xl gold-gradient text-black text-sm font-semibold inline-flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Coupon</span>
                </button>
              </div>
              <div className="rounded-2xl border border-border bg-card divide-y divide-border">
                {coupons.map((c) => (
                  <div key={c.id} className="p-4 flex items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-sm text-primary">{c.code}</span>
                        <span className="text-xs text-muted-foreground">
                          {c.active ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">{c.description}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEditCoupon(c)}
                        className="p-2 rounded-lg border border-border hover:bg-muted"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setDeleteTarget({ kind: 'coupon', id: c.id, label: c.code })
                        }
                        className="p-2 rounded-lg border border-border text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Product Modal */}
      {productModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <form
            onSubmit={handleSaveProduct}
            className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl bg-card border border-border p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-lg">
                {editingProduct ? 'Edit Product' : 'Add Product'}
              </h2>
              <button
                type="button"
                onClick={() => setProductModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-muted"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">Name (EN)</label>
                <input
                  required
                  value={prodForm.name}
                  onChange={(e) => setProdForm({ ...prodForm, name: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Name (BN)</label>
                <input
                  value={prodForm.name_bn}
                  onChange={(e) => setProdForm({ ...prodForm, name_bn: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Brand</label>
                <input
                  value={prodForm.brand}
                  onChange={(e) => setProdForm({ ...prodForm, brand: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Category</label>
                <select
                  value={prodForm.category}
                  onChange={(e) => setProdForm({ ...prodForm, category: e.target.value })}
                  className={inputClass}
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Price (৳)</label>
                <input
                  type="number"
                  required
                  value={prodForm.price}
                  onChange={(e) => setProdForm({ ...prodForm, price: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Regular Price (৳)</label>
                <input
                  type="number"
                  value={prodForm.regular_price}
                  onChange={(e) => setProdForm({ ...prodForm, regular_price: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Stock</label>
                <input
                  type="number"
                  required
                  value={prodForm.stock}
                  onChange={(e) => setProdForm({ ...prodForm, stock: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">SKU</label>
                <input
                  value={prodForm.sku}
                  onChange={(e) => setProdForm({ ...prodForm, sku: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">Image URL</label>
              <input
                value={prodForm.image}
                onChange={(e) => setProdForm({ ...prodForm, image: e.target.value })}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">Description (EN)</label>
              <textarea
                rows={2}
                value={prodForm.description}
                onChange={(e) => setProdForm({ ...prodForm, description: e.target.value })}
                className="w-full p-3 rounded-lg border border-border bg-background text-sm"
              />
            </div>

            <div className="flex flex-wrap gap-4 text-xs">
              <label className="flex items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={prodForm.is_featured}
                  onChange={(e) => setProdForm({ ...prodForm, is_featured: e.target.checked })}
                />
                Featured
              </label>
              <label className="flex items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={prodForm.is_new_arrival}
                  onChange={(e) => setProdForm({ ...prodForm, is_new_arrival: e.target.checked })}
                />
                New Arrival
              </label>
              <label className="flex items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={prodForm.is_best_seller}
                  onChange={(e) => setProdForm({ ...prodForm, is_best_seller: e.target.checked })}
                />
                Best Seller
              </label>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setProductModalOpen(false)}
                className="h-9 px-4 rounded-lg border border-border text-sm"
              >
                {t('cancel')}
              </button>
              <button
                type="submit"
                className="h-9 px-5 rounded-lg gold-gradient text-black text-sm font-semibold"
              >
                {t('save')}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Category Modal */}
      {catModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <form
            onSubmit={handleSaveCategory}
            className="w-full max-w-md rounded-2xl bg-card border border-border p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-lg">
                {editingCat ? 'Edit Category' : 'Add Category'}
              </h2>
              <button type="button" onClick={() => setCatModalOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <input
              required
              placeholder="Category Name (EN)"
              value={catForm.name}
              onChange={(e) => setCatForm({ ...catForm, name: e.target.value })}
              className={inputClass}
            />
            <input
              placeholder="Category Name (BN)"
              value={catForm.name_bn}
              onChange={(e) => setCatForm({ ...catForm, name_bn: e.target.value })}
              className={inputClass}
            />
            <input
              placeholder="Slug (e.g. electronics)"
              value={catForm.slug}
              onChange={(e) => setCatForm({ ...catForm, slug: e.target.value })}
              className={inputClass}
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setCatModalOpen(false)}
                className="h-9 px-4 rounded-lg border border-border text-sm"
              >
                {t('cancel')}
              </button>
              <button
                type="submit"
                className="h-9 px-5 rounded-lg gold-gradient text-black text-sm font-semibold"
              >
                {t('save')}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Coupon Modal */}
      {couponModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <form
            onSubmit={handleSaveCoupon}
            className="w-full max-w-md rounded-2xl bg-card border border-border p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-lg">
                {editingCoupon ? 'Edit Coupon' : 'Add Coupon'}
              </h2>
              <button type="button" onClick={() => setCouponModalOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <input
              required
              placeholder="Coupon Code (e.g. EID20)"
              value={couponForm.code}
              onChange={(e) => setCouponForm({ ...couponForm, code: e.target.value })}
              className={inputClass}
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={couponForm.type}
                onChange={(e) =>
                  setCouponForm({ ...couponForm, type: e.target.value as Coupon['type'] })
                }
                className={inputClass}
              >
                <option value="fixed">Fixed (৳)</option>
                <option value="percentage">Percentage (%)</option>
                <option value="free_delivery">Free Delivery</option>
              </select>
              <input
                type="number"
                required
                placeholder="Value"
                value={couponForm.value}
                onChange={(e) => setCouponForm({ ...couponForm, value: e.target.value })}
                className={inputClass}
              />
            </div>
            <input
              placeholder="Description"
              value={couponForm.description}
              onChange={(e) => setCouponForm({ ...couponForm, description: e.target.value })}
              className={inputClass}
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setCouponModalOpen(false)}
                className="h-9 px-4 rounded-lg border border-border text-sm"
              >
                {t('cancel')}
              </button>
              <button
                type="submit"
                className="h-9 px-5 rounded-lg gold-gradient text-black text-sm font-semibold"
              >
                {t('save')}
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={`Delete ${deleteTarget?.label || ''}`}
        description="This action permanently removes the item from your store catalog."
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
