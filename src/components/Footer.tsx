import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Footer() {
  const { lang, t } = useLanguage();

  return (
    <footer className="border-t border-border bg-card text-card-foreground mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-border">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-foreground text-primary flex items-center justify-center font-bold border border-primary/30">
                K
              </div>
              <span className="font-bold text-lg">{t('brandName')}</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              {lang === 'bn'
                ? 'বাংলাদেশের আধুনিক কিউরেটেড মার্কেটপ্লেস। আসল পণ্য, দ্রুত ডেলিভারি এবং নির্ভরযোগ্য ক্যাশ অন ডেলিভারি সুবিধা।'
                : "Bangladesh's curated modern marketplace for authentic electronics, heritage fashion, lighting, and handcrafted goods."}
            </p>
            <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                {t('authenticProducts')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-primary" />
                {t('fastDelivery')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <RotateCcw className="w-3.5 h-3.5 text-primary" />
                {t('easyReturns')}
              </span>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-3">
              {t('categories')}
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link to="/browse?category=electronics" className="hover:text-foreground">
                  {lang === 'bn' ? 'ইলেকট্রনিক্স ও টেক' : 'Electronics & Tech'}
                </Link>
              </li>
              <li>
                <Link to="/browse?category=audio" className="hover:text-foreground">
                  {lang === 'bn' ? 'অডিও ও ইয়ারবাডস' : 'Audio & Acoustics'}
                </Link>
              </li>
              <li>
                <Link to="/browse?category=fashion" className="hover:text-foreground">
                  {lang === 'bn' ? 'ঐতিহ্যবাহী ফ্যাশন' : 'Heritage Fashion'}
                </Link>
              </li>
              <li>
                <Link to="/browse?category=home-living" className="hover:text-foreground">
                  {lang === 'bn' ? 'হোম ও লাইটিং' : 'Home & Lighting'}
                </Link>
              </li>
              <li>
                <Link to="/browse?category=leather-carry" className="hover:text-foreground">
                  {lang === 'bn' ? 'লেদার ও ব্যাগস' : 'Leather & Carry'}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-3">
              {t('footerHelp')}
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link to="/orders" className="hover:text-foreground">
                  {t('trackOrder')}
                </Link>
              </li>
              <li>
                <Link to="/account" className="hover:text-foreground">
                  {t('account')}
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-foreground">
                  {t('wishlist')}
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-foreground">
                  {t('cart')}
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-foreground">
                  {t('adminPanel')}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-3">
              {t('contactUs')}
            </h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary shrink-0" />
                <span>Road 11, Banani, Dhaka 1213, Bangladesh</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <span className="tabular-nums">+880 1711-000000</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <span>support@kineticbazaar.bd</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © 2026 Kinetic Bazaar. {lang === 'bn' ? 'সর্বস্বত্ব সংরক্ষিত।' : 'All rights reserved.'}
          </p>

          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>{lang === 'bn' ? 'পেমেন্ট মাধ্যম:' : 'Accepted:'}</span>
            <span className="px-2 py-0.5 rounded bg-pink-600 text-white font-bold text-[10px]">
              bKash
            </span>
            <span className="px-2 py-0.5 rounded bg-orange-600 text-white font-bold text-[10px]">
              Nagad
            </span>
            <span className="px-2 py-0.5 rounded bg-purple-600 text-white font-bold text-[10px]">
              Rocket
            </span>
            <span className="px-2 py-0.5 rounded bg-secondary text-foreground font-semibold text-[10px] border border-border">
              COD
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
