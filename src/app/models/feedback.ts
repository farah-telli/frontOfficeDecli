export interface Feedback {
  id: number;
  content: string;
  rating: number;
  submittedAt: string; // Contient date + heure
  parentId?: number;
  parentName?: string;
  parentPhone?: string; // <-- Ajout du téléphone
  moduleId?: number;
  moduleName?: string;
  reservationId?: number;
  childName?: string;
}
