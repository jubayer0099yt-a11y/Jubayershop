import { CATALOG_IMAGES } from '../assets/catalogImages';
import { Category, Coupon, Order, Product, Review } from '../types';

const RTDB_BASE = 'https://ni-vai-default-rtdb.firebaseio.com';
const CACHE_PREFIX = 'kb_store_v1_';

export const BANGLADESH_DISTRICTS = [
  'Dhaka',
  'Chattogram',
  'Sylhet',
  'Rajshahi',
  'Khulna',
  'Barishal',
  'Rangpur',
  'Mymensingh',
  'Cumilla',
  'Gazipur',
  'Narayanganj',
  "Cox's Bazar",
];

export const SEED_CATEGORIES: Category[] = [
  {
    id: 'cat-electronics',
    name: 'Electronics & Tech',
    name_bn: 'ইলেকট্রনিক্স ও টেক',
    slug: 'electronics',
    icon: 'Watch',
    image: CATALOG_IMAGES.smartwatch,
    sort_order: 1,
    is_featured: true,
    is_popular: true,
  },
  {
    id: 'cat-audio',
    name: 'Audio & Acoustics',
    name_bn: 'অডিও ও ইয়ারবাডস',
    slug: 'audio',
    icon: 'Headphones',
    image: CATALOG_IMAGES.earbuds,
    sort_order: 2,
    is_featured: true,
    is_popular: true,
  },
  {
    id: 'cat-fashion',
    name: 'Heritage Fashion',
    name_bn: 'ঐতিহ্যবাহী ফ্যাশন',
    slug: 'fashion',
    icon: 'Shirt',
    image: CATALOG_IMAGES.panjabi,
    sort_order: 3,
    is_featured: true,
    is_popular: true,
  },
  {
    id: 'cat-home',
    name: 'Home & Lighting',
    name_bn: 'হোম ও লাইটিং',
    slug: 'home-living',
    icon: 'Lamp',
    image: CATALOG_IMAGES.brassLamp,
    sort_order: 4,
    is_featured: true,
    is_popular: true,
  },
  {
    id: 'cat-bags',
    name: 'Leather & Carry',
    name_bn: 'লেদার ও ব্যাগস',
    slug: 'leather-carry',
    icon: 'Briefcase',
    image: CATALOG_IMAGES.leatherBag,
    sort_order: 5,
    is_featured: true,
    is_popular: true,
  },
];

