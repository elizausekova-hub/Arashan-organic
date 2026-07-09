import React, { useState } from 'react';
import { MapPin, Info, ArrowUp, Trees, Compass } from 'lucide-react';
import { Product } from '../types';

interface InteractiveMapProps {
  products: Product[];
  activeLang: 'kg' | 'ru';
  onSelectProduct: (product: Product) => void;
}

interface RegionDetails {
  key: string;
  nameKg: string;
  nameRu: string;
  altitude: string;
  descriptionKg: string;
  descriptionRu: string;
  coords: { x: string; y: string }; // SVG percentage
  soilKg: string;
  soilRu: string;
}

const REGIONS: RegionDetails[] = [
  {
    key: 'at-bashy',
    nameKg: 'Ат-Башы бийик тоолуу өрөөнү',
    nameRu: 'Высокогорная долина Ат-Баши',
    altitude: '3,000 - 3,400 м',
    descriptionKg: 'Бийик тоолор менен курчалган Ат-Башы өрөөнү өзүнүн таза климаты менен белгилүү. Бул жерде өскөн эспарцет жана ага чектеш табигый чөптөр дүйнөдөгү эң мыкты ак балынын негизин түзөт.',
    descriptionRu: 'Окруженная суровыми хребтами Тянь-Шаня долина Ат-Баши славится первозданной экологией. Произрастающий здесь эспарцет дает нектар для лучшего в мире белого меда.',
    coords: { x: '58%', y: '78%' },
    soilKg: 'Альпы шалбаалары, минералдык булактар',
    soilRu: 'Альпийские луга, минеральные источники'
  },
  {
    key: 'arslanbob',
    nameKg: 'Арсланбоб байыркы токойлору',
    nameRu: 'Реликтовые леса Арсланбоба',
    altitude: '1,800 - 2,200 м',
    descriptionKg: 'Дүйнөдөгү эң чоң табигый жаңгак токою. Бул жердеги жаңгак дарактары 1000 жылга чейин жашайт жана өзгөчө микроклиматтын негизинде витаминдерге бай жемиш берет.',
    descriptionRu: 'Крупнейший в мире массив реликтовых ореховых лесов. Местные деревья живут до 1000 лет и подпитываются чистейшей талой водой ледников Бабаш-Ата.',
    coords: { x: '25%', y: '68%' },
    soilKg: 'Кара-коңур токой топурагы',
    soilRu: 'Черно-бурые лесные почвы, вековые перегнои'
  },
  {
    key: 'issyk-kul',
    nameKg: 'Ысык-Көл альпы капчыгайлары',
    nameRu: 'Альпийские ущелья Иссык-Куля',
    altitude: '2,200 - 2,600 м',
    descriptionKg: 'Ысык-Көл облусунун бийик тоолуу аймактары деңиз жана тоо климатынын уникалдуу айкалышын берет. Бул жерде чогултулган чөптөр курамындагы эфир майларынын жогорулугу менен айырмаланат.',
    descriptionRu: 'Высокогорные террасы Прииссыккулья дарят уникальное сочетание озерного и горного воздуха. Собранный здесь чабрец и травы максимально насыщены эфирными маслами.',
    coords: { x: '82%', y: '40%' },
    soilKg: 'Кумдак тоо-талаа аралаш топурагы',
    soilRu: 'Песчано-каменистые горно-степные почвы'
  }
];

