import { SiteEntryPresence, SiteExitPresence } from '../models/presence';
import {  Page } from '../models/api-response';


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
      moduleSession: {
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
  },
  {
    id: 2,
    presence: {
      id: 2,
      updateTime: '2025-07-22T09:10:00',
      reservationDate: '2025-08-31',
      pupilName: 'Sara Trabelsi',
      present: true,
      parentName: 'Mouna Trabelsi',
      lastUpdated: '2025-07-27T16:00:00.000000',
      childId: 2,
      organizingTeamId: 10,
      parentId: 2,
      moduleSession: {
        sessionId: 2,
        date: '2025-07-21T23:00:00.000+00:00',
        startTime: '10:00:00',
        endTime: '12:00:00',
        moduleName: 'Robotics'
      },
      site: {
        spaceId: 2,
        name: 'Sfax Tech Kids',
        address: 'Rue de la Science, Sfax',
        actif: true
      },
      status: 'PRESENT'
    },
    supplementaryInfo: 'Brought all materials.',
    disciplineReport: null
  },
  {
    id: 3,
    presence: {
      id: 3,
      updateTime: '2025-07-23T10:15:00',
      reservationDate: '2025-09-01',
      pupilName: 'Omar Gharbi',
      present: true,
      parentName: 'Ali Gharbi',
      lastUpdated: '2025-07-28T17:30:00.000000',
      childId: 3,
      organizingTeamId: 11,
      parentId: 3,
      moduleSession: {
        sessionId: 3,
        date: '2025-07-22T23:00:00.000+00:00',
        startTime: '11:00:00',
        endTime: '13:00:00',
        moduleName: 'Math Games'
      },
      site: {
        spaceId: 3,
        name: 'Sousse Tech Kids',
        address: 'Rue de la Jeunesse, Sousse',
        actif: true
      },
      status: 'PRESENT'
    },
    supplementaryInfo: 'Late by 10 minutes.',
    disciplineReport: 'Was talking during class.'
  },
  {
    id: 4,
    presence: {
      id: 4,
      updateTime: '2025-07-24T11:20:00',
      reservationDate: '2025-09-02',
      pupilName: 'Lina Bouzid',
      present: true,
      parentName: 'Sami Bouzid',
      lastUpdated: '2025-07-29T18:45:00.000000',
      childId: 4,
      organizingTeamId: 12,
      parentId: 4,
      moduleSession: {
        sessionId: 4,
        date: '2025-07-23T23:00:00.000+00:00',
        startTime: '12:00:00',
        endTime: '14:00:00',
        moduleName: 'Art Workshop'
      },
      site: {
        spaceId: 4,
        name: 'Gabes Tech Kids',
        address: 'Rue des Artisans, Gabes',
        actif: true
      },
      status: 'PRESENT'
    },
    supplementaryInfo: 'Participated actively.',
    disciplineReport: null
  },
  {
    id: 5,
    presence: {
      id: 5,
      updateTime: '2025-07-25T12:25:00',
      reservationDate: '2025-09-03',
      pupilName: 'Karim Jaziri',
      present: true,
      parentName: 'Nadia Jaziri',
      lastUpdated: '2025-07-30T19:10:00.000000',
      childId: 5,
      organizingTeamId: 13,
      parentId: 5,
      moduleSession: {
        sessionId: 5,
        date: '2025-07-24T23:00:00.000+00:00',
        startTime: '13:00:00',
        endTime: '15:00:00',
        moduleName: 'Science Lab'
      },
      site: {
        spaceId: 5,
        name: 'Bizerte Tech Kids',
        address: 'Rue de la Mer, Bizerte',
        actif: true
      },
      status: 'PRESENT'
    },
    supplementaryInfo: 'Forgot lab coat.',
    disciplineReport: null
  },
  {
    id: 6,
    presence: {
      id: 6,
      updateTime: '2025-07-26T13:30:00',
      reservationDate: '2025-09-04',
      pupilName: 'Maya Ben Salem',
      present: true,
      parentName: 'Hichem Ben Salem',
      lastUpdated: '2025-07-31T20:20:00.000000',
      childId: 6,
      organizingTeamId: 14,
      parentId: 6,
      moduleSession: {
        sessionId: 6,
        date: '2025-07-25T23:00:00.000+00:00',
        startTime: '14:00:00',
        endTime: '16:00:00',
        moduleName: 'Music Class'
      },
      site: {
        spaceId: 6,
        name: 'Monastir Tech Kids',
        address: 'Rue de la Plage, Monastir',
        actif: true
      },
      status: 'PRESENT'
    },
    supplementaryInfo: 'Brought musical instrument.',
    disciplineReport: null
  },
  {
    id: 7,
    presence: {
      id: 7,
      updateTime: '2025-07-27T14:35:00',
      reservationDate: '2025-09-05',
      pupilName: 'Rania Kacem',
      present: true,
      parentName: 'Mohamed Kacem',
      lastUpdated: '2025-08-01T21:30:00.000000',
      childId: 7,
      organizingTeamId: 15,
      parentId: 7,
      moduleSession: {
        sessionId: 7,
        date: '2025-07-26T23:00:00.000+00:00',
        startTime: '15:00:00',
        endTime: '17:00:00',
        moduleName: 'Drama Club'
      },
      site: {
        spaceId: 7,
        name: 'Nabeul Tech Kids',
        address: 'Rue des Fleurs, Nabeul',
        actif: true
      },
      status: 'PRESENT'
    },
    supplementaryInfo: 'Helped classmates.',
    disciplineReport: null
  },
  {
    id: 8,
    presence: {
      id: 8,
      updateTime: '2025-07-28T15:40:00',
      reservationDate: '2025-09-06',
      pupilName: 'Yasmine Ferchichi',
      present: true,
      parentName: 'Sonia Ferchichi',
      lastUpdated: '2025-08-02T22:40:00.000000',
      childId: 8,
      organizingTeamId: 16,
      parentId: 8,
      moduleSession: {
        sessionId: 8,
        date: '2025-07-27T23:00:00.000+00:00',
        startTime: '16:00:00',
        endTime: '18:00:00',
        moduleName: 'English Club'
      },
      site: {
        spaceId: 8,
        name: 'Kairouan Tech Kids',
        address: 'Rue des Palmiers, Kairouan',
        actif: true
      },
      status: 'PRESENT'
    },
    supplementaryInfo: 'Excellent participation.',
    disciplineReport: null
  },
  {
    id: 9,
    presence: {
      id: 9,
      updateTime: '2025-07-29T16:45:00',
      reservationDate: '2025-09-07',
      pupilName: 'Walid Messaoudi',
      present: true,
      parentName: 'Amina Messaoudi',
      lastUpdated: '2025-08-03T23:50:00.000000',
      childId: 9,
      organizingTeamId: 17,
      parentId: 9,
      moduleSession: {
        sessionId: 9,
        date: '2025-07-28T23:00:00.000+00:00',
        startTime: '17:00:00',
        endTime: '19:00:00',
        moduleName: 'Chess Club'
      },
      site: {
        spaceId: 9,
        name: 'Mahdia Tech Kids',
        address: 'Rue de la Liberté, Mahdia',
        actif: true
      },
      status: 'PRESENT'
    },
    supplementaryInfo: 'Won chess match.',
    disciplineReport: null
  },
  {
    id: 10,
    presence: {
      id: 10,
      updateTime: '2025-07-30T17:50:00',
      reservationDate: '2025-09-08',
      pupilName: 'Houssem Dali',
      present: true,
      parentName: 'Salah Dali',
      lastUpdated: '2025-08-04T08:00:00.000000',
      childId: 10,
      organizingTeamId: 18,
      parentId: 10,
      moduleSession: {
        sessionId: 10,
        date: '2025-07-29T23:00:00.000+00:00',
        startTime: '18:00:00',
        endTime: '20:00:00',
        moduleName: 'French Club'
      },
      site: {
        spaceId: 10,
        name: 'Tozeur Tech Kids',
        address: 'Rue du Désert, Tozeur',
        actif: true
      },
      status: 'PRESENT'
    },
    supplementaryInfo: 'Spoke only French during session.',
    disciplineReport: null
  },
  {
    id: 11,
    presence: {
      id: 11,
      updateTime: '2025-07-31T18:55:00',
      reservationDate: '2025-09-09',
      pupilName: 'Nour Chouchene',
      present: true,
      parentName: 'Imen Chouchene',
      lastUpdated: '2025-08-05T09:10:00.000000',
      childId: 11,
      organizingTeamId: 19,
      parentId: 11,
      moduleSession: {
        sessionId: 11,
        date: '2025-07-30T23:00:00.000+00:00',
        startTime: '19:00:00',
        endTime: '21:00:00',
        moduleName: 'Sports Club'
      },
      site: {
        spaceId: 11,
        name: 'Zarzis Tech Kids',
        address: 'Rue du Stade, Zarzis',
        actif: true
      },
      status: 'PRESENT'
    },
    supplementaryInfo: 'Won relay race.',
    disciplineReport: null
  }
];