export const SEED_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Chronos Apex Gold Bezel Smartwatch',
    name_bn: 'ক্রোনোস অ্যাপেক্স গোল্ড বেজেল স্মার্টওয়াচ',
    brand: 'Chronos',
    category: 'electronics',
    price: 8950,
    regular_price: 11500,
    stock: 24,
    sku: 'KB-WT-101',
    rating: 4.9,
    reviews_count: 68,
    image: CATALOG_IMAGES.smartwatch,
    images: [CATALOG_IMAGES.smartwatch, CATALOG_IMAGES.heroBanner],
    description:
      'AMOLED always-on sapphire glass display framed in brushed 18k gold PVD stainless steel with 14-day battery autonomy and 5ATM water resistance.',
    description_bn:
      'অ্যামোলেড স্যাফায়ার গ্লাস ডিসপ্লে এবং ব্রাশড গোল্ড স্টেইনলেস স্টিল ফ্রেম সমৃদ্ধ প্রিমিয়াম স্মার্টওয়াচ। একবার চার্জে ১৪ দিন পর্যন্ত ব্যাটারি ব্যাকআপ এবং ৫ এটিএম ওয়াটার রেজিস্ট্যান্স।',
    features: [
      '1.43" LTPO AMOLED Display (1000 nits)',
      '14-Day Battery Life + Fast Magnetic Charge',
      'Dual-Band GPS & 24/7 SpO2 Heart Rate Monitoring',
      '5ATM Water Resistance',
    ],
    specifications: {
      Display: '1.43" AMOLED 466x466',
      Case: 'Brushed Gold Steel & Titanium Alloy',
      Battery: '480mAh (Up to 14 Days)',
      Warranty: '1 Year Official Warranty',
    },
    sizes: ['42mm', '46mm'],
    colors: ['Gold / Olive', 'Obsidian Black'],
    tags: ['smartwatch', 'gold', 'wearable', 'flagship'],
    delivery_info: 'Same-day Dhaka delivery · 2-3 days nationwide',
    return_policy: '7-day easy replacement guarantee',
    warranty: '1 Year Brand Warranty',
    is_featured: true,
    is_flash_sale: true,
    is_best_seller: true,
    created_date: '2026-11-10T10:00:00.000Z',
  },
  {
    id: 'prod-2',
    name: 'Obsidian Studio ANC Wireless Earbuds',
    name_bn: 'অবসিডিয়ান স্টুডিও এএনসি ওয়্যারলেস ইয়ারবাডস',
    brand: 'Aurora Acoustics',
    category: 'audio',
    price: 4490,
    regular_price: 5800,
    stock: 36,
    sku: 'KB-AU-204',
    rating: 4.8,
    reviews_count: 112,
    image: CATALOG_IMAGES.earbuds,
    images: [CATALOG_IMAGES.earbuds, CATALOG_IMAGES.heroBanner],
    description:
      'Hybrid 45dB active noise cancellation with custom 11mm beryllium drivers, champagne metallic trim, and 38 hours total listening time.',
    description_bn:
      '৪৫ ডিবি হাইব্রিড নয়েজ ক্যান্সেলেশন এবং ১১ মিমি ডায়নামিক ড্রাইভার সহ স্টুডিও-গ্রেড ওয়্যারলেস ইয়ারবাডস। মোট ৩৮ ঘণ্টা প্লেব্যাক সুবিধা।',
    features: [
      '45dB Hybrid Active Noise Cancellation',
      'Bluetooth 5.3 Multipoint Pairing',
      '38-Hour Total Playback with USB-C Fast Charge',
      'IPX5 Sweat & Splash Resistant',
    ],
    specifications: {
      Driver: '11mm Dynamic Acoustic Driver',
      Codec: 'LDAC / AAC / SBC',
      Connectivity: 'Bluetooth 5.3',
      Weight: '48g with Charging Case',
    },
    colors: ['Obsidian Gold', 'Matte Slate'],
    tags: ['earbuds', 'anc', 'audio', 'wireless'],
    delivery_info: 'Free delivery inside Dhaka on orders over ৳1,000',
    return_policy: '7-day instant replacement',
    warranty: '6 Months Replacement Warranty',
    is_featured: true,
    is_new_arrival: true,
    is_best_seller: true,
    created_date: '2026-11-12T10:00:00.000Z',
  },
  {
    id: 'prod-3',
    name: 'Sonargaon Hand-Embroidered Organic Panjabi',
    name_bn: 'সোনারগাঁও হ্যান্ড-এমব্রয়ডারি অর্গানিক পাঞ্জাবি',
    brand: 'Aarong Atelier',
    category: 'fashion',
    price: 2850,
    regular_price: 3400,
    stock: 18,
    sku: 'KB-FA-309',
    rating: 4.9,
    reviews_count: 94,
    image: CATALOG_IMAGES.panjabi,
    images: [CATALOG_IMAGES.panjabi],
    description:
      'Woven from 100% breathable combed Egyptian-grade cotton with tonal champagne gold-thread collar detailing and solid antique brass buttons.',
    description_bn:
      '১০০% প্রিমিয়াম কোম্বড কটন দিয়ে তৈরি, কলার ও প্লেটে নিখুঁত সোনালী সুতার এমব্রয়ডারি এবং অ্যান্টিক ব্রাস বোতাম সহ আরামদায়ক পাঞ্জাবি।',
    features: [
      '100% Breathable Long-Staple Combed Cotton',
      'Artisanal Geometric Collar Embroidery',
      'Custom Brushed Brass Buttons',
      'Pre-shrunk & Colorfast Tailored Fit',
    ],
    specifications: {
      Fabric: '100% Combed Organic Cotton',
      Fit: 'Modern Tailored Regular Fit',
      Care: 'Gentle Cold Wash',
      Origin: 'Crafted in Bangladesh',
    },
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['Ivory Cream', 'Sandstone'],
    tags: ['panjabi', 'menswear', 'cotton', 'eid'],
    delivery_info: 'Ready to ship within 24 hours',
    return_policy: '7-day size exchange guarantee',
    warranty: 'Quality Assured Stitch',
    is_featured: true,
    is_new_arrival: true,
    created_date: '2026-11-15T10:00:00.000Z',
  },
  {
    id: 'prod-4',
    name: 'Atelier Brushed Brass Dome Table Lamp',
    name_bn: 'অ্যাটেলিয়ার ব্রাশড ব্রাস ডোম টেবিল ল্যাম্প',
    brand: 'Noir Living',
    category: 'home-living',
    price: 5200,
    regular_price: 6500,
    stock: 14,
    sku: 'KB-HM-412',
    rating: 4.7,
    reviews_count: 41,
    image: CATALOG_IMAGES.brassLamp,
    images: [CATALOG_IMAGES.brassLamp, CATALOG_IMAGES.heroBanner],
    description:
      'Sculptural spun-brass dome table luminaire with 3-stage touch dimmer, warm 2700K glare-free architectural diffusion, and braided fabric cord.',
    description_bn:
      'মসৃণ ব্রাশড ব্রাস ফিনিশ এবং ৩-ধাপের টাচ ডিমার যুক্ত আধুনিক টেবিল ল্যাম্প। পড়ার টেবিল বা বেডরুমের জন্য উষ্ণ ২৭০০কে আলো।',
    features: [
      'Solid Brushed Brass Spun Dome Shade',
      '3-Level Touch Dimming Control',
      'Warm 2700K LED Included (E27)',
      'Weighted Anti-Slip Architectural Base',
    ],
    specifications: {
      Height: '42 cm',
      ShadeDiameter: '26 cm',
      LightSource: 'Warm LED 2700K Included',
      Cable: '1.8m Braided Linen Cord',
    },
    colors: ['Brushed Brass'],
    tags: ['lamp', 'brass', 'decor', 'interior'],
    delivery_info: 'Protective double-boxed courier nationwide',
    return_policy: '7-day transit-damage replacement',
    warranty: '1 Year Electrical Warranty',
    is_featured: true,
    is_flash_sale: true,
    created_date: '2026-11-14T10:00:00.000Z',
  },
  {
    id: 'prod-5',
    name: 'Hazaribagh Full-Grain Leather Messenger Bag',
    name_bn: 'হাজারীবাগ ফুল-গ্রেইন লেদার মেসেঞ্জার ব্যাগ',
    brand: 'Bengal Hide Co.',
    category: 'leather-carry',
    price: 6400,
    regular_price: 7900,
    stock: 9,
    sku: 'KB-BG-508',
    rating: 4.9,
    reviews_count: 57,
    image: CATALOG_IMAGES.leatherBag,
    images: [CATALOG_IMAGES.leatherBag, CATALOG_IMAGES.heroBanner],
    description:
      'Hand-stitched cognac full-grain vegetable-tanned leather satchel featuring padded 14" laptop compartment and solid cast brass buckles.',
    description_bn:
      'খাঁটি ফুল-গ্রেইন লেদার ও সলিড ব্রাস বাকল দিয়ে হাতে তৈরি কগন্যাক ট্যান মেসেঞ্জার ব্যাগ। ১৪ ইঞ্চি ল্যাপটপ কম্পার্টমেন্ট সহ।',
    features: [
      '100% Full-Grain Vegetable-Tanned Cowhide',
      'Padded 14-Inch Laptop Sleeve',
      'Solid Cast Antique Brass Hardware',
      'Detachable Padded Shoulder Strap',
    ],
    specifications: {
      Material: 'Full-Grain Natural Leather',
      Dimensions: '36 x 28 x 11 cm',
      Capacity: 'Fits up to 14" Laptop',
      Lining: 'Heavy Canvas Twill',
    },
    colors: ['Cognac Tan', 'Espresso Brown'],
    tags: ['leather', 'bag', 'messenger', 'laptop'],
    delivery_info: 'Free nationwide insured shipping',
    return_policy: '7-day unused return guarantee',
    warranty: '2 Year Hardware & Stitch Warranty',
    is_featured: true,
    is_best_seller: true,
    created_date: '2026-11-16T10:00:00.000Z',
  },
  {
    id: 'prod-6',
    name: 'Chronos Dual-Time Heritage Edition Watch',
    name_bn: 'ক্রোনোস ডুয়াল-টাইম হেরিটেজ এডিশন ঘড়ি',
    brand: 'Chronos',
    category: 'electronics',
    price: 7450,
    regular_price: 9200,
    stock: 4,
    sku: 'KB-WT-109',
    rating: 4.8,
    reviews_count: 33,
    image: CATALOG_IMAGES.smartwatch,
    images: [CATALOG_IMAGES.smartwatch],
    description:
      'Limited edition gold-trimmed smart chronograph built for Dhaka business travelers with dual timezone complication and ECG telemetry.',
    description_bn:
      'লিমিটেড এডিশন গোল্ড-ট্রিম স্মার্ট ক্রোনোগ্রাফ, ডুয়াল টাইমজোন এবং ফিটনেস ট্র্যাকিং সুবিধা সহ।',
    features: [
      'Dual Timezone Watchface Engine',
      'Sapphire Crystal Front Glass',
      'Bluetooth Calling & Quick Replies',
    ],
    specifications: {
      Display: '1.43" AMOLED',
      Waterproof: 'IP68 & 5ATM',
      Warranty: '1 Year',
    },
    sizes: ['44mm'],
    colors: ['Gold / Charcoal'],
    tags: ['watch', 'limited', 'flash'],
    delivery_info: 'Express 24h shipping available in Dhaka',
    return_policy: '7-day replacement guarantee',
    warranty: '1 Year Official Warranty',
    is_featured: true,
    is_flash_sale: true,
    is_new_arrival: true,
    created_date: '2026-11-18T10:00:00.000Z',
  },
];

