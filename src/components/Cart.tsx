import React from 'react';
import { X, Trash2, Plus, Minus, ShoppingCart, Bike, Clock, Truck } from 'lucide-react';
import { CartItem, Product } from '../types';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  activeLang: 'kg' | 'ru';
  onCheckout: () => void;
  deliveryType: 'standard' | 'express' | 'eco';
  onSelectDelivery: (type: 'standard' | 'express' | 'eco') => void;
}

export default function Cart({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  activeLang,
  onCheckout,
  deliveryType,
  onSelectDelivery
}: CartProps) {
  if (!isOpen) return null;

  const isKg = activeLang === 'kg';

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  
  const deliveryCosts = {
    standard: 150,
    express: 300,
    eco: 0
  };

  const deliveryCost = deliveryCosts[deliveryType];
  const grandTotal = subtotal + deliveryCost;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" id="cart-drawer-container">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-emerald-950/50 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
        id="cart-backdrop"
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col border-l border-gold-200/50 animate-in slide-in-from-right duration-300">
          
          {/* Header */}
          <div className="px-6 py-6 border-b border-gold-150/40 flex items-center justify-between bg-gold-50/50">
            <div className="flex items-center gap-2.5 text-emerald-950">
              <ShoppingCart className="w-5 h-5 text-gold-600" />
              <h3 className="font-serif text-xl font-bold">
                {isKg ? 'Сиздин Себетиңиз' : 'Ваша Корзина'}
              </h3>
              <span className="bg-emerald-100 text-emerald-800 text-xs font-mono px-2 py-0.5 rounded-full font-bold">
                {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-gold-100 text-emerald-950 transition-colors focus:outline-none"
              id="close-cart-drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items Area */}
          <div className="flex-1 overflow-y-auto px-6 py-4">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center opacity-80 py-12">
                <div className="w-20 h-20 rounded-full bg-gold-50 flex items-center justify-center text-gold-600 mb-4 border border-gold-100/50">
                  <ShoppingCart className="w-8 h-8" />
                </div>
                <p className="font-serif text-emerald-950 text-lg font-semibold mb-2">
                  {isKg ? 'Себетиңиз азырынча бош' : 'Ваша корзина пока пуста'}
                </p>
                <p className="text-emerald-900/60 text-xs max-w-xs leading-relaxed">
                  {isKg 
                    ? 'Биздин премиум тоо балы, альпы чайлары же падышалык жаңгактарыбыздан тандап кошуңуз.' 
                    : 'Добавьте премиальный белый мед, альпийские травяные сборы или грецкие орехи из нашего каталога.'
                  }
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div 
                    key={item.product.id} 
                    className="flex gap-4 p-4 rounded-2xl border border-gold-100 bg-gold-50/10 hover:bg-gold-50/30 transition-colors"
                    id={`cart-item-${item.product.id}`}
                  >
                    <img
                      src={item.product.image}
                      alt={isKg ? item.product.nameKg : item.product.nameRu}
                      className="w-16 h-16 object-cover rounded-xl border border-gold-100"
                      referrerPolicy="no-referrer"
                    />

                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="font-serif text-emerald-950 text-sm font-bold line-clamp-1">
                            {isKg ? item.product.nameKg : item.product.nameRu}
                          </h4>
                          <span className="text-[10px] font-mono text-gold-700 block">
                            {item.product.weight}
                          </span>
                        </div>
                        <button
                          onClick={() => onRemoveItem(item.product.id)}
                          className="text-emerald-800/40 hover:text-red-500 p-1 rounded-md transition-colors focus:outline-none"
                          id={`remove-item-${item.product.id}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Quantity selector and sub-price */}
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center border border-gold-200 rounded-lg p-0.5 bg-white">
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, -1)}
                            className="p-1 text-emerald-900 hover:bg-gold-100 rounded"
                            id={`qty-minus-${item.product.id}`}
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3.5 text-xs font-mono font-semibold text-emerald-950">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, 1)}
                            className="p-1 text-emerald-900 hover:bg-gold-100 rounded"
                            id={`qty-plus-${item.product.id}`}
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold font-display text-emerald-950">
                          {item.product.price * item.quantity} {isKg ? 'сом' : 'сом'}
                        </span>
                      </div>

                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Subtotal / Delivery / Total & Checkout Button */}
          {cartItems.length > 0 && (
            <div className="border-t border-gold-200 p-6 bg-gold-50/40 space-y-5">
              
              {/* Delivery Option Selector */}
              <div className="space-y-2">
                <span className="text-[10px] font-mono text-emerald-800 uppercase tracking-wider block font-semibold">
                  {isKg ? 'Жеткирүү ыкмасы' : 'Способ доставки'}
                </span>
                
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => onSelectDelivery('standard')}
                    className={`p-2.5 rounded-xl border flex flex-col items-center text-center justify-center transition-all focus:outline-none ${deliveryType === 'standard' ? 'border-gold-500 bg-gold-100 text-emerald-950 shadow-sm' : 'border-gold-200/60 bg-white text-emerald-900/70 hover:bg-gold-50/30'}`}
                    id="delivery-type-standard"
                  >
                    <Truck className="w-4 h-4 text-gold-700 mb-1" />
                    <span className="text-[10px] font-semibold block leading-tight">{isKg ? 'Стандарт' : 'Стандарт'}</span>
                    <span className="text-[9px] font-mono text-gold-800">150 KGS</span>
                  </button>

                  <button
                    onClick={() => onSelectDelivery('express')}
                    className={`p-2.5 rounded-xl border flex flex-col items-center text-center justify-center transition-all focus:outline-none ${deliveryType === 'express' ? 'border-gold-500 bg-gold-100 text-emerald-950 shadow-sm' : 'border-gold-200/60 bg-white text-emerald-900/70 hover:bg-gold-50/30'}`}
                    id="delivery-type-express"
                  >
                    <Clock className="w-4 h-4 text-emerald-700 mb-1" />
                    <span className="text-[10px] font-semibold block leading-tight">{isKg ? 'Экспресс' : 'Экспресс'}</span>
                    <span className="text-[9px] font-mono text-gold-800">300 KGS</span>
                  </button>

                  <button
                    onClick={() => onSelectDelivery('eco')}
                    className={`p-2.5 rounded-xl border flex flex-col items-center text-center justify-center transition-all focus:outline-none ${deliveryType === 'eco' ? 'border-gold-500 bg-gold-100 text-emerald-950 shadow-sm' : 'border-gold-200/60 bg-white text-emerald-900/70 hover:bg-gold-50/30'}`}
                    id="delivery-type-eco"
                  >
                    <Bike className="w-4 h-4 text-emerald-600 mb-1" />
                    <span className="text-[10px] font-semibold block leading-tight">{isKg ? 'Эко-Вело' : 'Эко-Вело'}</span>
                    <span className="text-[9px] font-mono text-emerald-600 uppercase font-bold">{isKg ? 'Акысыз' : 'Бесплатно'}</span>
                  </button>
                </div>
              </div>

              {/* Calculations */}
              <div className="space-y-2 text-sm border-t border-gold-200/50 pt-3">
                <div className="flex justify-between text-emerald-900/80">
                  <span>{isKg ? 'Товарлар суммасы' : 'Сумма товаров'}</span>
                  <span className="font-mono font-medium">{subtotal} {isKg ? 'сом' : 'сом'}</span>
                </div>
                
                <div className="flex justify-between text-emerald-900/80">
                  <span>{isKg ? 'Премиум Жеткирүү' : 'Премиум Доставка'}</span>
                  <span className="font-mono font-medium">
                    {deliveryCost === 0 ? (isKg ? 'Акысыз' : 'Бесплатно') : `${deliveryCost} сом`}
                  </span>
                </div>

                <div className="flex justify-between text-emerald-950 font-bold text-lg border-t border-gold-200/30 pt-2">
                  <span>{isKg ? 'Жалпы суммасы' : 'Итого к оплате'}</span>
                  <span className="font-display text-emerald-900">
                    {grandTotal} {isKg ? 'сом' : 'сом'}
                  </span>
                </div>
              </div>

              {/* Action */}
              <button
                onClick={onCheckout}
                className="w-full py-4 bg-emerald-950 text-gold-400 hover:text-white rounded-2xl font-serif text-md font-bold transition-all shadow-xl hover:bg-emerald-900 flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99] focus:outline-none"
                id="cart-checkout-btn"
              >
                <span>{isKg ? 'Буйрутманы тариздөө' : 'Оформить заказ'}</span>
              </button>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}
