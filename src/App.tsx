import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  Sparkles, 
  ShieldCheck, 
  Bike, 
  Clock, 
  MapPin, 
  CheckCircle, 
  ChevronRight, 
  Award, 
  Heart,
  Star,
  Users,
  MessageSquare,
  BadgeAlert,
  ArrowRight,
  Plus,
  Minus,
  Check,
  Phone
} from 'lucide-react';

import Header from './components/Header';
import Footer from './components/Footer';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import InteractiveMap from './components/InteractiveMap';
import Cart from './components/Cart';
import CheckoutForm from './components/CheckoutForm';

import { Product, CartItem, Order, Review } from './types';
import { PRODUCTS, REVIEWS, TRANSLATIONS } from './data';

export default function App() {
  // Locale State
  const [activeLang, setActiveLang] = useState<'kg' | 'ru'>('kg');
  
  // Cart state
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [deliveryType, setDeliveryType] = useState<'standard' | 'express' | 'eco'>('eco');

  // Modal active states
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);

  // Reviews state (to support local creation)
  const [reviews, setReviews] = useState<Review[]>(REVIEWS);
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState(false);
  const [selectedProductReview, setSelectedProductReview] = useState(PRODUCTS[0].id);

  // Toast notice
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Load cart from localstorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('arashan_cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (e) {
        console.error('Failed to load cart', e);
      }
    }
  }, []);

  // Save cart to localstorage on change
  const saveCart = (items: CartItem[]) => {
    setCartItems(items);
    localStorage.setItem('arashan_cart', JSON.stringify(items));
  };

  // Helper translations
  const t = TRANSLATIONS[activeLang];
  const isKg = activeLang === 'kg';

  // Cart operations
  const handleAddToCart = (product: Product) => {
    const existing = cartItems.find(item => item.product.id === product.id);
    let updated: CartItem[];
    if (existing) {
      updated = cartItems.map(item => 
        item.product.id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      updated = [...cartItems, { product, quantity: 1 }];
    }
    saveCart(updated);
    showToast(activeLang === 'kg' ? 'Себетке ийгиликтүү кошулду' : 'Успешно добавлено в корзину');
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    const updated = cartItems.map(item => {
      if (item.product.id === productId) {
        const newQty = item.quantity + delta;
        return { ...item, quantity: newQty < 1 ? 1 : newQty };
      }
      return item;
    });
    saveCart(updated);
  };

  const handleRemoveItem = (productId: string) => {
    const updated = cartItems.filter(item => item.product.id !== productId);
    saveCart(updated);
    showToast(activeLang === 'kg' ? 'Товар өчүрүлдү' : 'Товар удален из корзины');
  };

  // Toast trigger
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Sourcing coordinates scroll
  const handleScrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Handle Checkout success
  const handleOrderSubmitted = (order: Order) => {
    setActiveOrder(order);
    setIsCheckoutOpen(false);
    setIsCartOpen(false);
    saveCart([]); // clear cart
  };

  // Handle user review submit
  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewText.trim()) return;

    const matchedProduct = PRODUCTS.find(p => p.id === selectedProductReview) || PRODUCTS[0];

    const newReview: Review = {
      id: 'rev-' + Date.now(),
      userName: reviewName,
      rating: reviewRating,
      textKg: reviewText,
      textRu: reviewText, // Use same for both simplified
      date: new Date().toLocaleDateString('ru-RU'),
      productNameKg: matchedProduct.nameKg,
      productNameRu: matchedProduct.nameRu,
      verified: true
    };

    setReviews([newReview, ...reviews]);
    setReviewName('');
    setReviewText('');
    setReviewRating(5);
    setReviewSuccess(true);
    setTimeout(() => {
      setReviewSuccess(false);
    }, 5000);
  };

  return (
    <div className="min-h-screen bg-amber-50/20 font-sans text-emerald-950 selection:bg-gold-200 selection:text-gold-900 overflow-x-hidden">
      
      {/* Toast notification banner */}
      {toastMessage && (
        <div className="fixed bottom-6 left-6 z-50 bg-emerald-950 border border-gold-500/30 text-gold-200 px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-2.5 animate-in slide-in-from-bottom duration-300">
          <Sparkles className="w-4 h-4 text-gold-400" />
          <span className="text-xs font-semibold font-mono uppercase tracking-wider">{toastMessage}</span>
        </div>
      )}

      {/* Main Header Component */}
      <Header 
        activeLang={activeLang} 
        onChangeLang={setActiveLang} 
        cartItems={cartItems} 
        onOpenCart={() => setIsCartOpen(true)}
        onScrollToSection={handleScrollToSection}
      />

      {/* HERO SECTION */}
      <section id="hero" className="relative bg-emerald-950 text-white overflow-hidden py-16 md:py-28 min-h-[500px] flex items-center">
        
        {/* Mountains hero image background with custom overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/src/assets/images/kyrgyz_mountains_hero_1783159588559.jpg" 
            alt="Kyrgyz Mountains" 
            className="w-full h-full object-cover opacity-35 filter brightness-90"
            referrerPolicy="no-referrer"
          />
          {/* Radial gradient shading for dark luxury contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-950 via-emerald-950/70 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-emerald-950 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-2xl lg:max-w-3xl space-y-6 md:space-y-8 text-left">
            
            {/* Elegant small intro banner */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-gold-500/30 py-1.5 px-4 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-gold-400" />
              <span className="text-[10px] md:text-xs font-mono font-medium tracking-widest uppercase text-gold-300">
                {activeLang === 'kg' ? 'Ала-Тоонун Көнбөгөн Тазалыгы' : 'Первозданная Чистота Ала-Тоо'}
              </span>
            </div>

            {/* Main Catchy Heading */}
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none text-white">
              {activeLang === 'kg' ? (
                <>
                  Премиум класстагы <br className="hidden sm:inline" />
                  <span className="text-gold-400 font-serif italic">эко-продуктылар</span>
                </>
              ) : (
                <>
                  Премиум эко-продукты <br className="hidden sm:inline" />
                  <span className="text-gold-400 font-serif italic">высочайшего качества</span>
                </>
              )}
            </h2>

            {/* Sourcing pitch */}
            <p className="text-emerald-100/90 text-sm md:text-lg max-w-xl leading-relaxed">
              {activeLang === 'kg' ? (
                'Биздин тоо балыбыз, табигый жаңгактарыбыз жана альпы чайларыбыз деңиз деңгээлинен 2000 метрден ашык бийиктикте, экологиялык таза шарттарда кол менен чогултулат.'
              ) : (
                'Наш горный мед, дикие грецкие орехи и альпийские чаи собираются вручную на высоте более 2000 метров в чистейших биосферных регионах Кыргызстана.'
              )}
            </p>

            {/* Delivery Highlight lines */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/10 pt-6 max-w-xl">
              <div className="flex items-center gap-2.5 text-xs text-gold-200">
                <Bike className="w-5 h-5 text-gold-400 shrink-0" />
                <span>{activeLang === 'kg' ? 'Шаар ичинде акысыз вело-жеткирүү' : 'Бесплатная велодоставка'}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-gold-200">
                <Clock className="w-5 h-5 text-gold-400 shrink-0" />
                <span>{activeLang === 'kg' ? 'Экспресс-жеткирүү (2 саат)' : 'Экспресс-доставка (2 часа)'}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-gold-200">
                <ShieldCheck className="w-5 h-5 text-gold-400 shrink-0" />
                <span>{activeLang === 'kg' ? 'Лабораториялык Сапат' : 'Лабораторный контроль'}</span>
              </div>
            </div>

            {/* Primary Action Button */}
            <div className="pt-4 flex flex-wrap gap-4">
              <button
                onClick={() => handleScrollToSection('catalog')}
                className="py-4 px-8 rounded-2xl bg-gold-500 text-emerald-950 font-serif font-bold hover:bg-gold-400 hover:scale-105 active:scale-95 transition-all text-sm md:text-md shadow-xl flex items-center gap-2 focus:outline-none cursor-pointer"
                id="hero-shop-now-btn"
              >
                <span>{t.orderCall}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <button
                onClick={() => handleScrollToSection('map')}
                className="py-4 px-8 rounded-2xl bg-white/10 border border-white/20 hover:bg-white/15 text-white font-medium text-sm md:text-md transition-all flex items-center gap-2 focus:outline-none cursor-pointer"
                id="hero-learn-sourcing-btn"
              >
                <span>{activeLang === 'kg' ? 'Жыйноо Картасы' : 'География Сбора'}</span>
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* WHY CHOOSE US (SENSORY ACCENTS) */}
      <section id="why-us" className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Centered title */}
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-[10px] font-mono text-gold-700 tracking-widest uppercase block mb-2 font-bold">
              {activeLang === 'kg' ? 'БИЗДИН ПРИНЦИПТЕР' : 'НАШИ ПРИНЦИПЫ'}
            </span>
            <h3 className="font-serif text-3xl md:text-4xl font-bold text-emerald-950 mb-4">
              {t.whyChooseUs}
            </h3>
            <p className="text-emerald-900/70 text-sm leading-relaxed">
              {activeLang === 'kg' 
                ? 'Биз сапаттын эң жогорку стандарттарын сактап, өлкөнүн жаратылыш ресурстарын баалайбыз.'
                : 'Мы соблюдаем бескомпромиссные стандарты экологичности, поддерживая биосферу Кыргызстана.'
              }
            </p>
          </div>

          {/* Feature Grid layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Principle 1 */}
            <div className="p-8 rounded-3xl bg-gold-50/20 border border-gold-200/30 hover:border-gold-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-2xl bg-gold-100 flex items-center justify-center text-gold-700 mb-6 group-hover:scale-110 transition-transform">
                <Sparkles className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-lg font-bold text-emerald-950 mb-2.5">
                {t.why1Title}
              </h4>
              <p className="text-emerald-900/70 text-xs leading-relaxed">
                {t.why1Desc}
              </p>
            </div>

            {/* Principle 2 */}
            <div className="p-8 rounded-3xl bg-gold-50/20 border border-gold-200/30 hover:border-gold-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-2xl bg-gold-100 flex items-center justify-center text-gold-700 mb-6 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-lg font-bold text-emerald-950 mb-2.5">
                {t.why2Title}
              </h4>
              <p className="text-emerald-900/70 text-xs leading-relaxed">
                {t.why2Desc}
              </p>
            </div>

            {/* Principle 3 */}
            <div className="p-8 rounded-3xl bg-gold-50/20 border border-gold-200/30 hover:border-gold-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-2xl bg-gold-100 flex items-center justify-center text-gold-700 mb-6 group-hover:scale-110 transition-transform">
                <Users className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-lg font-bold text-emerald-950 mb-2.5">
                {t.why3Title}
              </h4>
              <p className="text-emerald-900/70 text-xs leading-relaxed">
                {t.why3Desc}
              </p>
            </div>

            {/* Principle 4 */}
            <div className="p-8 rounded-3xl bg-gold-50/20 border border-gold-200/30 hover:border-gold-500/40 transition-colors group">
              <div className="w-12 h-12 rounded-2xl bg-gold-100 flex items-center justify-center text-gold-700 mb-6 group-hover:scale-110 transition-transform">
                <Bike className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-lg font-bold text-emerald-950 mb-2.5">
                {t.why4Title}
              </h4>
              <p className="text-emerald-900/70 text-xs leading-relaxed">
                {t.why4Desc}
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* CATALOG SECTION */}
      <section id="catalog" className="py-20 bg-amber-50/10 border-t border-gold-200/30 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Centered catalog title */}
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-[10px] font-mono text-gold-700 tracking-widest uppercase block mb-2 font-bold">
              {activeLang === 'kg' ? 'Органикалык Жыйнак' : 'Органическая Коллекция'}
            </span>
            <h3 className="font-serif text-3xl md:text-4xl font-bold text-emerald-950 mb-4">
              {activeLang === 'kg' ? 'Арашан Королдук Продуктылары' : 'Флагманская Линейка Арашан'}
            </h3>
            <p className="text-emerald-900/70 text-sm leading-relaxed">
              {activeLang === 'kg' 
                ? 'Бийик тоолордогу таза булак суулары жана байыркы токойлордон термелген чектелүү сериядагы өнүмдөрүбүз.'
                : 'Лимитированные серии органических сокровищ, выращенных на альпийской почве и наполненных солнечной энергией.'
              }
            </p>
          </div>

          {/* Catalog grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {PRODUCTS.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                activeLang={activeLang}
                onQuickAdd={handleAddToCart}
                onOpenDetails={(p) => setSelectedProduct(p)}
                isInCart={cartItems.some(item => item.product.id === product.id)}
              />
            ))}
          </div>

        </div>
      </section>

      {/* GEOGRAPHY / INTERACTIVE MAP SECTION */}
      <section id="map" className="py-20 bg-white border-t border-gold-200/30 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-[10px] font-mono text-gold-700 tracking-widest uppercase block mb-2 font-bold">
              {activeLang === 'kg' ? 'ЖЫЙНОО КАРТАСЫ' : 'КАРТА ПРОИСХОЖДЕНИЯ'}
            </span>
            <h3 className="font-serif text-3xl md:text-4xl font-bold text-emerald-950 mb-4">
              {t.sourcingMapTitle}
            </h3>
            <p className="text-emerald-900/70 text-sm leading-relaxed">
              {t.sourcingMapDesc}
            </p>
          </div>

          <InteractiveMap
            products={PRODUCTS}
            activeLang={activeLang}
            onSelectProduct={(p) => setSelectedProduct(p)}
          />

        </div>
      </section>

      {/* REVIEWS & VERIFICATION */}
      <section id="reviews" className="py-20 bg-amber-50/10 border-t border-gold-200/30 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Verified Reviews list */}
            <div className="lg:col-span-7 space-y-6">
              
              <div>
                <span className="text-[10px] font-mono text-gold-700 tracking-widest uppercase block mb-2 font-bold">
                  {activeLang === 'kg' ? 'СҮЙҮҮ ЖАНА ЫРААЗЫЧЫЛЫК' : 'ЛЮБОВЬ И БЛАГОДАРНОСТЬ'}
                </span>
                <h3 className="font-serif text-2xl md:text-3xl font-bold text-emerald-950 mb-4">
                  {t.customerReviews}
                </h3>
              </div>

              <div className="space-y-6">
                {reviews.map((rev) => (
                  <div key={rev.id} className="bg-white rounded-3xl p-6 border border-gold-200/30 shadow-sm relative overflow-hidden" id={`review-card-${rev.id}`}>
                    <div className="absolute top-0 left-0 h-full w-1 bg-gold-400" />
                    
                    <div className="flex items-center justify-between gap-4 mb-3.5">
                      <div>
                        <h5 className="font-serif font-bold text-emerald-950 text-sm">
                          {rev.userName}
                        </h5>
                        <span className="text-[10px] font-mono text-gold-700 block">
                          {rev.date} • {activeLang === 'kg' ? rev.productNameKg : rev.productNameRu}
                        </span>
                      </div>

                      {/* Stars */}
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-gold-400 text-gold-400' : 'text-gold-200'}`} 
                          />
                        ))}
                      </div>
                    </div>

                    <p className="text-xs md:text-sm text-emerald-900/80 leading-relaxed italic">
                      " {activeLang === 'kg' ? rev.textKg : rev.textRu} "
                    </p>

                    {rev.verified && (
                      <div className="flex items-center gap-1 mt-3 text-[10px] font-mono text-emerald-700 font-bold">
                        <Check className="w-3.5 h-3.5" />
                        <span>{t.verifiedBuyer}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>

            </div>

            {/* Right Column: Leave a feedback form */}
            <div className="lg:col-span-5 bg-white rounded-3xl p-8 border border-gold-200/40 shadow-lg relative">
              <h4 className="font-serif text-xl font-bold text-emerald-950 mb-2">
                {t.leaveReview}
              </h4>
              <p className="text-emerald-900/75 text-xs mb-6">
                {activeLang === 'kg' 
                  ? 'Сиздин пикириңиз бизге сапатыбызды дагы да жогорулатууга чоң түрткү берет.'
                  : 'Ваш честный отзыв вдохновляет нас улучшать стандарты упаковки и скорость доставки.'
                }
              </p>

              {reviewSuccess ? (
                <div className="p-6 bg-emerald-50 border border-emerald-150/40 rounded-2xl flex flex-col items-center text-center">
                  <CheckCircle className="w-12 h-12 text-emerald-600 mb-3" />
                  <p className="text-sm font-semibold text-emerald-950">
                    {t.successReview}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleReviewSubmit} className="space-y-4" id="feedback-rating-form">
                  
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono text-emerald-900 uppercase font-bold block">
                      {t.fullName}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={activeLang === 'kg' ? 'Кубатбеков Асылбек' : 'Абдыкадыров Адилет'}
                      value={reviewName}
                      onChange={(e) => setReviewName(e.target.value)}
                      className="w-full p-3 rounded-xl border border-gold-200 bg-gold-50/10 focus:outline-none focus:ring-2 focus:ring-gold-500/30 text-xs"
                      id="feedback-name-input"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* Select Product */}
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-mono text-emerald-900 uppercase font-bold block">
                        {isKg ? 'Тандалган өнүм' : 'Продукт'}
                      </label>
                      <select
                        value={selectedProductReview}
                        onChange={(e) => setSelectedProductReview(e.target.value)}
                        className="w-full p-3 rounded-xl border border-gold-200 bg-white focus:outline-none text-xs"
                        id="feedback-product-select"
                      >
                        {PRODUCTS.map(p => (
                          <option key={p.id} value={p.id}>
                            {activeLang === 'kg' ? p.nameKg.split(' ')[0] : p.nameRu.split(' ')[0]}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Star Rating select */}
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-mono text-emerald-900 uppercase font-bold block">
                        {t.yourRating}
                      </label>
                      <select
                        value={reviewRating}
                        onChange={(e) => setReviewRating(Number(e.target.value))}
                        className="w-full p-3 rounded-xl border border-gold-200 bg-white focus:outline-none text-xs font-bold text-gold-700"
                        id="feedback-rating-select"
                      >
                        <option value="5">★★★★★ (5)</option>
                        <option value="4">★★★★☆ (4)</option>
                        <option value="3">★★★☆☆ (3)</option>
                      </select>
                    </div>
                  </div>

                  {/* Comment box */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono text-emerald-900 uppercase font-bold block">
                      {t.yourComment}
                    </label>
                    <textarea
                      required
                      placeholder={activeLang === 'kg' ? 'Мага бал абдан жакты, даамы сонун экен...' : 'Очень понравился мед, текстура невероятная...'}
                      value={reviewText}
                      onChange={(e) => setReviewText(e.target.value)}
                      className="w-full p-3 rounded-xl border border-gold-200 bg-gold-50/10 focus:outline-none h-24 resize-none text-xs"
                      id="feedback-comment-input"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-emerald-950 hover:bg-emerald-900 text-gold-400 hover:text-white font-serif font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md focus:outline-none"
                    id="feedback-submit-btn"
                  >
                    {t.sendReview}
                  </button>

                </form>
              )}

            </div>

          </div>

        </div>
      </section>

      {/* DELIVERIES PROMO BRANDING */}
      <section className="bg-emerald-950 py-16 text-white text-center relative overflow-hidden border-t border-emerald-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,167,53,0.12),transparent_60%)]" />
        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-4">
          <BadgeAlert className="w-10 h-10 text-gold-400 mx-auto animate-bounce" />
          <h3 className="font-serif text-2xl md:text-3xl font-bold text-white">
            {activeLang === 'kg' 
              ? 'Бишкек боюнча ыкчам премиум жеткирүү!' 
              : 'Оперативная премиум-доставка по Бишкеку!'
            }
          </h3>
          <p className="text-emerald-100/80 text-sm max-w-xl mx-auto leading-relaxed">
            {activeLang === 'kg'
              ? 'Каалаган убакта заказ бериңиз, биз сиздин дарегиңизге 100% экологиялык таза шарттарда эң кыска убакытта жеткиребиз. Биз табияттын ар бир грамм тазалыгы үчүн жооп беребиз.'
              : 'Оформите заказ прямо сейчас, и мы доставим его в любую точку города в кратчайшие сроки. Мы отвечаем за сохранность каждой баночки и гарантируем 100% свежесть.'
            }
          </p>
          <div className="pt-4">
            <button
              onClick={() => handleScrollToSection('catalog')}
              className="py-3 px-8 rounded-xl bg-gold-500 text-emerald-950 font-bold hover:bg-gold-400 hover:scale-105 active:scale-95 transition-all text-xs uppercase tracking-wider focus:outline-none cursor-pointer"
              id="promo-shop-btn"
            >
              {activeLang === 'kg' ? 'Каталогду көрүү' : 'Смотреть каталог'}
            </button>
          </div>
        </div>
      </section>

      {/* GOOGLE MAPS IFRAME SECTION */}
      <section id="map" className="py-20 bg-white border-t border-gold-200/30 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left side: Address details, contacts, hours */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-[10px] font-mono text-gold-700 tracking-widest uppercase block mb-2 font-bold">
                  {activeLang === 'kg' ? 'КЕЛИП КЕТИҢИЗДЕР' : 'ПРИХОДИТЕ В ГОСТИ'}
                </span>
                <h3 className="font-serif text-2xl md:text-3xl font-bold text-emerald-950 mb-4">
                  {activeLang === 'kg' ? 'Биздин дарегибиз жана байланыш' : 'Наш адрес и контакты'}
                </h3>
                <p className="text-emerald-900/80 text-sm leading-relaxed">
                  {activeLang === 'kg'
                    ? 'Арашан Органиктин башкы кеңсеси Бишкектин чок ортосунда, кооз Эркиндик бульварында жайгашкан. Бул жерден Сиз бардык өнүмдөрдү даамдап көрүп, сатып алсаңыз болот.'
                    : 'Главный офис Арашан Органик расположен в самом сердце Бишкека, на живописном бульваре Эркиндик. Здесь вы можете продегустировать и приобрести всю нашу продукцию.'
                  }
                </p>
              </div>

              <div className="space-y-4 border-t border-gold-200/50 pt-6">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gold-50 flex items-center justify-center text-gold-600 shrink-0 border border-gold-100">
                    <MapPin className="w-5 h-5 text-gold-600" />
                  </div>
                  <div>
                    <h5 className="font-serif font-bold text-emerald-950 text-sm">
                      {activeLang === 'kg' ? 'Дарек' : 'Адрес'}
                    </h5>
                    <p className="text-emerald-900/80 text-xs mt-0.5">
                      {activeLang === 'kg'
                        ? 'Бишкек шаары, Эркиндик бульвары, 35-үй (Токтогул көчөсү менен кесилишет)'
                        : 'г. Бишкек, бульвар Эркиндик, д. 35 (пересекает ул. Токтогула)'
                      }
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gold-50 flex items-center justify-center text-gold-600 shrink-0 border border-gold-100">
                    <Phone className="w-5 h-5 text-gold-600" />
                  </div>
                  <div>
                    <h5 className="font-serif font-bold text-emerald-950 text-sm">
                      {activeLang === 'kg' ? 'Байланыш телефондору' : 'Контактные телефоны'}
                    </h5>
                    <p className="text-emerald-900/80 text-xs mt-0.5">
                      <a href="tel:+996770123456" className="hover:text-gold-600 transition-colors block font-mono">
                        +996 (770) 123-456
                      </a>
                      <a href="tel:+996550123456" className="hover:text-gold-600 transition-colors block font-mono">
                        +996 (550) 123-456
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gold-50 flex items-center justify-center text-gold-600 shrink-0 border border-gold-100">
                    <Clock className="w-5 h-5 text-gold-600" />
                  </div>
                  <div>
                    <h5 className="font-serif font-bold text-emerald-950 text-sm">
                      {activeLang === 'kg' ? 'Иштөө убактысы' : 'Режим работы'}
                    </h5>
                    <p className="text-emerald-900/80 text-xs mt-0.5">
                      {activeLang === 'kg'
                        ? 'Дүйшөмбү - Жекшемби: 09:00 - 21:00 (тыныгуусуз)'
                        : 'Понедельник - Воскресенье: 09:00 - 21:00 (без выходных)'
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side: Google Map iframe */}
            <div className="lg:col-span-7 h-[450px] rounded-[32px] overflow-hidden shadow-xl border-4 border-gold-100 relative group bg-gold-50" id="google-map-iframe-container">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2925.321743126071!2d74.60472421190472!3d42.86602050346387!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x389eb7defebc8687%3A0xe53a39e9432f9157!2zMzUgYnVsJ3ZhciBFcmtpbmRpaywgQmlzaGtlaw!5e0!3m2!1sen!2skg!4v1719876543210!5m2!1sen!2skg"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Arashan Organic Bishkek HQ Map"
                className="w-full h-full grayscale-[15%] contrast-[105%] brightness-[95%] transition-all duration-700 group-hover:grayscale-0"
                id="google-map-iframe-element"
              />
              <div className="absolute top-4 left-4 bg-emerald-950/90 backdrop-blur-sm text-gold-400 px-4 py-2 rounded-xl text-xs font-mono border border-gold-300/20 shadow-lg pointer-events-none">
                📍 {activeLang === 'kg' ? 'Эркиндик бульвары, 35-үй' : 'Бульвар Эркиндик, д. 35'}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <Footer activeLang={activeLang} />

      {/* CART DRAWER SLIDE-OUT */}
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        activeLang={activeLang}
        deliveryType={deliveryType}
        onSelectDelivery={setDeliveryType}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* PRODUCT DETAILS DIALOG */}
      <ProductModal
        product={selectedProduct}
        activeLang={activeLang}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={(p) => {
          handleAddToCart(p);
          setSelectedProduct(null);
        }}
        isInCart={selectedProduct ? cartItems.some(item => item.product.id === selectedProduct.id) : false}
      />

      {/* CHECKOUT DETAILS DIALOG */}
      <CheckoutForm
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        deliveryType={deliveryType}
        activeLang={activeLang}
        onSubmitSuccess={handleOrderSubmitted}
      />

      {/* PREMIUM RECEIPT / ORDER SUCCESS MODAL */}
      {activeOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto" id="receipt-modal-container">
          <div className="fixed inset-0 bg-emerald-950/80 backdrop-blur-md transition-opacity" />
          
          <div className="relative bg-white rounded-[32px] shadow-2xl max-w-lg w-full overflow-hidden border border-gold-300 p-8 z-10 text-center animate-in zoom-in-95 duration-200">
            
            {/* Success graphic checkmark */}
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-6 border border-emerald-200 shadow-md">
              <Check className="w-8 h-8" />
            </div>

            <h4 className="font-serif text-2xl font-bold text-emerald-950 mb-2">
              {t.orderSuccess}
            </h4>
            
            <p className="text-emerald-900/80 text-xs md:text-sm max-w-md mx-auto leading-relaxed mb-6">
              {t.orderSuccessDesc}
            </p>

            {/* Premium receipt container */}
            <div className="bg-gold-50/50 rounded-2xl p-5 border border-gold-200 text-left space-y-3 mb-6 text-xs font-mono">
              <div className="flex justify-between border-b border-gold-200/50 pb-2">
                <span className="text-emerald-900/60 uppercase">{t.orderId}:</span>
                <span className="font-bold text-emerald-950">{activeOrder.id}</span>
              </div>
              <div className="flex justify-between border-b border-gold-200/50 pb-2">
                <span className="text-emerald-900/60 uppercase">{t.fullName}:</span>
                <span className="font-bold text-emerald-950">{activeOrder.delivery.name}</span>
              </div>
              <div className="flex justify-between border-b border-gold-200/50 pb-2">
                <span className="text-emerald-900/60 uppercase">{t.phone}:</span>
                <span className="font-bold text-emerald-950">{activeOrder.delivery.phone}</span>
              </div>
              <div className="flex justify-between border-b border-gold-200/50 pb-2">
                <span className="text-emerald-900/60 uppercase">{t.address}:</span>
                <span className="font-bold text-emerald-950 text-right max-w-[200px] line-clamp-1">{activeOrder.delivery.city}, {activeOrder.delivery.district}, {activeOrder.delivery.address}</span>
              </div>
              <div className="flex justify-between border-b border-gold-200/50 pb-2">
                <span className="text-emerald-900/60 uppercase">{activeLang === 'kg' ? 'Жеткирүү' : 'Доставка'}:</span>
                <span className="font-bold text-emerald-950 uppercase">{activeOrder.delivery.deliveryType} ({activeOrder.deliveryCost === 0 ? (activeLang === 'kg' ? 'Акысыз' : 'Бесплатно') : `${activeOrder.deliveryCost} сом`})</span>
              </div>
              <div className="flex justify-between border-b border-gold-200/50 pb-2">
                <span className="text-emerald-900/60 uppercase">{activeLang === 'kg' ? 'Убактысы' : 'Интервал'}:</span>
                <span className="font-bold text-emerald-950">{activeOrder.delivery.timeSlot}</span>
              </div>
              <div className="flex justify-between border-b border-gold-200/50 pb-2">
                <span className="text-emerald-900/60 uppercase">{activeLang === 'kg' ? 'Төлөм ыкмасы' : 'Оплата'}:</span>
                <span className="font-bold text-emerald-950 uppercase">{activeOrder.delivery.paymentMethod}</span>
              </div>
              <div className="flex justify-between pt-1 font-sans text-sm font-bold text-emerald-950">
                <span>{t.total}:</span>
                <span className="text-emerald-900 text-md">{activeOrder.total} KGS</span>
              </div>
            </div>

            {/* Countdown / Tracker simulation */}
            <div className="space-y-2 mb-8">
              <span className="text-[10px] font-mono text-emerald-800 uppercase tracking-wider block font-bold text-left">
                {activeLang === 'kg' ? 'БУЙРУТМАНЫ КӨЗӨМӨЛДӨӨ' : 'ОТСЛЕЖИВАНИЕ ДОСТАВКИ'}
              </span>
              <div className="h-2 w-full bg-gold-100 rounded-full overflow-hidden relative">
                <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-emerald-600 to-gold-500 w-1/3 animate-pulse" />
              </div>
              <div className="flex justify-between text-[9px] font-mono text-emerald-800/80">
                <span className="font-bold text-emerald-950">{activeLang === 'kg' ? 'Кабыл алынды' : 'Принят'}</span>
                <span>{activeLang === 'kg' ? 'Даярдалууда' : 'В сборке'}</span>
                <span>{activeLang === 'kg' ? 'Жолдо' : 'В пути'}</span>
              </div>
            </div>

            <button
              onClick={() => setActiveOrder(null)}
              className="w-full py-4 bg-emerald-950 text-gold-400 hover:text-white rounded-2xl font-serif text-md font-bold transition-all shadow-xl hover:bg-emerald-900 focus:outline-none"
              id="close-receipt-btn"
            >
              {t.backToCatalog}
            </button>

          </div>
        </div>
      )}

    </div>
  );
}
