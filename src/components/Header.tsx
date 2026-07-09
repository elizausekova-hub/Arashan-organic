import React from 'react';
import { ShoppingBag, Globe, Heart, ShieldCheck } from 'lucide-react';
import { CartItem } from '../types';

interface HeaderProps {
  activeLang: 'kg' | 'ru';
  onChangeLang: (lang: 'kg' | 'ru') => void;
  cartItems: CartItem[];
  onOpenCart: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export default function Header({
  activeLang,
  onChangeLang,
  cartItems,
  onOpenCart,
  onScrollToSection
}: HeaderProps) {
  const isKg = activeLang === 'kg';
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gold-200/40 shadow-sm" id="main-app-header">
      
      {/* Sourcing announcement banner */}
      <div className="bg-emerald-950 text-gold-400 py-2 px-4 text-center text-[10px] md:text-xs font-mono font-medium tracking-wider flex items-center justify-center gap-2 relative overflow-hidden">
        <ShieldCheck className="w-3.5 h-3.5 text-gold-500 shrink-0" />
        <span>
          {isKg 
            ? 'АКЫСЫЗ ВЕЛО-ЖЕТКИРҮҮ ШААРДЫН КАЗАНЫНА! 100% ТАБИГЫЙ ЖАНА ЛАБОРАТОРИЯЛЫК СЕРТИФИКАТТАЛГАН' 
            : 'БЕСПЛАТНАЯ ЭКО-ДОСТАВКА ВЕЛОСИПЕДОМ ПО ГОРОДУ! 100% ТАБИГЫЙ И СЕРТИФИЦИРОВАНО'
          }
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 md:h-24">
          
          {/* Brand Logo & Name */}
          <button 
            onClick={() => onScrollToSection('hero')} 
            className="flex items-center gap-2.5 md:gap-3 text-left focus:outline-none group"
            id="brand-logo-trigger"
          >
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-emerald-950 flex items-center justify-center border border-gold-500/40 shadow-md group-hover:scale-105 transition-transform">
              <span className="font-serif text-lg md:text-xl font-extrabold text-gold-400">А</span>
            </div>
            <div>
              <h1 className="font-serif text-xl md:text-2xl font-bold text-emerald-950 leading-none tracking-tight">
                {isKg ? 'Арашан' : 'Арашан'}
              </h1>
              <span className="text-[9px] md:text-[10px] font-mono text-gold-700 font-semibold tracking-widest block uppercase mt-0.5">
                {isKg ? 'Органикалык Өнүм' : 'Эко-Продукты'}
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => onScrollToSection('catalog')}
              className="text-sm font-medium text-emerald-950/80 hover:text-emerald-950 font-sans transition-colors cursor-pointer focus:outline-none"
              id="nav-link-catalog"
            >
              {isKg ? 'Өнүмдөр' : 'Каталог'}
            </button>
            <button
              onClick={() => onScrollToSection('map')}
              className="text-sm font-medium text-emerald-950/80 hover:text-emerald-950 font-sans transition-colors cursor-pointer focus:outline-none"
              id="nav-link-map"
            >
              {isKg ? 'Жыйноо Картасы' : 'Карта Сбора'}
            </button>
            <button
              onClick={() => onScrollToSection('why-us')}
              className="text-sm font-medium text-emerald-950/80 hover:text-emerald-950 font-sans transition-colors cursor-pointer focus:outline-none"
              id="nav-link-why-us"
            >
              {isKg ? 'Артыкчылыктар' : 'О Нас'}
            </button>
            <button
              onClick={() => onScrollToSection('reviews')}
              className="text-sm font-medium text-emerald-950/80 hover:text-emerald-950 font-sans transition-colors cursor-pointer focus:outline-none"
              id="nav-link-reviews"
            >
              {isKg ? 'Пикирлер' : 'Отзывы'}
            </button>
          </nav>

          {/* Actions: Language & Cart */}
          <div className="flex items-center gap-3 md:gap-5">
            
            {/* Language Switcher */}
            <div className="flex items-center border border-gold-200/80 rounded-xl p-0.5 bg-gold-50/20 shadow-sm">
              <button
                onClick={() => onChangeLang('kg')}
                className={`py-1 px-2.5 rounded-lg text-[10px] md:text-xs font-mono font-bold transition-all focus:outline-none ${activeLang === 'kg' ? 'bg-emerald-950 text-gold-400' : 'text-emerald-900/60 hover:text-emerald-950'}`}
                id="lang-switch-kg"
              >
                KG
              </button>
              <button
                onClick={() => onChangeLang('ru')}
                className={`py-1 px-2.5 rounded-lg text-[10px] md:text-xs font-mono font-bold transition-all focus:outline-none ${activeLang === 'ru' ? 'bg-emerald-950 text-gold-400' : 'text-emerald-900/60 hover:text-emerald-950'}`}
                id="lang-switch-ru"
              >
                RU
              </button>
            </div>

            {/* Shopping Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 md:p-3 rounded-full bg-gold-50 border border-gold-200 text-emerald-950 hover:bg-gold-100 transition-all shadow-sm focus:outline-none hover:scale-105 active:scale-95"
              id="header-cart-btn"
            >
              <ShoppingBag className="w-4.5 h-4.5 md:w-5 md:h-5 text-emerald-900" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-emerald-600 text-white font-mono text-[9px] md:text-[10px] font-bold w-4.5 h-4.5 md:w-5 md:h-5 rounded-full flex items-center justify-center shadow-md animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

          </div>

        </div>
      </div>
    </header>
  );
}
