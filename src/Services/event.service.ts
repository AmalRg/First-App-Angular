import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Evt } from 'src/Models/Event';

@Injectable({
  providedIn: 'root'
})
export class EventService {

  // URL de base pour éviter les répétitions
  private apiUrl = 'http://localhost:3000/Event';

  constructor(private http: HttpClient) {}

  getAllEvents(): Observable<Evt[]> {
    return this.http.get<Evt[]>(this.apiUrl);
  }

  addEvent(data: Evt): Observable<void> {
    return this.http.post<void>(this.apiUrl, data);
  }

  getEventByID(id: string): Observable<Evt> {
    return this.http.get<Evt>(`${this.apiUrl}/${id}`);
  }

  // Fonction update manquante
  update(data: Evt, id: string): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, data);
  }

  // Fonction delete manquante
  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // Exemple d'une autre fonction utile : recherche par titre
  getEventByTitre(titre: string): Observable<Evt[]> {
    return this.http.get<Evt[]>(`${this.apiUrl}?titre=${titre}`);
  }
}