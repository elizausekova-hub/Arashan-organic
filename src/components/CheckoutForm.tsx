import React, { useState, useEffect } from 'react';
import { X, CheckCircle, Gift, Phone, MapPin, CreditCard, ShieldCheck, Ticket } from 'lucide-react';
import { DeliveryDetails, CartItem, Order } from '../types';
import { CITIES_AND_DISTRICTS } from '../data';

interface CheckoutFormProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  deliveryType: 'standard' | 'express' | 'eco';
  activeLang: 'kg' | 'ru';
  onSubmitSuccess: (order: Order) => void;
}

export default function CheckoutForm({
  isOpen,
  onClose,
  cartItems,
  deliveryType,
  activeLang,
  onSubmitSuccess
}: CheckoutFormProps) {
  if (!isOpen) return null;

  const isKg = activeLang === 'kg';

  // Form states
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+996 ');
  const [city, setCity] = useState('Bishkek');
  const [district, setDistrict] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'mbank' | 'elsom' | 'card'>('cash');
  const [timeSlot, setTimeSlot] = useState('14:00 - 16:00');
  const [notes, setNotes] = useState('');

  // Form error validation
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // Districts array based on selected City
  const currentCityData = CITIES_AND_DISTRICTS[city as keyof typeof CITIES_AND_DISTRICTS];
  const districtsList = isKg ? currentCityData.districtsKg : currentCityData.districtsRu;

  // Auto-set first district when city changes
  useEffect(() => {
    if (districtsList && districtsList.length > 0) {
      setDistrict(districtsList[0]);
    }
  }, [city, activeLang]);

  // Handle phone change & auto formatting +996 xxx xx-xx-xx
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    if (!value.startsWith('+996')) {
      value = '+996 ' + value.replace(/^\+?9?9?6?\s*/, '');
    }
    setPhone(value);
  };

  const validateForm = () => {
    const tempErrors: { [key: string]: string } = {};
    if (!name.trim()) {
      tempErrors.name = isKg ? 'Толук атыңызды жазыңыз' : 'Введите полное имя';
    }
    
    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 12) {
      tempErrors.phone = isKg 
        ? 'Телефон номерин туура жазыңыз (мисалы: +996 770 123456)' 
        : 'Введите корректный номер телефона (например: +996 770 123456)';
    }

    if (!address.trim()) {
      tempErrors.address = isKg ? 'Жеткирүү дарегин жазыңыз' : 'Укажите адрес доставки';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
    const deliveryCosts = { standard: 150, express: 300, eco: 0 };
    const deliveryCost = deliveryCosts[deliveryType];

    const deliveryDetails: DeliveryDetails = {
      name,
      phone,
      address,
      city: isKg ? currentCityData.nameKg : currentCityData.nameRu,
      district,
      deliveryType,
      paymentMethod,
      timeSlot,
      notes
    };

    const newOrder: Order = {
      id: 'AR-' + Math.floor(100000 + Math.random() * 900000),
      items: cartItems,
      delivery: deliveryDetails,
      total: subtotal + deliveryCost,
      deliveryCost,
      timestamp: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }),
      status: 'confirmed'
    };

    onSubmitSuccess(newOrder);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto" id="checkout-modal-overlay">
      <div 
        className="fixed inset-0 bg-emerald-950/70 backdrop-blur-md transition-opacity" 
        onClick={onClose}
        id="checkout-backdrop"
      />

      <div className="relative bg-white rounded-[32px] shadow-2xl max-w-2xl w-full overflow-hidden border border-gold-200/50 z-10 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="px-8 py-6 border-b border-gold-150/40 bg-gold-50/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Ticket className="w-5 h-5 text-gold-600" />
            <h3 className="font-serif text-2xl font-bold text-emerald-950">
              {isKg ? 'Премиум Буйрутманы Тариздөө' : 'Оформление Премиум Заказа'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gold-100 text-emerald-950 transition-colors focus:outline-none"
            id="close-checkout-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Fields */}
        <form onSubmit={handleFormSubmit} className="p-8 space-y-6 overflow-y-auto max-h-[75vh]" id="checkout-main-form">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Full Name */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-emerald-900 uppercase tracking-wider block font-semibold">
                {isKg ? 'Толук аты-жөнүңүз' : 'Ваше полное имя'} <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder={isKg ? 'Алымкулов Бектур' : 'Иванов Александр'}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={`w-full p-3.5 pl-11 rounded-xl border bg-gold-50/10 focus:outline-none focus:ring-2 focus:ring-gold-500/30 text-sm ${errors.name ? 'border-red-500 bg-red-50/10' : 'border-gold-200'}`}
                  id="checkout-field-name"
                />
                <Ticket className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold-600" />
              </div>
              {errors.name && <p className="text-xs text-red-500 font-medium">{errors.name}</p>}
            </div>

            {/* Phone Number */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-emerald-900 uppercase tracking-wider block font-semibold">
                {isKg ? 'Телефон номериңиз' : 'Номер телефона'} <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="tel"
                  required
                  placeholder="+996 770 123 456"
                  value={phone}
                  onChange={handlePhoneChange}
                  className={`w-full p-3.5 pl-11 rounded-xl border bg-gold-50/10 focus:outline-none focus:ring-2 focus:ring-gold-500/30 text-sm ${errors.phone ? 'border-red-500 bg-red-50/10' : 'border-gold-200'}`}
                  id="checkout-field-phone"
                />
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold-600" />
              </div>
              {errors.phone && <p className="text-xs text-red-500 font-medium">{errors.phone}</p>}
            </div>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-gold-100 pt-5">
            
            {/* City Selection */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-emerald-900 uppercase tracking-wider block font-semibold">
                {isKg ? 'Кайсы шаарга жеткирилет?' : 'Город доставки'}
              </label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full p-3.5 rounded-xl border border-gold-200 bg-white focus:outline-none focus:ring-2 focus:ring-gold-500/30 text-sm"
                id="checkout-field-city"
              >
                <option value="Bishkek">{isKg ? 'Бишкек' : 'Бишкек'}</option>
                <option value="Osh">{isKg ? 'Ош' : 'Ош'}</option>
                <option value="Karakol">{isKg ? 'Каракол' : 'Каракол'}</option>
              </select>
            </div>

            {/* District dropdown */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-emerald-900 uppercase tracking-wider block font-semibold">
                {isKg ? 'Район / Кичи район' : 'Район / Микрорайон'}
              </label>
              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full p-3.5 rounded-xl border border-gold-200 bg-white focus:outline-none focus:ring-2 focus:ring-gold-500/30 text-sm"
                id="checkout-field-district"
              >
                {districtsList.map((dist) => (
                  <option key={dist} value={dist}>{dist}</option>
                ))}
              </select>
            </div>

          </div>

          {/* Sourcing Address */}
          <div className="space-y-2 border-t border-gold-100 pt-5">
            <label className="text-xs font-mono text-emerald-900 uppercase tracking-wider block font-semibold">
              {isKg ? 'Толук дарек (Көчө, үй, батир)' : 'Адрес доставки (Улица, дом, квартира)'} <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                type="text"
                required
                placeholder={isKg ? 'Абдрахманов көчөсү, 140-үй, 25-батир' : 'ул. Абдрахманова, дом 140, кв. 25'}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className={`w-full p-3.5 pl-11 rounded-xl border bg-gold-50/10 focus:outline-none focus:ring-2 focus:ring-gold-500/30 text-sm ${errors.address ? 'border-red-500 bg-red-50/10' : 'border-gold-200'}`}
                id="checkout-field-address"
              />
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold-600" />
            </div>
            {errors.address && <p className="text-xs text-red-500 font-medium">{errors.address}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-gold-100 pt-5">
            
            {/* Payment Method */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-emerald-900 uppercase tracking-wider block font-semibold">
                {isKg ? 'Төлөө ыкмасы' : 'Способ оплаты'}
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('cash')}
                  className={`p-3 rounded-xl border text-xs font-medium focus:outline-none transition-all flex items-center justify-center gap-1.5 ${paymentMethod === 'cash' ? 'border-gold-500 bg-gold-50 text-emerald-950 font-semibold' : 'border-gold-200 bg-white text-emerald-900/70 hover:bg-gold-50/10'}`}
                  id="pay-cash-btn"
                >
                  <CreditCard className="w-4 h-4 text-gold-600" />
                  <span>{isKg ? 'Накталай курьерге' : 'Наличными'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('mbank')}
                  className={`p-3 rounded-xl border text-xs font-medium focus:outline-none transition-all flex items-center justify-center gap-1.5 ${paymentMethod === 'mbank' ? 'border-gold-500 bg-gold-50 text-emerald-950 font-semibold' : 'border-gold-200 bg-white text-emerald-900/70 hover:bg-gold-50/10'}`}
                  id="pay-mbank-btn"
                >
                  <span className="w-5 h-5 bg-red-600 text-white rounded-full flex items-center justify-center font-bold text-[9px] font-sans shrink-0">M</span>
                  <span>MBank</span>
                </button>
              </div>
            </div>

            {/* Time slot selector */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-emerald-900 uppercase tracking-wider block font-semibold">
                {isKg ? 'Ыңгайлуу жеткирүү убактысы' : 'Удобное время доставки'}
              </label>
              <select
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="w-full p-3.5 rounded-xl border border-gold-200 bg-white focus:outline-none focus:ring-2 focus:ring-gold-500/30 text-sm"
                id="checkout-field-timeslot"
              >
                <option value="10:00 - 12:00">10:00 - 12:00</option>
                <option value="12:00 - 14:00">12:00 - 14:00</option>
                <option value="14:00 - 16:00">14:00 - 16:00</option>
                <option value="16:00 - 18:00">16:00 - 18:00</option>
                <option value="18:00 - 20:00">18:00 - 20:00</option>
              </select>
            </div>

          </div>

          {/* Sourcing notes */}
          <div className="space-y-2 border-t border-gold-100 pt-5">
            <label className="text-xs font-mono text-emerald-900 uppercase tracking-wider block font-semibold">
              {isKg ? 'Курьер үчүн кошумча каалоолор (кошумча)' : 'Пожелания для курьера (необязательно)'}
            </label>
            <textarea
              placeholder={isKg ? 'Эшиктин коду 45б, уктап жаткан баланы ойготпоо үчүн чалбаңыз...' : 'Код домофона 45b, пожалуйста, не звоните, ребенок спит...'}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full p-3.5 rounded-xl border border-gold-200 bg-gold-50/10 focus:outline-none focus:ring-2 focus:ring-gold-500/30 text-sm h-20 resize-none"
              id="checkout-field-notes"
            />
          </div>

          {/* Sourcing assurance lines */}
          <div className="bg-emerald-50/50 rounded-2xl p-4.5 border border-emerald-150/40 flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0" />
            <p className="text-xs text-emerald-900 leading-normal">
              {isKg 
                ? 'Коопсуз эко-жеткирүү гарантиясы. Биздин бардык курьерлерибиз гигиена эрежелерин сакташат, ал эми продуктылар атайын изоляцияланган муздаткыч баштыктарда келет.' 
                : 'Гарантия безопасности эко-доставки. Все курьеры строго соблюдают правила гигиены, а продукты доставляются в специальных термоизоляционных эко-сумках.'
              }
            </p>
          </div>

          {/* Action button */}
          <button
            type="submit"
            className="w-full py-4.5 bg-emerald-950 text-gold-400 hover:text-white rounded-2xl font-serif text-lg font-bold transition-all shadow-xl hover:bg-emerald-900 flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99] focus:outline-none"
            id="checkout-submit-order-btn"
          >
            <span>{isKg ? 'Буйрутманы Ырастоо' : 'Подтвердить Заказ'}</span>
          </button>

        </form>

      </div>
    </div>
  );
}
