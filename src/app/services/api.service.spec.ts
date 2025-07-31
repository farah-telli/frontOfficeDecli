// import { TestBed } from '@angular/core/testing';
// import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
// import { ApiService } from './api.service';
// import { environment } from '../../environments/environment';
// import { GenericFilterRequest, Page, SiteEntryPresence, SiteExitPresence, ApiResponse } from '../models/presence';

// const entrySitePageNoFilter = {
//     content: [
//         {
//             id: 1,
//             presence: {
//                 id: 1,
//                 updateTime: "2025-07-21T08:58:00",
//                 reservationDate: "2025-07-29T17:30:00",
//                 pupilName: "Youssef Ben Ali",
//                 present: true,
//                 parentName: "Ahmed Ben Ali",
//                 lastUpdated: "2025-07-29T17:01:19.101711",
//                 childId: 1,
//                 organizingTeamId: 9,
//                 parentId: 1,
//                 session: {
//                     sessionId: 1,
//                     date: "2025-07-20T23:00:00.000+00:00",
//                     startTime: "09:00:00",
//                     endTime: "11:00:00",
//                     moduleName: "Creative Coding"
//                 },
//                 site: {
//                     spaceId: 1,
//                     name: "Tunis Tech Kids",
//                     address: "Rue de l'Innovation, Tunis",
//                     actif: true
//                 },
//                 status: "PRESENT" as const
//             },
//             supplementaryInfo: "Arrived on time with parent.",
//             disciplineReport: null
//         },
//         {
//             id: 2,
//             presence: {
//                 id: 2,
//                 updateTime: "2025-07-23T13:55:00",
//                 reservationDate: "2025-07-30T00:00:00",
//                 pupilName: "Amina Zouari",
//                 present: true,
//                 parentName: "Fatma Zouari",
//                 lastUpdated: "2025-07-29T14:59:58",
//                 childId: 2,
//                 organizingTeamId: 9,
//                 parentId: 2,
//                 session: {
//                     sessionId: 3,
//                     date: "2025-07-22T23:00:00.000+00:00",
//                     startTime: "14:00:00",
//                     endTime: "16:00:00",
//                     moduleName: "Robotics for Beginners"
//                 },
//                 site: {
//                     spaceId: 2,
//                     name: "Sfax Future Coders",
//                     address: "Avenue Habib Bourguiba, Sfax",
//                     actif: true
//                 },
//                 status: "PRESENT" as const
//             },
//             supplementaryInfo: "Arrived a few minutes late.",
//             disciplineReport: "Minor disagreement with another child upon entry, resolved quickly."
//         },
//         {
//             id: 3,
//             presence: {
//                 id: 3,
//                 updateTime: "2025-07-28T09:10:00",
//                 reservationDate: "2025-07-31T00:00:00",
//                 pupilName: "Sara Ben Ali",
//                 present: false,
//                 parentName: "Ahmed Ben Ali",
//                 lastUpdated: "2025-07-29T14:59:58",
//                 childId: 4,
//                 organizingTeamId: 9,
//                 parentId: 1,
//                 session: {
//                     sessionId: 2,
//                     date: "2025-07-27T23:00:00.000+00:00",
//                     startTime: "09:00:00",
//                     endTime: "11:00:00",
//                     moduleName: "Creative Coding"
//                 },
//                 site: {
//                     spaceId: 1,
//                     name: "Tunis Tech Kids",
//                     address: "Rue de l'Innovation, Tunis",
//                     actif: true
//                 },
//                 status: "ABSENT" as const
//             },
//             supplementaryInfo: "Parent called in to report absence.",
//             disciplineReport: null
//         }
//     ],
//     pageable: {
//         pageNumber: 0,
//         pageSize: 10,
//         sort: {
//             empty: true,
//             sorted: false,
//             unsorted: true
//         },
//         offset: 0,
//         paged: true,
//         unpaged: false
//     },
//     last: true,
//     totalPages: 1,
//     totalElements: 3,
//     size: 10,
//     number: 0,
//     sort: {
//         empty: true,
//         sorted: false,
//         unsorted: true
//     },
//     first: true,
//     numberOfElements: 3,
//     empty: false
// };

