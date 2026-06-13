import { Specialty, Language } from '../types';
import { translations } from '../translations';
import { 
  HeartPulse, 
  BrainCircuit, 
  Baby, 
  Eye, 
  Sparkles, 
  ChevronRight, 
  Activity, 
  Wind, 
  Droplet, 
  ShieldCheck, 
  Flower, 
  Accessibility, 
  Scan, 
  Dna, 
  ShieldAlert, 
  Pill, 
  Skull, 
  Smile, 
  Volume2, 
  Heart 
} from 'lucide-react';
import { motion } from 'motion/react';

interface CategorySelectorProps {
  specialties: Specialty[];
  selectedCategory: string | null;
  onSelectCategory: (categoryKey: string) => void;
  lang: Language;
}

export default function CategorySelector({
  specialties,
  selectedCategory,
  onSelectCategory,
  lang
}: CategorySelectorProps) {
  const t = translations[lang];

  // Helper to render correct icon
  const renderIcon = (iconName: string) => {
    const props = { className: "w-8 h-8 transition-transform group-hover:scale-110" };
    switch (iconName) {
      case "HeartPulse":
        return <HeartPulse {...props} className={`${props.className} text-rose-500`} />;
      case "BrainCircuit":
        return <BrainCircuit {...props} className={`${props.className} text-indigo-500`} />;
      case "Baby":
        return <Baby {...props} className={`${props.className} text-amber-500`} />;
      case "Eye":
        return <Eye {...props} className={`${props.className} text-cyan-500`} />;
      case "Sparkle":
      case "Sparkles":
        return <Sparkles {...props} className={`${props.className} text-emerald-500`} />;
      case "Activity":
        return <Activity {...props} className={`${props.className} text-emerald-500`} />;
      case "Wind":
        return <Wind {...props} className={`${props.className} text-blue-400`} />;
      case "Droplet":
        return <Droplet {...props} className={`${props.className} text-red-500`} />;
      case "ShieldCheck":
        return <ShieldCheck {...props} className={`${props.className} text-teal-500`} />;
      case "Flower":
        return <Flower {...props} className={`${props.className} text-green-400`} />;
      case "Accessibility":
        return <Accessibility {...props} className={`${props.className} text-purple-500`} />;
      case "Scan":
        return <Scan {...props} className={`${props.className} text-orange-400`} />;
      case "Dna":
        return <Dna {...props} className={`${props.className} text-pink-500`} />;
      case "ShieldAlert":
        return <ShieldAlert {...props} className={`${props.className} text-red-600`} />;
      case "Pill":
        return <Pill {...props} className={`${props.className} text-blue-500`} />;
      case "Skull":
        return <Skull {...props} className={`${props.className} text-slate-600`} />;
      case "Smile":
        return <Smile {...props} className={`${props.className} text-yellow-500`} />;
      case "Volume2":
        return <Volume2 {...props} className={`${props.className} text-sky-500`} />;
      case "Heart":
        return <Heart {...props} className={`${props.className} text-rose-600`} />;
      default:
        return <HeartPulse {...props} className={`${props.className} text-blue-500`} />;
    }
  };

  return (
    <div className="w-full" id="specialties-module">
      <div className="mb-5 border-b border-slate-100 pb-4 flex items-center justify-between flex-wrap gap-2" id="specialties-header">
        <div>
          <h2 className="text-lg font-bold text-slate-900" id="specialties-title">{t.specialtiesTitle}</h2>
          <p className="text-xs text-slate-400 mt-0.5" id="specialties-desc">{t.specialtiesSub}</p>
        </div>
        <span className="text-[10px] uppercase font-mono bg-blue-50 text-blue-600 border border-blue-100 px-2.5 py-1 rounded-full font-bold">
          Step 1
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" id="specialties-grid">
        {specialties.map((spec, index) => {
          const isSelected = selectedCategory === spec.key;
          return (
            <motion.div
              key={spec.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => onSelectCategory(spec.key)}
              id={`specialty-card-${spec.key}`}
              className={`group cursor-pointer rounded-3xl p-6 border transition-all flex flex-col justify-between relative overflow-hidden ${
                isSelected 
                  ? 'bg-blue-600 text-white shadow-sm border-blue-600 shadow-blue-500/5' 
                  : 'bg-white text-slate-800 border-slate-200 hover:border-blue-300 hover:shadow-md hover:shadow-slate-100'
              }`}
            >
              <div id={`bg-gimmick-${spec.key}`} className="absolute -right-6 -bottom-6 w-24 h-24 bg-current opacity-[0.03] rounded-full group-hover:scale-125 transition-all"></div>

              <div className="flex items-start gap-4" id={`spec-box-${spec.key}`}>
                <div className={`p-3 rounded-2xl ${isSelected ? 'bg-white/15 text-white' : 'bg-slate-50 border border-slate-100'}`} id={`icon-cnt-${spec.key}`}>
                  {renderIcon(spec.iconName)}
                </div>
                
                <div className="flex-1 min-w-0" id={`spec-info-${spec.key}`}>
                  <h3 className={`font-bold text-base leading-snug truncate ${isSelected ? 'text-white' : 'text-slate-900'}`} id={`title-lbl-${spec.key}`}>
                    {spec.name[lang]}
                  </h3>
                  <p className={`text-xs mt-1.5 line-clamp-2 leading-relaxed ${isSelected ? 'text-blue-100' : 'text-slate-400'}`} id={`desc-lbl-${spec.key}`}>
                    {spec.description[lang]}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-end text-xs font-semibold" id={`action-row-${spec.key}`}>
                <span className={`flex items-center gap-1 transition-all ${isSelected ? 'text-white' : 'text-blue-500 hover:translate-x-1'}`} id={`action-lbl-${spec.key}`}>
                  <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
