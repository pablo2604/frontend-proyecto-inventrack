import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule, HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './productos.html'
})
export class ProductosComponent {
  productos: any[] = [];
  mostrarFormulario: boolean = false;

  nuevoNombre: string = '';
  nuevoPrecio: number = 0;
  nuevoStock: number = 0;

  private apiUrl = 'http://localhost/inventrack/backend/controlador/productos.php';

  constructor(private http: HttpClient) {
    this.cargarProductos();
  }

  toggleFormulario() {
    this.mostrarFormulario = !this.mostrarFormulario;
  }

  cargarProductos() {
    this.http.get<any[]>(`${this.apiUrl}?control=consulta`)
      .subscribe(data => this.productos = data);
  }

  insertarProducto() {
    if (!this.nuevoNombre || this.nuevoPrecio <= 0) return;

    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });

    this.http.post(`${this.apiUrl}?control=insertar`, {
      nombre: this.nuevoNombre,
      precio: this.nuevoPrecio,
      stock: this.nuevoStock
    }, { headers })
    .subscribe(() => {
      this.cargarProductos();
      this.nuevoNombre = '';
      this.nuevoPrecio = 0;
      this.nuevoStock = 0;
      this.mostrarFormulario = false;
    });
  }

  editarProducto(producto: any) {
    const nuevoNombre = prompt('Nuevo nombre:', producto.nombre);
    const nuevoPrecio = prompt('Nuevo precio:', producto.precio);
    const nuevoStock = prompt('Nuevo stock:', producto.stock);

    if (nuevoNombre && nuevoPrecio !== null) {
      const headers = new HttpHeaders({ 'Content-Type': 'application/json' });

      this.http.post(`${this.apiUrl}?control=editar`, {
        id: producto.id,
        nombre: nuevoNombre,
        precio: nuevoPrecio,
        stock: nuevoStock
      }, { headers }).subscribe(() => this.cargarProductos());
    }
  }

  eliminarProducto(id: number) {
    if (!confirm('¿Eliminar este producto?')) return;

    this.http.delete(`${this.apiUrl}?control=eliminar&id=${id}`)
      .subscribe(() => this.cargarProductos());
  }
}
