import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StockService {
  private url = 'http://localhost/inventrack/backend/controlador/stock_historico.php';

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
    return this.http.get(`${this.url}?control=eliminar&id_stock=${id}`);
  }

  filtrar(id_producto: string): Observable<any> {
    return this.http.get(`${this.url}?control=filtrar&id_producto=${id_producto}`);
  }
}
