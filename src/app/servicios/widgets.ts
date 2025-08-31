import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WidgetsService {

  private url = 'http://localhost/inventrack/backend/controlador/widgets.php';

  constructor(private http: HttpClient) { }

  consultar(): Observable<any> {
    return this.http.get(`${this.url}?control=consulta`);
  }

  insertar(widget: any): Observable<any> {
    return this.http.post(`${this.url}?control=insertar`, widget);
  }

  editar(widget: any): Observable<any> {
    return this.http.post(`${this.url}?control=editar`, widget);
  }

  eliminar(id: number): Observable<any> {
    return this.http.get(`${this.url}?control=eliminar&id=${id}`);
  }
}
