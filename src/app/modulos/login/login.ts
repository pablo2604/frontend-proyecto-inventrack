import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, HttpClientModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class LoginComponent {
  loginData = { correo: '', password: '' };
  mensajeError = '';

  constructor(private http: HttpClient, private router: Router) {}

  onLogin() {
    this.http.post<any>('http://localhost/inventrack/backend/controlador/login.php', this.loginData)
      .subscribe({
        next: (res) => {
          if (res.success) {
            localStorage.setItem('usuario', JSON.stringify(res.usuario));
            localStorage.setItem('token', res.token);
            this.router.navigate(['/dashboard']);
          } else {
            this.mensajeError = res.mensaje;
          }
        },
        error: () => {
          this.mensajeError = 'Error al conectar con el servidor';
        }
      });
  }
}
