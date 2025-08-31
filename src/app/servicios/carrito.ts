import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CarritoService {
  private carrito: any[] = [];
  private urlAPI = 'http://localhost/inventrack/backend/controlador/compras.php?control=insertar';

  constructor(private http: HttpClient) { }

  agregarProducto(producto: any) {
    const existente = this.carrito.find(p => p.id_producto === producto.id_producto);
    if (existente) {
      existente.cantidad += producto.cantidad;
      existente.subtotal = existente.cantidad * existente.precio_unitario;
    } else {
      producto.subtotal = producto.cantidad * producto.precio_unitario;
      this.carrito.push(producto);
    }
  }

  eliminarProducto(index: number) {
    this.carrito.splice(index, 1);
  }

  getCarrito() {
    return this.carrito;
  }

  vaciarCarrito() {
    this.carrito = [];
  }

  getTotal() {
    return this.carrito.reduce((acc, p) => acc + p.subtotal, 0);
  }

  confirmarCompra(id_proveedor: number): Observable<any> {
    const payload = [{
      id_proveedor: id_proveedor,
      total: this.getTotal(),
      estado: 'Pendiente',
      productos: this.carrito
    }];
    return this.http.post(this.urlAPI, payload);
  }
}
