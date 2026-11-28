import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  User,
  MapPin,
  Package,
  Heart,
  Plus,
  Trash2,
  Sun,
  Moon,
  Globe,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import { useToast } from '../contexts/ToastContext';
import { BANGLADESH_DISTRICTS } from '../services/store';

export default function AccountPage() {
  const { profile, updateProfile, addAddress, removeAddress, setDefaultAddress } = useAuth();
  const { lang, toggleLang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { showToast } = useToast();

  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone);

  const [showAddrForm, setShowAddrForm] = useState(false);
  const [addrForm, setAddrForm] = useState({
    label: 'Home',
    name: profile.name,
    phone: profile.phone,
    address: '',
    district: 'Dhaka',
    postal_code: '',
    is_default: false,
  });

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name: name.trim(), email: email.trim(), phone: phone.trim() });
    showToast(lang === 'bn' ? 'প্রোফাইল আপডেট হয়েছে' : 'Profile updated');
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addrForm.address.trim()) return;
    addAddress(addrForm);
    setAddrForm({
      label: 'Office',
      name: profile.name,
      phone: profile.phone,
      address: '',
      district: 'Dhaka',
      postal_code: '',
      is_default: false,
    });
    setShowAddrForm(false);
    showToast(lang === 'bn' ? 'ঠিকানা সংরক্ষিত হয়েছে' : 'Address saved');
  };

  const inputClass =
    'w-full h-10 px-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:border-primary';

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-border">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-primary/15 text-primary flex items-center justify-center font-bold text-xl">
            {profile.name.slice(0, 1).toUpperCase()}
          </div>
          <div>
            <h1 className="text-2xl font-bold">{profile.name}</h1>
            <p className="text-sm text-muted-foreground">{profile.email}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            to="/orders"
            className="h-9 px-3.5 rounded-lg border border-border text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-muted"
          >
            <Package className="w-3.5 h-3.5 text-primary" />
            <span>{t('myOrders')}</span>
          </Link>
          <Link
            to="/wishlist"
            className="h-9 px-3.5 rounded-lg border border-border text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-muted"
          >
            <Heart className="w-3.5 h-3.5 text-primary" />
            <span>{t('wishlist')}</span>
          </Link>
          <Link
            to="/admin"
            className="h-9 px-3.5 rounded-lg bg-foreground text-background text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{t('adminPanel')}</span>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Profile Form */}
        <div className="lg:col-span-6 space-y-6">
          <form
            onSubmit={handleSaveProfile}
            className="rounded-2xl border border-border bg-card p-6 space-y-4"
          >
            <div className="flex items-center gap-2 font-bold text-base">
              <User className="w-4 h-4 text-primary" />
              <h2>{t('profile')}</h2>
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">{t('fullName')}</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">{t('emailAddress')}</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">{t('phoneNumber')}</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={inputClass}
              />
            </div>

            <button
              type="submit"
              className="h-10 px-5 rounded-xl bg-foreground text-background text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              {t('save')}
            </button>
          </form>

          {/* Preferences */}
          <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
            <h2 className="font-bold text-base">{t('settings')}</h2>
            <div className="flex items-center justify-between py-2 border-b border-border">
              <span className="text-sm font-medium inline-flex items-center gap-2">
                <Globe className="w-4 h-4 text-primary" />
                {t('language')}
              </span>
              <button
                type="button"
                onClick={toggleLang}
                className="h-8 px-3 rounded-lg border border-border text-xs font-semibold hover:border-primary"
              >
                {lang === 'en' ? 'English -> বাংলা' : 'বাংলা -> English'}
              </button>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-sm font-medium inline-flex items-center gap-2">
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4 text-primary" />
                ) : (
                  <Moon className="w-4 h-4 text-primary" />
                )}
                {t('darkMode')}
              </span>
              <button
                type="button"
                onClick={toggleTheme}
                className="h-8 px-3 rounded-lg border border-border text-xs font-semibold hover:border-primary"
              >
                {theme === 'dark' ? 'Dark' : 'Light'}
              </button>
            </div>
          </div>
        </div>

        {/* Saved Addresses */}
        <div className="lg:col-span-6 rounded-2xl border border-border bg-card p-6 space-y-4 h-fit">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-bold text-base">
              <MapPin className="w-4 h-4 text-primary" />
              <h2>{t('deliveryAddress')}</h2>
            </div>
            <button
              type="button"
              onClick={() => setShowAddrForm((v) => !v)}
              className="h-8 px-3 rounded-lg bg-primary/15 text-primary text-xs font-semibold inline-flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'নতুন ঠিকানা' : 'Add Address'}</span>
            </button>
          </div>

          {showAddrForm && (
            <form
              onSubmit={handleAddAddress}
              className="p-4 rounded-xl bg-secondary/50 border border-border space-y-3"
            >
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Label (Home/Office)"
                  value={addrForm.label}
                  onChange={(e) => setAddrForm({ ...addrForm, label: e.target.value })}
                  className={inputClass}
                />
                <select
                  value={addrForm.district}
                  onChange={(e) => setAddrForm({ ...addrForm, district: e.target.value })}
                  className={inputClass}
                >
                  {BANGLADESH_DISTRICTS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
              <input
                type="text"
                required
                placeholder={t('streetAddress')}
                value={addrForm.address}
                onChange={(e) => setAddrForm({ ...addrForm, address: e.target.value })}
                className={inputClass}
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddrForm(false)}
                  className="h-8 px-3 rounded-lg border border-border text-xs"
                >
                  {t('cancel')}
                </button>
                <button
                  type="submit"
                  className="h-8 px-4 rounded-lg bg-primary text-primary-foreground text-xs font-semibold"
                >
                  {t('save')}
                </button>
              </div>
            </form>
          )}

          <div className="space-y-3">
            {profile.addresses.map((addr) => (
              <div
                key={addr.id}
                className="p-4 rounded-xl border border-border flex items-start justify-between gap-3"
              >
                <div className="text-sm space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{addr.label}</span>
                    {addr.is_default && (
                      <span className="text-[11px] font-semibold text-primary">Default</span>
                    )}
                  </div>
                  <p className="text-muted-foreground">
                    {addr.address}, {addr.district}
                  </p>
                  <p className="text-xs text-muted-foreground tabular-nums">{addr.phone}</p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {!addr.is_default && (
                    <button
                      type="button"
                      onClick={() => setDefaultAddress(addr.id)}
                      className="text-xs text-primary hover:underline px-2 py-1"
                    >
                      Set default
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => removeAddress(addr.id)}
                    className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive"
                    aria-label={t('delete')}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
