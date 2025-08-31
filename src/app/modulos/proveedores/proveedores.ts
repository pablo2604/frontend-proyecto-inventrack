import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProveedoresService } from '../../servicios/proveedores';

@Component({
  selector: 'app-proveedores',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './provedores.html',
  styleUrls: ['./provedores.scss']
})
export class ProveedoresComponent implements OnInit {
  proveedores: any[] = [];
  proveedor: any = { id: null, nombre: '', contactos: '', direccion: '' };
  filtroNombre: string = '';

  constructor(private proveedoresService: ProveedoresService) {}

  ngOnInit(): void {
    this.consultar();
  }

  consultar() {
    this.proveedoresService.consultar().subscribe({
      next: (res: any) => {
        // Mapeo para usar 'direccion' sin acento
        this.proveedores = Array.isArray(res) ? res.map(p => ({
          ...p,
          direccion: p.dirección
        })) : [];
      },
      error: (err: any) => console.error('❌ Error en consulta:', err)
    });
  }

  guardar() {
    const payload = { ...this.proveedor, 'dirección': this.proveedor.direccion };

    if (this.proveedor.id) {
      this.proveedoresService.editar(payload).subscribe({
        next: (res: any) => {
          alert(res.mensaje);
          this.consultar();
          this.resetForm();
        }
      });
    } else {
      this.proveedoresService.insertar(payload).subscribe({
        next: (res: any) => {
          alert(res.mensaje);
          this.consultar();
          this.resetForm();
        }
      });
    }
  }

  editar(p: any) {
    this.proveedor = { ...p };
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar proveedor?')) {
      this.proveedoresService.eliminar(id).subscribe({
        next: (res: any) => {
          alert(res.mensaje);
          this.consultar();
        }
      });
    }
  }

  resetForm() {
    this.proveedor = { id: null, nombre: '', contactos: '', direccion: '' };
  }

  filtrar() {
    if (this.filtroNombre.trim() === '') {
      this.consultar();
    } else {
      this.proveedoresService.filtrar(this.filtroNombre).subscribe({
        next: (res: any) => {
          this.proveedores = Array.isArray(res) ? res.map(p => ({
            ...p,
            direccion: p.dirección
          })) : [];
        }
      });
    }
  }
}