// const entrySitePageWithFilter = {
//     content: [
//         {
//             id: 1,
//             presence: {
//                 id: 1,
//                 updateTime: "2025-07-21T08:58:00",
//                 reservationDate: "2025-07-29T17:30:00",
//                 pupilName: "Youssef Ben Ali",
//                 present: true,
//                 parentName: "Ahmed Ben Ali",
//                 lastUpdated: "2025-07-29T17:01:19.101711",
//                 childId: 1,
//                 organizingTeamId: 9,
//                 parentId: 1,
//                 session: {
//                     sessionId: 1,
//                     date: "2025-07-20T23:00:00.000+00:00",
//                     startTime: "09:00:00",
//                     endTime: "11:00:00",
//                     moduleName: "Creative Coding"
//                 },
//                 site: {
//                     spaceId: 1,
//                     name: "Tunis Tech Kids",
//                     address: "Rue de l'Innovation, Tunis",
//                     actif: true
//                 },
//                 status: "PRESENT" as const
//             },
//             supplementaryInfo: "Arrived on time with parent.",
//             disciplineReport: null
//         },
//         {
//             id: 2,
//             presence: {
//                 id: 2,
//                 updateTime: "2025-07-23T13:55:00",
//                 reservationDate: "2025-07-30T00:00:00",
//                 pupilName: "Amina Zouari",
//                 present: true,
//                 parentName: "Fatma Zouari",
//                 lastUpdated: "2025-07-29T14:59:58",
//                 childId: 2,
//                 organizingTeamId: 9,
//                 parentId: 2,
//                 session: {
//                     sessionId: 3,
//                     date: "2025-07-22T23:00:00.000+00:00",
//                     startTime: "14:00:00",
//                     endTime: "16:00:00",
//                     moduleName: "Robotics for Beginners"
//                 },
//                 site: {
//                     spaceId: 2,
//                     name: "Sfax Future Coders",
//                     address: "Avenue Habib Bourguiba, Sfax",
//                     actif: true
//                 },
//                 status: "PRESENT" as const
//             },
//             supplementaryInfo: "Arrived a few minutes late.",
//             disciplineReport: "Minor disagreement with another child upon entry, resolved quickly."
//         },
//         {
//             id: 3,
//             presence: {
//                 id: 3,
//                 updateTime: "2025-07-28T09:10:00",
//                 reservationDate: "2025-07-31T00:00:00",
//                 pupilName: "Sara Ben Ali",
//                 present: false,
//                 parentName: "Ahmed Ben Ali",
//                 lastUpdated: "2025-07-29T14:59:58",
//                 childId: 4,
//                 organizingTeamId: 9,
//                 parentId: 1,
//                 session: {
//                     sessionId: 2,
//                     date: "2025-07-27T23:00:00.000+00:00",
//                     startTime: "09:00:00",
//                     endTime: "11:00:00",
//                     moduleName: "Creative Coding"
//                 },
//                 site: {
//                     spaceId: 1,
//                     name: "Tunis Tech Kids",
//                     address: "Rue de l'Innovation, Tunis",
//                     actif: true
//                 },
//                 status: "ABSENT" as const
//             },
//             supplementaryInfo: "Parent called in to report absence.",
//             disciplineReport: null
//         }
//     ],
//     pageable: {
//         pageNumber: 0,
//         pageSize: 10,
//         sort: {
//             empty: true,
//             sorted: false,
//             unsorted: true
//         },
//         offset: 0,
//         paged: true,
//         unpaged: false
//     },
//     last: true,
//     totalPages: 1,
//     totalElements: 3,
//     size: 10,
//     number: 0,
//     sort: {
//         empty: true,
//         sorted: false,
//         unsorted: true
//     },
//     first: true,
//     numberOfElements: 3,
//     empty: false
// };

