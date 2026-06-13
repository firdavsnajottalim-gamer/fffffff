export type Language = 'EN' | 'RU' | 'ZH';

export interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  birthDate: string;
  preferredLanguage: Language;
  avatarUrl?: string;
  isRegistered: boolean;
}

export interface Specialty {
  id: string;
  key: string;
  iconName: string;
  name: {
    EN: string;
    RU: string;
    ZH: string;
  };
  description: {
    EN: string;
    RU: string;
    ZH: string;
  };
}

export interface TimeSlot {
  time: string;
  isBooked: boolean;
  bookedBy: string | null; // null if free, otherwise represents a name (could be user or virtual patient)
}

export interface Doctor {
  id: string;
  name: string;
  specialtyKey: string;
  avatarUrl: string;
  rating: number;
  reviewsCount: number;
  experienceYears: number;
  title: {
    EN: string;
    RU: string;
    ZH: string;
  };
  about: {
    EN: string;
    RU: string;
    ZH: string;
  };
  status: 'online' | 'offline';
  // Standard scheduling slots (each day has its own list, but we can simulate a current active date schedule)
  slots: {
    [dateStr: string]: TimeSlot[];
  };
}

export interface Appointment {
  id: string;
  userId: string;
  doctorId: string;
  doctorName: string;
  doctorAvatar: string;
  specialtyKey: string;
  specialtyTitle: {
    EN: string;
    RU: string;
    ZH: string;
  };
  date: string;
  timeSlot: string;
  createdAt: string;
}

export interface LiveBookingNotification {
  id: string;
  doctorName: string;
  specialtyName: string;
  time: string;
  patientName: string;
  action: 'booked' | 'cancelled';
  timestamp: Date;
}
