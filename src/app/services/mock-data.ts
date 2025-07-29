import { SiteEntryPresence, SiteExitPresence, Page } from '../models/presence';

export const MOCK_ENTRY_PRESENCES: SiteEntryPresence[] = [
  {
    id: 1,
    presence: {
      id: 1,
      updateTime: '2025-07-21T08:58:00',
      reservationDate: '2025-08-30',
      pupilName: 'Youssef Ben Ali',
      present: false,
      parentName: 'Ahmed Ben Ali',
      lastUpdated: '2025-07-26T15:14:10.089727',
      childId: 1,
      organizingTeamId: 9,
      parentId: 1,
      session: {
        sessionId: 1,
        date: '2025-07-20T23:00:00.000+00:00',
        startTime: '09:00:00',
        endTime: '11:00:00',
        moduleName: 'Creative Coding'
      },
      site: {
        spaceId: 1,
        name: 'Tunis Tech Kids',
        address: 'Rue de l\'Innovation, Tunis',
        actif: true
      },
      status: 'ABSENT'
    },
    supplementaryInfo: 'Arrived on time with parent.',
    disciplineReport: null
  }
];

export const MOCK_EXIT_PRESENCES: SiteExitPresence[] = [
  {
    id: 1,
    presence: {
      id: 1,
      updateTime: '2025-07-21T08:58:00',
      reservationDate: '2025-08-30',
      pupilName: 'Youssef Ben Ali',
      present: true,
      parentName: 'Ahmed Ben Ali',
      lastUpdated: '2025-07-26T15:14:10.089727',
      childId: 1,
      organizingTeamId: 9,
      parentId: 1,
      session: {
        sessionId: 1,
        date: '2025-07-20T23:00:00.000+00:00',
        startTime: '09:00:00',
        endTime: '11:00:00',
        moduleName: 'Creative Coding'
      },
      site: {
        spaceId: 1,
        name: 'Tunis Tech Kids',
        address: 'Rue de l\'Innovation, Tunis',
        actif: true
      },
      status: 'PRESENT'
    },
    exitNotes: 'Picked up by father.',
    authorizedPickup: true,
    lostItems: 'None',
    idVerified: true,
    incidentReport: null,
    pickupSignatureObtained: true
  }
];

export const MOCK_ENTRY_PAGE: Page<SiteEntryPresence> = {
  content: MOCK_ENTRY_PRESENCES,
  pageable: null,
  last: true,
  totalPages: 1,
  totalElements: 1,
  size: 20,
  number: 0,
  sort: null,
  first: true,
  numberOfElements: 1,
  empty: false
};

export const MOCK_EXIT_PAGE: Page<SiteExitPresence> = {
  content: MOCK_EXIT_PRESENCES,
  pageable: null,
  last: true,
  totalPages: 1,
  totalElements: 1,
  size: 20,
  number: 0,
  sort: null,
  first: true,
  numberOfElements: 1,
  empty: false
};
