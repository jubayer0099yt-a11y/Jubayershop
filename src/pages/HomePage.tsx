import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Truck, Sparkles, Tag } from 'lucide-react';
import { Category, Product } from '../types';
import { store } from '../services/store';
import { useLanguage } from '../contexts/LanguageContext';
import { CATALOG_IMAGES } from '../assets/catalogImages';
import ProductCard from '../components/ProductCard';
import ProductImage from '../components/ProductImage';

export default function HomePage() {
  const { lang, t } = useLanguage();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const unsubProd = store.entities.Product.subscribe((rows) => {
      if (active) {
        setProducts(rows);
        setLoading(false);
      }
    });
    const unsubCat = store.entities.Category.subscribe((rows) => {
      if (active) setCategories(rows);
    }, 'sort_order');

    return () => {
      active = false;
      unsubProd();
      unsubCat();
    };
  }, []);

  const featuredProducts = products.filter((p) => p.is_featured).slice(0, 6);
  const displayedProducts = featuredProducts.length > 0 ? featuredProducts : products.slice(0, 6);

  return (
    <div className="space-y-16 pb-8">
      {/* 1. Storefront Editorial Hero */}
      <section className="relative border-b border-border bg-secondary/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'কিউরেটেড কালেকশন ২০২৬' : 'CURATED EDITION 2026'}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-foreground">
                {lang === 'bn' ? (
                  <>
                    বাংলাদেশের আধুনিক <span className="text-gold-gradient">প্রিমিয়াম মার্কেটপ্লেস</span>
                  </>
                ) : (
                  <>
                    Refined Everyday <span className="text-gold-gradient">Essentials</span> for Bangladesh
                  </>
                )}
              </h1>

              <p className="text-base text-muted-foreground leading-relaxed max-w-lg">
                {lang === 'bn'
                  ? 'আসল ইলেকট্রনিক্স, হ্যান্ডক্রাফটেড পাঞ্জাবি, আর্কিটেকচারাল লাইটিং ও লেদার সামগ্রী—দ্রুত ডেলিভারি ও বিকাশ, নগদ বা ক্যাশ অন ডেলিভারিতে।'
                  : 'Authentic timepieces, acoustic gear, organic handloom menswear, and architectural home accents — delivered nationwide with bKash, Nagad, and Cash on Delivery.'}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/browse"
                  className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-foreground text-background text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition-colors shadow-sm"
                >
                  <span>{t('shopNow')}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/browse?filter=deals"
                  className="inline-flex items-center gap-2 h-11 px-6 rounded-full border border-border bg-card text-foreground text-sm font-semibold hover:border-primary/60 transition-colors"
                >
                  <span>{t('exploreDeals')}</span>
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-3 border-t border-border/70 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-primary" />
                  {t('authenticProducts')}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-primary" />
                  {lang === 'bn' ? '৳১,০০০+ অর্ডারে ফ্রি ডেলিভারি' : 'Free Delivery ৳1,000+'}
                </span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative aspect-video rounded-3xl overflow-hidden border border-border shadow-xl bg-muted">
                <ProductImage
                  src={CATALOG_IMAGES.heroBanner}
                  alt="Kinetic Bazaar Curated Collection"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Categories Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-1">
              {t('categories')}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              {lang === 'bn' ? 'বিভাগ অনুযায়ী খুঁজুন' : 'Shop by Category'}
            </h2>
          </div>
          <Link
            to="/browse"
            className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1"
          >
            <span>{t('viewAll')}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/browse?category=${cat.slug}`}
              className="group rounded-2xl border border-border bg-card overflow-hidden hover:border-primary/50 hover:shadow-md transition-all"
            >
              <div className="aspect-[4/3] bg-secondary/50 overflow-hidden">
                <ProductImage
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover macro-zoom"
                />
              </div>
              <div className="p-3.5 flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-foreground truncate group-hover:text-primary transition-colors">
                  {lang === 'bn' && cat.name_bn ? cat.name_bn : cat.name}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary shrink-0" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Featured Collection Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-1">
              {t('tagline')}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              {t('featuredProducts')}
            </h2>
          </div>
          <Link
            to="/browse"
            className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1"
          >
            <span>{t('viewAll')}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-border bg-card h-96 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* 4. Craftsmanship & Welcome Offer Spotlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="relative rounded-3xl overflow-hidden border border-border bg-foreground text-background p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-xl space-y-3 relative z-10">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
              <Tag className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'প্রথম অর্ডারের সুবিধা' : 'WELCOME OFFER'}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
              {lang === 'bn' ? (
                <>প্রথম অর্ডারে পাচ্ছেন ৳২০০ পর্যন্ত বিশেষ ছাড়</>
              ) : (
                <>Enjoy ৳200 Off Selected Kinetic Bazaar Releases</>
              )}
            </h2>
            <p className="text-sm sm:text-base text-background/75">
              {lang === 'bn'
                ? 'চেকআউটে কোড WELCOME50 ব্যবহার করুন (ন্যূনতম অর্ডার ৳১,০০০)।'
                : 'Apply promo code WELCOME50 at cart or checkout on orders over ৳1,000.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 relative z-10 shrink-0">
            <div className="px-4 py-2.5 rounded-xl border border-primary/40 bg-background/10 font-mono text-sm font-semibold tracking-wider text-primary">
              WELCOME50
            </div>
            <Link
              to="/browse?filter=deals"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full gold-gradient text-black text-sm font-semibold hover:opacity-95 transition-opacity shadow-lg"
            >
              <span>{t('dealsOfDay')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
