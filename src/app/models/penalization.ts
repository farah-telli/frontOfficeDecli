

export interface PenalizationRecord {
  id?: number;
  childName: string;
  parentName: string;
  phone: string;
  moduleName: string;
  cobuildSpaceName: string;
  sessionTime: string;
  sessionDate: Date;
  status: 'Réservé' | 'Annulé' | 'Présent' | 'Absence' | 'Pénalisé';
  active: boolean;
  selected?: boolean;
}

export interface PenalizationHistory {
  id?: number;
  parentName: string;
  childName: string;
  phone: string;
  dateActivation: Date;
  explication: string;
  createdAt?: Date;
}

export interface PenalizationFilters {
  searchTerm?: string;
  selectedCoBuildSpace?: string;
  selectedTitre?: string;
  startDate?: string;
  endDate?: string;
}

export interface PenalizationPopupData {
  showPopup: boolean;
  popupExplanation: string;
  selectedPenalise?: PenalizationRecord;
}