// const exitSitePage = {
//     content: [
//         {
//             id: 1,
//             presence: {
//                 id: 1,
//                 updateTime: "2025-07-21T08:58:00",
//                 reservationDate: "2025-07-29T17:30:00",
//                 pupilName: "Youssef Ben Ali",
//                 present: true,
//                 parentName: "Ahmed Ben Ali",
//                 lastUpdated: "2025-07-29T17:01:19.101711",
//                 childId: 1,
//                 organizingTeamId: 9,
//                 parentId: 1,
//                 session: {
//                     sessionId: 1,
//                     date: "2025-07-20T23:00:00.000+00:00",
//                     startTime: "09:00:00",
//                     endTime: "11:00:00",
//                     moduleName: "Creative Coding"
//                 },
//                 site: {
//                     spaceId: 1,
//                     name: "Tunis Tech Kids",
//                     address: "Rue de l'Innovation, Tunis",
//                     actif: true
//                 },
//                 status: "PRESENT" as const
//             },
//             supplementaryInfo: "Arrived on time with parent.",
//             disciplineReport: null
//         },
//         {
//             id: 2,
//             presence: {
//                 id: 2,
//                 updateTime: "2025-07-23T13:55:00",
//                 reservationDate: "2025-07-30T00:00:00",
//                 pupilName: "Amina Zouari",
//                 present: true,
//                 parentName: "Fatma Zouari",
//                 lastUpdated: "2025-07-29T14:59:58",
//                 childId: 2,
//                 organizingTeamId: 9,
//                 parentId: 2,
//                 session: {
//                     sessionId: 3,
//                     date: "2025-07-22T23:00:00.000+00:00",
//                     startTime: "14:00:00",
//                     endTime: "16:00:00",
//                     moduleName: "Robotics for Beginners"
//                 },
//                 site: {
//                     spaceId: 2,
//                     name: "Sfax Future Coders",
//                     address: "Avenue Habib Bourguiba, Sfax",
//                     actif: true
//                 },
//                 status: "PRESENT" as const
//             },
//             supplementaryInfo: "Arrived a few minutes late.",
//             disciplineReport: "Minor disagreement with another child upon entry, resolved quickly."
//         },
//         {
//             id: 3,
//             presence: {
//                 id: 3,
//                 updateTime: "2025-07-28T09:10:00",
//                 reservationDate: "2025-07-31T00:00:00",
//                 pupilName: "Sara Ben Ali",
//                 present: false,
//                 parentName: "Ahmed Ben Ali",
//                 lastUpdated: "2025-07-29T14:59:58",
//                 childId: 4,
//                 organizingTeamId: 9,
//                 parentId: 1,
//                 session: {
//                     sessionId: 2,
//                     date: "2025-07-27T23:00:00.000+00:00",
//                     startTime: "09:00:00",
//                     endTime: "11:00:00",
//                     moduleName: "Creative Coding"
//                 },
//                 site: {
//                     spaceId: 1,
//                     name: "Tunis Tech Kids",
//                     address: "Rue de l'Innovation, Tunis",
//                     actif: true
//                 },
//                 status: "ABSENT" as const
//             },
//             supplementaryInfo: "Parent called in to report absence.",
//             disciplineReport: null
//         }
//     ],
//     pageable: {
//         pageNumber: 0,
//         pageSize: 10,
//         sort: {
//             empty: true,
//             sorted: false,
//             unsorted: true
//         },
//         offset: 0,
//         paged: true,
//         unpaged: false
//     },
//     last: true,
//     totalPages: 1,
//     totalElements: 3,
//     size: 10,
//     number: 0,
//     sort: {
//         empty: true,
//         sorted: false,
//         unsorted: true
//     },
//     first: true,
//     numberOfElements: 3,
//     empty: false
// };

// const dummyApiResponse = {
//   success: true,
//   message: 'OK',
//   data: entrySitePageNoFilter,
//   error: null,
//   timestamp: new Date().toISOString()
// };

// const dummyApiResponseWithFilter = {
//   success: true,
//   message: 'OK',
//   data: entrySitePageWithFilter,
//   error: null,
//   timestamp: new Date().toISOString()
// };

// const dummyApiResponseExit = {
//   success: true,
//   message: 'OK',
//   data: exitSitePage,
//   error: null,
//   timestamp: new Date().toISOString()
// };

// const dummyApiResponseSingle = {
//   success: true,
//   message: 'OK',
//   data: entrySitePageNoFilter.content[0],
//   error: null,
//   timestamp: new Date().toISOString()
// };

// const dummyApiResponseExitSingle = {
//   success: true,
//   message: 'OK',
//   data: exitSitePage.content[0],
//   error: null,
//   timestamp: new Date().toISOString()
// };

// const dummyApiResponseVoid = {
//   success: true,
//   message: 'OK',
//   data: undefined,
//   error: null,
//   timestamp: new Date().toISOString()
// };

// const dummyApiResponseAny = {
//   success: true,
//   message: 'OK',
//   data: {},
//   error: null,
//   timestamp: new Date().toISOString()
// };

// describe('ApiService', () => {
//   let service: ApiService;
//   let httpMock: HttpTestingController;

//   beforeEach(() => {
//     TestBed.configureTestingModule({
//       imports: [HttpClientTestingModule],
//       providers: [ApiService]
//     });
//     service = TestBed.inject(ApiService);
//     httpMock = TestBed.inject(HttpTestingController);
//   });

//   afterEach(() => {
//     httpMock.verify();
//   });

// //   it('should be created', () => {
// //     expect(service).toBeTruthy();
// //   });

//   // ===================== Site Entry Presence =====================


