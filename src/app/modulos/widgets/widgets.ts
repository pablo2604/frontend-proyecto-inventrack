import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WidgetsService } from '../../servicios/widgets';

@Component({
  selector: 'app-widgets',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './widgets.html',
  styleUrls: ['./widgets.scss']
})
export class WidgetsComponent implements OnInit {

  widgets: any[] = [];
  widgetActual: any = { id: null, nombre: '', tipo: '' };
  mostrarFormulario = false;
  validar_nombre = true;

  constructor(private widgetsService: WidgetsService) {}

  ngOnInit(): void {
    this.consultar();
  }

  toggleFormulario(): void {
    this.mostrarFormulario = !this.mostrarFormulario;
    if(!this.mostrarFormulario){
      this.resetForm();
    }
  }

  consultar(): void {
    this.widgetsService.consultar().subscribe({
      next: res => this.widgets = Array.isArray(res) ? res : [],
      error: err => console.error('Error al consultar widgets:', err)
    });
  }

  guardar(): void {
    this.validar_nombre = this.widgetActual.nombre.trim() !== '';
    if(!this.validar_nombre) return;

    if(this.widgetActual.id){
      // EDITAR
      this.widgetsService.editar(this.widgetActual).subscribe({
        next: res => {
          alert(res.mensaje);
          this.consultar();
          this.resetForm();
          this.mostrarFormulario = false;
        }
      });
    } else {
      // INSERTAR
      this.widgetsService.insertar(this.widgetActual).subscribe({
        next: res => {
          alert(res.mensaje);
          this.consultar();
          this.resetForm();
          this.mostrarFormulario = false;
        }
      });
    }
  }

  editar(widget: any): void {
    this.widgetActual = { ...widget };
    this.mostrarFormulario = true;
  }

  eliminar(id: number): void {
    if(confirm('¿Eliminar widget?')){
      this.widgetsService.eliminar(id).subscribe({
        next: res => {
          alert(res.mensaje);
          this.consultar();
        }
      });
    }
  }

  resetForm(): void {
    this.widgetActual = { id: null, nombre: '', tipo: '' };
  }
}
