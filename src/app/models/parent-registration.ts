

export interface ParentRegistration {
  id?: number;
  parentName: string;
  cin: string;
  email: string;
  childName: string;
  phone: string;
  inscriptionDate: string;
  expirationDate: string;
  status: string;
  selected?: boolean;
}

export interface ParentRegistrationFilters {
  searchTerm?: string;
  startDate?: string;
  endDate?: string;
}

export interface RegistrationStatus {
  label: string;
  value: string;
  color?: string; 
}


export const REGISTRATION_STATUSES: RegistrationStatus[] = [
  { label: 'Pas de réservation', value: 'no_reservation', color: '#ff9800' },
  { label: 'Réservation active', value: 'active_reservation', color: '#4caf50' },
  { label: 'Réservation expirée', value: 'expired_reservation', color: '#f44336' },
  { label: 'Inscription expirée', value: 'expired_registration', color: '#9c27b0' }
];


export class ParentRegistrationUtils {
  static isRegistrationExpired(expirationDate: string): boolean {
    const now = new Date();
    const expiry = new Date(expirationDate);
    return expiry < now;
  }

  static isRegistrationExpiringSoon(expirationDate: string, daysAhead: number = 30): boolean {
    const now = new Date();
    const expiry = new Date(expirationDate);
    const warningDate = new Date(now.getTime() + daysAhead * 24 * 60 * 60 * 1000);
    return expiry <= warningDate && expiry >= now;
  }

  static getDaysUntilExpiry(expirationDate: string): number {
    const now = new Date();
    const expiry = new Date(expirationDate);
    const diffTime = expiry.getTime() - now.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  static formatCIN(cin: string): string {
    
    if (cin.length === 8) {
      return `${cin.substring(0, 1)} ${cin.substring(1, 4)} ${cin.substring(4, 7)} ${cin.substring(7)}`;
    }
    return cin;
  }

  static formatPhone(phone: string): string {
    
    const cleaned = phone.replace(/\s+/g, '');
    if (cleaned.length === 8) {
      return `${cleaned.substring(0, 2)} ${cleaned.substring(2, 5)} ${cleaned.substring(5)}`;
    }
    return phone;
  }
}
