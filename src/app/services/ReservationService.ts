import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Reservation {
  childName: string;
  parentName: string;
  moduleName: string;
  cobuildSpaceName: string;
  sessionDate: string;
  sessionTime: string;
  status: string;
  phone?: string;
  selected?: boolean; // ✅ ajouté pour checkbox
  active?: boolean; // ✅ ajout pour activer le switch dans la table

}

@Injectable({
  providedIn: 'root'
})
export class ReservationService {
  private apiUrl = 'http://localhost:8089/declitech/api/reservations'; // adapte l’URL si besoin

  constructor(private http: HttpClient) {}

  // 🔹 Récupérer toutes les réservations
  getReservations(): Observable<Reservation[]> {
    return this.http.get<Reservation[]>(`${this.apiUrl}/all`);
  }

}
