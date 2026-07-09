import React from 'react';
import { ShoppingBag, Eye, Award, ShieldAlert, Check } from 'lucide-react';
import { Product } from '../types';

export interface ProductCardProps {
  product: Product;
  activeLang: 'kg' | 'ru';
  onQuickAdd: (product: Product) => void;
  onOpenDetails: (product: Product) => void;
  isInCart: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  activeLang,
  onQuickAdd,
  onOpenDetails,
  isInCart
}) => {
  const isKg = activeLang === 'kg';
  const name = isKg ? product.nameKg : product.nameRu;
  const tag = isKg ? product.tagKg : product.tagRu;
  const description = isKg ? product.descriptionKg : product.descriptionRu;
  const region = isKg ? product.regionKg : product.regionRu;

  return (
    <div className="group bg-white rounded-3xl overflow-hidden border border-gold-200/40 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col h-full relative" id={`product-card-${product.id}`}>
      
      {/* Decorative luxury line */}
      <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-gold-500 via-emerald-600 to-gold-600 opacity-80" />

      {/* Image container */}
      <div className="relative overflow-hidden aspect-square bg-gold-50/50">
        <img
          src={product.image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        
        {/* Transparent dark gradient overlay on hover */}
        <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <button
            onClick={() => onOpenDetails(product)}
            className="p-3 rounded-full bg-white text-emerald-950 hover:bg-gold-400 hover:text-emerald-950 transition-all shadow-lg hover:scale-110 active:scale-95 focus:outline-none"
            title={isKg ? 'Кенен маалымат' : 'Детали'}
            id={`quick-view-${product.id}`}
          >
            <Eye className="w-5 h-5" />
          </button>
          
          <button
            onClick={() => onQuickAdd(product)}
            className={`p-3 rounded-full transition-all shadow-lg hover:scale-110 active:scale-95 focus:outline-none ${isInCart ? 'bg-emerald-600 text-white' : 'bg-gold-500 text-emerald-950 hover:bg-gold-400'}`}
            title={isKg ? 'Себетке кошуу' : 'В корзину'}
            id={`quick-add-btn-${product.id}`}
          >
            {isInCart ? <Check className="w-5 h-5" /> : <ShoppingBag className="w-5 h-5" />}
          </button>
        </div>

        {/* Premium Badge Tag */}
        <div className="absolute top-4 left-4 bg-emerald-950/90 text-gold-400 text-[10px] font-mono font-medium py-1 px-3.5 rounded-full border border-gold-500/30 backdrop-blur-md flex items-center gap-1 shadow-md">
          <Award className="w-3 h-3 text-gold-500 animate-pulse" />
          <span>{tag}</span>
        </div>

        {/* Altitude indicator */}
        <div className="absolute bottom-4 right-4 bg-white/90 text-emerald-950 text-[10px] font-mono py-1 px-3 rounded-md border border-gold-100 backdrop-blur-sm shadow-sm font-semibold">
          {product.altitude}
        </div>
      </div>

      {/* Product Information */}
      <div className="p-6 md:p-7 flex flex-col flex-grow">
        
        {/* Origin Region indicator */}
        <span className="text-[10px] font-mono text-gold-700 tracking-wider uppercase block mb-1">
          {region.split(',')[0]}
        </span>

        {/* Product Title */}
        <h4 className="font-serif text-emerald-950 text-xl font-bold group-hover:text-emerald-800 transition-colors mb-2.5 line-clamp-1">
          {name}
        </h4>

        {/* Brief description */}
        <p className="text-emerald-900/70 text-xs leading-relaxed line-clamp-3 mb-5">
          {description}
        </p>

        {/* Price and Add to Cart Section */}
        <div className="mt-auto pt-4 border-t border-gold-100 flex items-center justify-between gap-4">
          <div>
            <span className="text-[9px] font-mono text-emerald-800/60 block uppercase">
              {isKg ? 'Баасы' : 'Стоимость'}
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-display font-semibold text-emerald-950">
                {product.price}
              </span>
              <span className="text-xs text-emerald-800 font-mono">
                KGS / {product.weight}
              </span>
            </div>
          </div>

          <button
            onClick={() => onQuickAdd(product)}
            className={`py-2.5 px-4.5 rounded-xl font-medium text-xs flex items-center gap-2 transition-all duration-300 shadow-md focus:outline-none ${isInCart ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' : 'bg-gold-500 text-emerald-950 hover:bg-gold-400 hover:scale-105'}`}
            id={`add-to-cart-${product.id}`}
          >
            {isInCart ? (
              <>
                <Check className="w-4 h-4" />
                <span>{isKg ? 'Кошулду' : 'В корзине'}</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                <span>{isKg ? 'Себетке' : 'Заказать'}</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};

export default ProductCard;
