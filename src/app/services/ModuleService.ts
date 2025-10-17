// src/app/services/module.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ModuleResponse {
  id: number;
  title: string;
  description: string;
  jour: string;
  heure: string;
  tranche: string;
  capacite: number;
  nbSeances: number;
  actif: boolean;
  annule: boolean;
  enrolledCount: number;
  coBuildSpaceName: number;
  instructeurs: string[];
}

export interface Page<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;  // current page (0-indexed)
}

@Injectable({
  providedIn: 'root'
})
export class ModuleService {
  private apiUrl = 'http://localhost:8089/declitech/api/modules/getallmodule';

  constructor(private http: HttpClient) {}

  getAllModules(page: number, size: number): Observable<Page<ModuleResponse>> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
    return this.http.get<Page<ModuleResponse>>(this.apiUrl, { params });
  }

  

    private baseUrl = 'http://localhost:8089/declitech/api/modules';


//   activerModule(id: number): Observable<void> {
//     return this.http.patch<void>(`${this.baseUrl}/${id}/activate`, {});
//   }

//   desactiverModule(id: number): Observable<void> {
//     return this.http.patch<void>(`${this.baseUrl}/${id}/deactivate`, {});
//   }

//   annulerModule(id: number): Observable<void> {
//   return this.http.patch<void>(`${this.baseUrl}/${id}/cancel`, {});
// }

assignModule(payload: any): Observable<any> {
  return this.http.post(`${this.baseUrl}/assign-full`, payload)  
}

getAllModulesForInstructor(instructorId: string, page: number, size: number): Observable<Page<ModuleResponse>> {
    const params = new HttpParams()
      .set('instructorId', instructorId)
      .set('page', page.toString())
      .set('size', size.toString());
    return this.http.get<Page<ModuleResponse>>(this.apiUrl, { params });
  }



  getAllModule(): Observable<any> {
    return this.http.get(`${this.baseUrl}/getallmodule`);
  }

  getModuleById(id: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/${id}`);
  }

  createModule(formData: FormData): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/createmodule`, formData);
  }

  updateModule(id: number, module: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/updatemodule/${id}`, module);
  }

  deleteModule(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/deletemodule/${id}`);
  }

  activateModule(id: number): Observable<any> {
    return this.http.patch(`${this.baseUrl}/${id}/activate`, {});
  }

  deactivateModule(id: number): Observable<any> {
    return this.http.patch(`${this.baseUrl}/${id}/deactivate`, {});
  }

  searchModules(title: string): Observable<any> {
    let params = new HttpParams().set('title', title);
    return this.http.get(`${this.baseUrl}/search`, { params });
  }

  uploadModuleImage(id: number, imageFile: File): Observable<any> {
    const formData = new FormData();
    formData.append('image', imageFile);
    return this.http.post(`${this.baseUrl}/${id}/image`, formData);
  }

  // assignModule(request: any): Observable<any> {
  //   return this.http.post(`${this.apiUrl}/assign-full`, request);
  // }
}