//   // it('should create entry presence', () => {
//   //   const dto = entrySitePageNoFilter.content[0];
//   //   service.createEntryPresence(dto as any).subscribe(data => {
//   //     expect(data).toEqual(dummyApiResponseSingle);
//   //   });
//   //   const req = httpMock.expectOne(`${environment.apiUrl}/site-entry-presences`);
//   //   expect(req.request.method).toBe('POST');
//   //   req.flush(dummyApiResponseSingle);
//   // });


//   // it('should get entry presence by id', () => {
//   //   service.getEntryPresenceById(1).subscribe(data => {
//   //     expect(data).toEqual(dummyApiResponseSingle);
//   //   });
//   //   const req = httpMock.expectOne(`${environment.apiUrl}/site-entry-presences/1`);
//   //   expect(req.request.method).toBe('GET');
//   //   req.flush(dummyApiResponseSingle);
//   // });


//   // it('should get all entry presences', () => {
//   //   service.getAllEntryPresences(0, 10).subscribe(data => {
//   //     expect(data).toEqual(entrySitePageNoFilter);
//   //   });
//   //   const req = httpMock.expectOne(r => r.url === `${environment.apiUrl}/site-entry-presences` && r.params.get('page') === '0' && r.params.get('size') === '10');
//   //   expect(req.request.method).toBe('GET');
//   //   req.flush(entrySitePageNoFilter);
//   // });


//   // it('should update entry presence', () => {
//   //   const dto = entrySitePageNoFilter.content[0];
//   //   service.updateEntryPresence(1, dto as any).subscribe(data => {
//   //     expect(data).toEqual(dummyApiResponseSingle);
//   //   });
//   //   const req = httpMock.expectOne(`${environment.apiUrl}/site-entry-presences/1`);
//   //   expect(req.request.method).toBe('PUT');
//   //   req.flush(dummyApiResponseSingle);
//   // });


//   // it('should partial update entry presence', () => {
//   //   const updates = { supplementaryInfo: 'Updated' };
//   //   service.partialUpdateEntryPresence(1, updates as any).subscribe(data => {
//   //     expect(data).toEqual(dummyApiResponseSingle);
//   //   });
//   //   const req = httpMock.expectOne(`${environment.apiUrl}/site-entry-presences/1`);
//   //   expect(req.request.method).toBe('PATCH');
//   //   req.flush(dummyApiResponseSingle);
//   // });


//   // it('should delete entry presence', () => {
//   //   service.deleteEntryPresence(1).subscribe(data => {
//   //     expect(data).toEqual(dummyApiResponseVoid);
//   //   });
//   //   const req = httpMock.expectOne(`${environment.apiUrl}/site-entry-presences/1`);
//   //   expect(req.request.method).toBe('DELETE');
//   //   req.flush(dummyApiResponseVoid);
//   // });


//   // it('should get entry presences by date', () => {
//   //   service.getEntryPresencesByDate('2025-07-29', 0, 10).subscribe(data => {
//   //     expect(data).toEqual(entrySitePageNoFilter);
//   //   });
//   //   const req = httpMock.expectOne(r => r.url === `${environment.apiUrl}/site-entry-presences/date` && r.params.get('date') === '2025-07-29');
//   //   expect(req.request.method).toBe('GET');
//   //   req.flush(entrySitePageNoFilter);
//   // });


//   it('should fetch entry presences with filter', () => {
//     service.filterEntryPresences({
//       filters: {
//         "presence.reservationDate": {
//           operator: "between",
//           from: "2025-07-01T00:00:00",
//           to: "2025-08-31T23:59:59"
//         }
//       }
//     }, 0, 10).subscribe(data => {
//       expect(data).toEqual(entrySitePageWithFilter);
//     });
//     const req = httpMock.expectOne(r => r.url === `${environment.apiUrl}/site-entry-presences/filter`);
//     expect(req.request.method).toBe('POST');
//     req.flush(dummyApiResponseWithFilter);
//   });


//   // it('should get entry presences between dates', () => {
//   //   service.getEntryPresencesBetweenDates('2025-07-01', '2025-07-31', 0, 10).subscribe(data => {
//   //     expect(data).toEqual(entrySitePageNoFilter);
//   //   });
//   //   const req = httpMock.expectOne(r => r.url === `${environment.apiUrl}/site-entry-presences/between-dates` && r.params.get('startDate') === '2025-07-01' && r.params.get('endDate') === '2025-07-31');
//   //   expect(req.request.method).toBe('GET');
//   //   req.flush(dummyApiResponse);
//   // });


