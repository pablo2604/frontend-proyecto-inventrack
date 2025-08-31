import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ClientesService {
  private apiUrl = 'http://localhost/inventrack/backend/controlador/clientes.php';

  constructor(private http: HttpClient) {}

  consultar(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}?control=consulta`);
  }

  insertar(datos: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}?control=insertar`, [datos]);
  }

  editar(datos: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}?control=editar`, [datos]);
  }

  eliminar(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}?control=eliminar&id=${id}`);
  }
}
