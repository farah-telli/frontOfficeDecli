import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { CoBuildSpace } from '../models/CobuildSpace';

@Injectable({
  providedIn: 'root'
})
export class CoBuildSpaceService {
  private apiUrl = 'http://localhost:8089/declitech/api/cobuildSpaces';

  constructor(private http: HttpClient) {}

  getAll(): Observable<CoBuildSpace[]> {
    return this.http.get<CoBuildSpace[]>(this.apiUrl);
  }

getById(id: number): Observable<CoBuildSpace> {
  return this.http.get<CoBuildSpace>(`${this.apiUrl}/${id}`);
}



  create(space: CoBuildSpace): Observable<CoBuildSpace> {
    return this.http.post<CoBuildSpace>(this.apiUrl, space);
  }

  update(id: number, space: CoBuildSpace): Observable<CoBuildSpace> {
    return this.http.put<CoBuildSpace>(`${this.apiUrl}/${id}`, space);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