export const SEED_COUPONS: Coupon[] = [
  {
    id: 'coup-welcome50',
    code: 'WELCOME50',
    type: 'fixed',
    value: 200,
    min_order: 1000,
    description: '৳200 off on your first Kinetic Bazaar order above ৳1,000',
    active: true,
  },
  {
    id: 'coup-gold10',
    code: 'GOLD10',
    type: 'percentage',
    value: 10,
    min_order: 2000,
    max_discount: 800,
    description: '10% off up to ৳800 on orders above ৳2,000',
    active: true,
  },
  {
    id: 'coup-freeship',
    code: 'FREESHIP',
    type: 'free_delivery',
    value: 0,
    min_order: 500,
    description: 'Complimentary doorstep delivery anywhere in Bangladesh',
    active: true,
  },
];

export const SEED_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    product_id: 'prod-1',
    author: 'Nafis Rahman',
    rating: 5,
    comment: 'Build quality feels truly flagship. The brushed gold bezel looks sharp with formal attire and battery easily crossed 12 days.',
    verified_purchase: true,
    helpful_count: 14,
    created_date: '2026-11-11T09:30:00.000Z',
  },
  {
    id: 'rev-2',
    product_id: 'prod-2',
    author: 'Farhana Yasmin',
    rating: 5,
    comment: 'ANC blocks Dhaka traffic noise effortlessly during my daily commute. Call clarity is crisp too.',
    verified_purchase: true,
    helpful_count: 9,
    created_date: '2026-11-13T14:15:00.000Z',
  },
  {
    id: 'rev-3',
    product_id: 'prod-3',
    author: 'Mahmudul Hasan',
    rating: 5,
    comment: 'Very breathable cotton fabric and clean collar embroidery without looking loud. Delivered to Banani same evening.',
    verified_purchase: true,
    helpful_count: 7,
    created_date: '2026-11-16T11:20:00.000Z',
  },
];

