import { UserProfile, Appointment, Language } from '../types';
import { translations } from '../translations';
import { Calendar, Clock, ClipboardList, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';

interface ProfilePanelProps {
  profile: UserProfile;
  appointments: Appointment[];
  onCancelAppointment: (id: string) => void;
  lang: Language;
}

export default function ProfilePanel({ profile, appointments, onCancelAppointment, lang }: ProfilePanelProps) {
  const t = translations[lang];

  return (
    <div className="space-y-6" id="profile-panel-container">
      {/* 1. Patient Profile Summary Header */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-sm border border-slate-800 relative overflow-hidden" id="card-holder-profile">
        {/* Glow effect */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col items-center md:items-start gap-5 relative z-10" id="profile-inner-row">
          <div className="flex items-center justify-between w-full border-b border-slate-800 pb-3" id="profile-card-header">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest font-mono">
              Patient Profile card
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" title="System Connected"></span>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-5 w-full mt-1" id="profile-avatar-details">
            <div className="w-16 h-16 rounded-2xl bg-slate-850 border border-slate-700 flex items-center justify-center text-3xl shrink-0 overflow-hidden" id="pfp-profile-cnt">
              {profile.avatarUrl ? (
                <img src={profile.avatarUrl} alt="Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              ) : (
                <span>👤</span>
              )}
            </div>

            <div className="flex-1 text-center md:text-left min-w-0" id="profile-text-cnt">
              <h3 className="text-xl font-extrabold tracking-tight text-white leading-tight" id="profile-full-name">{profile.firstName} {profile.lastName}</h3>
              <p className="text-[10px] text-blue-400 font-extrabold mt-1.5" id="profile-pref-lang">
                ID: #8829 • {lang === 'RU' ? 'Русский' : lang === 'ZH' ? '中文' : 'English'}
              </p>
            </div>
          </div>

          {/* Contact details Grid */}
          <div className="grid grid-cols-1 gap-3.5 mt-2 w-full pt-4 border-t border-slate-800/80 text-xs" id="profile-grid">
            <div className="flex items-center justify-between" id="row-phone">
              <span className="text-slate-500 font-mono text-[10px] uppercase tracking-wider">{lang === 'RU' ? 'Телефон' : lang === 'ZH' ? '电话' : 'Phone'}</span>
              <span className="text-slate-200 font-semibold truncate">{profile.phone}</span>
            </div>
            
            <div className="flex items-center justify-between" id="row-email">
              <span className="text-slate-500 font-mono text-[10px] uppercase tracking-wider">Email</span>
              <span className="text-slate-200 font-semibold truncate">{profile.email}</span>
            </div>

            <div className="flex items-center justify-between" id="row-birthday">
              <span className="text-slate-500 font-mono text-[10px] uppercase tracking-wider">{lang === 'RU' ? 'Дата рождения' : lang === 'ZH' ? '出生日期' : 'Birth Date'}</span>
              <span className="text-slate-200 font-semibold truncate">{profile.birthDate}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Appointments List */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm" id="appointments-section">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4" id="appointments-head">
          <div className="flex items-center gap-2" id="appts-title-wrapper">
            <ClipboardList className="w-5 h-5 text-blue-600" />
            <h4 className="text-lg font-bold text-slate-800" id="appts-title">{t.myAppointments}</h4>
          </div>
          <span className="text-xs font-extrabold bg-blue-50 text-blue-600 border border-blue-100 px-2.5 py-1 rounded-full" id="appts-count">
            {appointments.length} Total
          </span>
        </div>

        {appointments.length === 0 ? (
          <div className="text-center py-10 text-slate-400" id="appointments-empty">
            <div className="text-5xl mb-3">🏥</div>
            <p className="text-sm font-semibold">{t.noAppointmentsYet}</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100" id="appointments-list">
            {appointments.map((appt, idx) => (
              <motion.div
                key={appt.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                id={`appt-item-${appt.id}`}
              >
                <div className="flex items-start gap-3.5" id={`appt-details-${appt.id}`}>
                  <img
                    src={appt.doctorAvatar}
                    alt={appt.doctorName}
                    className="w-12 h-12 rounded-xl object-cover border border-slate-100 shrink-0 mt-0.5"
                    referrerPolicy="no-referrer"
                    id={`appt-doc-avatar-${appt.id}`}
                  />
                  <div className="min-w-0" id={`appt-text-${appt.id}`}>
                    <h5 className="font-bold text-slate-800 text-sm" id={`appt-doc-name-${appt.id}`}>{appt.doctorName}</h5>
                    <p className="text-xs font-semibold text-blue-600 uppercase tracking-wide mt-0.5" id={`appt-spec-${appt.id}`}>
                      {appt.specialtyTitle[lang]}
                    </p>
                    
                    <div className="flex flex-wrap items-center gap-3.5 mt-2.5 text-xs font-bold text-slate-500" id={`appt-date-row-${appt.id}`}>
                      <span className="flex items-center gap-1 bg-slate-100 px-2 py-1 rounded-md" id={`appt-date-label-${appt.id}`}>
                        <Calendar className="w-3.5 h-3.5 text-blue-500" />
                        <span>{appt.date}</span>
                      </span>
                      <span className="flex items-center gap-1 bg-slate-100 px-2 py-1 rounded-md" id={`appt-time-label-${appt.id}`}>
                        <Clock className="w-3.5 h-3.5 text-emerald-500" />
                        <span>{appt.timeSlot}</span>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="shrink-0 flex items-center justify-end" id={`appt-actions-${appt.id}`}>
                  <button
                    onClick={() => onCancelAppointment(appt.id)}
                    id={`appt-btn-cancel-${appt.id}`}
                    className="text-xs font-bold text-rose-600 bg-rose-50 border border-rose-100/60 hover:bg-rose-100 hover:text-rose-700 px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer focus:ring-4 focus:ring-rose-100"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{t.cancelAppointment}</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
