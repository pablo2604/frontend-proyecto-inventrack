import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CategoriaService } from '../../servicios/categoria';

@Component({
  selector: 'app-categoria',
  templateUrl: './categoria.html',
  styleUrls: ['./categoria.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class CategoriaComponent implements OnInit {

  categorias: any[] = [];
  nuevaCategoria: any = { nombre: '', descripcion: '', estado: 'Activo' };
  mostrarFormulario = false;
  validar_nombre = true;
  categoriaEditar: any = null; // controla si es edición

  constructor(private categoriaService: CategoriaService) { }

  ngOnInit(): void {
    this.consultar();
  }

  toggleFormulario(): void {
    this.mostrarFormulario = !this.mostrarFormulario;
    this.categoriaEditar = null;
    this.nuevaCategoria = { nombre: '', descripcion: '', estado: 'Activo' };
  }

  consultar(): void {
    this.categoriaService.consultar().subscribe({
      next: (res: any[]) => this.categorias = res,
      error: (err) => console.error(err)
    });
  }

  insertar(): void {
    this.validar_nombre = this.nuevaCategoria.nombre.trim() !== '';
    if (!this.validar_nombre) return;

    this.categoriaService.insertar(this.nuevaCategoria).subscribe({
      next: () => {
        this.consultar();
        this.nuevaCategoria = { nombre: '', descripcion: '', estado: 'Activo' };
        this.mostrarFormulario = false;
      },
      error: (err) => console.error(err)
    });
  }

  editar(item: any): void {
    this.categoriaEditar = { ...item };
    this.nuevaCategoria = { ...item };
    this.mostrarFormulario = true;
  }

  guardarEdicion(): void {
    if (!this.nuevaCategoria.nombre.trim()) return;

    this.categoriaService.editar(this.nuevaCategoria.id_categoria, this.nuevaCategoria).subscribe({
      next: () => {
        this.consultar();
        this.nuevaCategoria = { nombre: '', descripcion: '', estado: 'Activo' };
        this.categoriaEditar = null;
        this.mostrarFormulario = false;
      },
      error: (err) => console.error(err)
    });
  }

  eliminar(item: any): void {
    if (!item.id_categoria) return;
    if (!confirm(`¿Deseas eliminar la categoría "${item.nombre}"?`)) return;

    this.categoriaService.eliminar(item.id_categoria).subscribe({
      next: () => this.consultar(),
      error: (err) => console.error(err)
    });
  }
}