export const SEED_ORDERS: Order[] = [
  {
    id: 'ord-sample-101',
    tracking_id: 'KB84729104',
    customer_name: 'Tariqul Islam',
    customer_phone: '01711-000000',
    customer_email: 'tariqul@kineticbazaar.bd',
    address: 'House 24, Road 11, Banani',
    district: 'Dhaka',
    upazila: 'Banani',
    area: 'Block E',
    postal_code: '1213',
    delivery_method: 'home',
    payment_method: 'bkash',
    transaction_id: 'TRX9K42M8P',
    payment_status: 'paid',
    status: 'shipped',
    items: [
      {
        product_id: 'prod-2',
        name: 'Obsidian Studio ANC Wireless Earbuds',
        name_bn: 'অবসিডিয়ান স্টুডিও এএনসি ওয়্যারলেস ইয়ারবাডস',
        price: 4490,
        quantity: 1,
        image: CATALOG_IMAGES.earbuds,
        color: 'Obsidian Gold',
      },
    ],
    subtotal: 4490,
    delivery_charge: 0,
    discount: 200,
    coupon_code: 'WELCOME50',
    total: 4290,
    estimated_delivery: '2026-11-30',
    created_date: '2026-11-26T14:30:00.000Z',
  },
];

type EntityName = 'products' | 'categories' | 'orders' | 'coupons' | 'reviews';

