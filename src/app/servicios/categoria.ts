import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CategoriaService {

  private url = 'http://localhost/inventrack/backend/controlador/categoria.php';

  constructor(private http: HttpClient) { }

  // CONSULTAR
  consultar(): Observable<any[]> {
    return this.http.get<any[]>(`${this.url}?control=consulta`);
  }

  // INSERTAR
  insertar(params: any): Observable<any> {
    return this.http.post(`${this.url}?control=insertar`, params);
  }

  // EDITAR
  editar(id: number, params: any): Observable<any> {
    return this.http.post(`${this.url}?control=editar&id=${id}`, params);
  }

  // ELIMINAR
  eliminar(id: number): Observable<any> {
    return this.http.get(`${this.url}?control=eliminar&id=${id}`);
  }
}
