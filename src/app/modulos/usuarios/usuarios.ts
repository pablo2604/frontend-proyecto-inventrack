import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UsuariosService } from '../../servicios/usuarios';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './usuarios.html'
})
export class UsuariosComponent implements OnInit {
  usuarios: any[] = [];
  usuario: any = { id: null, nombre: '', correo: '', rol: 'vendedor' };

  constructor(private usuariosService: UsuariosService) {}

  ngOnInit(): void {
    this.consultar();
  }

  consultar() {
    this.usuariosService.consultar().subscribe({
      next: (res: any) => {
        // Convertimos el id a número y aseguramos que sea un array
        this.usuarios = Array.isArray(res) ? res.map(u => ({ ...u, id: Number(u.id) })) : [];
      },
      error: (err: any) => console.error('Error consulta usuarios:', err)
    });
  }

  guardar() {
    if (this.usuario.id) {
      this.usuariosService.editar(this.usuario).subscribe({
        next: (res: any) => {
          alert(res.mensaje);
          this.consultar();
          this.resetForm();
        }
      });
    } else {
      this.usuariosService.insertar(this.usuario).subscribe({
        next: (res: any) => {
          alert(res.mensaje);
          this.consultar();
          this.resetForm();
        }
      });
    }
  }

  editar(u: any) {
    this.usuario = { ...u };
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar usuario?')) {
      this.usuariosService.eliminar(id).subscribe({
        next: (res: any) => {
          alert(res.mensaje);
          this.consultar();
        }
      });
    }
  }

  resetForm() {
    this.usuario = { id: null, nombre: '', correo: '', rol: 'vendedor' };
  }
}
