import React from 'react';
import { X, Award, CheckCircle, Info, Heart, ArrowUpRight } from 'lucide-react';
import { Product } from '../types';

interface ProductModalProps {
  product: Product | null;
  activeLang: 'kg' | 'ru';
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  isInCart: boolean;
}

export default function ProductModal({
  product,
  activeLang,
  onClose,
  onAddToCart,
  isInCart
}: ProductModalProps) {
  if (!product) return null;

  const isKg = activeLang === 'kg';
  const name = isKg ? product.nameKg : product.nameRu;
  const tag = isKg ? product.tagKg : product.tagRu;
  const description = isKg ? product.descriptionKg : product.descriptionRu;
  const ingredients = isKg ? product.ingredientsKg : product.ingredientsRu;
  const region = isKg ? product.regionKg : product.regionRu;
  const benefits = isKg ? product.benefitsKg : product.benefitsRu;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto" id="product-modal-container">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-emerald-950/70 backdrop-blur-md transition-opacity" 
        onClick={onClose}
        id="modal-backdrop"
      />

      {/* Modal Content */}
      <div className="relative bg-white rounded-[32px] shadow-2xl max-w-4xl w-full overflow-hidden border border-gold-200/50 flex flex-col md:flex-row z-10 max-h-[90vh] md:max-h-[85vh] animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/80 hover:bg-gold-100 text-emerald-950 shadow-md transition-all focus:outline-none"
          id="close-modal-btn"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Side: Stunning Product Image & Fast facts */}
        <div className="w-full md:w-1/2 relative bg-gold-50/50 min-h-[250px] md:min-h-full">
          <img
            src={product.image}
            alt={name}
            className="w-full h-full object-cover absolute inset-0"
            referrerPolicy="no-referrer"
          />
          {/* Sourcing overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 via-transparent to-transparent pointer-events-none" />
          
          <div className="absolute bottom-6 left-6 right-6 text-white pointer-events-none">
            <span className="text-[10px] font-mono text-gold-400 tracking-wider uppercase block mb-1">
              {isKg ? 'Кыргызстандын Кенчтери' : 'Сокровища Кыргызстана'}
            </span>
            <h3 className="text-2xl font-serif font-bold text-white leading-tight mb-2">
              {name}
            </h3>
            <p className="text-xs text-gold-100/90 font-mono">
              {isKg ? 'Тоолуу Регион:' : 'Горный Регион:'} {region}
            </p>
          </div>
        </div>

        {/* Right Side: Product Details */}
        <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col overflow-y-auto max-h-[50vh] md:max-h-[85vh]">
          
          {/* Tag & Quality rating */}
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-emerald-50 text-emerald-800 border border-emerald-100 text-[10px] font-mono py-1 px-3 rounded-full font-medium">
              {tag}
            </span>
            <span className="bg-gold-50 text-gold-800 border border-gold-100 text-[10px] font-mono py-1 px-3 rounded-full font-semibold">
              {product.altitude}
            </span>
          </div>

          <h2 className="text-2xl md:text-3xl font-serif text-emerald-950 font-bold mb-4">
            {name}
          </h2>

          <div className="space-y-6">
            
            {/* Description */}
            <div>
              <p className="text-emerald-900/85 text-sm leading-relaxed">
                {description}
              </p>
            </div>

            {/* Sourcing Ingredients */}
            <div className="bg-gold-50/40 p-4.5 rounded-2xl border border-gold-200/30">
              <h4 className="text-xs font-mono text-gold-850 uppercase tracking-wider mb-2 font-semibold">
                {isKg ? 'Курамы' : 'Ингредиенты'}
              </h4>
              <p className="text-emerald-950 text-sm italic">
                {ingredients}
              </p>
            </div>

            {/* Health Benefits List */}
            <div>
              <h4 className="text-xs font-mono text-emerald-800 uppercase tracking-wider mb-3 font-semibold">
                {isKg ? 'Пайдалуу касиеттери' : 'Полезные свойства'}
              </h4>
              <ul className="space-y-2.5">
                {benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-emerald-950">
                    <CheckCircle className="w-4.5 h-4.5 text-gold-500 shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Nutritional facts */}
            <div>
              <h4 className="text-xs font-mono text-emerald-800 uppercase tracking-wider mb-3 font-semibold">
                {isKg ? 'Биохимиялык курамы (100г үчүн)' : 'Биохимический состав (на 100г)'}
              </h4>
              <div className="grid grid-cols-4 gap-2 bg-emerald-50/50 p-3 rounded-2xl border border-emerald-100/40">
                <div className="text-center p-1.5 border-r border-emerald-150/40 last:border-0">
                  <span className="block text-[10px] font-mono text-emerald-800 uppercase">
                    {isKg ? 'Белок' : 'Белки'}
                  </span>
                  <span className="text-sm font-semibold text-emerald-950">
                    {product.nutrition.protein}
                  </span>
                </div>
                <div className="text-center p-1.5 border-r border-emerald-150/40 last:border-0">
                  <span className="block text-[10px] font-mono text-emerald-800 uppercase">
                    {isKg ? 'Май' : 'Жиры'}
                  </span>
                  <span className="text-sm font-semibold text-emerald-950">
                    {product.nutrition.fat}
                  </span>
                </div>
                <div className="text-center p-1.5 border-r border-emerald-150/40 last:border-0">
                  <span className="block text-[10px] font-mono text-emerald-800 uppercase">
                    {isKg ? 'Углевод' : 'Угл.'}
                  </span>
                  <span className="text-sm font-semibold text-emerald-950">
                    {product.nutrition.carbs}
                  </span>
                </div>
                <div className="text-center p-1.5">
                  <span className="block text-[10px] font-mono text-emerald-800 uppercase">
                    Kcal
                  </span>
                  <span className="text-sm font-semibold text-emerald-950">
                    {product.nutrition.kcal}
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Price and Add to Cart Section */}
          <div className="mt-8 pt-5 border-t border-gold-100 flex items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-mono text-emerald-800/60 block uppercase">
                {isKg ? 'Премиум Баасы' : 'Премиум Цена'}
              </span>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-display font-semibold text-emerald-950">
                  {product.price}
                </span>
                <span className="text-xs text-emerald-800 font-mono">
                  KGS / {product.weight}
                </span>
              </div>
            </div>

            <button
              onClick={() => onAddToCart(product)}
              className={`py-3.5 px-6.5 rounded-2xl font-semibold text-sm flex items-center gap-2.5 transition-all duration-300 shadow-lg hover:scale-105 active:scale-95 focus:outline-none ${isInCart ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' : 'bg-gold-500 text-emerald-950 hover:bg-gold-400'}`}
              id={`modal-add-to-cart-${product.id}`}
            >
              <Heart className={`w-4 h-4 ${isInCart ? 'fill-emerald-800' : 'fill-none'}`} />
              <span>
                {isInCart 
                  ? (isKg ? 'Кошулду' : 'В корзине') 
                  : (isKg ? 'Себетке Кошуу' : 'Добавить в корзину')
                }
              </span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
