import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProveedoresService {
  private url = 'http://localhost/inventrack/backend/controlador/proveedores.php';

  constructor(private http: HttpClient) { }

  consultar(): Observable<any> {
    return this.http.get(`${this.url}?control=consulta`);
  }

  insertar(params: any): Observable<any> {
    return this.http.post(`${this.url}?control=insertar`, [params]);
  }

  editar(params: any): Observable<any> {
    return this.http.post(`${this.url}?control=editar`, [params]);
  }

  eliminar(id: number): Observable<any> {
    return this.http.get(`${this.url}?control=eliminar&id=${id}`);
  }

  filtrar(nombre: string): Observable<any> {
    return this.http.get(`${this.url}?control=filtrar&nombre=${nombre}`);
  }
}
