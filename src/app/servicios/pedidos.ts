import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PedidosService {
  private url = 'http://localhost/inventrack/backend/controlador/pedidos.php';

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

  filtrar(campo: string, valor: any): Observable<any> {
    return this.http.get(`${this.url}?control=filtrar&campo=${campo}&valor=${valor}`);
  }
}
