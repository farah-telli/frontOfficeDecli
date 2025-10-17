

export interface Reservation {
  id?: number;
  childName: string;
  parentName: string;
  phone: string;
  moduleName: string;
  cobuildSpaceName: string;
  sessionTime: string;
  sessionDate: Date;
  annule: boolean;
  status: string;
  selected?: boolean;
}

export interface ReservationFilters {
  searchTerm?: string;
  selectedCoBuildSpace?: string;
  selectedTitre?: string;
  startDate?: string;
  endDate?: string;
}

export interface NewReservation {
  childName: string;
  parentName: string;
  phone: string;
  moduleName: string;
  cobuildSpaceName: string;
  sessionTime: string;
  sessionDate: Date;
  annule: boolean;
  status: string;
}

export interface ReservationPopupData {
  showAddPopup: boolean;
  newReservation: NewReservation;
  modulesDisponibles: string[];
  cobuildSpacesDisponibles: string[];
}

export interface CancellationRecord extends Reservation {
  
  
}
