import React from 'react';
import { ShieldCheck, Sparkles, MapPin, Phone, Mail, Award } from 'lucide-react';

interface FooterProps {
  activeLang: 'kg' | 'ru';
}

export default function Footer({ activeLang }: FooterProps) {
  const isKg = activeLang === 'kg';

  return (
    <footer className="bg-emerald-950 text-white pt-16 pb-12 border-t border-emerald-900 overflow-hidden relative" id="main-app-footer">
      
      {/* Absolute decorative glow background */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-800/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Core footer grids */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-emerald-900/60">
          
          {/* Brand Presentation column */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gold-500 flex items-center justify-center border border-gold-400/40">
                <span className="font-serif text-xl font-extrabold text-emerald-950">А</span>
              </div>
              <div>
                <h3 className="font-serif text-2xl font-bold text-white tracking-wide">
                  Арашан Органик
                </h3>
                <span className="text-[10px] font-mono text-gold-400 tracking-widest block uppercase mt-0.5">
                  {isKg ? 'Тоо табиятынын тазалыгы' : 'Чистота горной природы'}
                </span>
              </div>
            </div>

            <p className="text-emerald-300/80 text-sm leading-relaxed max-w-md">
              {isKg 
                ? 'Кыргызстандын бийик тоолуу аймактарынан тандалып алынган эң таза, премиум сапаттагы органикалык продуктыларды Сиздин дасторконуңузга сунуштайбыз. Табияттын баалуулугун баштапкы калыбында сактайбыз.' 
                : 'Мы приносим к вашему столу самые чистые органические продукты премиум-класса, бережно собранные в высокогорных заповедниках Кыргызстана. Сохраняем пользу дикой природы в первозданном виде.'
              }
            </p>

            {/* Quality credentials */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <div className="flex items-center gap-1.5 bg-emerald-900/60 border border-emerald-850 px-3.5 py-1.5 rounded-xl text-xs text-gold-400">
                <ShieldCheck className="w-4 h-4 text-gold-500" />
                <span>ISO 22000 Cert.</span>
              </div>
              <div className="flex items-center gap-1.5 bg-emerald-900/60 border border-emerald-850 px-3.5 py-1.5 rounded-xl text-xs text-gold-400">
                <Sparkles className="w-4 h-4 text-gold-500" />
                <span>100% Bio-Organic</span>
              </div>
              <div className="flex items-center gap-1.5 bg-emerald-900/60 border border-emerald-850 px-3.5 py-1.5 rounded-xl text-xs text-gold-400">
                <Award className="w-4 h-4 text-gold-500" />
                <span>Halal 100%</span>
              </div>
            </div>
          </div>

          {/* Sourcing details column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-serif text-lg font-bold text-gold-400">
              {isKg ? 'Өнүмдөрдүн мекени' : 'География сбора'}
            </h4>
            <ul className="space-y-3 text-sm text-emerald-300/90">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-gold-500 rounded-full" />
                <span>{isKg ? 'Ат-Башы (Ак бал)' : 'Ат-Баши (Белый мед)'}</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-gold-500 rounded-full" />
                <span>{isKg ? 'Арсланбоб (Королдук жаңгак)' : 'Арсланбоб (Греческий орех)'}</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-gold-500 rounded-full" />
                <span>{isKg ? 'Ысык-Көл (Альпы чайлары)' : 'Иссык-Куль (Альпийские сборы)'}</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-gold-500 rounded-full" />
                <span>{isKg ? 'Суусамыр (Кара-муруч балы)' : 'Суусамыр (Разнотравье)'}</span>
              </li>
            </ul>
          </div>

          {/* Sourcing Contact column */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-serif text-lg font-bold text-gold-400">
              {isKg ? 'Байланыш жана Жеткирүү' : 'Контакты и Доставка'}
            </h4>
            
            <div className="space-y-3 text-sm text-emerald-300/90">
              
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4.5 h-4.5 text-gold-500 shrink-0 mt-0.5" />
                <p>
                  {isKg 
                    ? 'Бишкек шаары, Эркиндик бульвары, 35-үй (Органикалык борбор)' 
                    : 'г. Бишкек, бульвар Эркиндик, д. 35 (Органик-центр)'
                  }
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4.5 h-4.5 text-gold-500 shrink-0" />
                <a href="tel:+996770123456" className="hover:text-gold-400 transition-colors">
                  +996 (770) 123-456
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4.5 h-4.5 text-gold-500 shrink-0" />
                <a href="mailto:info@arashan.kg" className="hover:text-gold-400 transition-colors">
                  info@arashan.kg
                </a>
              </div>

            </div>

            <p className="text-[11px] text-emerald-400 italic pt-2 leading-relaxed">
              {isKg 
                ? '* Жеткирүү Бишкек шаары боюнча 2 саат ичинде экспресс же күн бою экологиялык вело-курьер менен акысыз жеткирилет.' 
                : '* Доставка по Бишкеку осуществляется в течение 2 часов (экспресс) либо бесплатно экологичным велокурьером в течение дня.'
              }
            </p>
          </div>

        </div>

        {/* Footer bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-400/80">
          <p>
            © {new Date().getFullYear()} {isKg ? 'Арашан Органик. Бардык укуктар корголгон.' : 'Арашан Органик. Все права защищены.'}
          </p>
          <div className="flex items-center gap-6">
            <span className="hover:text-gold-400 transition-colors cursor-pointer">{isKg ? 'Коопсуздук саясаты' : 'Политика конфиденциальности'}</span>
            <span className="hover:text-gold-400 transition-colors cursor-pointer">{isKg ? 'Эрежелер' : 'Условия использования'}</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
