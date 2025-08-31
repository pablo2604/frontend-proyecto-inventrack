import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsuariosService {

  private url = 'http://localhost/inventrack/backend/controlador/usuarios.php';

  constructor(private http: HttpClient) { }

  // CONSULTAR
  consultar(): Observable<any> {
    return this.http.get(`${this.url}?control=consulta`);
  }

  // INSERTAR
  insertar(params: any): Observable<any> {
    return this.http.post(`${this.url}?control=insertar`, [params]);
  }

  // EDITAR
  editar(params: any): Observable<any> {
    return this.http.post(`${this.url}?control=editar`, [params]);
  }

  // ELIMINAR
  eliminar(id: number): Observable<any> {
    return this.http.get(`${this.url}?control=eliminar&id=${id}`);
  }

  // FILTRAR
  filtrar(campo: string, valor: any): Observable<any> {
    return this.http.get(`${this.url}?control=filtrar&campo=${campo}&valor=${valor}`);
  }
}
