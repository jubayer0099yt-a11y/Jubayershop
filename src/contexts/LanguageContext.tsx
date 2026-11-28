import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { Language } from '../types';

const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toBengaliDigits(input: number | string): string {
  return String(input).replace(/\d/g, (d) => BENGALI_DIGITS[Number(d)] ?? d);
}

const DICTIONARY = {
  en: {
    brandName: 'Kinetic Bazaar',
    tagline: 'Curated Modern Marketplace',
    home: 'Home',
    browse: 'Browse',
    categories: 'Categories',
    flashSale: 'Flash Sale',
    dealsOfDay: 'Deals of the Day',
    featuredProducts: 'Featured Collection',
    newArrivals: 'New Arrivals',
    bestSellers: 'Best Sellers',
    searchPlaceholder: 'Search watches, audio, panjabi, brass lamps...',
    cart: 'Cart',
    wishlist: 'Wishlist',
    orders: 'Orders',
    account: 'Account',
    adminPanel: 'Admin Panel',
    viewAll: 'View All',
    shopNow: 'Shop Collection',
    exploreDeals: 'Explore Offers',
    addToCart: 'Add to Cart',
    buyNow: 'Buy Now',
    addedToCart: 'Added to Cart',
    outOfStock: 'Out of Stock',
    inStock: 'In Stock',
    onlyLeft: 'Only {n} left',
    reviews: 'Reviews',
    description: 'Description',
    specifications: 'Specifications',
    relatedProducts: 'You May Also Like',
    subtotal: 'Subtotal',
    deliveryCharge: 'Delivery Charge',
    discount: 'Discount',
    total: 'Total',
    checkout: 'Checkout',
    placeOrder: 'Confirm Order',
    customerInfo: 'Customer Info',
    deliveryAddress: 'Delivery Address',
    paymentMethod: 'Payment Method',
    fullName: 'Full Name',
    phoneNumber: 'Phone Number',
    emailAddress: 'Email Address',
    streetAddress: 'Street / House / Road',
    district: 'District',
    upazila: 'Upazila / Thana',
    area: 'Area / Sector',
    postalCode: 'Postal Code',
    cashOnDelivery: 'Cash on Delivery',
    cardPayment: 'Credit / Debit Card',
    applyCoupon: 'Apply',
    couponCode: 'Coupon Code',
    orderSummary: 'Order Summary',
    myOrders: 'My Orders',
    orderHistory: 'Order History',
    orderDetails: 'Order Details',
    orderStatus: 'Order Status',
    trackOrder: 'Track Order',
    downloadInvoice: 'Download Invoice',
    reorder: 'Reorder',
    cancelOrder: 'Cancel Order',
    returnProduct: 'Return Product',
    pending: 'Pending',
    confirmed: 'Confirmed',
    processing: 'Processing',
    shipped: 'Shipped',
    outForDelivery: 'Out for Delivery',
    delivered: 'Delivered',
    cancelled: 'Cancelled',
    returned: 'Returned',
    profile: 'Profile',
    settings: 'Settings',
    language: 'Language',
    currency: 'Currency',
    darkMode: 'Dark Mode',
    logout: 'Sign Out',
    login: 'Sign In',
    signUp: 'Create Profile',
    free: 'Free',
    off: 'OFF',
    new: 'NEW',
    sale: 'SALE',
    hot: 'HOT',
    footerAbout: 'About Kinetic Bazaar',
    footerHelp: 'Help & Support',
    footerPolicy: 'Policies',
    contactUs: 'Contact Us',
    faq: 'FAQ',
    termsConditions: 'Terms & Conditions',
    privacyPolicy: 'Privacy Policy',
    returnPolicy: 'Return Policy',
    refundPolicy: 'Refund Policy',
    securePayment: 'Secure Payment',
    authenticProducts: '100% Authentic',
    fastDelivery: 'Fast Delivery',
    easyReturns: 'Easy Returns',
    noResults: 'No products found',
    filterBy: 'Filter By',
    sortBy: 'Sort By',
    priceRange: 'Price Range',
    priceLowHigh: 'Price: Low to High',
    priceHighLow: 'Price: High to Low',
    newest: 'Newest First',
    popularity: 'Most Popular',
    ratingFilter: 'Rating',
    availability: 'Availability',
    clearFilters: 'Clear Filters',
    emptyCart: 'Your bag is empty',
    emptyWishlist: 'Your wishlist is empty',
    continueShopping: 'Continue Shopping',
    moveToCart: 'Move to Bag',
    remove: 'Remove',
    save: 'Save',
    edit: 'Edit',
    delete: 'Delete',
    cancel: 'Cancel',
    confirm: 'Confirm',
    saveForLater: 'Save for Later',
    proceedCheckout: 'Proceed to Checkout',
    orderPlacedSuccessfully: 'Order Confirmed!',
    trackingId: 'Tracking ID',
    estimatedDelivery: 'Estimated Delivery',
    paymentStatus: 'Payment Status',
    paid: 'Paid',
    unpaid: 'Unpaid',
    pendingPayment: 'Pending Verification',
    sku: 'SKU',
    shareProduct: 'Share Product',
    copyLink: 'Copy Link',
    writeReview: 'Write a Review',
    verifiedPurchase: 'Verified Purchase',
    helpful: 'Helpful',
    selectSize: 'Select Size',
    selectColor: 'Select Color',
    expressDelivery: 'Express Delivery',
    standardDelivery: 'Standard Delivery',
    homeDelivery: 'Home Delivery',
    freeDelivery: 'Free Delivery',
    seller: 'Seller',
    soldBy: 'Sold by Kinetic Bazaar',
    youSaved: 'You saved',
    itemsInCart: 'items in bag',
  },
  bn: {
    brandName: 'কাইনেটিক বাজার',
    tagline: 'আধুনিক কিউরেটেড মার্কেটপ্লেস',
    home: 'হোম',
    browse: 'সব পণ্য',
    categories: 'ক্যাটাগরি',
    flashSale: 'ফ্ল্যাশ সেল',
    dealsOfDay: 'দিনের সেরা ডিল',
    featuredProducts: 'নির্বাচিত কালেকশন',
    newArrivals: 'নতুন আগমন',
    bestSellers: 'সেরা বিক্রিত',
    searchPlaceholder: 'ঘড়ি, ইয়ারবাড, পাঞ্জাবি বা হোম ল্যাম্প খুঁজুন...',
    cart: 'কার্ট',
    wishlist: 'উইশলিস্ট',
    orders: 'অর্ডার',
    account: 'অ্যাকাউন্ট',
    adminPanel: 'অ্যাডমিন প্যানেল',
    viewAll: 'সব দেখুন',
    shopNow: 'কালেকশন দেখুন',
    exploreDeals: 'অফার দেখুন',
    addToCart: 'কার্টে যোগ করুন',
    buyNow: 'এখনই কিনুন',
    addedToCart: 'কার্টে যোগ হয়েছে',
    outOfStock: 'স্টক শেষ',
    inStock: 'স্টকে আছে',
    onlyLeft: 'মাত্র {n}টি বাকি',
    reviews: 'রিভিউ',
    description: 'বিবরণ',
    specifications: 'বৈশিষ্ট্য',
    relatedProducts: 'আরও পছন্দ হতে পারে',
    subtotal: 'মোট মূল্য',
    deliveryCharge: 'ডেলিভারি চার্জ',
    discount: 'ছাড়',
    total: 'সর্বমোট',
    checkout: 'চেকআউট',
    placeOrder: 'অর্ডার নিশ্চিত করুন',
    customerInfo: 'গ্রাহকের তথ্য',
    deliveryAddress: 'ডেলিভারি ঠিকানা',
    paymentMethod: 'পেমেন্ট পদ্ধতি',
    fullName: 'পূর্ণ নাম',
    phoneNumber: 'মোবাইল নম্বর',
    emailAddress: 'ইমেইল ঠিকানা',
    streetAddress: 'বাসা / রোড / ঠিকানা',
    district: 'জেলা',
    upazila: 'উপজেলা / থানা',
    area: 'এলাকা / সেক্টর',
    postalCode: 'পোস্টাল কোড',
    cashOnDelivery: 'ক্যাশ অন ডেলিভারি',
    cardPayment: 'ক্রেডিট / ডেবিট কার্ড',
    applyCoupon: 'প্রয়োগ করুন',
    couponCode: 'কুপন কোড',
    orderSummary: 'অর্ডার সারাংশ',
    myOrders: 'আমার অর্ডার',
    orderHistory: 'অর্ডার ইতিহাস',
    orderDetails: 'অর্ডার বিস্তারিত',
    orderStatus: 'অর্ডার স্ট্যাটাস',
    trackOrder: 'অর্ডার ট্র্যাক করুন',
    downloadInvoice: 'ইনভয়েস ডাউনলোড',
    reorder: 'পুনরায় অর্ডার',
    cancelOrder: 'অর্ডার বাতিল',
    returnProduct: 'পণ্য ফেরত',
    pending: 'অপেক্ষমাণ',
    confirmed: 'নিশ্চিত',
    processing: 'প্রসেসিং',
    shipped: 'প্রেরিত',
    outForDelivery: 'ডেলিভারির পথে',
    delivered: 'ডেলিভার হয়েছে',
    cancelled: 'বাতিল',
    returned: 'ফেরত',
    profile: 'প্রোফাইল',
    settings: 'সেটিংস',
    language: 'ভাষা',
    currency: 'কারেন্সি',
    darkMode: 'ডার্ক মোড',
    logout: 'লগআউট',
    login: 'লগইন',
    signUp: 'সাইন আপ',
    free: 'ফ্রি',
    off: 'ছাড়',
    new: 'নতুন',
    sale: 'সেল',
    hot: 'হট',
    footerAbout: 'কাইনেটিক বাজার সম্পর্কে',
    footerHelp: 'সাহায্য ও সাপোর্ট',
    footerPolicy: 'নীতিমালা',
    contactUs: 'যোগাযোগ করুন',
    faq: 'প্রশ্নোত্তর',
    termsConditions: 'শর্তাবলী',
    privacyPolicy: 'গোপনীয়তা নীতি',
    returnPolicy: 'রিটার্ন নীতি',
    refundPolicy: 'রিফান্ড নীতি',
    securePayment: 'নিরাপদ পেমেন্ট',
    authenticProducts: '১০০% আসল পণ্য',
    fastDelivery: 'দ্রুত ডেলিভারি',
    easyReturns: 'সহজ রিটার্ন',
    noResults: 'কোনো পণ্য পাওয়া যায়নি',
    filterBy: 'ফিল্টার',
    sortBy: 'সর্ট করুন',
    priceRange: 'দামের সীমা',
    priceLowHigh: 'দাম: কম থেকে বেশি',
    priceHighLow: 'দাম: বেশি থেকে কম',
    newest: 'নতুন প্রথম',
    popularity: 'সবচেয়ে জনপ্রিয়',
    ratingFilter: 'রেটিং',
    availability: 'প্রাপ্যতা',
    clearFilters: 'ফিল্টার মুছুন',
    emptyCart: 'আপনার কার্ট খালি',
    emptyWishlist: 'আপনার উইশলিস্ট খালি',
    continueShopping: 'কেনাকাটা চালিয়ে যান',
    moveToCart: 'কার্টে নিন',
    remove: 'মুছুন',
    save: 'সংরক্ষণ',
    edit: 'সম্পাদনা',
    delete: 'ডিলিট',
    cancel: 'বাতিল',
    confirm: 'নিশ্চিত',
    saveForLater: 'পরে সংরক্ষণ',
    proceedCheckout: 'চেকআউটে যান',
    orderPlacedSuccessfully: 'অর্ডার সফলভাবে সম্পন্ন হয়েছে!',
    trackingId: 'ট্র্যাকিং আইডি',
    estimatedDelivery: 'আনুমানিক ডেলিভারি',
    paymentStatus: 'পেমেন্ট স্ট্যাটাস',
    paid: 'পরিশোধিত',
    unpaid: 'অপরিশোধিত',
    pendingPayment: 'যাচাইয়ের অপেক্ষায়',
    sku: 'স্কু',
    shareProduct: 'পণ্য শেয়ার',
    copyLink: 'লিংক কপি',
    writeReview: 'রিভিউ লিখুন',
    verifiedPurchase: 'যাচাইকৃত ক্রয়',
    helpful: 'সহায়ক',
    selectSize: 'সাইজ নির্বাচন',
    selectColor: 'কালার নির্বাচন',
    expressDelivery: 'এক্সপ্রেস ডেলিভারি',
    standardDelivery: 'স্ট্যান্ডার্ড ডেলিভারি',
    homeDelivery: 'হোম ডেলিভারি',
    freeDelivery: 'ফ্রি ডেলিভারি',
    seller: 'বিক্রেতা',
    soldBy: 'বিক্রেতা: কাইনেটিক বাজার',
    youSaved: 'আপনি সাশ্রয় করেছেন',
    itemsInCart: 'টি পণ্য কার্টে',
  },
} as const;

export type TranslationKey = keyof typeof DICTIONARY.en;

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (key: TranslationKey) => string;
  formatPrice: (amount: number) => string;
  formatNumber: (num: number | string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('kb_lang');
      return saved === 'bn' ? 'bn' : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('kb_lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const setLang = useCallback((next: Language) => setLangState(next), []);
  const toggleLang = useCallback(
    () => setLangState((prev) => (prev === 'en' ? 'bn' : 'en')),
    [],
  );

  const t = useCallback(
    (key: TranslationKey) => DICTIONARY[lang][key] ?? DICTIONARY.en[key],
    [lang],
  );

  const formatNumber = useCallback(
    (num: number | string) => (lang === 'bn' ? toBengaliDigits(num) : String(num)),
    [lang],
  );

  const formatPrice = useCallback(
    (amount: number) => {
      const rounded = Math.round(amount || 0);
      const formatted = rounded.toLocaleString('en-IN');
      return `৳${lang === 'bn' ? toBengaliDigits(formatted) : formatted}`;
    },
    [lang],
  );

  return (
    <LanguageContext.Provider
      value={{ lang, setLang, toggleLang, t, formatPrice, formatNumber }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