const SEEDS: Record<EntityName, unknown[]> = {
  products: SEED_PRODUCTS,
  categories: SEED_CATEGORIES,
  orders: SEED_ORDERS,
  coupons: SEED_COUPONS,
  reviews: SEED_REVIEWS,
};

function readCache<T>(entity: EntityName): T[] {
  try {
    const raw = localStorage.getItem(`${CACHE_PREFIX}${entity}`);
    if (raw) {
      const parsed = JSON.parse(raw) as T[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // fallback to seed
  }
  const initial = [...(SEEDS[entity] as T[])];
  writeCache(entity, initial);
  return initial;
}

function writeCache<T>(entity: EntityName, data: T[]): void {
  try {
    localStorage.setItem(`${CACHE_PREFIX}${entity}`, JSON.stringify(data));
  } catch {
    // ignore quota issues
  }
}

function sortRecords<T extends Record<string, any>>(items: T[], sort?: string): T[] {
  if (!sort) return items;
  const desc = sort.startsWith('-');
  const key = desc ? sort.slice(1) : sort;
  return [...items].sort((a, b) => {
    const av = a[key];
    const bv = b[key];
    if (av == null && bv == null) return 0;
    if (av == null) return 1;
    if (bv == null) return -1;
    if (typeof av === 'string' && typeof bv === 'string') {
      return desc ? bv.localeCompare(av) : av.localeCompare(bv);
    }
    return desc ? Number(bv) - Number(av) : Number(av) - Number(bv);
  });
}

async function fetchRemote<T extends { id: string }>(entity: EntityName): Promise<T[] | null> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2200);
    const res = await fetch(`${RTDB_BASE}/${entity}.json`, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) return null;
    const json = (await res.json()) as Record<string, Omit<T, 'id'>> | null;
    if (!json || typeof json !== 'object') return null;
    const rows = Object.entries(json).map(([id, val]) => ({ id, ...val } as T));
    return rows.length > 0 ? rows : null;
  } catch {
    return null;
  }
}

async function pushRemoteCreate<T extends { id: string }>(entity: EntityName, item: T): Promise<void> {
  try {
    const { id, ...rest } = item;
    await fetch(`${RTDB_BASE}/${entity}/${encodeURIComponent(id)}.json`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(rest),
    });
  } catch {
    // offline cache remains authoritative
  }
}

async function pushRemotePatch<T>(entity: EntityName, id: string, patch: Partial<T>): Promise<void> {
  try {
    await fetch(`${RTDB_BASE}/${entity}/${encodeURIComponent(id)}.json`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patch),
    });
  } catch {
    // ignore remote errors
  }
}

