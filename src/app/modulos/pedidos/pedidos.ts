import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule, HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-pedidos',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './pedidos.html'
})
export class PedidosComponent {
  clientes: any[] = [];
  pedidos: any[] = [];
  productos: any[] = [];
  productoSeleccionado: any = null;
  productosPedido: any[] = [];
  totalPedido: number = 0;
  idCliente: number = 0;

  apiUrlPedidos = 'http://localhost/inventrack/backend/controlador/pedidos.php';
  apiUrlClientes = 'http://localhost/inventrack/backend/controlador/clientes.php';
  apiUrlProductos = 'http://localhost/inventrack/backend/controlador/productos.php';

  constructor(private http: HttpClient) {
    this.cargarClientes();
    this.cargarPedidos();
    this.cargarProductos();
  }

  // Cargar clientes
  cargarClientes() {
    this.http.get<any[]>(`${this.apiUrlClientes}?control=consulta`)
      .subscribe(res => this.clientes = res);
  }

  // Cargar pedidos existentes
  cargarPedidos() {
    this.http.get<any[]>(`${this.apiUrlPedidos}?control=consulta`)
      .subscribe(res => this.pedidos = res);
  }

  // Cargar productos disponibles
  cargarProductos() {
    this.http.get<any[]>(`${this.apiUrlProductos}?control=consulta`)
      .subscribe(res => this.productos = res);
  }

  agregarProducto(cantidad: number) {
    if (!this.productoSeleccionado || cantidad <= 0) return;

    const prod = this.productoSeleccionado;
    const index = this.productosPedido.findIndex(p => p.id === prod.id);
    if (index >= 0) {
      this.productosPedido[index].cantidad += cantidad;
    } else {
      this.productosPedido.push({ ...prod, cantidad });
    }
    this.calcularTotal();
  }

  calcularTotal() {
    this.totalPedido = this.productosPedido.reduce((sum, p) => sum + (p.precio * p.cantidad), 0);
  }

  eliminarProducto(index: number) {
    this.productosPedido.splice(index, 1);
    this.calcularTotal();
  }

  confirmarPedido() {
    if (this.idCliente === 0) { alert("Selecciona un cliente"); return; }
    if (this.productosPedido.length === 0) { alert("No hay productos en el pedido"); return; }

    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const fecha = new Date().toISOString().slice(0,19).replace('T',' ');

    const payload = {
      id_cliente: this.idCliente,
      fecha: fecha,
      total: this.totalPedido,
      productos: this.productosPedido.map(p => ({
        id: p.id,
        cantidad: p.cantidad,
        precio: p.precio
      }))
    };

    this.http.post(`${this.apiUrlPedidos}?control=insertar`, payload, { headers }).subscribe({
      next: () => {
        alert("Pedido registrado correctamente");
        this.productosPedido = [];
        this.totalPedido = 0;
        this.idCliente = 0;
        this.cargarPedidos();
      },
      error: err => {
        console.error(err);
        alert("Error al registrar el pedido");
      }
    });
  }
}
