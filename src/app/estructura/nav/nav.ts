import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav class="main-header navbar navbar-expand navbar-white navbar-light">
      <!-- Left navbar links -->
      <ul class="navbar-nav">
        <li class="nav-item">
          <a class="nav-link" data-widget="pushmenu" href="#" role="button"><i class="fas fa-bars"></i></a>
        </li>
      </ul>

      <!-- Right navbar links -->
      <ul class="navbar-nav ml-auto">
        <li class="nav-item">
          <a href="#" class="nav-link" (click)="cerrarSesion()">
            Cerrar Sesión
          </a>
        </li>
      </ul>
    </nav>
  `
})
export class Nav {
  constructor(private router: Router) {}

  cerrarSesion() {
    // Eliminar datos de sesión
    localStorage.removeItem('usuario');
    localStorage.removeItem('token');

    // Redirigir al login
    this.router.navigate(['/login']);
  }
}