async function pushRemoteDelete(entity: EntityName, id: string): Promise<void> {
  try {
    await fetch(`${RTDB_BASE}/${entity}/${encodeURIComponent(id)}.json`, {
      method: 'DELETE',
    });
  } catch {
    // ignore remote errors
  }
}

function createCollectionClient<T extends { id: string }>(entity: EntityName) {
  const listeners = new Set<(rows: T[]) => void>();
  let syncedOnce = false;

  const notify = (rows: T[]) => {
    listeners.forEach((cb) => cb(rows));
  };

  const list = async (sort?: string, limit?: number): Promise<T[]> => {
    let rows = readCache<T>(entity);
    if (!syncedOnce) {
      syncedOnce = true;
      const remote = await fetchRemote<T>(entity);
      if (remote && remote.length > 0) {
        // Only adopt remote items that do not replace empty local state with broken records
        rows = remote;
        writeCache(entity, rows);
      }
    }
    let result = sortRecords(rows, sort);
    if (limit && limit > 0) result = result.slice(0, limit);
    return result;
  };

  const get = async (id: string): Promise<T | null> => {
    const rows = await list();
    return rows.find((r) => r.id === id) || null;
  };

  const filter = async (
    query: Partial<T>,
    sort?: string,
    limit?: number,
  ): Promise<T[]> => {
    const rows = await list(sort);
    const filtered = rows.filter((row) =>
      Object.entries(query).every(([k, v]) => (row as Record<string, unknown>)[k] === v),
    );
    return limit && limit > 0 ? filtered.slice(0, limit) : filtered;
  };

  const create = async (payload: Omit<T, 'id'>): Promise<T> => {
    const now = new Date().toISOString();
    const id = `${entity.slice(0, 4)}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const record = {
      id,
      ...payload,
      created_date: (payload as Record<string, unknown>).created_date || now,
      updated_date: now,
    } as unknown as T;
    const next = [record, ...readCache<T>(entity)];
    writeCache(entity, next);
    notify(next);
    void pushRemoteCreate(entity, record);
    return record;
  };

  const update = async (id: string, patch: Partial<T>): Promise<T | null> => {
    const now = new Date().toISOString();
    const current = readCache<T>(entity);
    let updated: T | null = null;
    const next = current.map((row) => {
      if (row.id !== id) return row;
      updated = { ...row, ...patch, updated_date: now };
      return updated;
    });
    if (updated) {
      writeCache(entity, next);
      notify(next);
      void pushRemotePatch(entity, id, { ...patch, updated_date: now } as Partial<T>);
    }
    return updated;
  };

  const remove = async (id: string): Promise<void> => {
    const next = readCache<T>(entity).filter((row) => row.id !== id);
    writeCache(entity, next);
    notify(next);
    void pushRemoteDelete(entity, id);
  };

  const subscribe = (
    cb: (rows: T[]) => void,
    sort?: string,
    limit?: number,
  ): (() => void) => {
    const emit = (rows: T[]) => {
      let result = sortRecords(rows, sort);
      if (limit && limit > 0) result = result.slice(0, limit);
      cb(result);
    };
    listeners.add(emit);
    void list(sort, limit).then((rows) => cb(rows));
    return () => {
      listeners.delete(emit);
    };
  };

  return { list, get, filter, create, update, delete: remove, subscribe };
}

export const store = {
  entities: {
    Product: createCollectionClient<Product>('products'),
    Category: createCollectionClient<Category>('categories'),
    Order: createCollectionClient<Order>('orders'),
    Coupon: createCollectionClient<Coupon>('coupons'),
    Review: createCollectionClient<Review>('reviews'),
  },
  resetSampleCatalog: () => {
    writeCache('products', SEED_PRODUCTS);
    writeCache('categories', SEED_CATEGORIES);
    writeCache('coupons', SEED_COUPONS);
    writeCache('reviews', SEED_REVIEWS);
  },
};