export const MOCK_EXIT_PRESENCES: SiteExitPresence[] =[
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
      moduleSession: {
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
  },
  {
    id: 2,
    presence: {
      id: 2,
      updateTime: '2025-07-22T09:10:00',
      reservationDate: '2025-08-31',
      pupilName: 'Sara Trabelsi',
      present: true,
      parentName: 'Mouna Trabelsi',
      lastUpdated: '2025-07-27T16:00:00.000000',
      childId: 2,
      organizingTeamId: 10,
      parentId: 2,
      moduleSession: {
        sessionId: 2,
        date: '2025-07-21T23:00:00.000+00:00',
        startTime: '10:00:00',
        endTime: '12:00:00',
        moduleName: 'Robotics'
      },
      site: {
        spaceId: 2,
        name: 'Sfax Tech Kids',
        address: 'Rue de la Science, Sfax',
        actif: true
      },
      status: 'PRESENT'
    },
    exitNotes: 'Picked up by mother.',
    authorizedPickup: true,
    lostItems: 'Water bottle',
    idVerified: true,
    incidentReport: null,
    pickupSignatureObtained: true
  },
  {
    id: 3,
    presence: {
      id: 3,
      updateTime: '2025-07-23T10:15:00',
      reservationDate: '2025-09-01',
      pupilName: 'Omar Gharbi',
      present: true,
      parentName: 'Ali Gharbi',
      lastUpdated: '2025-07-28T17:30:00.000000',
      childId: 3,
      organizingTeamId: 11,
      parentId: 3,
      moduleSession: {
        sessionId: 3,
        date: '2025-07-22T23:00:00.000+00:00',
        startTime: '11:00:00',
        endTime: '13:00:00',
        moduleName: 'Math Games'
      },
      site: {
        spaceId: 3,
        name: 'Sousse Tech Kids',
        address: 'Rue de la Jeunesse, Sousse',
        actif: true
      },
      status: 'PRESENT'
    },
    exitNotes: 'Picked up by uncle.',
    authorizedPickup: true,
    lostItems: 'None',
    idVerified: false,
    incidentReport: 'ID not verified.',
    pickupSignatureObtained: false
  },
  {
    id: 4,
    presence: {
      id: 4,
      updateTime: '2025-07-24T11:20:00',
      reservationDate: '2025-09-02',
      pupilName: 'Lina Bouzid',
      present: true,
      parentName: 'Sami Bouzid',
      lastUpdated: '2025-07-29T18:45:00.000000',
      childId: 4,
      organizingTeamId: 12,
      parentId: 4,
      moduleSession: {
        sessionId: 4,
        date: '2025-07-23T23:00:00.000+00:00',
        startTime: '12:00:00',
        endTime: '14:00:00',
        moduleName: 'Art Workshop'
      },
      site: {
        spaceId: 4,
        name: 'Gabes Tech Kids',
        address: 'Rue des Artisans, Gabes',
        actif: true
      },
      status: 'PRESENT'
    },
    exitNotes: 'Picked up by mother.',
    authorizedPickup: true,
    lostItems: 'Jacket',
    idVerified: true,
    incidentReport: null,
    pickupSignatureObtained: true
  },
  {
    id: 5,
    presence: {
      id: 5,
      updateTime: '2025-07-25T12:25:00',
      reservationDate: '2025-09-03',
      pupilName: 'Karim Jaziri',
      present: true,
      parentName: 'Nadia Jaziri',
      lastUpdated: '2025-07-30T19:10:00.000000',
      childId: 5,
      organizingTeamId: 13,
      parentId: 5,
      moduleSession: {
        sessionId: 5,
        date: '2025-07-24T23:00:00.000+00:00',
        startTime: '13:00:00',
        endTime: '15:00:00',
        moduleName: 'Science Lab'
      },
      site: {
        spaceId: 5,
        name: 'Bizerte Tech Kids',
        address: 'Rue de la Mer, Bizerte',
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
  },
  {
    id: 6,
    presence: {
      id: 6,
      updateTime: '2025-07-26T13:30:00',
      reservationDate: '2025-09-04',
      pupilName: 'Maya Ben Salem',
      present: true,
      parentName: 'Hichem Ben Salem',
      lastUpdated: '2025-07-31T20:20:00.000000',
      childId: 6,
      organizingTeamId: 14,
      parentId: 6,
      moduleSession: {
        sessionId: 6,
        date: '2025-07-25T23:00:00.000+00:00',
        startTime: '14:00:00',
        endTime: '16:00:00',
        moduleName: 'Music Class'
      },
      site: {
        spaceId: 6,
        name: 'Monastir Tech Kids',
        address: 'Rue de la Plage, Monastir',
        actif: true
      },
      status: 'PRESENT'
    },
    exitNotes: 'Picked up by grandmother.',
    authorizedPickup: true,
    lostItems: 'Lunch box',
    idVerified: true,
    incidentReport: null,
    pickupSignatureObtained: true
  },
  {
    id: 7,
    presence: {
      id: 7,
      updateTime: '2025-07-27T14:35:00',
      reservationDate: '2025-09-05',
      pupilName: 'Rania Kacem',
      present: true,
      parentName: 'Mohamed Kacem',
      lastUpdated: '2025-08-01T21:30:00.000000',
      childId: 7,
      organizingTeamId: 15,
      parentId: 7,
      moduleSession: {
        sessionId: 7,
        date: '2025-07-26T23:00:00.000+00:00',
        startTime: '15:00:00',
        endTime: '17:00:00',
        moduleName: 'Drama Club'
      },
      site: {
        spaceId: 7,
        name: 'Nabeul Tech Kids',
        address: 'Rue des Fleurs, Nabeul',
        actif: true
      },
      status: 'PRESENT'
    },
    exitNotes: 'Picked up by mother.',
    authorizedPickup: true,
    lostItems: 'None',
    idVerified: true,
    incidentReport: null,
    pickupSignatureObtained: true
  },
  {
    id: 8,
    presence: {
      id: 8,
      updateTime: '2025-07-28T15:40:00',
      reservationDate: '2025-09-06',
      pupilName: 'Yasmine Ferchichi',
      present: true,
      parentName: 'Sonia Ferchichi',
      lastUpdated: '2025-08-02T22:40:00.000000',
      childId: 8,
      organizingTeamId: 16,
      parentId: 8,
      moduleSession: {
        sessionId: 8,
        date: '2025-07-27T23:00:00.000+00:00',
        startTime: '16:00:00',
        endTime: '18:00:00',
        moduleName: 'English Club'
      },
      site: {
        spaceId: 8,
        name: 'Kairouan Tech Kids',
        address: 'Rue des Palmiers, Kairouan',
        actif: true
      },
      status: 'PRESENT'
    },
    exitNotes: 'Picked up by father.',
    authorizedPickup: true,
    lostItems: 'Notebook',
    idVerified: true,
    incidentReport: null,
    pickupSignatureObtained: true
  },
  {
    id: 9,
    presence: {
      id: 9,
      updateTime: '2025-07-29T16:45:00',
      reservationDate: '2025-09-07',
      pupilName: 'Walid Messaoudi',
      present: true,
      parentName: 'Amina Messaoudi',
      lastUpdated: '2025-08-03T23:50:00.000000',
      childId: 9,
      organizingTeamId: 17,
      parentId: 9,
      moduleSession: {
        sessionId: 9,
        date: '2025-07-28T23:00:00.000+00:00',
        startTime: '17:00:00',
        endTime: '19:00:00',
        moduleName: 'Chess Club'
      },
      site: {
        spaceId: 9,
        name: 'Mahdia Tech Kids',
        address: 'Rue de la Liberté, Mahdia',
        actif: true
      },
      status: 'PRESENT'
    },
    exitNotes: 'Picked up by aunt.',
    authorizedPickup: true,
    lostItems: 'None',
    idVerified: true,
    incidentReport: null,
    pickupSignatureObtained: true
  },
  {
    id: 10,
    presence: {
      id: 10,
      updateTime: '2025-07-30T17:50:00',
      reservationDate: '2025-09-08',
      pupilName: 'Houssem Dali',
      present: true,
      parentName: 'Salah Dali',
      lastUpdated: '2025-08-04T08:00:00.000000',
      childId: 10,
      organizingTeamId: 18,
      parentId: 10,
      moduleSession: {
        sessionId: 10,
        date: '2025-07-29T23:00:00.000+00:00',
        startTime: '18:00:00',
        endTime: '20:00:00',
        moduleName: 'French Club'
      },
      site: {
        spaceId: 10,
        name: 'Tozeur Tech Kids',
        address: 'Rue du Désert, Tozeur',
        actif: true
      },
      status: 'PRESENT'
    },
    exitNotes: 'Picked up by father.',
    authorizedPickup: true,
    lostItems: 'Pencil case',
    idVerified: true,
    incidentReport: null,
    pickupSignatureObtained: true
  },
  {
    id: 11,
    presence: {
      id: 11,
      updateTime: '2025-07-31T18:55:00',
      reservationDate: '2025-09-09',
      pupilName: 'Nour Chouchene',
      present: true,
      parentName: 'Imen Chouchene',
      lastUpdated: '2025-08-05T09:10:00.000000',
      childId: 11,
      organizingTeamId: 19,
      parentId: 11,
      moduleSession: {
        sessionId: 11,
        date: '2025-07-30T23:00:00.000+00:00',
        startTime: '19:00:00',
        endTime: '21:00:00',
        moduleName: 'Sports Club'
      },
      site: {
        spaceId: 11,
        name: 'Zarzis Tech Kids',
        address: 'Rue du Stade, Zarzis',
        actif: true
      },
      status: 'PRESENT'
    },
    exitNotes: 'Picked up by mother.',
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
