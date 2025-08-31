import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StockService } from '../../servicios/stock-historico';

@Component({
  selector: 'app-stock',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './stock.html',
  styleUrls: ['./stock.scss']
})
export class Stock implements OnInit {
  movimientos: any[] = [];
  movimiento: any = { id_stock: null, id_producto: '', cantidad_anterior: 0, cantidad_nueva: 0, tipo_movimiento: 'Entrada' };
  filtroProducto: string = '';

  constructor(private stockService: StockService) {}

  ngOnInit(): void {
    this.consultar();
  }

  consultar() {
    this.stockService.consultar().subscribe({
      next: (res: any) => this.movimientos = Array.isArray(res) ? res : [],
      error: (err: any) => console.error('❌ Error en consulta:', err)
    });
  }

  guardar() {
    const movimientoData = { 
      ...this.movimiento, 
      fecha: new Date().toISOString().slice(0,19).replace('T',' ') 
    };

    if (this.movimiento.id_stock) {
      // EDITAR
      this.stockService.editar(movimientoData).subscribe({
        next: (res: any) => {
          alert(res.mensaje);
          this.consultar();
          this.resetForm();
        }
      });
    } else {
      // INSERTAR
      this.stockService.insertar(movimientoData).subscribe({
        next: (res: any) => {
          alert(res.mensaje);
          this.consultar();
          this.resetForm();
        }
      });
    }
  }

  editar(m: any) {
    this.movimiento = { ...m };
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar movimiento?')) {
      this.stockService.eliminar(id).subscribe({
        next: (res: any) => {
          alert(res.mensaje);
          this.consultar();
        }
      });
    }
  }

  resetForm() {
    this.movimiento = { id_stock: null, id_producto: '', cantidad_anterior: 0, cantidad_nueva: 0, tipo_movimiento: 'Entrada' };
  }

  filtrar() {
    if (this.filtroProducto.trim() === '') {
      this.consultar();
    } else {
      this.stockService.filtrar(this.filtroProducto).subscribe({
        next: (res: any) => this.movimientos = Array.isArray(res) ? res : []
      });
    }
  }
}
