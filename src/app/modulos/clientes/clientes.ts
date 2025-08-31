import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ClientesService } from '../../servicios/clientes';

@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './clientes.html',
  styleUrls: ['./clientes.scss']
})
export class ClientesComponent implements OnInit {
  clientes: any[] = [];
  clienteForm: any = { id_cliente: null, nombre: '', email: '', telefono: '', direccion: '' };

  constructor(private clientesService: ClientesService) {}

  ngOnInit(): void {
    this.consultar();
  }

  // Consultar todos los clientes
  consultar() {
    this.clientesService.consultar().subscribe({
      next: (res: any) => this.clientes = Array.isArray(res) ? res : [],
      error: (err: any) => console.error('❌ Error al traer clientes:', err)
    });
  }

  // Guardar cliente (insertar o editar)
  guardar() {
    if (this.clienteForm.id_cliente) {
      // Editar
      this.clientesService.editar(this.clienteForm).subscribe({
        next: (res: any) => {
          alert(res.mensaje);
          this.consultar();
          this.resetForm();
        }
      });
    } else {
      // Insertar
      this.clientesService.insertar(this.clienteForm).subscribe({
        next: (res: any) => {
          alert(res.mensaje);
          this.consultar();
          this.resetForm();
        }
      });
    }
  }

  // Editar cliente: cargar datos al formulario
  editar(cliente: any) {
    this.clienteForm = { ...cliente };
  }

  // Eliminar cliente
  eliminar(id: number) {
    if (confirm('¿Eliminar cliente?')) {
      this.clientesService.eliminar(id).subscribe({
        next: (res: any) => {
          alert(res.mensaje);
          this.consultar();
        }
      });
    }
  }

  // Reset formulario
  resetForm() {
    this.clienteForm = { id_cliente: null, nombre: '', email: '', telefono: '', direccion: '' };
  }
}