export default function InteractiveMap({ products, activeLang, onSelectProduct }: InteractiveMapProps) {
  const [selectedRegionKey, setSelectedRegionKey] = useState<string>('at-bashy');

  const activeRegion = REGIONS.find(r => r.key === selectedRegionKey) || REGIONS[0];
  const associatedProduct = products.find(p => p.regionKey === selectedRegionKey);

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Side: SVG Map representation */}
        <div className="lg:col-span-7 bg-emerald-950 rounded-3xl p-6 md:p-8 flex flex-col justify-between text-white relative overflow-hidden shadow-2xl border border-emerald-900/50 min-h-[400px]">
          
          {/* Subtle background graphics */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,167,53,0.1),transparent_70%)]" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-emerald-800/10 rounded-full blur-3xl" />
          
          <div className="relative z-10 flex justify-between items-center mb-6">
            <div className="flex items-center gap-2 text-gold-400">
              <Compass className="w-5 h-5 animate-spin-slow" />
              <span className="text-xs font-display tracking-widest uppercase">
                {activeLang === 'kg' ? 'Органикалык География' : 'География Органики'}
              </span>
            </div>
            <span className="text-[10px] font-mono text-emerald-400 border border-emerald-800 rounded-full px-2 py-0.5">
              KG / SOURCE TRACKING
            </span>
          </div>

          {/* Interactive Map Visual */}
          <div className="relative w-full aspect-[2/1] my-auto bg-emerald-900/20 rounded-2xl p-4 border border-emerald-800/20 flex items-center justify-center">
            {/* SVG outline representing Kyrgyzstan map schema */}
            <svg viewBox="0 0 800 400" className="w-full h-full text-emerald-800/40 opacity-90 drop-shadow-[0_10px_15px_rgba(0,0,0,0.5)]">
              {/* Artistic representation of Kyrgyzstan border */}
              <path
                d="M 50,220 C 80,180 120,160 160,170 C 200,180 230,150 270,160 C 310,170 340,120 400,100 C 460,80 530,90 590,70 C 650,50 720,60 760,110 C 780,135 790,170 770,200 C 750,230 710,240 680,260 C 650,280 620,310 570,330 C 520,350 480,310 440,320 C 400,330 360,350 320,360 C 280,370 240,330 200,320 C 160,310 120,330 90,300 C 60,270 40,240 50,220 Z"
                fill="currentColor"
                stroke="rgba(212,167,53,0.3)"
                strokeWidth="2.5"
                strokeDasharray="4 4"
              />
              {/* Mountain ridge representation */}
              <path d="M 120,240 L 140,210 L 160,245 L 180,215 L 205,250 L 230,220 L 260,260 M 350,200 L 380,160 L 410,210 L 440,170 L 480,220 L 520,180 L 560,215 M 600,180 L 630,140 L 660,190 L 690,150 L 730,195" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="3" />
              
              {/* Lake Issyk-Kul representation */}
              <ellipse cx="640" cy="150" rx="65" ry="25" fill="#134e4a" stroke="rgba(212,167,53,0.6)" strokeWidth="1.5" className="animate-pulse" />
              <text x="640" y="153" fill="rgba(212,167,53,0.9)" fontSize="11" textAnchor="middle" fontWeight="bold" fontFamily="sans-serif">ЫСЫК-КӨЛ</text>
            </svg>

            {/* Region Interactive Pins */}
            {REGIONS.map((region) => {
              const isSelected = selectedRegionKey === region.key;
              return (
                <button
                  key={region.key}
                  onClick={() => setSelectedRegionKey(region.key)}
                  className="absolute transition-all duration-300 group focus:outline-none"
                  style={{ left: region.coords.x, top: region.coords.y }}
                  id={`map-pin-${region.key}`}
                >
                  {/* Pin Pulse effect */}
                  <span className={`absolute -inset-2 rounded-full bg-gold-400/30 animate-ping ${isSelected ? 'scale-150 opacity-100' : 'scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-60'} transition-transform duration-300`} />
                  
                  {/* Pin body */}
                  <div className={`relative flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 ${isSelected ? 'bg-gold-500 text-emerald-950 scale-125 shadow-[0_0_15px_rgba(212,167,53,0.6)]' : 'bg-emerald-800 text-gold-300 hover:bg-gold-400 hover:text-emerald-950'}`}>
                    <MapPin className="w-5 h-5" />
                  </div>

                  {/* Tooltip */}
                  <span className={`absolute top-12 left-1/2 -translate-x-1/2 whitespace-nowrap bg-emerald-900 border border-gold-500/30 text-gold-200 text-xs py-1 px-2.5 rounded-md shadow-xl pointer-events-none transition-all duration-200 ${isSelected ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-2 scale-90 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100'}`}>
                    {activeLang === 'kg' ? region.nameKg.split(' ')[0] : region.nameRu.split(' ')[0]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Quick instructions */}
          <div className="text-xs text-emerald-300/80 mt-4 flex items-center gap-1.5 justify-center md:justify-start">
            <Info className="w-4 h-4 text-gold-400" />
            <span>
              {activeLang === 'kg' ? 'Картадагы чекиттерди басып, региондун өзгөчөлүгү менен таанышыңыз' : 'Кликните на точки на карте для изучения микроклимата регионов'}
            </span>
          </div>

        </div>

        {/* Right Side: Region Details Card */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-gold-50/50 rounded-3xl p-6 md:p-8 border border-gold-200/50 relative shadow-lg">
          <div>
            {/* Header info */}
            <div className="flex items-center gap-2 text-emerald-700 font-mono text-xs mb-3">
              <Trees className="w-4 h-4 text-gold-600" />
              <span>{activeLang === 'kg' ? 'СЕРТИФИКАЦИЯЛАНГАН АЙМАК' : 'СЕРТИФИЦИРОВАННАЯ ЗОНА'}</span>
            </div>

            <h3 className="text-2xl md:text-3xl font-serif text-emerald-950 font-semibold mb-4 leading-tight">
              {activeLang === 'kg' ? activeRegion.nameKg : activeRegion.nameRu}
            </h3>

            {/* Sourcing details list */}
            <div className="space-y-4 mb-6">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-gold-100 text-gold-700 mt-0.5">
                  <ArrowUp className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-[11px] font-mono text-emerald-800 uppercase tracking-wider">
                    {activeLang === 'kg' ? 'Деңиз деңгээлинен бийиктиги' : 'Высота над уровнем моря'}
                  </h4>
                  <p className="text-emerald-950 font-medium text-lg">
                    {activeRegion.altitude}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-gold-100 text-gold-700 mt-0.5">
                  <Compass className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-[11px] font-mono text-emerald-800 uppercase tracking-wider">
                    {activeLang === 'kg' ? 'Топурак жана суу касиети' : 'Условия почвы и воды'}
                  </h4>
                  <p className="text-emerald-950 text-sm">
                    {activeLang === 'kg' ? activeRegion.soilKg : activeRegion.soilRu}
                  </p>
                </div>
              </div>
            </div>

            <p className="text-emerald-900/80 text-sm leading-relaxed mb-6 border-t border-gold-200/50 pt-4">
              {activeLang === 'kg' ? activeRegion.descriptionKg : activeRegion.descriptionRu}
            </p>
          </div>

          {/* Associated Product Banner */}
          {associatedProduct && (
            <div className="bg-emerald-950 text-white rounded-2xl p-4 flex items-center justify-between gap-4 mt-auto border border-emerald-900 shadow-md">
              <div className="flex items-center gap-3">
                <img
                  src={associatedProduct.image}
                  alt={associatedProduct.nameKg}
                  className="w-14 h-14 object-cover rounded-xl border border-gold-500/30"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <span className="text-[9px] font-mono text-gold-400 tracking-wider block uppercase">
                    {activeLang === 'kg' ? 'БУЛ АЙМАКТЫН ӨНҮМҮ' : 'ПРОДУКТ ЭТОЙ ЗОНЫ'}
                  </span>
                  <h4 className="font-serif text-sm font-semibold text-gold-50 leading-tight">
                    {activeLang === 'kg' ? associatedProduct.nameKg : associatedProduct.nameRu}
                  </h4>
                  <p className="text-xs text-gold-300 font-mono">
                    {associatedProduct.price} KGS / {associatedProduct.weight}
                  </p>
                </div>
              </div>
              <button
                onClick={() => onSelectProduct(associatedProduct)}
                className="p-2.5 rounded-xl bg-gold-500 text-emerald-950 hover:bg-gold-400 hover:scale-105 active:scale-95 transition-all text-xs font-semibold whitespace-nowrap shadow-md focus:outline-none"
                id={`map-learn-more-${associatedProduct.id}`}
              >
                {activeLang === 'kg' ? 'Таанышуу' : 'Изучить'}
              </button>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
