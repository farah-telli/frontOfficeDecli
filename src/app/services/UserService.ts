// src/app/services/UserService.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, map, Observable, tap, throwError } from 'rxjs';
import { User } from '../models/user';
import { Instructor } from '../models/ModuleSession';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'http://localhost:8089/declitech/api/instructors';

  constructor(private http: HttpClient) {}

  getAllInstructors(): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}/getall`);
  }
    getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}/get`);
  }
 addUser(user: any): Observable<any> {
  return this.http.post(`${this.apiUrl}/creer`, user, { headers: { 'Content-Type': 'application/json' } });
}

getUserById(id: number): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${id}`);
  }


updateUser(id: number, user: User): Observable<User> {
  return this.http.put<User>(`${this.apiUrl}/modifierUser/${id}`, user);
}


  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }


  
}
