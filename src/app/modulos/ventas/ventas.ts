import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { VentasService } from '../../servicios/ventas';

@Component({
  selector: 'app-ventas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ventas.html',
  styleUrls: ['./ventas.scss']
})
export class VentasComponent implements OnInit {
  ventas: any[] = [];
  venta: any = { id: null, producto_id: 0, usuario_id: 0, fecha: '', cantidad: 0, total: 0 };

  constructor(private ventasService: VentasService) {}

  ngOnInit(): void {
    this.consultar();
  }

  consultar() {
    this.ventasService.consultar().subscribe({
      next: (res: any) => {
        console.log('✅ Ventas:', res);
        this.ventas = Array.isArray(res) ? res : [];
      },
      error: (err: any) => console.error('❌ Error en consulta:', err)
    });
  }

  guardar() {
    if (this.venta.id) {
      this.ventasService.editar(this.venta).subscribe({
        next: (res: any) => {
          alert(res.mensaje);
          this.consultar();
          this.resetForm();
        },
        error: (err: any) => console.error('❌ Error al editar:', err)
      });
    } else {
      this.ventasService.insertar(this.venta).subscribe({
        next: (res: any) => {
          alert(res.mensaje);
          this.consultar();
          this.resetForm();
        },
        error: (err: any) => console.error('❌ Error al insertar:', err)
      });
    }
  }

  editar(v: any) {
    this.venta = { ...v };
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar venta?')) {
      this.ventasService.eliminar(id).subscribe({
        next: (res: any) => {
          alert(res.mensaje);
          this.consultar();
        },
        error: (err: any) => console.error('❌ Error al eliminar:', err)
      });
    }
  }

  resetForm() {
    this.venta = { id: null, producto_id: 0, usuario_id: 0, fecha: '', cantidad: 0, total: 0 };
  }
}
