import { useState, useEffect } from 'react';
import { UserProfile, Appointment, Doctor, Language, LiveBookingNotification } from './types';
import { specialties, initialDoctors, getNext5Days, randomPatients } from './data';
import { translations } from './translations';
import RegistrationForm from './components/RegistrationForm';
import CategorySelector from './components/CategorySelector';
import DoctorCard from './components/DoctorCard';
import SchedulePicker from './components/SchedulePicker';
import ProfilePanel from './components/ProfilePanel';
import medixLogo from './assets/images/medix_logo_1781326647718.jpg';
import { 
  Heart, 
  LogOut, 
  Bell, 
  User, 
  CalendarCheck, 
  Activity, 
  ShieldAlert, 
  Sparkles, 
  Clock, 
  CheckCircle2, 
  ChevronRight,
  Video,
  ThumbsUp,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  // 1. App Languages & Session Configs
  const [lang, setLang] = useState<Language>('EN');
  const t = translations[lang];

  // 2. User Authentication Profile State (Sync to localStorage)
  const [profile, setProfile] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('clinic_user_profile');
    return saved ? JSON.parse(saved) : null;
  });

  // Automatically update active language if profile exists
  useEffect(() => {
    if (profile?.preferredLanguage) {
      setLang(profile.preferredLanguage);
    }
  }, [profile]);

  // 3. Central Schedule of Doctors State
  const [doctors, setDoctors] = useState<Doctor[]>(() => {
    const savedDocs = localStorage.getItem('clinic_doctors_schedule');
    return savedDocs ? JSON.parse(savedDocs) : initialDoctors;
  });

  // 4. Appointments list (Sync with Local Storage)
  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    const savedAppts = localStorage.getItem('clinic_appointments');
    return savedAppts ? JSON.parse(savedAppts) : [];
  });

  // Persist appointments list
  useEffect(() => {
    localStorage.setItem('clinic_appointments', JSON.stringify(appointments));
  }, [appointments]);

  // Persist doctors schedule
  useEffect(() => {
    localStorage.setItem('clinic_doctors_schedule', JSON.stringify(doctors));
  }, [doctors]);

  // Save profile helper
  const handleRegister = (newProfile: UserProfile) => {
    setProfile(newProfile);
    setLang(newProfile.preferredLanguage);
    localStorage.setItem('clinic_user_profile', JSON.stringify(newProfile));
  };

  const handleLogout = () => {
    setProfile(null);
    localStorage.removeItem('clinic_user_profile');
    localStorage.removeItem('clinic_appointments');
    localStorage.removeItem('clinic_doctors_schedule');
    setAppointments([]);
    setDoctors(initialDoctors);
    setSelectedCategoryKey(null);
    setSelectedDoctor(null);
    setSelectedTime(null);
  };

  // 5. Active Grid Filters & UI Selection State
  const [selectedCategoryKey, setSelectedCategoryKey] = useState<string | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>(() => getNext5Days()[0]);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  // Success Confirmation modal
  const [showSuccess, setShowSuccess] = useState(false);
  const [lastBookedAppt, setLastBookedAppt] = useState<Appointment | null>(null);

  // 6. Live notifications monitoring state
  const [liveNotifications, setLiveNotifications] = useState<LiveBookingNotification[]>([]);
  const [activeToast, setActiveToast] = useState<LiveBookingNotification | null>(null);

  // 7. REAL-TIME SCHEDULE SYSTEM SIMULATOR
  // Simulates other active users browsing the portal and dynamically booking/vacating slots
  useEffect(() => {
    if (!profile) return; // Only run simulation if patient is logged in

    const interval = setInterval(() => {
      // Pick a random doctor of the ones in active roster
      const doctorIdx = Math.floor(Math.random() * doctors.length);
      const chosenDoc = doctors[doctorIdx];

      // Pick a random day forward (0..4)
      const forwardDates = getNext5Days();
      const randomDay = forwardDates[Math.floor(Math.random() * forwardDates.length)];

      const availableSlots = chosenDoc.slots[randomDay] || [];
      if (availableSlots.length === 0) return;

      // Pick a random time slot
      const slotIdx = Math.floor(Math.random() * availableSlots.length);
      const targetedSlot = availableSlots[slotIdx];

      const patientName = randomPatients[Math.floor(Math.random() * randomPatients.length)];
      const updatedSlotsOfDoc = { ...chosenDoc.slots };

      let action: 'booked' | 'cancelled' = 'booked';

      // Decide: If free, they book it. If already busy, there's a 30% chance they cancel.
      if (!targetedSlot.isBooked) {
        updatedSlotsOfDoc[randomDay] = availableSlots.map((s, idx) => 
          idx === slotIdx ? { ...s, isBooked: true, bookedBy: patientName } : s
        );
        action = 'booked';
      } else {
        const rng = Math.random();
        if (rng < 0.3) {
          updatedSlotsOfDoc[randomDay] = availableSlots.map((s, idx) => 
            idx === slotIdx ? { ...s, isBooked: false, bookedBy: null } : s
          );
          action = 'cancelled';
        } else {
          return; // No alteration this cycle
        }
      }

      // Update doctors roster
      const nextDoctorsList = doctors.map(d => 
        d.id === chosenDoc.id ? { ...d, slots: updatedSlotsOfDoc } : d
      );
      setDoctors(nextDoctorsList);

      // Create notification
      const spec = specialties.find(s => s.key === chosenDoc.specialtyKey);
      const specName = spec ? spec.name[lang] : "";

      const newNotif: LiveBookingNotification = {
        id: `notif-${Date.now()}-${Math.random()}`,
        doctorName: chosenDoc.name,
        specialtyName: specName,
        time: `${randomDay} @ ${targetedSlot.time}`,
        patientName,
        action,
        timestamp: new Date()
      };

      setLiveNotifications(prev => [newNotif, ...prev.slice(0, 19)]);
      setActiveToast(newNotif);

      // Auto-dismiss the popup toast after 5 seconds
      setTimeout(() => {
        setActiveToast(current => current?.id === newNotif.id ? null : current);
      }, 5000);

    }, 14000); // Triggers every 14 seconds for highly vivid real-time activity display!

    return () => clearInterval(interval);
  }, [profile, doctors, lang]);

  // Sync selectedDoctor state if its slots are altered via live backend simulation
  useEffect(() => {
    if (selectedDoctor) {
      const refreshedDoc = doctors.find(d => d.id === selectedDoctor.id);
      if (refreshedDoc) {
        setSelectedDoctor(refreshedDoc);
      }
    }
  }, [doctors]);

  // 8. APPOINTMENT BOOKING PROCESS HANDLER
  const handleSelectCategory = (categoryKey: string) => {
    setSelectedCategoryKey(categoryKey);
    setSelectedDoctor(null);
    setSelectedTime(null);
  };

  const handleSelectDoctor = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setSelectedTime(null);
  };

  const handleBookingConfirmation = () => {
    if (!profile || !selectedDoctor || !selectedTime) return;

    // Check if slot was booked by someone else in the exact split-second (Double-Booking guard)
    const slotState = selectedDoctor.slots[selectedDate]?.find(s => s.time === selectedTime);
    if (slotState?.isBooked) {
      alert(t.slotTakenJustNow);
      // Refresh state
      setSelectedTime(null);
      return;
    }

    const matchedSpec = specialties.find(s => s.key === selectedDoctor.specialtyKey);
    if (!matchedSpec) return;

    // 1. Put into appointments list
    const newAppointment: Appointment = {
      id: `appt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      userId: profile.email,
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      doctorAvatar: selectedDoctor.avatarUrl,
      specialtyKey: selectedDoctor.specialtyKey,
      specialtyTitle: matchedSpec.name,
      date: selectedDate,
      timeSlot: selectedTime,
      createdAt: new Date().toISOString()
    };

    // 2. Mark this slot as occupied in doctor matrix
    const updatedSlots = { ...selectedDoctor.slots };
    updatedSlots[selectedDate] = (updatedSlots[selectedDate] || []).map(slot => 
      slot.time === selectedTime ? { ...slot, isBooked: true, bookedBy: `${profile.firstName} ${profile.lastName}` } : slot
    );

    const nextDoctorsList = doctors.map(d => 
      d.id === selectedDoctor.id ? { ...d, slots: updatedSlots } : d
    );

    setDoctors(nextDoctorsList);
    setAppointments([newAppointment, ...appointments]);
    setLastBookedAppt(newAppointment);
    setShowSuccess(true);

    // reset choices
    setSelectedTime(null);
  };

  const handleCancelAppointment = (apptId: string) => {
    const targetAppt = appointments.find(a => a.id === apptId);
    if (!targetAppt) return;

    // Free the slot in the doctor state
    const targetDoc = doctors.find(d => d.id === targetAppt.doctorId);
    if (targetDoc) {
      const updatedSlots = { ...targetDoc.slots };
      updatedSlots[targetAppt.date] = (updatedSlots[targetAppt.date] || []).map(slot => 
        slot.time === targetAppt.timeSlot ? { ...slot, isBooked: false, bookedBy: null } : slot
      );
      
      const nextDoctorsList = doctors.map(d => 
        d.id === targetDoc.id ? { ...d, slots: updatedSlots } : d
      );
      setDoctors(nextDoctorsList);
    }

    // Filter appointments list
    setAppointments(appointments.filter(a => a.id !== apptId));
  };

  // Filter doctors based on department
  const filteredDoctors = selectedCategoryKey
    ? doctors.filter(doc => doc.specialtyKey === selectedCategoryKey)
    : [];

  // 9. CONDITIONAL RENDER FOR SIGNED-OUT VISITOR
  if (!profile) {
    return (
      <RegistrationForm 
        onRegister={handleRegister} 
        lang={lang} 
        onLanguageChange={(newLang) => setLang(newLang)} 
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans" id="app-main-view">
      
      {/* CORNER REAL-TIME ACTIVITY DISPATCHER TOASTS */}
      <AnimatePresence>
        {activeToast && (
          <motion.div
            initial={{ opacity: 0, y: -40, scale: 0.9, x: 20 }}
            animate={{ opacity: 1, y: 0, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 15 }}
            id={`toast-${activeToast.id}`}
            className="fixed bottom-6 right-6 z-50 max-w-sm w-full bg-slate-900 text-white rounded-2xl shadow-2xl p-4 border border-slate-800 flex items-start gap-3"
          >
            <div className={`p-2 rounded-xl text-black shrink-0 ${activeToast.action === 'booked' ? 'bg-emerald-400' : 'bg-red-400'}`} id="toast-icon">
              <Clock className="w-5 h-5" />
            </div>
            
            <div className="flex-1 min-w-0" id="toast-text">
              <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider block">
                {t.newLiveBooking}
              </span>
              <p className="text-xs mt-1 text-slate-200 leading-snug">
                <span className="font-bold text-white">{activeToast.patientName}</span>{' '}
                {activeToast.action === 'booked' ? 'booked' : 'released'}{' '}
                {activeToast.specialtyName} with{' '}
                <span className="font-bold text-blue-300">{activeToast.doctorName}</span>
              </p>
              <span className="text-[9px] font-mono mt-1 w-full flex justify-end text-slate-500">
                Live Server Tick
              </span>
            </div>

            <button 
              onClick={() => setActiveToast(null)} 
              className="text-slate-400 hover:text-white shrink-0"
              id="close-toast-btn"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* STUNNING GLOBAL PORTAL NAVBAR */}
      <header className="bg-white border-b border-slate-200/80 sticky top-0 z-40" id="global-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="nav-inner-container">
          <div className="flex items-center justify-between h-20" id="nav-row">
            
            {/* Brand Logo Group */}
            <div className="flex items-center gap-2.5 cursor-pointer" id="brand-logo" onClick={() => setSelectedCategoryKey(null)}>
              <div className="w-10 h-10 rounded-xl border border-slate-200/60 overflow-hidden shrink-0 bg-slate-50 flex items-center justify-center p-0.5" id="nav-logo-cnt">
                <img src={medixLogo} alt="MediX Logo" className="w-full h-full object-cover rounded-lg" referrerPolicy="no-referrer" />
              </div>
              <div>
                <h1 className="text-lg font-extrabold text-slate-900 tracking-tight leading-none" id="brand-name">
                  {t.appName}
                </h1>
                <span className="text-[10px] text-blue-600 font-mono tracking-wider uppercase mt-0.5 block leading-none font-bold">
                  ⚡️ Clinic Hub
                </span>
              </div>
            </div>

            {/* Quick Lang Switcher & Active User & Disconnect Toggle */}
            <div className="flex items-center gap-4" id="nav-actions">
              {/* Language picker */}
              <div className="hidden sm:flex bg-slate-100 p-1 rounded-full border border-slate-200" id="tab-langs">
                {(['EN', 'RU', 'ZH'] as Language[]).map((languageOption) => (
                  <button
                    key={languageOption}
                    onClick={() => {
                      setLang(languageOption);
                      if (profile) {
                        const updated = { ...profile, preferredLanguage: languageOption };
                        setProfile(updated);
                        localStorage.setItem('clinic_user_profile', JSON.stringify(updated));
                      }
                    }}
                    id={`nav-lang-${languageOption}`}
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

              {/* Patient Badge */}
              <div className="flex items-center gap-2 bg-slate-50 border border-slate-200/60 p-1.5 pr-3.5 rounded-xl shrink-0" id="patient-badge">
                <div className="w-8 h-8 rounded-lg bg-blue-100 border border-blue-200 flex items-center justify-center font-bold text-blue-700 text-xs shrink-0 overflow-hidden" id="p-badge-avatar">
                  {profile.avatarUrl ? (
                    <img src={profile.avatarUrl} alt="User" className="w-full h-full object-cover" />
                  ) : (
                    <span>👤</span>
                  )}
                </div>
                <div className="hidden md:block text-left" id="p-badge-text">
                  <span className="text-[9px] font-mono text-slate-400 block uppercase font-bold leading-none">Logged Patient</span>
                  <span className="text-xs font-bold text-slate-700 block mt-0.5 leading-none">{profile.firstName} {profile.lastName}</span>
                </div>
              </div>

              {/* Logout button */}
              <button
                onClick={handleLogout}
                id="header-logout-btn"
                title={t.logout}
                className="p-2.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl border border-slate-200/60 hover:border-rose-100 transition-all cursor-pointer"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* DASHBOARD HERO BANNER */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 mt-6" id="hero-banner-container">
        <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-900 text-white py-10 px-8 md:px-12 rounded-3xl border border-blue-500/10 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6" id="hero-banner">
          <div id="hero-text-cnt">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 rounded-full text-xs font-semibold backdrop-blur-md mb-3" id="hero-greetings">
              <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
              <span>{t.welcome} {profile.firstName}!</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight mt-1" id="hero-title">
              {lang === 'RU' 
                ? 'Быстрая запись на прием к врачу' 
                : lang === 'ZH' 
                  ? '三步极速挂号出诊系统' 
                  : 'Fast-Track Medical Roster Portal'}
            </h2>
            <p className="text-blue-100/80 mt-2 max-w-xl text-sm leading-relaxed" id="hero-description">
              {t.welcomeSub}
            </p>
          </div>
          
          <div className="flex gap-4 shrink-0 justify-center" id="hero-action-pills">
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 text-center min-w-[105px]" id="hero-pill-1">
              <span className="text-2xl font-extrabold text-emerald-300 block">100%</span>
              <span className="text-[9px] text-blue-200 uppercase tracking-widest font-bold font-mono">{lang === 'RU' ? 'Занятость' : lang === 'ZH' ? '实时出诊' : 'Live Sync'}</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 text-center min-w-[105px]" id="hero-pill-2">
              <span className="text-2xl font-extrabold text-blue-200 block">5+</span>
              <span className="text-[9px] text-blue-200 uppercase tracking-widest font-bold font-mono">{lang === 'RU' ? 'Направлений' : lang === 'ZH' ? '科室部门' : 'Specialties'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* CORE LAYOUT MATRIX */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8" id="master-dashboard">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="grid-dashboard-container">
          
          {/* LEFT 8-COLS: Specialty, Doctor & Date Matrix Choice Flow */}
          <section className="lg:col-span-8 space-y-8" id="main-workflow-col">
            
            {/* STEP 1: Specialty departments */}
            {!selectedCategoryKey && (
              <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm" id="box-category-selector">
                <CategorySelector
                  specialties={specialties}
                  selectedCategory={selectedCategoryKey}
                  onSelectCategory={handleSelectCategory}
                  lang={lang}
                />
              </div>
            )}

            {/* STEP 2 & 3 Combined Layout, handles both unselected and selected doctor flows */}
            {selectedCategoryKey && (
              <>
                {!selectedDoctor ? (
                  /* If doctor is NOT selected, show standard full doctor roster */
                  <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm animate-fade-in" id="box-doctors-list">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6 flex-wrap gap-2" id="doctors-list-header">
                      <div id="dlh-left" className="flex items-center gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => {
                                setSelectedCategoryKey(null);
                                setSelectedDoctor(null);
                                setSelectedTime(null);
                              }}
                              className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-2.5 py-1 rounded-lg transition-all border border-slate-300 mr-2 cursor-pointer"
                              id="btn-back-to-specs"
                            >
                              ← {lang === 'RU' ? 'Назад' : lang === 'ZH' ? '返回' : 'Back'}
                            </button>
                            <h2 className="text-lg font-bold text-slate-900 animate-pulse" id="doctors-list-title">
                              {t.doctorsTitle}
                            </h2>
                          </div>
                          <p className="text-xs text-slate-400 mt-1.5" id="doctors-list-subtitle">
                            {t.doctorsSub}{' '}
                            <span className="font-extrabold text-blue-600">
                              {specialties.find(s => s.key === selectedCategoryKey)?.name[lang]}
                            </span>
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-semibold bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full border border-emerald-100" id="dlh-count">
                        {filteredDoctors.length} {lang === 'RU' ? 'Доступно' : lang === 'ZH' ? '位专家' : 'Experts'}
                      </span>
                    </div>

                    {filteredDoctors.length === 0 ? (
                      <div className="text-center py-12 text-slate-400" id="doctors-empty">
                        <span>🏥</span>
                        <p className="mt-2 font-medium">{t.noDoctors}</p>
                      </div>
                    ) : (
                      <div className="space-y-4 animate-fade-in" id="doctors-list-grid">
                        {filteredDoctors.map(doctor => (
                          <DoctorCard
                            key={doctor.id}
                            doctor={doctor}
                            isSelected={selectedDoctor?.id === doctor.id}
                            onSelect={() => handleSelectDoctor(doctor)}
                            lang={lang}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  /* Once doctor is selected! Upper left corner has stacked list of doctors, middle/right has schedule */
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8" id="split-booking-layout">
                    
                    {/* Left corner (col-span-4): doctor list stacked sequentially downwards */}
                    <div className="md:col-span-4" id="doctors-sidebar-col">
                      <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm space-y-4 sticky top-24" id="sidebar-docs-card">
                        <div>
                          <h3 className="text-sm font-extrabold text-slate-800 tracking-tight" id="sidebar-title">
                            {t.doctorsTitle}
                          </h3>
                          <p className="text-[10px] text-slate-400 mt-0.5" id="sidebar-subtitle">
                            {lang === 'RU' ? 'Выберите специалиста' : lang === 'ZH' ? '选择门诊专家' : 'Select Doctor'}
                          </p>
                        </div>

                        <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1" id="sidebar-doctors-list">
                          {filteredDoctors.map(doctor => {
                            const isDocSelected = selectedDoctor?.id === doctor.id;
                            return (
                              <div
                                key={doctor.id}
                                onClick={() => handleSelectDoctor(doctor)}
                                className={`p-2.5 rounded-2xl border transition-all cursor-pointer flex items-center gap-2.5 relative overflow-hidden ${
                                  isDocSelected
                                    ? 'border-blue-500 bg-blue-50/50 shadow-sm font-bold'
                                    : 'border-slate-100 hover:border-slate-200 hover:bg-slate-50'
                                }`}
                                id={`sidebar-doc-card-${doctor.id}`}
                              >
                                <div className="w-9 h-9 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0 relative" id={`sidebar-avatar-cnt-${doctor.id}`}>
                                  <img 
                                    src={doctor.avatarUrl} 
                                    alt={doctor.name} 
                                    className="w-full h-full object-cover" 
                                    referrerPolicy="no-referrer"
                                    id={`sidebar-avatar-img-${doctor.id}`}
                                  />
                                  <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-white ${doctor.status === 'online' ? 'bg-emerald-500' : 'bg-slate-300'}`} id={`sidebar-dot-${doctor.id}`}></span>
                                </div>

                                <div className="min-w-0 flex-1" id={`sidebar-text-cnt-${doctor.id}`}>
                                  <p className={`text-xs text-slate-900 truncate leading-none ${isDocSelected ? 'font-extrabold' : 'font-medium'}`} id={`sidebar-name-${doctor.id}`}>
                                    {doctor.name}
                                  </p>
                                  <p className="text-[9px] text-blue-600 truncate mt-1 block" id={`sidebar-title-lbl-${doctor.id}`}>
                                    {doctor.title[lang]}
                                  </p>
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        {/* Back to specialties selection button */}
                        <div className="pt-2 border-t border-slate-100" id="sidebar-footer">
                          <button
                            onClick={() => {
                              setSelectedCategoryKey(null);
                              setSelectedDoctor(null);
                              setSelectedTime(null);
                            }}
                            className="w-full py-2 bg-slate-50 hover:bg-slate-100 text-slate-600 text-[10px] font-bold uppercase tracking-wider rounded-xl border border-slate-200 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                            id="btn-back-to-categories"
                          >
                            ← {lang === 'RU' ? 'Все специальности' : lang === 'ZH' ? '所有科室' : 'All Specialties'}
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Middle/Center (col-span-8): Selected doctor schedule matrix */}
                    <div className="md:col-span-8 animate-fade-in" id="schedule-picker-middle">
                      <SchedulePicker
                        doctor={selectedDoctor}
                        selectedDate={selectedDate}
                        selectedTime={selectedTime}
                        onSelectDate={setSelectedDate}
                        onSelectTime={setSelectedTime}
                        onConfirm={handleBookingConfirmation}
                        lang={lang}
                      />
                    </div>

                  </div>
                )}
              </>
            )}

          </section>

          {/* RIGHT 4-COLS: Profiler, Bookings history, Global activity log */}
          <aside className="lg:col-span-4 space-y-8" id="auxiliary-sidebar-col">
            
            {/* User credentials and booked calendar items */}
            <ProfilePanel
              profile={profile}
              appointments={appointments}
              onCancelAppointment={handleCancelAppointment}
              lang={lang}
            />

            {/* GLOBAL LIVE CLINIC FEEDS MONITOR */}
            <div className="bg-slate-900 text-white rounded-3xl p-6 border border-slate-800 shadow-sm relative overflow-hidden" id="box-live-feeds">
              <div className="flex items-center gap-2.5 pb-4 border-b border-slate-800 mb-4" id="live-feeds-header">
                <div className="p-2 bg-rose-500/10 text-rose-400 rounded-xl animate-pulse" id="live-icon">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-white leading-none" id="live-feeds-title">{t.liveActivityFeed}</h4>
                  <span className="text-[10px] text-slate-550 font-mono tracking-wider mt-1 block leading-none">🔥 Real-Time Monitor</span>
                </div>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed mb-4" id="live-feeds-desc">
                {t.liveActivityDesc}
              </p>

              {liveNotifications.length === 0 ? (
                <div className="py-8 text-center text-slate-500 border border-dashed border-slate-800 rounded-2xl bg-slate-850" id="live-feeds-empty">
                  <Activity className="w-10 h-10 text-slate-600 animate-pulse mx-auto" />
                  <p className="text-xs font-mono text-slate-450">{lang === 'RU' ? 'Ожидание трансляции сервером...' : lang === 'ZH' ? '正在连接实时服务器群...' : 'Listening to live server stream...'}</p>
                </div>
              ) : (
                <div className="space-y-3.5 max-h-[380px] overflow-y-auto pr-1" id="live-feeds-list">
                  {liveNotifications.map((noti) => (
                    <div 
                      key={noti.id}
                      className="p-3 bg-slate-850 border border-slate-800/85 rounded-xl space-y-1.5"
                      id={`feed-card-${noti.id}`}
                    >
                      <div className="flex items-center justify-between" id={`feed-top-${noti.id}`}>
                        <span className="text-[10px] font-bold text-slate-400" id={`feed-patient-${noti.id}`}>
                          👤 {noti.patientName}
                        </span>
                        <span className={`text-[9px] font-extrabold tracking-wide px-1.5 py-0.5 rounded uppercase leading-none ${
                          noti.action === 'booked' 
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' 
                            : 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                        }`} id={`feed-badge-${noti.id}`}>
                          {noti.action === 'booked' ? 'BOOKED' : 'RELEASED'}
                        </span>
                      </div>
                      
                      <p className="text-xs text-slate-300 leading-snug" id={`feed-msg-${noti.id}`}>
                        Scheduled <span className="font-bold text-white">{noti.specialtyName}</span> with <span className="font-semibold text-blue-300">{noti.doctorName}</span>
                      </p>

                      <div className="flex items-center justify-between text-[9px] font-mono text-slate-500 pt-1 border-t border-slate-800" id={`feed-meta-${noti.id}`}>
                        <span>🕒 {noti.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
                        <span>{lang === 'RU' ? 'Удаленно' : lang === 'ZH' ? '云端模拟' : 'Cloud Node'}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </aside>

        </div>
      </main>

      {/* SUCCESS CONFIRMATION LIGHTBOX MODAL */}
      <AnimatePresence>
        {showSuccess && lastBookedAppt && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm" id="success-overlay">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-6 md:p-8 max-w-lg w-full shadow-2xl border border-slate-100 relative text-center"
              id="success-card"
            >
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-3xl mb-5 border border-emerald-100" id="success-icon-cnt">
                ✓
              </div>

              <h3 className="text-2xl font-extrabold text-slate-900" id="success-title-lbl">{t.successTitle}</h3>
              <p className="text-slate-500 mt-2 text-sm">{t.successSubtitle}</p>

              {/* Booking recipe summary */}
              <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 my-6 text-left space-y-3" id="success-receipt">
                <div className="flex justify-between items-center text-xs" id="receipt-doc">
                  <span className="text-slate-400 font-semibold">{t.selectedDoctor}:</span>
                  <span className="font-extrabold text-slate-800">{lastBookedAppt.doctorName}</span>
                </div>
                
                <div className="flex justify-between items-center text-xs" id="receipt-spec">
                  <span className="text-slate-400 font-semibold">{t.stepSpecialty}:</span>
                  <span className="font-bold text-blue-600">{lastBookedAppt.specialtyTitle[lang]}</span>
                </div>

                <div className="flex justify-between items-center text-xs" id="receipt-date">
                  <span className="text-slate-400 font-semibold">{t.appointmentDate}:</span>
                  <span className="font-extrabold text-slate-800 bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md font-mono">{lastBookedAppt.date}</span>
                </div>

                <div className="flex justify-between items-center text-xs" id="receipt-slot">
                  <span className="text-slate-400 font-semibold">{t.timeText}:</span>
                  <span className="font-extrabold text-slate-800 bg-blue-100 text-blue-800 px-2 py-0.5 rounded-md font-mono">{lastBookedAppt.timeSlot}</span>
                </div>
              </div>

              <p className="text-xs text-slate-400 px-4 leading-relaxed" id="receipt-tip">
                {t.successMessage}
              </p>

              <button
                onClick={() => setShowSuccess(false)}
                id="btn-success-close"
                className="mt-6 w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 px-6 rounded-xl transition-all cursor-pointer shadow-sm"
              >
                {t.backToDashboard}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* FOOTER CLUSTER */}
      <footer className="bg-white border-t border-slate-200 py-8 mt-auto shrink-0" id="global-footer">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-3" id="footer-inner">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest leading-none">
            🏥 Elite Medical Appointment Systems
          </p>
          <p className="text-xs text-slate-400 leading-snug">
            Equipped with 256-bit HIPAA compliance, auto-language routing, and live booking pipeline simulations.
          </p>
        </div>
      </footer>

    </div>
  );
}
