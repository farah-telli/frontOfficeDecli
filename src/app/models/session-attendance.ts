

export interface SessionAttendance {
  id?: number;
  childName: string;
  parentName: string;
  parentPhone: string;
  moduleName: string;
  cobuildSpaceName: string;
  sessionTime: string;
  sessionDate: Date;
  status: string;
  selected?: boolean;
}

export interface AbsenceRecord extends SessionAttendance {
  
  
}

export interface PresenceRecord extends SessionAttendance {
  
  
}

export interface AttendanceFilters {
  searchTerm?: string;
  selectedCoBuildSpace?: string;
  selectedTitre?: string;
  startDate?: string;
  endDate?: string;
}

export interface UniqueFilters {
  uniqueCoBuildSpaces: string[];
  uniqueTitres: string[];
}

export interface TimeSlot {
  label: string;
  hours: string[];
}


export class AttendanceUtils {
  static getTrancheFromTime(time: string): string {
    if (!time) return '';

    const morningHours = ['08', '09', '10', '11'];
    const afternoonHours = ['13', '14', '15', '16'];

    if (morningHours.some(h => time.includes(h))) return '08-12';
    if (afternoonHours.some(h => time.includes(h))) return '13-16';

    return '';
  }

  static getTimeSlots(): TimeSlot[] {
    return [
      { label: '08-12', hours: ['08:00', '09:00', '10:00', '11:00'] },
      { label: '13-16', hours: ['13:00', '14:00', '15:00', '16:00'] }
    ];
  }
}
