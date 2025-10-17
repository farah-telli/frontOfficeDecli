export interface Child {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
  validite: string | null;
  site: string;
  parent: Parent | null;
  nbEnfants: number;
  informationsSuppl: string;
  type: string | null;
  source: string | null;
  dateMAJ: string;
  annuler: string | null;
  integration: boolean;
  present: string;
  crAppelDecliclub: string | null;
  inscription?: Inscription;
}

export interface Parent {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber?: string;
}

export interface Inscription {
  id: number;
  dateInscription: string;
  dateExpiration: string;
  active: boolean;
  statusInscription: 'ACTIVE' | 'EXPIREE' | 'SUSPENDUE' | 'NON_PAYEE';
}

export interface Classroom {
  id: number;
  name: string;
  password: string;
}

export interface PupilMonitoringData {
  id?: number; // Added for updates
  coBuildSpace: string;
  sexe: string;
  prenom: string;
  nom: string;
  age: number;
  niveau: string; // titre field (mapped from level in backend)
  dateDerniereSeance: Date;
  projetsAttribues: string[];
  followUpReport: string;
  appreciation: number;
  classroom: Classroom;
  pseudoLogin: string;
  dateMaj: Date;
}
