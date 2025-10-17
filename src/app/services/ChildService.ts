import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

export interface Parent {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  registrationDate:Date;
  children?: Child[];
  active?: boolean;
}

export interface Child {
  id: number;
  firstName: string;
  lastName: string;
  sexe: string;
  age: number;
  parentId?: number;
}

export interface CreateParentRequest {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

export interface CreateChildRequest {
  firstName: string;
  lastName: string;
  sexe: string;
  age: number;
}

@Injectable({
  providedIn: 'root'
})
export class ChildService {

  private baseUrl = 'http://localhost:8089/declitech/api/children';
  private apiUrl = 'http://localhost:8089/declitech/api/admin/parents';

  constructor(private http: HttpClient) { }

  getAllParents(): Observable<Parent[]> {
    console.log('🔄 Appel API getAllParents...');
    return this.http.get<Parent[]>(`${this.baseUrl}/parents`)
      .pipe(
        tap(response => {
          console.log('✅ Réponse API parents:', response);
          console.log('📊 Nombre de parents:', Array.isArray(response) ? response.length : 'Non array');
        }),
        catchError(this.handleError)
      );
  }

  addParent(parentData: CreateParentRequest): Observable<Parent> {
    console.log('🔄 Ajout parent:', parentData);
    return this.http.post<Parent>(`${this.apiUrl}/addParent`, parentData)
      .pipe(
        tap(response => console.log('✅ Parent ajouté:', response)),
        catchError(this.handleError)
      );
  }

  addChildToParent(parentId: number, childData: CreateChildRequest): Observable<Child> {
    console.log('🔄 Ajout enfant:', childData, 'au parent:', parentId);
    return this.http.post<Child>(`${this.baseUrl}/parents/${parentId}/children`, childData)
      .pipe(
        tap(response => console.log('✅ Enfant ajouté:', response)),
        catchError(this.handleError)
      );
  }

  getChildrenByParent(parentId: number): Observable<Child[]> {
    return this.http.get<Child[]>(`${this.baseUrl}/parents/${parentId}/children`)
      .pipe(
        tap(response => console.log('✅ Enfants du parent', parentId, ':', response)),
        catchError(this.handleError)
      );
  }

  // Additional method to get authenticated user's children
  getMyChildren(): Observable<Child[]> {
    return this.http.get<Child[]>(`${this.baseUrl}/by-parent`)
      .pipe(
        tap(response => console.log('✅ Mes enfants:', response)),
        catchError(this.handleError)
      );
  }

  private handleError = (error: HttpErrorResponse) => {
    console.error('❌ Erreur HTTP:', error);
    console.error('❌ Status:', error.status);
    console.error('❌ Message:', error.message);
    console.error('❌ Body:', error.error);
    
    let errorMessage = 'Une erreur est survenue';
    
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Erreur client: ${error.error.message}`;
    } else {
      // Server-side error
      if (error.status === 0) {
        errorMessage = 'Impossible de se connecter au serveur. Vérifiez que le serveur est démarré.';
      } else if (error.status === 200 && error.message.includes('parsing')) {
        errorMessage = 'Erreur de format de données du serveur. Problème de sérialisation JSON.';
      } else {
        errorMessage = `Erreur serveur: ${error.status} - ${error.message}`;
        if (error.error && typeof error.error === 'string') {
          errorMessage += ` | ${error.error}`;
        }
      }
    }
    
    return throwError(() => new Error(errorMessage));
  }

    getParentsByDate(startDate: string, endDate: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/by-date`, {
      params: { startDate, endDate }
    });
  }
  
 toggleParentStatus(parentId: number, newStatus: boolean) {
  return this.http.put(`${this.apiUrl}/${parentId}/status`, { active: newStatus });
}


}