//   // it('should update presence status', () => {
//   //   service.updatePresenceStatus(1, 'PRESENT').subscribe(data => {
//   //     expect(data).toEqual(dummyApiResponseAny);
//   //   });
//   //   const req = httpMock.expectOne(`${environment.apiUrl}/site-entry-presences/1/status`);
//   //   expect(req.request.method).toBe('PATCH');
//   //   req.flush(dummyApiResponseAny);
//   // });

//   // // ===================== Site Exit Presence =====================


//   // it('should create exit presence', () => {
//   //   const dto = exitSitePage.content[0];
//   //   service.createExitPresence(dto as any).subscribe(data => {
//   //     expect(data).toEqual(dummyApiResponseExitSingle);
//   //   });
//   //   const req = httpMock.expectOne(`${environment.apiUrl}/site-exit-presences`);
//   //   expect(req.request.method).toBe('POST');
//   //   req.flush(dummyApiResponseExitSingle);
//   // });


//   // it('should get exit presence by id', () => {
//   //   service.getExitPresenceById(1).subscribe(data => {
//   //     expect(data).toEqual(dummyApiResponseExitSingle);
//   //   });
//   //   const req = httpMock.expectOne(`${environment.apiUrl}/site-exit-presences/1`);
//   //   expect(req.request.method).toBe('GET');
//   //   req.flush(dummyApiResponseExitSingle);
//   // });


//   // it('should get all exit presences', () => {
//   //   service.getAllExitPresences(0, 10).subscribe(data => {
//   //     expect(data).toEqual(exitSitePage);
//   //   });
//   //   const req = httpMock.expectOne(r => r.url === `${environment.apiUrl}/site-exit-presences` && r.params.get('page') === '0' && r.params.get('size') === '10');
//   //   expect(req.request.method).toBe('GET');
//   //   req.flush(exitSitePage);
//   // });


//   // it('should update exit presence', () => {
//   //   const dto = exitSitePage.content[0];
//   //   service.updateExitPresence(1, dto as any).subscribe(data => {
//   //     expect(data).toEqual(dummyApiResponseExitSingle);
//   //   });
//   //   const req = httpMock.expectOne(`${environment.apiUrl}/site-exit-presences/1`);
//   //   expect(req.request.method).toBe('PUT');
//   //   req.flush(dummyApiResponseExitSingle);
//   // });


//   // it('should partial update exit presence', () => {
//   //   const updates = { supplementaryInfo: 'Updated' };
//   //   service.partialUpdateExitPresence(1, updates as any).subscribe(data => {
//   //     expect(data).toEqual(dummyApiResponseExitSingle);
//   //   });
//   //   const req = httpMock.expectOne(`${environment.apiUrl}/site-exit-presences/1`);
//   //   expect(req.request.method).toBe('PATCH');
//   //   req.flush(dummyApiResponseExitSingle);
//   // });


//   // it('should delete exit presence', () => {
//   //   service.deleteExitPresence(1).subscribe(data => {
//   //     expect(data).toEqual(dummyApiResponseVoid);
//   //   });
//   //   const req = httpMock.expectOne(`${environment.apiUrl}/site-exit-presences/1`);
//   //   expect(req.request.method).toBe('DELETE');
//   //   req.flush(dummyApiResponseVoid);
//   // });


//   // it('should get exit presences by date', () => {
//   //   service.getExitPresencesByDate('2025-07-29', 0, 10).subscribe(data => {
//   //     expect(data).toEqual(exitSitePage);
//   //   });
//   //   const req = httpMock.expectOne(r => r.url === `${environment.apiUrl}/site-exit-presences/date` && r.params.get('date') === '2025-07-29');
//   //   expect(req.request.method).toBe('GET');
//   //   req.flush(exitSitePage);
//   // });


//   // it('should fetch exit presences with filter', () => {
//   //   service.filterExitPresences({}, 0, 10).subscribe(data => {
//   //     expect(data).toEqual(exitSitePage);
//   //   });
//   //   const req = httpMock.expectOne(r => r.url === `${environment.apiUrl}/site-exit-presences/filter`);
//   //   expect(req.request.method).toBe('POST');
//   //   req.flush(dummyApiResponseExit);
//   // });


//   // it('should get exit presences between dates', () => {
//   //   service.getExitPresencesBetweenDates('2025-07-01', '2025-07-31', 0, 10).subscribe(data => {
//   //     expect(data).toEqual(exitSitePage);
//   //   });
//   //   const req = httpMock.expectOne(r => r.url === `${environment.apiUrl}/site-exit-presences/between-dates` && r.params.get('startDate') === '2025-07-01' && r.params.get('endDate') === '2025-07-31');
//   //   expect(req.request.method).toBe('GET');
//   //   req.flush(dummyApiResponseExit);
//   // });

// });
