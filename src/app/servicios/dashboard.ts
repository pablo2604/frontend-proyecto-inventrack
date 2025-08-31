import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private apiUrl = 'http://localhost/inventrack/backend/controlador/dashboard.php';

  constructor(private http: HttpClient) {}

  obtenerTotales(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}?control=totales`);
  }
}
