import { Doctor, Language } from '../types';
import { translations } from '../translations';
import { Star, Award, MessageSquare, ShieldCheck, Clock, Calendar } from 'lucide-react';
import { motion } from 'motion/react';

interface DoctorCardProps {
  key?: string;
  doctor: Doctor;
  isSelected: boolean;
  onSelect: () => void;
  lang: Language;
}

export default function DoctorCard({ doctor, isSelected, onSelect, lang }: DoctorCardProps) {
  const t = translations[lang];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      id={`doctor-card-${doctor.id}`}
      className={`border rounded-3xl p-6 bg-white transition-all flex flex-col md:flex-row gap-6 relative overflow-hidden ${
        isSelected
          ? 'border-blue-500 bg-blue-50/20 shadow-sm border-2'
          : 'border-slate-200 hover:shadow-lg hover:shadow-slate-100 hover:border-slate-300'
      }`}
    >
      {/* Absolute top decoration */}
      <div className="absolute top-4 right-4 flex items-center gap-2" id={`top-badge-cnt-${doctor.id}`}>
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
          doctor.status === 'online' 
            ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' 
            : 'bg-slate-50 text-slate-500 border border-slate-100'
        }`} id={`avail-badge-${doctor.id}`}>
          <span className={`w-2 h-2 rounded-full ${doctor.status === 'online' ? 'bg-emerald-500 animate-pulse' : 'bg-slate-300'}`}></span>
          {doctor.status === 'online' ? t.statusOnline : t.statusOffline}
        </span>
      </div>

      {/* Left side: Avatar and Experience */}
      <div className="flex flex-col items-center md:items-start text-center md:text-left shrink-0" id={`pfp-col-${doctor.id}`}>
        <div className="relative w-24 h-24 rounded-2xl bg-slate-100 overflow-hidden border border-slate-200" id={`pfp-wrapper-${doctor.id}`}>
          <img
            src={doctor.avatarUrl}
            alt={doctor.name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
            id={`pfp-img-${doctor.id}`}
          />
        </div>
        <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-slate-500 bg-slate-50 border border-slate-100 px-2.5 py-1 rounded-lg" id={`exp-badge-${doctor.id}`}>
          <Award className="w-3.5 h-3.5 text-blue-500" />
          <span>{doctor.experienceYears} {t.experience}</span>
        </div>
      </div>

      {/* Right side: Information and Details */}
      <div className="flex-1 flex flex-col justify-between" id={`details-col-${doctor.id}`}>
        <div id={`info-body-${doctor.id}`}>
          <div className="flex items-center gap-2 mb-1 flex-wrap" id={`doctor-title-row-${doctor.id}`}>
            <h3 className="text-xl font-bold text-slate-900" id={`doc-name-${doctor.id}`}>{doctor.name}</h3>
            <ShieldCheck className="w-5 h-5 text-blue-500" title="Clinic Certified" />
          </div>
          
          <p className="text-sm font-medium text-blue-600 mb-3" id={`doc-title-${doctor.id}`}>
            {doctor.title[lang]}
          </p>

          {/* Stars & Reviews */}
          <div className="flex items-center gap-3 mb-4" id={`review-row-${doctor.id}`}>
            <div className="flex items-center gap-1 text-amber-500 font-bold text-sm bg-amber-50/50 border border-amber-100/60 px-2 py-0.5 rounded-lg" id={`star-count-${doctor.id}`}>
              <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
              <span>{doctor.rating.toFixed(1)}</span>
            </div>
            <span className="text-xs text-slate-400 flex items-center gap-1" id={`reviews-count-${doctor.id}`}>
              <MessageSquare className="w-3.5 h-3.5" />
              {doctor.reviewsCount} {t.reviews}
            </span>
          </div>

          <p className="text-sm text-slate-500 leading-relaxed mb-4 line-clamp-3" id={`about-lbl-${doctor.id}`}>
            {doctor.about[lang]}
          </p>
        </div>

        <div className="flex sm:items-center justify-between gap-4 pt-4 border-t border-slate-100 flex-col sm:flex-row mt-auto" id={`footer-row-${doctor.id}`}>
          <div className="text-xs text-slate-400 flex items-center gap-1" id={`schedule-status-${doctor.id}`}>
            <Clock className="w-4 h-4 text-emerald-500" />
            <span>Schedule matrix updated (Live)</span>
          </div>
          
          <button
            onClick={onSelect}
            id={`btn-select-doc-${doctor.id}`}
            className={`px-5 py-2.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 cursor-pointer transition-all ${
              isSelected
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/10 hover:bg-emerald-700'
                : 'bg-blue-50 text-blue-600 border border-blue-100/50 hover:bg-blue-100/80 hover:text-blue-700'
            }`}
          >
            <Calendar className="w-4 h-4" />
            {t.selectDoctorBtn}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
