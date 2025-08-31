import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule, HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-compras',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './compras.html'
})
export class ComprasComponent {
  idProveedor: number = 0;
  productoSeleccionado: any;
  productosCarrito: any[] = [];
  totalCarrito: number = 0;
  proveedores: any[] = [];
  productos: any[] = [];
  historialVisible: boolean = false; // cerrado por defecto

  apiUrlProductos = 'http://localhost/inventrack/backend/controlador/productos.php';
  apiUrlProveedores = 'http://localhost/inventrack/backend/controlador/proveedores.php';

  constructor(private http: HttpClient) {
    this.cargarProveedores();
    this.cargarProductos();
  }

  toggleHistorial() {
    this.historialVisible = !this.historialVisible;
  }

  cargarProveedores() {
    this.http.get<any[]>(`${this.apiUrlProveedores}?control=consulta`).subscribe(res => this.proveedores = res);
  }

  cargarProductos() {
    this.http.get<any[]>(`${this.apiUrlProductos}?control=consulta`).subscribe(res => this.productos = res);
  }

  agregarProducto(cantidad: number) {
    if (!this.productoSeleccionado || cantidad <= 0) return;

    // Validar stock
    const stockDisponible = this.productoSeleccionado.stock - 
      (this.productosCarrito.find(p => p.id === this.productoSeleccionado.id)?.cantidad || 0);

    if (cantidad > stockDisponible) {
      alert(`No hay suficiente stock. Disponible: ${stockDisponible}`);
      return;
    }

    const prod = this.productoSeleccionado;
    const index = this.productosCarrito.findIndex(p => p.id === prod.id);
    if (index >= 0) {
      this.productosCarrito[index].cantidad += cantidad;
    } else {
      this.productosCarrito.push({ ...prod, cantidad });
    }
    this.calcularTotal();
  }

  calcularTotal() {
    this.totalCarrito = this.productosCarrito.reduce((sum, p) => sum + (p.precio * p.cantidad), 0);
  }

  confirmarCompra() {
    if (this.idProveedor === 0) { alert("Selecciona un proveedor"); return; }
    if (this.productosCarrito.length === 0) { alert("El carrito está vacío"); return; }

    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const fechaCompra = new Date().toISOString().slice(0,19).replace('T',' ');

    const payload = {
        fecha: fechaCompra,
        productos: this.productosCarrito.map(p => ({
            id: p.id,
            cantidad: p.cantidad,
            precio: p.precio
        }))
    };

    this.http.post(`${this.apiUrlProductos}?control=comprar`, payload, { headers }).subscribe({
        next: () => {
            this.cargarProductos(); // actualizar historial y stock
            this.productosCarrito = [];
            this.totalCarrito = 0;
            alert("Compra registrada correctamente");
        },
        error: (err) => {
            console.error(err);
            alert("Error al registrar la compra");
        }
    });
  }
}
