import React, { useState } from 'react';
import { UserProfile, Language } from '../types';
import { translations } from '../translations';
import { Globe2, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import medixLogo from '../assets/images/medix_logo_1781326647718.jpg';

interface RegistrationFormProps {
  onRegister: (profile: UserProfile) => void;
  lang: Language;
  onLanguageChange: (lang: Language) => void;
}

export default function RegistrationForm({ onRegister, lang, onLanguageChange }: RegistrationFormProps) {
  const t = translations[lang];

  // Manual values and registration fields
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  
  const [errors, setErrors] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName || !lastName || !birthDate || !phone || !email) {
      setErrors(t.errorRequired);
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setErrors(t.errorInvalidEmail);
      return;
    }

    // Basic format validation
    if (phone.length < 7) {
      setErrors(t.errorInvalidPhone);
      return;
    }

    setErrors(null);
    onRegister({
      firstName,
      lastName,
      birthDate,
      phone,
      email,
      preferredLanguage: lang,
      avatarUrl: avatarUrl || `https://api.dicebear.com/7.x/adventurer/svg?seed=${firstName}`,
      isRegistered: true,
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 md:p-8" id="registration-container">
      {/* Visual background decoration */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-60"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-emerald-100 rounded-full blur-3xl opacity-60"></div>
        <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-slate-100 rounded-full blur-3xl opacity-40"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl bg-white rounded-3xl shadow-sm border border-slate-200 p-6 md:p-10 relative z-10"
        id="registration-card"
      >
        {/* Language selector in top corner */}
        <div className="absolute top-6 right-6 md:top-8 md:right-8 flex items-center gap-2" id="lng-selector-container">
          <Globe2 className="w-4 h-4 text-slate-400" />
          <div className="flex bg-slate-100 p-1 rounded-full border border-slate-200" id="lang-buttons">
            {(['EN', 'RU', 'ZH'] as Language[]).map((languageOption) => (
              <button
                key={languageOption}
                type="button"
                onClick={() => onLanguageChange(languageOption)}
                id={`lang-btn-${languageOption}`}
                className={`text-xs px-3.5 py-1.5 font-semibold rounded-full transition-all cursor-pointer ${
                  lang === languageOption 
                    ? 'bg-white text-blue-600 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {languageOption === 'EN' ? 'EN' : languageOption === 'RU' ? 'RU' : 'CN'}
              </button>
            ))}
          </div>
        </div>

        {/* Head */}
        <div className="text-center mb-8 mt-4 md:mt-0" id="register-header">
          <div className="inline-flex p-1.5 bg-slate-50 border border-slate-200/65 rounded-3xl mb-4 max-w-[96px] max-h-[96px] overflow-hidden" id="logo-icon-holder">
            <img src={medixLogo} alt="MediX Logo" className="w-16 h-16 object-cover rounded-2xl" referrerPolicy="no-referrer" />
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight" id="reg-title">{t.registerTitle}</h1>
          <p className="text-slate-500 mt-2 text-sm max-w-md mx-auto" id="reg-sub">{t.registerSub}</p>
        </div>

        {/* Validation Alert */}
        {errors && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mb-6 p-4 bg-red-50 text-red-700 text-sm font-medium rounded-xl border border-red-100 flex items-center gap-2"
            id="register-error-alert"
          >
            <span>⚠️</span>
            <span>{errors}</span>
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5" id="register-form">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5" id="grid-name">
            {/* First Name */}
            <div id="field-firstname">
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2" htmlFor="firstName">
                {t.firstName}
              </label>
              <input
                type="text"
                id="firstName"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder={t.firstNamePlaceholder}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all text-slate-800 text-sm bg-slate-50/50"
              />
            </div>

            {/* Last Name */}
            <div id="field-lastname">
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2" htmlFor="lastName">
                {t.lastName}
              </label>
              <input
                type="text"
                id="lastName"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder={t.lastNamePlaceholder}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all text-slate-800 text-sm bg-slate-50/50"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5" id="grid-phone-bday">
            {/* DOB */}
            <div id="field-birthdate">
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2" htmlFor="birthDate">
                {t.birthDate}
              </label>
              <input
                type="date"
                id="birthDate"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all text-slate-800 text-sm bg-slate-50/50"
              />
            </div>

            {/* Phone */}
            <div id="field-phone">
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2" htmlFor="phone">
                {t.phone}
              </label>
              <input
                type="tel"
                id="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={t.phonePlaceholder}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all text-slate-800 text-sm bg-slate-50/50"
              />
            </div>
          </div>

          {/* Email */}
          <div id="field-email">
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2" htmlFor="email">
              {t.email}
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.emailPlaceholder}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all text-slate-800 text-sm bg-slate-50/50"
            />
          </div>

          {/* Regular Registration Button */}
          <button
            type="submit"
            id="register-submit-btn"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 px-6 rounded-xl transition-all shadow-md shadow-blue-500/10 hover:shadow-lg hover:shadow-blue-500/20 active:scale-95 flex items-center justify-center gap-2 cursor-pointer mt-2"
          >
            <Sparkles className="w-4 h-4" />
            {t.registerButton}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
