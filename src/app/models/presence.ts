// Base Presence DTO (Matches presence_managment.dto.PresenceDTO)
export interface Presence {
  id: number;
  updateTime: string;
  reservationDate: string;
  pupilName: string;
  present: boolean;
  parentName: string;
  lastUpdated: string;
  childId: number;
  organizingTeamId?: number;
  parentId: number;
  moduleSession: ModuleSession;
  site: CoBuildSpaceDTO | null;
  status: string;
}


export interface CoBuildSpaceDTO {
  spaceId: number;
  name: string;
  address: string;
  actif: boolean;
}

// Module Session DTO (Matches presence_managment.dto.ModuleSessionDTO)
export interface ModuleSession {
  sessionId: number;
  date: string;
  startTime: string;
  endTime: string;
  moduleName: string;
}

// Module Session Presence DTO (Matches presence_managment.dto.ModuleSessionPresenceDTO)
export interface ModuleSessionPresence {
  id: number;
  presence: Presence;
  participationNotes?: string;
  performanceRating?: number;
  behavioralNotes?: string;
  activitiesCompleted?: boolean;
  absenceReason?: string;
}


// Site Entry Presence DTO (Matches presence_managment.dto.SiteEntryPresenceDTO)
export interface SiteEntryPresence {
  id: number;
  presence: Presence;
  supplementaryInfo?: string;
  disciplineReport?: string | null;
}

// Site Exit Presence DTO (Matches presence_managment.dto.SiteExitPresenceDTO)
export interface SiteExitPresence {
  id: number;
  presence: Presence;
  exitNotes?: string;
  authorizedPickup?: boolean;
  lostItems?: string;
  idVerified?: boolean;
  incidentReport?: string | null;
  pickupSignatureObtained?: boolean;
}

// --- Filtering Models ---

// Matches presence_managment.dto.PresenceFilterRequest
export interface PresenceFilterRequest {
  childId?: number;
  parentId?: number;
  siteId?: number;
  sessionId?: number;
  date?: string; // ISO date string
  present?: boolean;
  pupilName?: string;
  parentName?: string;
  filters?: { [key: string]: any };
}
