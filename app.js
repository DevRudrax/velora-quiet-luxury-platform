/**
 * VELORA — Quiet Luxury E-Commerce Platform Engine
 * Full-fledged single page web application logic
 */

(function () {
  'use strict';

  // --- PRODUCTS DATASET ---
  const PRODUCTS = [
    {
      id: 'p1',
      name: 'Essential Heavyweight Tee',
      category: 'Tees',
      mainCategory: 'Clothing',
      price: 65,
      originalPrice: 75,
      rating: 4.8,
      reviewCount: 124,
      tag: 'New',
      colors: [
        { name: 'Onyx Black', hex: '#1A1C1C' },
        { name: 'Optic White', hex: '#F9F9F9' },
        { name: 'Sand', hex: '#C2B2A3' }
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      mainImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbp_KtlS-vTjederhYxUdVmIMezbfeFv0oCrhEnp065XPI-bY0eFXlRbQFW9xuPlq3lEzAn7iZcDRvZ7vyyfT2GKXidUyjNOzY2sNEXdk3aR3TVhevqejDvLbSCZf9Bb6VV3iqEfhIC3vddy9f67OnwB0C56omYgOX5FYxCqNLbhpGKieaGaujHqdkdy0cuK0t97KCNx94lA-v0Fph-W400TAbnqpAgkwhUKSeAPxC3D3_HakX2PFw',
      images: [
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAfBHvSmF2iIz-tC6_BHdX5Nk2ETuKi-WRe79ZMdxHWB_-gX42yvgns7OAC_-I7JmTPYfeCJduMlkfJ7GcKpSwrt1syatU3BvMi0G4_tAKpIzjYAqZMXCtgfBrB228dpbsKd-eUIUmUKUDx9Ukszy3pz8nvuQP3-dgPwq7kXDmCvxrXgz74HGzuZdnyUqNnbColbotX0z5HD1v2KJ67F5Q9uNdj728a60wvtotUNTIKG9d06-Iex79Q',
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAEmsXHCecNasjZW6IJFQgRkXf_izD3xDNHYP0vZNCyT1aHCRYzxltGMvd9hEhgEg-daJsc8nsBybjzngVsvWTvXv8PMHgf-4lItnm1SddvKLbjoMQDMoynM4C3kMNgKHRTOrztJHFaVsDLqIqE-X6YQ0A_IqJ9SEwm202isFkd52-5Yy8xKFmkZkT4aZyVrccFlxabuubb66EBVFn0UMly8PST1KQmQcmAHa2edF2E6tGbT3cu8r70',
        'https://lh3.googleusercontent.com/aida-public/AB6AXuA4hZW8xAiJFcxPM6tVh6BYi367nCf85eMRFxWdSAFt5bGfBCtrsRrPPmxbk5izKrbS_b9sZwNTTQYFc-j4Dk2q5g2Tvxv3woRoaGb-iQEStlP5DhHGeuTLOsOEat8YCJOd84bG2quc80pgBgdIV1M-bPQwuykG0svQsDOaWqu9ebeyEDOunMcngxUrMo4Fpx0ZbZJk0js3BTFRV2Xb_2hLet6neTotstwt4PL-U8EsGIsgVoY3D_ch'
      ],
      description: 'Crafted from 280 GSM long-staple organic cotton. Features a relaxed drop-shoulder silhouette that maintains structure after continuous wear and washing.',
      fit: 'Relaxed editorial fit. Fits true to size. For an extreme oversized look, order one size up.',
      fabric: '100% Organic Suprima Cotton. Machine wash cold inside out with like colors. Tumble dry low.',
      shipping: 'Complimentary express delivery on orders over $100. 30-day hassle-free returns.'
    },
    {
      id: 'p2',
      name: 'Loopback Studio Hoodie',
      category: 'Hoodies',
      mainCategory: 'Clothing',
      price: 120,
      originalPrice: 140,
      rating: 4.9,
      reviewCount: 88,
      tag: 'Best Seller',
      colors: [
        { name: 'Sage Green', hex: '#5A6D6D' },
        { name: 'Charcoal', hex: '#2F3131' },
        { name: 'Bone', hex: '#E2E2E2' }
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      mainImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA043Nxda7aseZWHMIKT5r0RCnqhdPDAT9oKLiqp4ZOH1qgZ_jbyexDIsyfKX98gck1Y4kXeOKwYFKAa7pkCUWDZ6Fi3ksYHXPZR8yNIIsStsA0S_dkken3MmWMauJrjWDZZPSjw2R7XsvoPlJBbZ4Vqg5MB-4Twpv9zyJCRX6PpG8-VU3A4SMVvG4gKUJO06Ak_PBnjIjiQlKVWPbsBNK7bZTk4a5ESaBfderO9Gu5w-Nj7hooOSYS',
      images: [
        'https://lh3.googleusercontent.com/aida-public/AB6AXuA043Nxda7aseZWHMIKT5r0RCnqhdPDAT9oKLiqp4ZOH1qgZ_jbyexDIsyfKX98gck1Y4kXeOKwYFKAa7pkCUWDZ6Fi3ksYHXPZR8yNIIsStsA0S_dkken3MmWMauJrjWDZZPSjw2R7XsvoPlJBbZ4Vqg5MB-4Twpv9zyJCRX6PpG8-VU3A4SMVvG4gKUJO06Ak_PBnjIjiQlKVWPbsBNK7bZTk4a5ESaBfderO9Gu5w-Nj7hooOSYS'
      ],
      description: '450 GSM French Terry loopback cotton hoodie. Features a hardware-less clean hood, dense double-ribbed hems, and side panel seam detailing.',
      fit: 'Boxy custom drape.',
      fabric: '100% Heavy French Terry Cotton.',
      shipping: 'Complimentary express shipping.'
    },
    {
      id: 'p3',
      name: 'Chunky Low-Top Sneaker',
      category: 'Sneakers',
      mainCategory: 'Footwear',
      price: 240,
      originalPrice: 280,
      rating: 4.7,
      reviewCount: 65,
      tag: 'New',
      colors: [
        { name: 'Off-White & Cream', hex: '#F3F3F3' },
        { name: 'Taupe Suede', hex: '#C2B2A3' }
      ],
      sizes: ['39', '40', '41', '42', '43', '44'],
      mainImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC1df5pi0Zre42wCk8OwkKf0KhsHn5tAKvyXLp5EOVyoI31z5It1n6rWZrhYlyCg_8suzDnG1jW7VmqoMA2Po_zRbWbbPPx5uejp_2xVjJy6QDuC2_lHSYYOyu1_LFTIZ2xnfoFyBgpBGp_qSEXbYXAU-EXSOh3COa-ChPbDfJ2stUdkjEefogLI5SyYZey2E7btDalY-TILwpNj41fF7tTiAwhEzmp6hH9PPva0tA7h7sdqfm_uj2I',
      images: [
        'https://lh3.googleusercontent.com/aida-public/AB6AXuC1df5pi0Zre42wCk8OwkKf0KhsHn5tAKvyXLp5EOVyoI31z5It1n6rWZrhYlyCg_8suzDnG1jW7VmqoMA2Po_zRbWbbPPx5uejp_2xVjJy6QDuC2_lHSYYOyu1_LFTIZ2xnfoFyBgpBGp_qSEXbYXAU-EXSOh3COa-ChPbDfJ2stUdkjEefogLI5SyYZey2E7btDalY-TILwpNj41fF7tTiAwhEzmp6hH9PPva0tA7h7sdqfm_uj2I'
      ],
      description: 'Architectural low-top sneaker constructed with panels of full-grain Italian calf leather and soft suede. Custom rubber outsole.',
      fit: 'EU Sizing. Standard width.',
      fabric: 'Calfskin Leather & Suede Upper, Rubber Sole.',
      shipping: 'Dispatched in signature dust bag.'
    },
    {
      id: 'p4',
      name: 'Structured Wool Overcoat',
      category: 'Coat',
      mainCategory: 'Clothing',
      price: 450,
      originalPrice: 520,
      rating: 5.0,
      reviewCount: 42,
      tag: 'Essential',
      colors: [
        { name: 'Charcoal Wool', hex: '#1A1C1C' },
        { name: 'Camel', hex: '#B69E87' }
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      mainImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAlK6nyBZKj0VJfScvQ_uiOWbaU6eAkLR-hTNjBygTvC5U7ZTw3k1c5wcW2W3BYB8pe4w3uVn5qk9lgYgKt75_20EUFkbdCuo2yNo2Qx-blXoeH_NE88FbgkyE30JCgPKu7QFdbITw1_6j2sSFDr1L84rBNMO492t9kNOT43vCtagED3ahuAUNKnIue65vzc0mwKBMBOz7z120Cz9WfRAmDIeahjrk7ifBm91YYwDuR9HjHYS6MNWt4',
      images: [
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAlK6nyBZKj0VJfScvQ_uiOWbaU6eAkLR-hTNjBygTvC5U7ZTw3k1c5wcW2W3BYB8pe4w3uVn5qk9lgYgKt75_20EUFkbdCuo2yNo2Qx-blXoeH_NE88FbgkyE30JCgPKu7QFdbITw1_6j2sSFDr1L84rBNMO492t9kNOT43vCtagED3ahuAUNKnIue65vzc0mwKBMBOz7z120Cz9WfRAmDIeahjrk7ifBm91YYwDuR9HjHYS6MNWt4'
      ],
      description: 'Double-breasted tailored coat rendered in 100% virgin wool. Precise lapel shaping with interior welt pockets and silk-blend lining.',
      fit: 'Tailored classic silhouette.',
      fabric: '100% Virgin Wool, Cupro Lining.',
      shipping: 'Includes wood hanger & garment suit bag.'
    },
    {
      id: 'p5',
      name: 'The Linen Overshirt',
      category: 'Tees',
      mainCategory: 'Clothing',
      price: 125,
      originalPrice: 150,
      rating: 4.6,
      reviewCount: 51,
      tag: 'Trending',
      colors: [
        { name: 'Charcoal Grey', hex: '#2F3131' },
        { name: 'Natural Sand', hex: '#E5E2E1' }
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      mainImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBEY5PrUxJFPKJOJOGbTDi0ZNlXnkFqRfeAyd_vTAoimvHlDzOOVuIQZw8MPVPAZua-dUTBczNUazecSb0EeR7K15f9aIUP8Ea9td8Ws0RhXiKimbPIIp2o5iQ7jNaPMTDW_SGw523L90dl0myu084EnMHm9Fpmxjvu8P6aW6m5sx4BQWeeS7psjfTMxnogD2gJPZo2xvCkkTe8Dm776Z4qcne2XAMbcaD4ome-VRfChfmY5O1W-4oR',
      images: [
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBEY5PrUxJFPKJOJOGbTDi0ZNlXnkFqRfeAyd_vTAoimvHlDzOOVuIQZw8MPVPAZua-dUTBczNUazecSb0EeR7K15f9aIUP8Ea9td8Ws0RhXiKimbPIIp2o5iQ7jNaPMTDW_SGw523L90dl0myu084EnMHm9Fpmxjvu8P6aW6m5sx4BQWeeS7psjfTMxnogD2gJPZo2xvCkkTe8Dm776Z4qcne2XAMbcaD4ome-VRfChfmY5O1W-4oR'
      ],
      description: 'Pre-washed European flax linen overshirt. Designed to be worn open as a light jacket or buttoned up as an editorial layer.',
      fit: 'Relaxed easy fit.',
      fabric: '100% Pure European Flax Linen.',
      shipping: 'Complimentary express shipping.'
    },
    {
      id: 'p6',
      name: 'Everyday Crossbody Bag',
      category: 'Bags',
      mainCategory: 'Accessories',
      price: 195,
      originalPrice: 225,
      rating: 4.9,
      reviewCount: 110,
      tag: 'Best Seller',
      colors: [
        { name: 'Soft Taupe', hex: '#B6A99B' },
        { name: 'Matte Black', hex: '#1A1C1C' }
      ],
      sizes: ['One Size'],
      mainImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAIGwMJSe0AjSrWGDDadtcdrUygxVRXrohXMGzlctu1glh8Iutg93xgDE0pS9PLEXpIC40qzgPyjo6GFASCz8rD0LGqR7dGYulfq6f1JegstDsYpoHJkVdh0s9lN7XWCc7C2vTInq5tgHgbT_redLVkZ1CzoSGoYl8VhC1gvWDEMWEF18HArDoepou1HX2ydIii0bqTQPs7m9zE-_TsFqsW3uktghOHNeguzkA5gonU9Sef-YSLNvAu',
      images: [
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAIGwMJSe0AjSrWGDDadtcdrUygxVRXrohXMGzlctu1glh8Iutg93xgDE0pS9PLEXpIC40qzgPyjo6GFASCz8rD0LGqR7dGYulfq6f1JegstDsYpoHJkVdh0s9lN7XWCc7C2vTInq5tgHgbT_redLVkZ1CzoSGoYl8VhC1gvWDEMWEF18HArDoepou1HX2ydIii0bqTQPs7m9zE-_TsFqsW3uktghOHNeguzkA5gonU9Sef-YSLNvAu'
      ],
      description: 'Sleek crossbody bag cut from tactile nappa leather. Features concealed magnetic closure and micro-suede lining.',
      fit: 'Strap length adjustable from 18" to 24".',
      fabric: '100% Nappa Leather.',
      shipping: 'Ships in protective cotton bag.'
    },
    {
      id: 'p7',
      name: 'Silk Slip Dress',
      category: 'Dresses',
      mainCategory: 'Clothing',
      price: 180,
      originalPrice: 210,
      rating: 4.8,
      reviewCount: 39,
      tag: 'New',
      colors: [
        { name: 'Onyx', hex: '#1A1C1C' },
        { name: 'Champagne', hex: '#F1E5D5' }
      ],
      sizes: ['XS', 'S', 'M', 'L'],
      mainImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-6_8vkxtM4myB-l8zztweUy_7_RrcBKAibsDIWUUF4LoK8tYN_GJhP-rJodFh2joPWS4g8woVYeSGCpbSa8Y58yGFINaW1-xUXC4gNknWVEKwbL2fZCjth8rZd8iSchTrLKbLY2fAb2I3XtEm0UUFQru6wE-1oYHpTniyeq-I3iBfeS-3qzSzhKhpvyye6ljWDxs4BXBeIJYZGFGGDW1dHd5Maar05e6VXeqIZXXspNm8QOSCUVC3',
      images: [
        'https://lh3.googleusercontent.com/aida-public/AB6AXuC-6_8vkxtM4myB-l8zztweUy_7_RrcBKAibsDIWUUF4LoK8tYN_GJhP-rJodFh2joPWS4g8woVYeSGCpbSa8Y58yGFINaW1-xUXC4gNknWVEKwbL2fZCjth8rZd8iSchTrLKbLY2fAb2I3XtEm0UUFQru6wE-1oYHpTniyeq-I3iBfeS-3qzSzhKhpvyye6ljWDxs4BXBeIJYZGFGGDW1dHd5Maar05e6VXeqIZXXspNm8QOSCUVC3'
      ],
      description: 'Pure 19mm Mulberry silk dress draped on the bias for an effortless hourglass fall. Fine adjustable silk straps.',
      fit: 'Fluid bias drape.',
      fabric: '100% Mulberry Silk.',
      shipping: 'Complimentary express shipping.'
    },
    {
      id: 'p8',
      name: 'Cashmere Blend Knit Sweater',
      category: 'Knitwear',
      mainCategory: 'Clothing',
      price: 220,
      originalPrice: 260,
      rating: 4.9,
      reviewCount: 78,
      tag: 'Essential',
      colors: [
        { name: 'Sage Green', hex: '#5A6D6D' },
        { name: 'Oatmeal Cream', hex: '#EAE5DB' }
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      mainImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCeWxF9Z9-m4WlOvjuNldRkhlJYoJ4Mw0jW7Lsankw2yOgSXwPL9OZ4d1kpbCdDJ-9kIusjn5JGaQomYOUegMh4YAjVuxLEE1PgNrQAfUuR4X0-WTmfB2VpIAKWSWOrkHyTKiQXNHrePpPX4gPpXwZ0fn1nP3BsUfSaQBQzOm3O_8OfK0fxf3aDLiWdGjxWnLZwjFCFpbitQzDAN-Ij72RshdMO0ituuhZLsydsaS3-Al5c9ZTXnouy',
      images: [
        'https://lh3.googleusercontent.com/aida-public/AB6AXuCeWxF9Z9-m4WlOvjuNldRkhlJYoJ4Mw0jW7Lsankw2yOgSXwPL9OZ4d1kpbCdDJ-9kIusjn5JGaQomYOUegMh4YAjVuxLEE1PgNrQAfUuR4X0-WTmfB2VpIAKWSWOrkHyTKiQXNHrePpPX4gPpXwZ0fn1nP3BsUfSaQBQzOm3O_8OfK0fxf3aDLiWdGjxWnLZwjFCFpbitQzDAN-Ij72RshdMO0ituuhZLsydsaS3-Al5c9ZTXnouy'
      ],
      description: 'Luxurious Mongolian cashmere blended with extrafine Merino wool. Soft tactile warmth without bulk.',
      fit: 'Classic crew neck fit.',
      fabric: '70% Mongolian Cashmere, 30% Fine Merino Wool.',
      shipping: 'Complimentary shipping.'
    }
  ];

  // --- STATE STORE ---
  const state = {
    cart: JSON.parse(localStorage.getItem('velora_cart')) || [
      {
        id: 'p7',
        color: 'Onyx',
        size: 'S',
        quantity: 1,
        price: 180
      },
      {
        id: 'p8',
        color: 'Sage Green',
        size: 'M',
        quantity: 1,
        price: 220
      }
    ],
    wishlist: JSON.parse(localStorage.getItem('velora_wishlist')) || ['p2', 'p5'],
    orders: JSON.parse(localStorage.getItem('velora_orders')) || [
      {
        id: 'VLR-893021-X',
        date: '2026-10-21',
        estimatedDelivery: 'Oct 24 - Oct 26',
        status: 'In-Transit',
        total: 515.00,
        items: [
          { productId: 'p4', name: 'Structured Wool Overcoat', color: 'Charcoal', size: 'M', price: 450.00, quantity: 1, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAlK6nyBZKj0VJfScvQ_uiOWbaU6eAkLR-hTNjBygTvC5U7ZTw3k1c5wcW2W3BYB8pe4w3uVn5qk9lgYgKt75_20EUFkbdCuo2yNo2Qx-blXoeH_NE88FbgkyE30JCgPKu7QFdbITw1_6j2sSFDr1L84rBNMO492t9kNOT43vCtagED3ahuAUNKnIue65vzc0mwKBMBOz7z120Cz9WfRAmDIeahjrk7ifBm91YYwDuR9HjHYS6MNWt4' },
          { productId: 'p1', name: 'Essential Heavyweight Tee', color: 'Optic White', size: 'L', price: 65.00, quantity: 1, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAXKFPiRbqiGCOiZFAgRUwliG73U-e7VNqC7B6ZYXXEoOoOZXvcnKFpUYX2gN9YrZmIriguuWOQbtgP5ajd8H10sepi5TpCqXvSToi9TmtsTTa_32uvpvNlglNWu6CuZsr7LUaqHUJsp4wDbuG9l4dTnrxoSd7dpHNzN1WmbfNOMnbu-UzU7-Z33EUb2DPN6lKUEoWAaeqQ0EBHGjtf6wH8BX3t7Hpm8QAE299ePbU989hiXao9IjRj' }
        ]
      }
    ],
    appliedPromo: { code: null, discountPct: 0 },
    user: {
      name: 'Alex Carter',
      email: 'alex.carter@veloradirect.com',
      phone: '+1 (555) 234-5678',
      membership: 'Premium Member',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBsvWc2lIKkl8eYzLM2LJOWxybQu7ez18xhoFCTbeyKu9_sUet1H3eco28oW2PkWqGdpvThD_cxiYQmS3CK4-DArtCI7n98H89LGQTxpDKGw8NX14NQfRMkE7zcQ3d-biE7sMWVVRRgtuXzasf_FZVK7MDN17Q0sY2shLi3V5V-ndgjnLPgPa-VKY0loeULLvSD02hUZTXiYpuOEORyA-HONktDbtfB-VQyq112yfDzJAihpennPKRj',
      addresses: [
        { id: 'addr1', isDefault: true, tag: 'Home', name: 'Alex Carter', street: '740 Park Avenue, Apt 14B', city: 'New York', state: 'NY', zip: '10021', country: 'United States' }
      ],
      cards: [
        { id: 'card1', isDefault: true, brand: 'Visa', last4: '4242', exp: '12/28' }
      ]
    }
  };

  // --- HELPER FUNCTIONS & STORAGE ---
  function saveState() {
    localStorage.setItem('velora_cart', JSON.stringify(state.cart));
    localStorage.setItem('velora_wishlist', JSON.stringify(state.wishlist));
    localStorage.setItem('velora_orders', JSON.stringify(state.orders));
    updateBadges();
  }

  function updateBadges() {
    const cartCount = state.cart.reduce((sum, i) => sum + i.quantity, 0);
    const cartBadge = document.getElementById('cart-badge');
    const mobileCartBadge = document.getElementById('mobile-cart-badge');
    
    if (cartBadge) {
      cartBadge.textContent = cartCount;
      cartBadge.classList.toggle('hidden', cartCount === 0);
    }
    if (mobileCartBadge) {
      mobileCartBadge.textContent = cartCount;
      mobileCartBadge.classList.toggle('hidden', cartCount === 0);
    }

    const wishlistBadge = document.getElementById('wishlist-badge');
    if (wishlistBadge) {
      wishlistBadge.textContent = state.wishlist.length;
      wishlistBadge.classList.toggle('hidden', state.wishlist.length === 0);
    }
  }

  function showToast(message, icon = 'check_circle') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'bg-primary text-on-primary px-5 py-3 rounded-full shadow-2xl flex items-center gap-3 text-xs font-label-sm uppercase tracking-wider animate-toast pointer-events-auto border border-white/20';
    toast.innerHTML = `
      <span class="material-symbols-outlined text-secondary-container text-sm">${icon}</span>
      <span>${message}</span>
    `;

    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 2800);
  }

  function toggleWishlist(productId) {
    const idx = state.wishlist.indexOf(productId);
    const product = PRODUCTS.find(p => p.id === productId);
    if (idx > -1) {
      state.wishlist.splice(idx, 1);
      showToast(`Removed "${product ? product.name : 'Item'}" from Wishlist`, 'favorite_border');
    } else {
      state.wishlist.push(productId);
      showToast(`Saved "${product ? product.name : 'Item'}" to Wishlist`, 'favorite');
    }
    saveState();
    handleRoute();
  }

  function addToCart(productId, colorName, sizeName, qty = 1) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const selectedColor = colorName || (product.colors[0] ? product.colors[0].name : 'Default');
    const selectedSize = sizeName || (product.sizes[0] ? product.sizes[0] : 'Standard');

    const existingIndex = state.cart.findIndex(item => item.id === productId && item.color === selectedColor && item.size === selectedSize);

    if (existingIndex > -1) {
      state.cart[existingIndex].quantity += qty;
    } else {
      state.cart.push({
        id: productId,
        color: selectedColor,
        size: selectedSize,
        quantity: qty,
        price: product.price
      });
    }

    saveState();
    showToast(`Added "${product.name}" (${selectedSize}) to Shopping Bag`, 'shopping_bag');
  }

  // --- ROUTER ENGINE ---
  function getRoute() {
    const hash = window.location.hash.slice(1) || 'home';
    const [path, queryStr] = hash.split('?');
    const query = {};
    if (queryStr) {
      queryStr.split('&').forEach(part => {
        const [k, v] = part.split('=');
        query[decodeURIComponent(k)] = decodeURIComponent(v || '');
      });
    }
    return { path, query };
  }

  function handleRoute() {
    const { path, query } = getRoute();
    const appView = document.getElementById('app-view');
    if (!appView) return;

    // Highlight bottom nav tabs
    document.querySelectorAll('.mobile-bottom-tab').forEach(tab => {
      const target = tab.getAttribute('data-tab');
      if (path.startsWith(target) || (path === '' && target === 'home')) {
        tab.classList.add('text-primary');
        tab.classList.remove('text-on-surface-variant');
      } else {
        tab.classList.remove('text-primary');
        tab.classList.add('text-on-surface-variant');
      }
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (path === 'home') {
      appView.innerHTML = renderHomeView();
      initHomeInteractions();
    } else if (path === 'shop') {
      appView.innerHTML = renderShopView(query);
      initShopInteractions();
    } else if (path.startsWith('product/')) {
      const productId = path.split('/')[1] || 'p1';
      appView.innerHTML = renderProductDetailView(productId);
      initProductDetailInteractions(productId);
    } else if (path === 'cart') {
      appView.innerHTML = renderCartView();
      initCartInteractions();
    } else if (path === 'checkout') {
      appView.innerHTML = renderCheckoutView();
      initCheckoutInteractions();
    } else if (path === 'order-confirmed') {
      const orderId = query.orderId || (state.orders[0] ? state.orders[0].id : 'VLR-893021-X');
      appView.innerHTML = renderOrderConfirmedView(orderId);
    } else if (path === 'account') {
      appView.innerHTML = renderAccountView(query.tab || 'orders');
      initAccountInteractions(query.tab || 'orders');
    } else {
      appView.innerHTML = renderHomeView();
      initHomeInteractions();
    }
  }

  // --- VIEW RENDERERS ---

  // 1. HOME VIEW
  function renderHomeView() {
    const trending = PRODUCTS.slice(0, 4);
    return `
      <!-- Hero Editorial Section -->
      <section class="relative w-full h-[75vh] md:h-[88vh] overflow-hidden">
        <img class="absolute inset-0 w-full h-full object-cover object-center" 
             alt="VELORA Quiet Luxury Editorial Hero" 
             src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHCZQNzL7wMfiNalHSiWiXTHrWxGKVU4OkvTjBuS5y-tyZvBUQK6a1TPofu6ICS2Vc_5rXyLG-yfdagOC7es_7ZukaUAUFJjcwXqYj3Q3oYIpPHc-KIjbwcofXyRU_O7p9Fx9NKqsUFGEAKUBDg-Eoo9A_ybDK0zVLJytsTezU0ZCFudSK1YK_k4yb9t3GV02267BrVugHPpWV4_FBxP0oWS7ltpVcdASJGSmtrM4JN6-Sn_YpZd77" />
        <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
        <div class="absolute inset-0 flex flex-col justify-end p-margin-mobile md:p-margin-desktop pb-[12vh]">
          <span class="text-on-primary/80 font-label-sm text-xs uppercase tracking-[0.2em] mb-2">Private Collection 2026</span>
          <h1 class="font-display text-4xl md:text-6xl font-semibold text-on-primary max-w-xl leading-tight">
            STYLE THAT MOVES WITH YOU
          </h1>
          <p class="text-on-primary/80 text-sm md:text-base mt-4 max-w-md font-body">
            Refined minimalism. Exceptional textiles engineered for timeless daily luxury.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 mt-8 w-full sm:w-auto">
            <a href="#shop?category=Clothing" class="bg-primary text-on-primary font-label-sm text-xs px-8 py-4 rounded-lg uppercase tracking-widest text-center hover:bg-secondary transition-colors shadow-lg">
              Shop Clothing
            </a>
            <a href="#shop" class="bg-surface-container-lowest/90 backdrop-blur-md text-primary font-label-sm text-xs px-8 py-4 rounded-lg uppercase tracking-widest text-center hover:bg-surface-variant transition-colors border border-white/20">
              Explore All Catalog
            </a>
          </div>
        </div>
      </section>

      <!-- Value Props Bar -->
      <section class="border-b border-surface-variant bg-surface-container-low py-8">
        <div class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div class="flex flex-col items-center">
            <span class="material-symbols-outlined text-secondary text-2xl mb-1">local_shipping</span>
            <h4 class="font-label-sm text-xs uppercase tracking-widest font-semibold text-primary">Worldwide Express</h4>
            <p class="text-xs text-on-surface-variant mt-0.5">Complimentary over $100</p>
          </div>
          <div class="flex flex-col items-center">
            <span class="material-symbols-outlined text-secondary text-2xl mb-1">eco</span>
            <h4 class="font-label-sm text-xs uppercase tracking-widest font-semibold text-primary">Organic Suprima Cotton</h4>
            <p class="text-xs text-on-surface-variant mt-0.5">Ethically milled & woven</p>
          </div>
          <div class="flex flex-col items-center">
            <span class="material-symbols-outlined text-secondary text-2xl mb-1">published_with_changes</span>
            <h4 class="font-label-sm text-xs uppercase tracking-widest font-semibold text-primary">30-Day Client Guarantee</h4>
            <p class="text-xs text-on-surface-variant mt-0.5">Hassle-free exchanges</p>
          </div>
          <div class="flex flex-col items-center">
            <span class="material-symbols-outlined text-secondary text-2xl mb-1">verified_user</span>
            <h4 class="font-label-sm text-xs uppercase tracking-widest font-semibold text-primary">Craftsmanship First</h4>
            <p class="text-xs text-on-surface-variant mt-0.5">DTC quiet luxury ethos</p>
          </div>
        </div>
      </section>

      <!-- Shop By Category Grid -->
      <section class="py-16 md:py-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div class="flex justify-between items-end mb-8">
          <div>
            <span class="text-xs uppercase font-label-sm text-outline tracking-widest">Collections</span>
            <h2 class="font-headline-md text-2xl md:text-3xl text-primary font-medium mt-1">Shop by Category</h2>
          </div>
          <a href="#shop" class="text-xs font-label-sm uppercase tracking-widest text-outline hover:text-primary flex items-center gap-1 transition-colors">
            View All <span class="material-symbols-outlined text-sm">arrow_forward</span>
          </a>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <a href="#shop?category=Clothing" class="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-surface block">
            <img class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                 alt="Clothing Category" 
                 src="https://lh3.googleusercontent.com/aida-public/AB6AXuAzcYyAIlHnnboiQkw_x44n9Pm5q13aVH5kUKbd_OTfozGosTqYHAxU7x8GtV_Hd-ensWHvKxhaGGBwiiV2c87ixBI5_dWveUCd9bpgtNG47By5uBUGRGBEvFP3bFnt7-sAi_piLXQzQ8ny9aTj0T5Q69ziId5vwtUSCpIUiZhcXou3kBZy_DttsEXo48WUWFfPY0JF_gIk1WYsCqVFPtzXO9JCbbtZD7QvtPmGnjTs3Cbjjp1q9Xpb"/>
            <div class="absolute inset-0 bg-black/25 transition-opacity group-hover:bg-black/35"></div>
            <div class="absolute inset-0 flex items-center justify-center p-4">
              <span class="text-on-primary font-label-sm text-xs uppercase tracking-[0.2em] bg-primary/60 backdrop-blur-md px-6 py-3 rounded-full border border-white/20 shadow-lg">
                Apparel & Coats
              </span>
            </div>
          </a>
          <a href="#shop?category=Footwear" class="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-surface block">
            <img class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                 alt="Footwear Category" 
                 src="https://lh3.googleusercontent.com/aida-public/AB6AXuDemhebBPvlSNTp6JndXsUYiAmYdoctZiSsl1IK6OZMefCSxserKpKOpROvJkb2-xLWCWVf-5FWDp2pCo-MIWuwGRg7uEd8X3Cuibi-TLF6taQ5sgZewXSGeKAv2oNULeFTm-Z-Q5SEPlgY3qsBq_mH1QaiL9nQ51jUk7py7XH4I-dww8wklNZ-z64nungJRG8KMijtjNcoPFcMVcn-Y1IJXT9VHDq1Hbx0MjBPlHJ_9kWSkgL3F8Vp"/>
            <div class="absolute inset-0 bg-black/25 transition-opacity group-hover:bg-black/35"></div>
            <div class="absolute inset-0 flex items-center justify-center p-4">
              <span class="text-on-primary font-label-sm text-xs uppercase tracking-[0.2em] bg-primary/60 backdrop-blur-md px-6 py-3 rounded-full border border-white/20 shadow-lg">
                Footwear
              </span>
            </div>
          </a>
          <a href="#shop?category=Accessories" class="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-surface block">
            <img class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                 alt="Accessories Category" 
                 src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFt8HR0Yj6ipxkfPEfjrycBPpPUODQPOKlRV8izGjCjU61BMJ0zj4j3sBi7rrTGkK7mzPd-MehBLMUCY24O097Qe_HWVYyKqUtTD3rBmgx-DzG8v0xfTUAg-40kTCYto3jeVq9Xuc5_pWgiH2bN0LgEFxfNVmrTm2kxJ9gEFm0UTRjrxOEydFcF7KgzgHMV95TghMvMJSK6u2Q4qHNwuzl7hnO9YqniBPH5lB95VdDXejaMKcCMCJl"/>
            <div class="absolute inset-0 bg-black/25 transition-opacity group-hover:bg-black/35"></div>
            <div class="absolute inset-0 flex items-center justify-center p-4">
              <span class="text-on-primary font-label-sm text-xs uppercase tracking-[0.2em] bg-primary/60 backdrop-blur-md px-6 py-3 rounded-full border border-white/20 shadow-lg">
                Leather Goods & Accessories
              </span>
            </div>
          </a>
        </div>
      </section>

      <!-- Trending Now Horizontal Scroll Carousel -->
      <section class="py-16 bg-surface-container-low overflow-hidden">
        <div class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div class="flex justify-between items-end mb-8">
            <div>
              <span class="text-xs uppercase font-label-sm text-outline tracking-widest">Curated Selections</span>
              <h2 class="font-headline-md text-2xl md:text-3xl text-primary font-medium mt-1">Trending Now</h2>
            </div>
            <a href="#shop" class="text-xs font-label-sm uppercase tracking-widest text-outline hover:text-primary flex items-center gap-1">
              Explore All <span class="material-symbols-outlined text-sm">arrow_forward</span>
            </a>
          </div>

          <div class="flex overflow-x-auto hide-scrollbar gap-6 pb-6 snap-x snap-mandatory">
            ${trending.map(product => `
              <div class="min-w-[260px] sm:min-w-[280px] w-[70vw] md:w-[320px] snap-start shrink-0 group">
                <div class="relative aspect-[3/4] bg-surface-container-lowest mb-4 overflow-hidden rounded-2xl shadow-sm">
                  <a href="#product/${product.id}">
                    <img class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                         alt="${product.name}" 
                         src="${product.mainImage}" />
                  </a>
                  <span class="absolute top-3 left-3 bg-surface-container-lowest/90 backdrop-blur-md text-primary font-label-sm text-[10px] px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                    ${product.tag}
                  </span>
                  <button class="wishlist-btn absolute top-3 right-3 text-on-surface-variant hover:text-primary bg-surface/80 backdrop-blur-md p-2 rounded-full transition-colors shadow-md"
                          data-id="${product.id}">
                    <span class="material-symbols-outlined text-sm" ${state.wishlist.includes(product.id) ? 'data-fill="true" style="color:#ba1a1a;"' : ''}>favorite</span>
                  </button>
                </div>
                <div class="flex justify-between items-start">
                  <div>
                    <a href="#product/${product.id}" class="font-body-md text-primary font-medium hover:underline">
                      ${product.name}
                    </a>
                    <p class="font-label-sm text-xs text-outline mt-1">${product.colors[0] ? product.colors[0].name : ''}</p>
                  </div>
                  <span class="font-body-md text-primary font-semibold">$${product.price}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- Featured Essential Spotlight Section -->
      <section class="py-20 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div class="bg-primary text-on-primary rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-12 shadow-2xl">
          <div class="md:col-span-6 p-8 md:p-16 flex flex-col justify-center">
            <span class="font-label-sm text-xs uppercase tracking-[0.2em] text-secondary-container mb-3">Signature Silhouette</span>
            <h2 class="font-display text-3xl md:text-5xl font-semibold mb-6 leading-tight">
              THE ESSENTIAL OVERSIZED TEE
            </h2>
            <p class="text-on-primary/80 text-sm md:text-base leading-relaxed mb-8">
              Milled from 280 GSM Suprima organic cotton. Designed with drop-shoulders and dense neck ribbing for an indestructible editorial drape.
            </p>
            <div class="flex items-center gap-6">
              <a href="#product/p1" class="bg-surface-container-lowest text-primary px-8 py-4 rounded-lg font-label-sm text-xs uppercase tracking-widest hover:bg-surface-variant transition-colors shadow-lg">
                Discover The Tee — $65
              </a>
            </div>
          </div>
          <div class="md:col-span-6 aspect-square md:aspect-auto">
            <img class="w-full h-full object-cover" 
                 alt="Essential Oversized Tee Spotlight" 
                 src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbp_KtlS-vTjederhYxUdVmIMezbfeFv0oCrhEnp065XPI-bY0eFXlRbQFW9xuPlq3lEzAn7iZcDRvZ7vyyfT2GKXidUyjNOzY2sNEXdk3aR3TVhevqejDvLbSCZf9Bb6VV3iqEfhIC3vddy9f67OnwB0C56omYgOX5FYxCqNLbhpGKieaGaujHqdkdy0cuK0t97KCNx94lA-v0Fph-W400TAbnqpAgkwhUKSeAPxC3D3_HakX2PFw" />
          </div>
        </div>
      </section>
    `;
  }

  function initHomeInteractions() {
    document.querySelectorAll('.wishlist-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const id = btn.getAttribute('data-id');
        toggleWishlist(id);
      });
    });
  }

  // 2. SHOP VIEW
  function renderShopView(query = {}) {
    const selectedCategory = query.category || 'All';
    const searchQuery = query.q || '';
    const selectedTag = query.tag || '';
    const sort = query.sort || 'featured';

    let filtered = PRODUCTS.filter(p => {
      if (selectedCategory !== 'All' && p.mainCategory !== selectedCategory && p.category !== selectedCategory) {
        return false;
      }
      if (selectedTag && p.tag !== selectedTag) {
        return false;
      }
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
      }
      return true;
    });

    if (sort === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sort === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    const categories = ['All', 'Clothing', 'Footwear', 'Accessories'];

    return `
      <div class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-8">
        <!-- Breadcrumb navigation -->
        <nav aria-label="Breadcrumb" class="mb-4 text-on-surface-variant font-label-sm text-xs uppercase tracking-widest">
          <ol class="flex items-center space-x-2">
            <li><a class="hover:text-primary transition-colors" href="#home">Home</a></li>
            <li><span class="material-symbols-outlined text-[14px]">chevron_right</span></li>
            <li><a class="hover:text-primary transition-colors" href="#shop">Shop</a></li>
            ${selectedCategory !== 'All' ? `
              <li><span class="material-symbols-outlined text-[14px]">chevron_right</span></li>
              <li class="text-primary font-semibold">${selectedCategory}</li>
            ` : ''}
          </ol>
        </nav>

        <div class="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <h1 class="font-headline-md text-3xl md:text-5xl font-semibold text-primary">
              ${selectedCategory === 'All' ? 'All Collections' : selectedCategory}
            </h1>
            <p class="text-on-surface-variant text-sm mt-1">
              Showing ${filtered.length} quiet luxury pieces
            </p>
          </div>

          <!-- Sort Select -->
          <div class="flex items-center gap-2">
            <span class="text-xs font-label-sm uppercase tracking-widest text-outline">Sort By:</span>
            <select id="shop-sort-select" class="input-field text-xs uppercase font-label-sm py-2 px-3 border border-surface-variant rounded-lg bg-surface">
              <option value="featured" ${sort === 'featured' ? 'selected' : ''}>Featured</option>
              <option value="price-low" ${sort === 'price-low' ? 'selected' : ''}>Price: Low to High</option>
              <option value="price-high" ${sort === 'price-high' ? 'selected' : ''}>Price: High to Low</option>
              <option value="rating" ${sort === 'rating' ? 'selected' : ''}>Highest Rated</option>
            </select>
          </div>
        </div>

        <!-- Sticky Filter Pills & Search Bar -->
        <div class="sticky top-[64px] bg-background/95 backdrop-blur-md z-30 py-4 mb-8 border-b border-surface-variant">
          <div class="flex flex-col sm:flex-row gap-4 justify-between">
            
            <!-- Category Pills -->
            <div class="flex gap-2 overflow-x-auto hide-scrollbar py-1">
              ${categories.map(cat => `
                <a href="#shop?category=${cat}" 
                   class="whitespace-nowrap px-5 py-2.5 rounded-full font-label-sm text-xs uppercase tracking-wider transition-all ${selectedCategory === cat ? 'bg-primary text-on-primary shadow-md' : 'bg-surface-container-lowest border border-outline-variant text-on-surface hover:border-primary'}">
                  ${cat}
                </a>
              `).join('')}
            </div>

            <!-- Inline Search Field -->
            <div class="relative min-w-[240px]">
              <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-sm">search</span>
              <input id="shop-inline-search" type="text" placeholder="Filter items..." value="${searchQuery}"
                     class="w-full bg-surface-container-lowest border border-outline-variant rounded-full pl-9 pr-4 py-2 text-xs focus:ring-1 focus:ring-primary focus:border-primary"/>
            </div>

          </div>
        </div>

        <!-- Product Grid -->
        ${filtered.length === 0 ? `
          <div class="py-20 text-center bg-surface-container-low rounded-2xl my-8">
            <span class="material-symbols-outlined text-4xl text-outline mb-2">search_off</span>
            <h3 class="font-headline-md text-lg text-primary font-semibold">No items match your criteria</h3>
            <p class="text-sm text-on-surface-variant mt-1">Try clearing your filters or searching for another term.</p>
            <a href="#shop" class="inline-block mt-4 bg-primary text-on-primary px-6 py-3 rounded-lg font-label-sm text-xs uppercase tracking-widest">
              Reset All Filters
            </a>
          </div>
        ` : `
          <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-gutter">
            ${filtered.map(product => `
              <div class="group cursor-pointer relative rounded-2xl bg-surface-container-lowest border border-surface-variant/40 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full overflow-hidden">
                <div class="relative aspect-[3/4] w-full bg-surface-container-low overflow-hidden">
                  <a href="#product/${product.id}">
                    <img class="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700" 
                         alt="${product.name}" 
                         src="${product.mainImage}" />
                  </a>
                  <button class="wishlist-btn absolute top-3 right-3 p-2 bg-surface-container-lowest/80 backdrop-blur-md rounded-full text-on-surface hover:text-primary transition-colors shadow-md"
                          data-id="${product.id}">
                    <span class="material-symbols-outlined text-sm" ${state.wishlist.includes(product.id) ? 'data-fill="true" style="color:#ba1a1a;"' : ''}>favorite</span>
                  </button>
                  ${product.tag ? `
                    <div class="absolute top-3 left-3 bg-surface-container-lowest/90 backdrop-blur-md px-3 py-1 rounded font-label-sm text-[10px] uppercase tracking-widest text-primary shadow-sm">
                      ${product.tag}
                    </div>
                  ` : ''}
                </div>
                <div class="p-4 flex flex-col flex-grow justify-between">
                  <div>
                    <div class="font-label-sm text-[10px] text-outline mb-1 uppercase tracking-widest">${product.category}</div>
                    <a href="#product/${product.id}" class="font-body-md text-on-surface font-medium leading-tight mb-2 hover:underline block">
                      ${product.name}
                    </a>
                  </div>
                  <div class="flex justify-between items-end mt-4 pt-3 border-t border-surface-variant/40">
                    <span class="font-label-sm text-sm font-semibold text-primary">$${product.price}</span>
                    <div class="flex items-center text-xs text-on-surface-variant">
                      <span class="material-symbols-outlined text-[14px] text-primary" data-fill="true">star</span>
                      <span class="font-label-sm text-[11px] ml-1 font-medium">${product.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        `}
      </div>
    `;
  }

  function initShopInteractions() {
    const sortSelect = document.getElementById('shop-sort-select');
    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        const { path, query } = getRoute();
        query.sort = e.target.value;
        const qStr = Object.keys(query).map(k => `${k}=${encodeURIComponent(query[k])}`).join('&');
        window.location.hash = `#${path}?${qStr}`;
      });
    }

    const searchInput = document.getElementById('shop-inline-search');
    if (searchInput) {
      let timeout;
      searchInput.addEventListener('input', (e) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => {
          const { path, query } = getRoute();
          query.q = e.target.value;
          const qStr = Object.keys(query).map(k => `${k}=${encodeURIComponent(query[k])}`).join('&');
          window.location.hash = `#${path}?${qStr}`;
        }, 400);
      });
    }

    document.querySelectorAll('.wishlist-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const id = btn.getAttribute('data-id');
        toggleWishlist(id);
      });
    });
  }

  // 3. PRODUCT DETAIL VIEW
  function renderProductDetailView(productId) {
    const product = PRODUCTS.find(p => p.id === productId) || PRODUCTS[0];
    const related = PRODUCTS.filter(p => p.id !== product.id).slice(0, 4);

    return `
      <div class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-8 md:py-12">
        <!-- Breadcrumb -->
        <nav aria-label="Breadcrumb" class="mb-6 text-on-surface-variant font-label-sm text-xs uppercase tracking-widest">
          <ol class="flex items-center space-x-2">
            <li><a class="hover:text-primary" href="#home">Home</a></li>
            <li><span class="material-symbols-outlined text-[14px]">chevron_right</span></li>
            <li><a class="hover:text-primary" href="#shop">Shop</a></li>
            <li><span class="material-symbols-outlined text-[14px]">chevron_right</span></li>
            <li class="text-primary font-semibold">${product.name}</li>
          </ol>
        </nav>

        <div class="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-gutter">
          
          <!-- Product Image Gallery -->
          <div class="md:col-span-7 flex flex-col md:flex-row gap-4">
            <!-- Desktop Thumbnails -->
            <div class="hidden md:flex flex-col gap-4 w-24 shrink-0">
              ${product.images.map((img, i) => `
                <button class="pdp-thumb-btn w-full aspect-[3/4] bg-surface-variant overflow-hidden rounded-lg border ${i === 0 ? 'border-primary' : 'border-transparent'} hover:opacity-80 transition-all" data-img="${img}">
                  <img src="${img}" alt="Thumbnail ${i+1}" class="w-full h-full object-cover"/>
                </button>
              `).join('')}
            </div>
            
            <!-- Main Hero Image -->
            <div class="flex-grow aspect-[3/4] md:aspect-[4/5] bg-surface-variant rounded-2xl overflow-hidden relative shadow-sm">
              <img id="pdp-main-img" src="${product.mainImage}" alt="${product.name}" class="w-full h-full object-cover transition-opacity duration-300"/>
              <button class="wishlist-btn absolute top-4 right-4 p-3 bg-surface-container-lowest/80 backdrop-blur-md rounded-full text-on-surface hover:text-primary transition-colors shadow-lg" data-id="${product.id}">
                <span class="material-symbols-outlined text-lg" ${state.wishlist.includes(product.id) ? 'data-fill="true" style="color:#ba1a1a;"' : ''}>favorite</span>
              </button>
            </div>
          </div>

          <!-- Product Details & Form -->
          <div class="md:col-span-5 flex flex-col gap-6">
            <div>
              <span class="font-label-sm text-xs uppercase tracking-widest text-secondary font-semibold">${product.category}</span>
              <h1 class="font-headline-md text-2xl md:text-4xl font-medium text-primary mt-1">${product.name}</h1>
              <div class="flex items-center gap-3 mt-3">
                <span class="font-body-lg text-2xl font-bold text-primary">$${product.price}</span>
                ${product.originalPrice ? `<span class="text-sm line-through text-outline">$${product.originalPrice}</span>` : ''}
                <div class="flex items-center ml-2 border-l border-surface-variant pl-3">
                  <span class="material-symbols-outlined text-primary text-base" data-fill="true">star</span>
                  <span class="font-label-sm text-xs font-semibold ml-1">${product.rating}</span>
                  <span class="text-xs text-outline ml-1">(${product.reviewCount} reviews)</span>
                </div>
              </div>
            </div>

            <p class="text-on-surface-variant text-sm leading-relaxed border-t border-b border-surface-variant/60 py-4">
              ${product.description}
            </p>

            <!-- Color Swatch Picker -->
            <div>
              <div class="flex justify-between items-center mb-3">
                <span class="font-label-sm text-xs uppercase tracking-widest text-primary font-semibold">
                  Color: <span id="selected-color-name" class="text-on-surface-variant capitalize font-normal">${product.colors[0] ? product.colors[0].name : ''}</span>
                </span>
              </div>
              <div class="flex gap-3">
                ${product.colors.map((c, i) => `
                  <button class="color-swatch-btn w-9 h-9 rounded-full border-2 ${i === 0 ? 'border-primary ring-2 ring-primary/20' : 'border-outline-variant'} transition-all hover:scale-105 flex items-center justify-center"
                          style="background-color: ${c.hex};" data-color="${c.name}">
                  </button>
                `).join('')}
              </div>
            </div>

            <!-- Size Selector -->
            <div>
              <div class="flex justify-between items-center mb-3">
                <span class="font-label-sm text-xs uppercase tracking-widest text-primary font-semibold">Select Size</span>
                <button id="open-size-guide" class="text-xs font-label-sm uppercase tracking-widest text-outline hover:text-primary underline underline-offset-4">
                  Size Guide
                </button>
              </div>
              <div class="grid grid-cols-5 gap-2">
                ${product.sizes.map((s, i) => `
                  <button class="size-btn py-3 border font-label-sm text-xs uppercase font-medium rounded-lg transition-all ${i === 2 || product.sizes.length === 1 ? 'bg-primary text-on-primary border-primary shadow-md' : 'bg-surface border-outline-variant text-primary hover:border-primary'}"
                          data-size="${s}">
                    ${s}
                  </button>
                `).join('')}
              </div>
            </div>

            <!-- Quantity & Add to Cart -->
            <div class="flex gap-4 pt-4">
              <div class="flex items-center bg-surface-container-low rounded-lg border border-outline-variant px-3 py-1">
                <button id="qty-minus" class="p-2 text-primary hover:opacity-70"><span class="material-symbols-outlined text-sm">remove</span></button>
                <span id="qty-val" class="w-8 text-center font-label-sm text-sm font-semibold">1</span>
                <button id="qty-plus" class="p-2 text-primary hover:opacity-70"><span class="material-symbols-outlined text-sm">add</span></button>
              </div>

              <button id="add-to-bag-btn" class="flex-grow bg-primary text-on-primary font-label-sm text-xs uppercase tracking-widest py-4 px-6 rounded-lg hover:bg-secondary transition-colors shadow-xl flex items-center justify-center gap-2">
                <span class="material-symbols-outlined text-base">shopping_bag</span>
                <span>Add To Bag — $${product.price}</span>
              </button>
            </div>

            <!-- Accordion Details -->
            <div class="divide-y divide-surface-variant border-t border-b border-surface-variant mt-4">
              <!-- Item 1: Fit & Details -->
              <div class="py-4">
                <button class="accordion-trigger flex justify-between items-center w-full text-left font-label-sm text-xs uppercase tracking-widest text-primary font-semibold">
                  <span>Fit & Silhouette</span>
                  <span class="material-symbols-outlined accordion-icon">expand_more</span>
                </button>
                <div class="accordion-content pt-3 text-xs text-on-surface-variant leading-relaxed">
                  ${product.fit}
                </div>
              </div>
              <!-- Item 2: Fabric & Care -->
              <div class="py-4">
                <button class="accordion-trigger flex justify-between items-center w-full text-left font-label-sm text-xs uppercase tracking-widest text-primary font-semibold">
                  <span>Fabric Composition & Care</span>
                  <span class="material-symbols-outlined accordion-icon">expand_more</span>
                </button>
                <div class="accordion-content pt-3 text-xs text-on-surface-variant leading-relaxed">
                  ${product.fabric}
                </div>
              </div>
              <!-- Item 3: Shipping & Returns -->
              <div class="py-4">
                <button class="accordion-trigger flex justify-between items-center w-full text-left font-label-sm text-xs uppercase tracking-widest text-primary font-semibold">
                  <span>Complimentary Shipping & Returns</span>
                  <span class="material-symbols-outlined accordion-icon">expand_more</span>
                </button>
                <div class="accordion-content pt-3 text-xs text-on-surface-variant leading-relaxed">
                  ${product.shipping}
                </div>
              </div>
            </div>

          </div>
        </div>

        <!-- Related Products Section -->
        <section class="mt-20 pt-12 border-t border-surface-variant">
          <h3 class="font-headline-md text-2xl text-primary font-medium mb-8">Pair With</h3>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-gutter">
            ${related.map(rel => `
              <div class="group cursor-pointer relative rounded-2xl bg-surface-container-lowest border border-surface-variant/40 overflow-hidden">
                <a href="#product/${rel.id}">
                  <img src="${rel.mainImage}" alt="${rel.name}" class="aspect-[3/4] object-cover w-full group-hover:scale-105 transition-transform duration-500"/>
                </a>
                <div class="p-3">
                  <h4 class="font-body-md text-sm text-primary font-medium hover:underline truncate">
                    <a href="#product/${rel.id}">${rel.name}</a>
                  </h4>
                  <p class="font-label-sm text-xs font-semibold text-primary mt-1">$${rel.price}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </section>

      </div>
    `;
  }

  function initProductDetailInteractions(productId) {
    const product = PRODUCTS.find(p => p.id === productId) || PRODUCTS[0];
    let selectedColor = product.colors[0] ? product.colors[0].name : 'Default';
    let selectedSize = product.sizes[2] || product.sizes[0] || 'M';
    let currentQty = 1;

    // Image thumbnail switcher
    document.querySelectorAll('.pdp-thumb-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.pdp-thumb-btn').forEach(b => b.classList.replace('border-primary', 'border-transparent'));
        btn.classList.replace('border-transparent', 'border-primary');
        const mainImg = document.getElementById('pdp-main-img');
        if (mainImg) mainImg.src = btn.getAttribute('data-img');
      });
    });

    // Swatches
    document.querySelectorAll('.color-swatch-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.color-swatch-btn').forEach(b => b.classList.remove('border-primary', 'ring-2', 'ring-primary/20'));
        btn.classList.add('border-primary', 'ring-2', 'ring-primary/20');
        selectedColor = btn.getAttribute('data-color');
        const label = document.getElementById('selected-color-name');
        if (label) label.textContent = selectedColor;
      });
    });

    // Sizes
    document.querySelectorAll('.size-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.size-btn').forEach(b => {
          b.className = 'size-btn py-3 border font-label-sm text-xs uppercase font-medium rounded-lg transition-all bg-surface border-outline-variant text-primary hover:border-primary';
        });
        btn.className = 'size-btn py-3 border font-label-sm text-xs uppercase font-medium rounded-lg transition-all bg-primary text-on-primary border-primary shadow-md';
        selectedSize = btn.getAttribute('data-size');
      });
    });

    // Quantity controls
    const qtyVal = document.getElementById('qty-val');
    const btnMinus = document.getElementById('qty-minus');
    const btnPlus = document.getElementById('qty-plus');

    if (btnMinus && qtyVal) {
      btnMinus.addEventListener('click', () => {
        if (currentQty > 1) {
          currentQty--;
          qtyVal.textContent = currentQty;
        }
      });
    }
    if (btnPlus && qtyVal) {
      btnPlus.addEventListener('click', () => {
        currentQty++;
        qtyVal.textContent = currentQty;
      });
    }

    // Add to Bag
    const addBtn = document.getElementById('add-to-bag-btn');
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        addToCart(product.id, selectedColor, selectedSize, currentQty);
      });
    }

    // Accordions
    document.querySelectorAll('.accordion-trigger').forEach(trigger => {
      trigger.addEventListener('click', () => {
        const content = trigger.nextElementSibling;
        const icon = trigger.querySelector('.accordion-icon');
        const isOpen = content.classList.contains('open');

        if (isOpen) {
          content.classList.remove('open');
          icon.classList.remove('open');
        } else {
          content.classList.add('open');
          icon.classList.add('open');
        }
      });
    });

    // Wishlist trigger
    document.querySelectorAll('.wishlist-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        toggleWishlist(productId);
      });
    });
  }

  // 4. CART VIEW
  function renderCartView() {
    const cartItems = state.cart.map(item => {
      const prod = PRODUCTS.find(p => p.id === item.id);
      return { ...item, product: prod };
    }).filter(i => i.product);

    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal >= 100 || subtotal === 0 ? 0 : 15;
    const discount = subtotal * (state.appliedPromo.discountPct || 0);
    const total = subtotal - discount + shipping;

    const freeShippingThreshold = 100;
    const progressPct = Math.min(100, (subtotal / freeShippingThreshold) * 100);

    return `
      <div class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-8 md:py-12">
        <h1 class="font-headline-md text-3xl font-semibold text-primary mb-2">Shopping Bag</h1>
        <p class="text-on-surface-variant text-sm mb-8">
          ${cartItems.length === 0 ? 'Your shopping bag is empty.' : `You have ${cartItems.length} item(s) in your bag.`}
        </p>

        <!-- Free Shipping Progress Indicator -->
        <div class="bg-surface-container-lowest p-4 rounded-xl border border-surface-variant mb-8 shadow-sm">
          <div class="flex justify-between items-center text-xs font-label-sm uppercase tracking-widest mb-2">
            <span>
              ${subtotal >= 100 ? '🎉 You have unlocked Complimentary Express Shipping!' : `Add $${(100 - subtotal).toFixed(2)} more to unlock Free Express Shipping`}
            </span>
            <span class="font-bold text-primary">${Math.round(progressPct)}%</span>
          </div>
          <div class="w-full bg-surface-container-low rounded-full h-2 overflow-hidden">
            <div class="bg-secondary h-full transition-all duration-500 rounded-full" style="width: ${progressPct}%;"></div>
          </div>
        </div>

        ${cartItems.length === 0 ? `
          <div class="py-16 text-center bg-surface-container-low rounded-2xl">
            <span class="material-symbols-outlined text-5xl text-outline mb-3">shopping_bag</span>
            <h3 class="font-headline-md text-xl text-primary font-semibold">Your bag is currently empty</h3>
            <p class="text-sm text-on-surface-variant mt-1 mb-6">Explore our latest arrivals and quiet luxury essentials.</p>
            <a href="#shop" class="bg-primary text-on-primary px-8 py-4 rounded-lg font-label-sm text-xs uppercase tracking-widest">
              Explore Shop
            </a>
          </div>
        ` : `
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-gutter">
            
            <!-- Cart Items List -->
            <div class="lg:col-span-8 space-y-4">
              ${cartItems.map((item, idx) => `
                <div class="flex gap-4 p-4 md:p-6 bg-surface-container-lowest rounded-2xl border border-surface-variant/60 shadow-sm">
                  <img src="${item.product.mainImage}" alt="${item.product.name}" class="w-24 h-32 md:w-32 md:h-40 object-cover rounded-xl bg-surface-variant shrink-0"/>
                  <div class="flex flex-col justify-between flex-grow">
                    <div>
                      <div class="flex justify-between items-start">
                        <div>
                          <span class="font-label-sm text-[10px] uppercase tracking-widest text-outline">${item.product.category}</span>
                          <h3 class="font-headline-md text-base md:text-lg font-medium text-primary">${item.product.name}</h3>
                        </div>
                        <button class="remove-cart-btn text-outline hover:text-error p-1 transition-colors" data-index="${idx}">
                          <span class="material-symbols-outlined text-base">close</span>
                        </button>
                      </div>
                      <p class="text-xs text-on-surface-variant mt-1 font-label-sm uppercase">Color: ${item.color}</p>
                      <p class="text-xs text-on-surface-variant font-label-sm uppercase">Size: ${item.size}</p>
                    </div>

                    <div class="flex justify-between items-end mt-4">
                      <div class="flex items-center bg-surface-container-low rounded-lg border border-outline-variant">
                        <button class="qty-change-btn p-1.5 text-primary hover:opacity-70" data-index="${idx}" data-delta="-1">
                          <span class="material-symbols-outlined text-xs">remove</span>
                        </button>
                        <span class="w-8 text-center text-xs font-semibold font-label-sm">${item.quantity}</span>
                        <button class="qty-change-btn p-1.5 text-primary hover:opacity-70" data-index="${idx}" data-delta="1">
                          <span class="material-symbols-outlined text-xs">add</span>
                        </button>
                      </div>
                      <span class="font-label-sm text-sm font-semibold text-primary">$${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>

            <!-- Summary Box -->
            <div class="lg:col-span-4">
              <div class="bg-surface-container-lowest p-6 rounded-2xl border border-surface-variant shadow-lg sticky top-24">
                <h3 class="font-headline-md text-lg font-semibold mb-4 pb-3 border-b border-surface-variant">Order Summary</h3>
                
                <!-- Promo Code Box -->
                <form id="promo-form" class="flex gap-2 mb-6">
                  <input id="promo-input" type="text" placeholder="Promo Code (e.g. VELORA10)" value="${state.appliedPromo.code || ''}" 
                         class="input-field text-xs uppercase font-label-sm flex-grow"/>
                  <button type="submit" class="bg-primary text-on-primary px-4 py-2 rounded-lg text-xs uppercase font-label-sm tracking-widest hover:bg-secondary">
                    Apply
                  </button>
                </form>
                ${state.appliedPromo.code ? `
                  <div class="flex justify-between text-xs text-secondary font-label-sm mb-4 bg-secondary-container/40 p-2 rounded-lg">
                    <span>Code ${state.appliedPromo.code} applied (-10%)</span>
                    <button id="remove-promo" class="underline text-error">Remove</button>
                  </div>
                ` : ''}

                <div class="space-y-3 text-sm text-on-surface-variant mb-6">
                  <div class="flex justify-between">
                    <span>Subtotal</span>
                    <span class="text-primary font-medium">$${subtotal.toFixed(2)}</span>
                  </div>
                  ${discount > 0 ? `
                    <div class="flex justify-between text-secondary font-medium">
                      <span>Discount (10%)</span>
                      <span>-$${discount.toFixed(2)}</span>
                    </div>
                  ` : ''}
                  <div class="flex justify-between">
                    <span>Estimated Express Shipping</span>
                    <span class="text-primary font-medium">${shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                  </div>
                </div>

                <div class="border-t border-surface-variant pt-4 mb-6 flex justify-between items-center">
                  <span class="font-label-sm text-xs uppercase tracking-widest font-semibold text-primary">Total</span>
                  <span class="font-display text-2xl font-bold text-primary">$${total.toFixed(2)}</span>
                </div>

                <a href="#checkout" class="w-full bg-primary text-on-primary font-label-sm text-xs uppercase tracking-widest py-4 rounded-lg hover:bg-secondary transition-colors shadow-xl flex items-center justify-center gap-2 block text-center">
                  <span>Proceed to Checkout</span>
                  <span class="material-symbols-outlined text-base">arrow_forward</span>
                </a>

                <div class="mt-4 text-center text-xs text-outline flex justify-center items-center gap-2">
                  <span class="material-symbols-outlined text-sm">lock</span>
                  <span>256-Bit SSL Encrypted Checkout</span>
                </div>
              </div>
            </div>

          </div>
        `}
      </div>
    `;
  }

  function initCartInteractions() {
    document.querySelectorAll('.qty-change-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-index'));
        const delta = parseInt(btn.getAttribute('data-delta'));
        if (state.cart[idx]) {
          state.cart[idx].quantity += delta;
          if (state.cart[idx].quantity <= 0) {
            state.cart.splice(idx, 1);
          }
          saveState();
          handleRoute();
        }
      });
    });

    document.querySelectorAll('.remove-cart-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-index'));
        if (state.cart[idx]) {
          state.cart.splice(idx, 1);
          saveState();
          handleRoute();
        }
      });
    });

    const promoForm = document.getElementById('promo-form');
    if (promoForm) {
      promoForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = document.getElementById('promo-input').value.trim().toUpperCase();
        if (val === 'VELORA10') {
          state.appliedPromo = { code: 'VELORA10', discountPct: 0.10 };
          showToast('Promo code VELORA10 applied (10% OFF)', 'local_offer');
        } else if (val) {
          showToast('Invalid promo code. Try "VELORA10"', 'error');
        }
        handleRoute();
      });
    }

    const removePromo = document.getElementById('remove-promo');
    if (removePromo) {
      removePromo.addEventListener('click', () => {
        state.appliedPromo = { code: null, discountPct: 0 };
        handleRoute();
      });
    }
  }

  // 5. CHECKOUT VIEW
  function renderCheckoutView() {
    const cartItems = state.cart.map(item => {
      const prod = PRODUCTS.find(p => p.id === item.id);
      return { ...item, product: prod };
    }).filter(i => i.product);

    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const discount = subtotal * (state.appliedPromo.discountPct || 0);
    const shipping = subtotal >= 100 || subtotal === 0 ? 0 : 15;
    const total = subtotal - discount + shipping;

    return `
      <div class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-8 md:py-12">
        <!-- Progress bar header -->
        <nav aria-label="Progress" class="mb-8">
          <ol class="flex items-center space-x-4 font-label-sm text-xs uppercase tracking-widest">
            <li class="flex items-center text-primary font-semibold">
              <span class="material-symbols-outlined mr-1 text-sm">check_circle</span> 1. Contact & Delivery
            </li>
            <li><span class="material-symbols-outlined text-outline-variant">chevron_right</span></li>
            <li class="flex items-center text-primary font-semibold border-b-2 border-primary pb-1">
              2. Payment & Review
            </li>
          </ol>
        </nav>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <!-- Checkout Forms Left Column -->
          <div class="lg:col-span-7 space-y-8">
            
            <!-- Contact Info -->
            <div class="bg-surface-container-lowest p-6 rounded-2xl border border-surface-variant shadow-sm">
              <h3 class="font-headline-md text-lg font-semibold mb-4">Contact Details</h3>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="input-label">Email Address</label>
                  <input type="email" required value="${state.user.email}" class="input-field text-sm"/>
                </div>
                <div>
                  <label class="input-label">Mobile Phone</label>
                  <input type="tel" required value="${state.user.phone}" class="input-field text-sm"/>
                </div>
              </div>
            </div>

            <!-- Shipping Address -->
            <div class="bg-surface-container-lowest p-6 rounded-2xl border border-surface-variant shadow-sm">
              <h3 class="font-headline-md text-lg font-semibold mb-4">Shipping Address</h3>
              <div class="space-y-4">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label class="input-label">First Name</label>
                    <input type="text" required value="Alex" class="input-field text-sm"/>
                  </div>
                  <div>
                    <label class="input-label">Last Name</label>
                    <input type="text" required value="Carter" class="input-field text-sm"/>
                  </div>
                </div>

                <div>
                  <label class="input-label">Street Address</label>
                  <input type="text" required value="740 Park Avenue, Apt 14B" class="input-field text-sm"/>
                </div>

                <div class="grid grid-cols-3 gap-4">
                  <div>
                    <label class="input-label">City</label>
                    <input type="text" required value="New York" class="input-field text-sm"/>
                  </div>
                  <div>
                    <label class="input-label">State</label>
                    <input type="text" required value="NY" class="input-field text-sm"/>
                  </div>
                  <div>
                    <label class="input-label">ZIP Code</label>
                    <input type="text" required value="10021" class="input-field text-sm"/>
                  </div>
                </div>
              </div>
            </div>

            <!-- Shipping Method Selection -->
            <div class="bg-surface-container-lowest p-6 rounded-2xl border border-surface-variant shadow-sm">
              <h3 class="font-headline-md text-lg font-semibold mb-4">Delivery Speed</h3>
              <div class="space-y-3">
                <label class="radio-card flex items-center justify-between p-4 rounded-xl border border-primary bg-surface-container-low cursor-pointer">
                  <div class="flex items-center gap-3">
                    <input type="radio" name="shipping" checked class="custom-radio"/>
                    <div>
                      <h4 class="font-label-sm text-xs uppercase font-semibold text-primary">Velora Express Air</h4>
                      <p class="text-xs text-on-surface-variant">2-3 Business Days Delivery</p>
                    </div>
                  </div>
                  <span class="font-label-sm text-xs font-semibold text-primary">${shipping === 0 ? 'FREE' : '$15.00'}</span>
                </label>
              </div>
            </div>

            <!-- Payment Options -->
            <div class="bg-surface-container-lowest p-6 rounded-2xl border border-surface-variant shadow-sm">
              <h3 class="font-headline-md text-lg font-semibold mb-4">Payment Method</h3>
              <div class="space-y-4">
                <div class="grid grid-cols-2 gap-4">
                  <div>
                    <label class="input-label">Card Number</label>
                    <input type="text" placeholder="4242 •••• •••• 4242" value="4242 8890 1234 4242" class="input-field text-sm"/>
                  </div>
                  <div>
                    <label class="input-label">Cardholder Name</label>
                    <input type="text" value="ALEX CARTER" class="input-field text-sm uppercase"/>
                  </div>
                </div>
                <div class="grid grid-cols-2 gap-4">
                  <div>
                    <label class="input-label">Expiry Date</label>
                    <input type="text" placeholder="MM/YY" value="12/28" class="input-field text-sm"/>
                  </div>
                  <div>
                    <label class="input-label">CVV</label>
                    <input type="text" placeholder="123" value="888" class="input-field text-sm"/>
                  </div>
                </div>
              </div>
            </div>

            <button id="place-order-btn" class="w-full bg-primary text-on-primary font-label-sm text-xs uppercase tracking-widest py-5 rounded-xl hover:bg-secondary transition-colors shadow-2xl flex items-center justify-center gap-2">
              <span class="material-symbols-outlined text-lg">verified</span>
              <span>Place Order — $${total.toFixed(2)}</span>
            </button>

          </div>

          <!-- Order Summary Right Column -->
          <div class="lg:col-span-5">
            <div class="bg-surface-container-lowest p-6 rounded-2xl border border-surface-variant shadow-md sticky top-24">
              <h3 class="font-headline-md text-lg font-semibold mb-4 pb-3 border-b border-surface-variant">
                Order Items (${cartItems.length})
              </h3>

              <div class="space-y-4 max-h-80 overflow-y-auto mb-6 divide-y divide-surface-variant/40">
                ${cartItems.map(item => `
                  <div class="flex items-center gap-4 pt-3">
                    <img src="${item.product.mainImage}" alt="${item.product.name}" class="w-16 h-20 object-cover rounded-lg bg-surface-variant shrink-0"/>
                    <div class="flex-grow">
                      <h4 class="font-body-md text-sm font-medium text-primary">${item.product.name}</h4>
                      <p class="text-xs text-on-surface-variant font-label-sm uppercase">${item.color} / ${item.size}</p>
                      <p class="text-xs text-outline mt-1">Qty: ${item.quantity}</p>
                    </div>
                    <span class="font-label-sm text-sm font-semibold text-primary">$${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                `).join('')}
              </div>

              <div class="border-t border-surface-variant pt-4 space-y-2 text-sm text-on-surface-variant">
                <div class="flex justify-between">
                  <span>Subtotal</span>
                  <span>$${subtotal.toFixed(2)}</span>
                </div>
                ${discount > 0 ? `
                  <div class="flex justify-between text-secondary">
                    <span>Discount</span>
                    <span>-$${discount.toFixed(2)}</span>
                  </div>
                ` : ''}
                <div class="flex justify-between">
                  <span>Shipping</span>
                  <span>${shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div class="flex justify-between text-base font-bold text-primary pt-3 border-t border-surface-variant">
                  <span>Total</span>
                  <span>$${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    `;
  }

  function initCheckoutInteractions() {
    const placeBtn = document.getElementById('place-order-btn');
    if (placeBtn) {
      placeBtn.addEventListener('click', () => {
        const orderId = `VLR-${Math.floor(100000 + Math.random() * 900000)}-X`;
        const cartItems = state.cart.map(item => {
          const prod = PRODUCTS.find(p => p.id === item.id);
          return {
            productId: item.id,
            name: prod ? prod.name : 'Velora Item',
            color: item.color,
            size: item.size,
            price: item.price,
            quantity: item.quantity,
            image: prod ? prod.mainImage : ''
          };
        });

        const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const discount = subtotal * (state.appliedPromo.discountPct || 0);
        const shipping = subtotal >= 100 || subtotal === 0 ? 0 : 15;
        const total = subtotal - discount + shipping;

        const newOrder = {
          id: orderId,
          date: new Date().toISOString().split('T')[0],
          estimatedDelivery: 'Oct 24 - Oct 26',
          status: 'Confirmed',
          total: total,
          items: cartItems
        };

        state.orders.unshift(newOrder);
        state.cart = [];
        state.appliedPromo = { code: null, discountPct: 0 };
        saveState();

        window.location.hash = `#order-confirmed?orderId=${orderId}`;
      });
    }
  }

  // 6. ORDER CONFIRMED VIEW
  function renderOrderConfirmedView(orderId) {
    const order = state.orders.find(o => o.id === orderId) || state.orders[0];

    return `
      <div class="max-w-2xl mx-auto px-margin-mobile py-12 md:py-20 text-center">
        <!-- SVG Success Checkmark Animation -->
        <div class="mb-8 relative w-24 h-24 mx-auto flex items-center justify-center animate-fade-in-up">
          <div class="absolute inset-0 bg-secondary-container/30 rounded-full blur-xl scale-125"></div>
          <svg class="w-full h-full text-secondary relative z-10" fill="none" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <circle class="opacity-20" cx="50" cy="50" r="48" stroke="currentColor" stroke-width="4"></circle>
            <path class="success-check-path" d="M25 50 L45 70 L75 30" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"></path>
          </svg>
        </div>

        <div class="animate-fade-in-up">
          <span class="font-label-sm text-xs uppercase tracking-[0.2em] text-secondary font-semibold">Payment Successful</span>
          <h1 class="font-display text-3xl md:text-5xl font-semibold text-primary mt-1 mb-3">ORDER CONFIRMED</h1>
          <p class="text-on-surface-variant text-sm md:text-base max-w-md mx-auto leading-relaxed">
            Thank you for choosing VELORA. We have dispatched a confirmation email with tracking details.
          </p>
        </div>

        <!-- Details Card -->
        <div class="bg-surface-container-lowest border border-surface-variant rounded-2xl p-6 md:p-8 mt-10 shadow-lg text-left animate-fade-in-up">
          <div class="flex justify-between items-center border-b border-surface-variant pb-4 mb-6">
            <div>
              <p class="font-label-sm text-xs text-outline uppercase">Order Reference</p>
              <p class="font-body-md font-semibold text-primary text-base">${order ? order.id : orderId}</p>
            </div>
            <div class="text-right">
              <p class="font-label-sm text-xs text-outline uppercase">Estimated Delivery</p>
              <p class="font-body-md font-semibold text-secondary text-base">${order ? order.estimatedDelivery : 'Oct 24 - Oct 26'}</p>
            </div>
          </div>

          <!-- Items list -->
          <div class="space-y-4 mb-6">
            <p class="font-label-sm text-xs uppercase tracking-widest text-outline">Purchased Items</p>
            ${(order ? order.items : []).map(item => `
              <div class="flex items-center gap-4">
                <img src="${item.image}" alt="${item.name}" class="w-16 h-20 object-cover rounded-lg bg-surface-variant shrink-0"/>
                <div class="flex-grow">
                  <h4 class="font-body-md text-sm font-medium text-primary">${item.name}</h4>
                  <p class="text-xs text-on-surface-variant font-label-sm uppercase">${item.color} / ${item.size}</p>
                </div>
                <div class="text-right">
                  <p class="font-label-sm text-sm font-semibold text-primary">$${item.price.toFixed(2)}</p>
                  <p class="text-xs text-outline">Qty: ${item.quantity}</p>
                </div>
              </div>
            `).join('')}
          </div>

          <div class="border-t border-surface-variant pt-4 flex justify-between items-center font-bold text-primary text-lg">
            <span>Total Paid</span>
            <span>$${order ? order.total.toFixed(2) : '0.00'}</span>
          </div>
        </div>

        <div class="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <a href="#account?tab=orders" class="bg-primary text-on-primary px-8 py-4 rounded-lg font-label-sm text-xs uppercase tracking-widest hover:bg-secondary transition-colors">
            Track Order In Account
          </a>
          <a href="#shop" class="bg-surface-container-low text-primary px-8 py-4 rounded-lg font-label-sm text-xs uppercase tracking-widest border border-outline-variant hover:bg-surface-variant transition-colors">
            Continue Shopping
          </a>
        </div>
      </div>
    `;
  }

  // 7. MY ACCOUNT VIEW
  function renderAccountView(activeTab = 'orders') {
    const wishlistItems = state.wishlist.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);

    return `
      <div class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-8 md:py-12">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          <!-- Profile Sidebar -->
          <div class="md:col-span-4 flex flex-col gap-6">
            <div class="bg-surface-container-lowest border border-surface-variant rounded-2xl p-6 flex flex-col items-center text-center shadow-sm">
              <div class="w-24 h-24 rounded-full overflow-hidden border-2 border-surface-variant mb-4 shadow-md">
                <img src="${state.user.avatar}" alt="${state.user.name}" class="w-full h-full object-cover"/>
              </div>
              <h2 class="font-headline-md text-xl font-semibold text-primary">${state.user.name}</h2>
              <span class="font-label-sm text-[10px] uppercase tracking-widest bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full mt-2 font-bold">
                ${state.user.membership}
              </span>
              <p class="text-xs text-on-surface-variant mt-3">${state.user.email}</p>
            </div>

            <!-- Tab Menu Navigation -->
            <div class="bg-surface-container-lowest border border-surface-variant rounded-2xl p-3 flex flex-col gap-1 shadow-sm">
              <a href="#account?tab=orders" class="flex items-center gap-3 p-3 rounded-xl font-label-sm text-xs uppercase tracking-widest transition-colors ${activeTab === 'orders' ? 'bg-primary text-on-primary font-semibold' : 'text-on-surface-variant hover:bg-surface-container-low'}">
                <span class="material-symbols-outlined text-sm">package_2</span>
                <span>Order History (${state.orders.length})</span>
              </a>
              <a href="#account?tab=wishlist" class="flex items-center gap-3 p-3 rounded-xl font-label-sm text-xs uppercase tracking-widest transition-colors ${activeTab === 'wishlist' ? 'bg-primary text-on-primary font-semibold' : 'text-on-surface-variant hover:bg-surface-container-low'}">
                <span class="material-symbols-outlined text-sm">favorite</span>
                <span>Wishlist (${state.wishlist.length})</span>
              </a>
              <a href="#account?tab=addresses" class="flex items-center gap-3 p-3 rounded-xl font-label-sm text-xs uppercase tracking-widest transition-colors ${activeTab === 'addresses' ? 'bg-primary text-on-primary font-semibold' : 'text-on-surface-variant hover:bg-surface-container-low'}">
                <span class="material-symbols-outlined text-sm">location_on</span>
                <span>Saved Addresses</span>
              </a>
              <a href="#account?tab=settings" class="flex items-center gap-3 p-3 rounded-xl font-label-sm text-xs uppercase tracking-widest transition-colors ${activeTab === 'settings' ? 'bg-primary text-on-primary font-semibold' : 'text-on-surface-variant hover:bg-surface-container-low'}">
                <span class="material-symbols-outlined text-sm">settings</span>
                <span>Account Settings</span>
              </a>
            </div>
          </div>

          <!-- Main Account Tab Content -->
          <div class="md:col-span-8">
            ${activeTab === 'orders' ? renderOrdersTab() : ''}
            ${activeTab === 'wishlist' ? renderWishlistTab(wishlistItems) : ''}
            ${activeTab === 'addresses' ? renderAddressesTab() : ''}
            ${activeTab === 'settings' ? renderSettingsTab() : ''}
          </div>

        </div>
      </div>
    `;
  }

  function renderOrdersTab() {
    return `
      <div class="space-y-6">
        <h3 class="font-headline-md text-2xl font-semibold text-primary">Order History</h3>
        ${state.orders.length === 0 ? `
          <p class="text-sm text-on-surface-variant">No orders placed yet.</p>
        ` : `
          <div class="space-y-4">
            ${state.orders.map(order => `
              <div class="bg-surface-container-lowest border border-surface-variant rounded-2xl p-6 shadow-sm">
                <div class="flex flex-col sm:flex-row justify-between sm:items-center pb-4 border-b border-surface-variant gap-2">
                  <div>
                    <span class="font-label-sm text-xs text-outline uppercase">Order ID</span>
                    <p class="font-body-md font-semibold text-primary">${order.id}</p>
                  </div>
                  <div class="flex items-center gap-4">
                    <span class="font-label-sm text-xs uppercase tracking-widest px-3 py-1 rounded-full ${order.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-800' : 'bg-secondary-container text-on-secondary-container'}">
                      ${order.status}
                    </span>
                    <span class="font-label-sm text-sm font-bold text-primary">$${order.total.toFixed(2)}</span>
                  </div>
                </div>

                <div class="py-4 space-y-3">
                  ${order.items.map(item => `
                    <div class="flex items-center gap-4">
                      <img src="${item.image}" alt="${item.name}" class="w-12 h-16 object-cover rounded-lg bg-surface-variant shrink-0"/>
                      <div class="flex-grow">
                        <h4 class="font-body-md text-sm font-medium text-primary">${item.name}</h4>
                        <p class="text-xs text-on-surface-variant">${item.color} / ${item.size}</p>
                      </div>
                      <span class="text-xs text-outline">Qty: ${item.quantity}</span>
                    </div>
                  `).join('')}
                </div>

                <div class="pt-3 border-t border-surface-variant/40 flex justify-between items-center text-xs text-on-surface-variant">
                  <span>Placed on ${order.date}</span>
                  <span>Est. Delivery: ${order.estimatedDelivery}</span>
                </div>
              </div>
            `).join('')}
          </div>
        `}
      </div>
    `;
  }

  function renderWishlistTab(wishlistItems) {
    return `
      <div class="space-y-6">
        <h3 class="font-headline-md text-2xl font-semibold text-primary">Saved Wishlist (${wishlistItems.length})</h3>
        ${wishlistItems.length === 0 ? `
          <div class="py-12 text-center bg-surface-container-low rounded-2xl">
            <span class="material-symbols-outlined text-4xl text-outline mb-2">favorite_border</span>
            <p class="text-sm text-on-surface-variant">Your wishlist is currently empty.</p>
            <a href="#shop" class="inline-block mt-4 bg-primary text-on-primary px-6 py-3 rounded-lg font-label-sm text-xs uppercase tracking-widest">
              Browse Collections
            </a>
          </div>
        ` : `
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-4">
            ${wishlistItems.map(p => `
              <div class="bg-surface-container-lowest border border-surface-variant rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
                <div>
                  <a href="#product/${p.id}">
                    <img src="${p.mainImage}" alt="${p.name}" class="aspect-[3/4] object-cover w-full"/>
                  </a>
                  <div class="p-3">
                    <h4 class="font-body-md text-sm text-primary font-medium hover:underline truncate">${p.name}</h4>
                    <p class="font-label-sm text-xs font-semibold text-primary mt-1">$${p.price}</p>
                  </div>
                </div>
                <div class="p-3 pt-0 flex gap-2">
                  <button onclick="window.VeloraApp.addToCart('${p.id}');" class="flex-grow bg-primary text-on-primary py-2 rounded-lg font-label-sm text-[10px] uppercase tracking-widest">
                    Move to Bag
                  </button>
                  <button onclick="window.VeloraApp.toggleWishlist('${p.id}');" class="p-2 text-outline hover:text-error">
                    <span class="material-symbols-outlined text-sm">delete</span>
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        `}
      </div>
    `;
  }

  function renderAddressesTab() {
    return `
      <div class="space-y-6">
        <div class="flex justify-between items-center">
          <h3 class="font-headline-md text-2xl font-semibold text-primary">Saved Addresses</h3>
          <button onclick="alert('Address saved to profile.');" class="bg-primary text-on-primary px-4 py-2 rounded-lg font-label-sm text-xs uppercase tracking-widest">
            + Add New Address
          </button>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${state.user.addresses.map(addr => `
            <div class="bg-surface-container-lowest border border-surface-variant rounded-2xl p-6 shadow-sm">
              <div class="flex justify-between items-center mb-3">
                <span class="font-label-sm text-xs font-bold uppercase text-primary">${addr.tag}</span>
                ${addr.isDefault ? `<span class="bg-surface-container-high text-primary font-label-sm text-[10px] uppercase px-2 py-0.5 rounded">Default</span>` : ''}
              </div>
              <p class="text-sm font-semibold text-primary">${addr.name}</p>
              <p class="text-xs text-on-surface-variant mt-1 leading-relaxed">
                ${addr.street}<br/>
                ${addr.city}, ${addr.state} ${addr.zip}<br/>
                ${addr.country}
              </p>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderSettingsTab() {
    return `
      <div class="bg-surface-container-lowest border border-surface-variant rounded-2xl p-6 shadow-sm space-y-6">
        <h3 class="font-headline-md text-2xl font-semibold text-primary">Account Settings</h3>
        <form id="profile-form" class="space-y-4">
          <div>
            <label class="input-label">Full Name</label>
            <input id="profile-name" type="text" value="${state.user.name}" class="input-field text-sm"/>
          </div>
          <div>
            <label class="input-label">Email Address</label>
            <input id="profile-email" type="email" value="${state.user.email}" class="input-field text-sm"/>
          </div>
          <div>
            <label class="input-label">Phone Number</label>
            <input id="profile-phone" type="tel" value="${state.user.phone}" class="input-field text-sm"/>
          </div>
          <button type="submit" class="bg-primary text-on-primary px-8 py-3 rounded-lg font-label-sm text-xs uppercase tracking-widest">
            Save Profile Updates
          </button>
        </form>
      </div>
    `;
  }

  function initAccountInteractions(activeTab) {
    if (activeTab === 'settings') {
      const form = document.getElementById('profile-form');
      if (form) {
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          state.user.name = document.getElementById('profile-name').value;
          state.user.email = document.getElementById('profile-email').value;
          state.user.phone = document.getElementById('profile-phone').value;
          showToast('Profile information updated successfully', 'check_circle');
          handleRoute();
        });
      }
    }
  }

  // --- GLOBAL MODALS & UI LISTENERS ---
  function initGlobalListeners() {
    // Hash change router listener
    window.addEventListener('hashchange', handleRoute);

    // Initial Badge update
    updateBadges();

    // Mobile nav drawer toggles
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const closeMobileNav = document.getElementById('close-mobile-nav');
    const mobileNavDrawer = document.getElementById('mobile-nav-drawer');

    if (mobileMenuBtn && mobileNavDrawer) {
      mobileMenuBtn.addEventListener('click', () => {
        mobileNavDrawer.classList.remove('opacity-0', 'pointer-events-none');
        const content = mobileNavDrawer.querySelector('.drawer-content');
        if (content) content.classList.remove('-translate-x-full');
      });
    }

    if (closeMobileNav && mobileNavDrawer) {
      const closeNav = () => {
        const content = mobileNavDrawer.querySelector('.drawer-content');
        if (content) content.classList.add('-translate-x-full');
        setTimeout(() => mobileNavDrawer.classList.add('opacity-0', 'pointer-events-none'), 200);
      };
      closeMobileNav.addEventListener('click', closeNav);
      mobileNavDrawer.addEventListener('click', (e) => {
        if (e.target === mobileNavDrawer) closeNav();
      });
      document.querySelectorAll('.mobile-nav-item').forEach(item => item.addEventListener('click', closeNav));
    }

    // Search modal triggers
    const searchTriggerBtn = document.getElementById('search-trigger-btn');
    const closeSearchModal = document.getElementById('close-search-modal');
    const searchModal = document.getElementById('search-modal');
    const searchInput = document.getElementById('search-modal-input');

    if (searchTriggerBtn && searchModal) {
      searchTriggerBtn.addEventListener('click', () => {
        searchModal.classList.remove('opacity-0', 'pointer-events-none');
        if (searchInput) searchInput.focus();
      });
    }

    if (closeSearchModal && searchModal) {
      const closeSearch = () => searchModal.classList.add('opacity-0', 'pointer-events-none');
      closeSearchModal.addEventListener('click', closeSearch);
      searchModal.addEventListener('click', (e) => {
        if (e.target === searchModal) closeSearch();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const val = searchInput.value.trim();
          if (val) {
            searchModal.classList.add('opacity-0', 'pointer-events-none');
            window.location.hash = `#shop?q=${encodeURIComponent(val)}`;
          }
        }
      });
    }

    document.querySelectorAll('.search-tag-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (searchModal) searchModal.classList.add('opacity-0', 'pointer-events-none');
        window.location.hash = `#shop?q=${encodeURIComponent(btn.textContent.trim())}`;
      });
    });

    // Size Guide modal
    document.addEventListener('click', (e) => {
      if (e.target && e.target.id === 'open-size-guide') {
        const sizeModal = document.getElementById('size-guide-modal');
        if (sizeModal) sizeModal.classList.remove('opacity-0', 'pointer-events-none');
      }
    });

    const closeSizeGuide = document.getElementById('close-size-guide');
    const sizeGuideModal = document.getElementById('size-guide-modal');
    if (closeSizeGuide && sizeGuideModal) {
      closeSizeGuide.addEventListener('click', () => sizeGuideModal.classList.add('opacity-0', 'pointer-events-none'));
      sizeGuideModal.addEventListener('click', (e) => {
        if (e.target === sizeGuideModal) sizeGuideModal.classList.add('opacity-0', 'pointer-events-none');
      });
    }

    // Newsletter subscription form
    const newsForm = document.getElementById('footer-newsletter-form');
    if (newsForm) {
      newsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Thank you for subscribing to VELORA Journal', 'mark_email_read');
        newsForm.reset();
      });
    }
  }

  // --- INITIALIZATION ---
  document.addEventListener('DOMContentLoaded', () => {
    initGlobalListeners();
    handleRoute();
  });

  // Export methods globally for inline onclick handlers
  window.VeloraApp = {
    addToCart,
    toggleWishlist
  };

})();
