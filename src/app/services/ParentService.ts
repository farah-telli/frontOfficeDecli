import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ParentService {
  private apiUrl = 'http://localhost:8089/declitech/api/admin/parents';

  constructor(private http: HttpClient) {}

  getAllParents(page: number, size: number, search: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}?page=${page}&size=${size}&search=${search}`);
  }

filterByDate(startDate: string, endDate: string) {
  return this.http.get<any[]>(`http://localhost:8089/declitech/api/admin/parents/by-date?startDate=${startDate}&endDate=${endDate}`);
}


  toggleAccount(parentId: number): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${parentId}/toggle-status`, {});
  }
}
