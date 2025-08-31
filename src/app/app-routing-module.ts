import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Principal } from './estructura/principal';
import { DashboardComponent } from './modulos/dashboard/dashboard';
import { VentasComponent } from './modulos/ventas/ventas';
import { ProductosComponent } from './modulos/productos/productos';
import { ClientesComponent } from './modulos/clientes/clientes';
import { CategoriaComponent } from './modulos/categoria/categoria';
import { Stock } from './modulos/stock/stock';
import { ProveedoresComponent } from './modulos/proveedores/proveedores';
import { WidgetsComponent } from './modulos/widgets/widgets';
import { LoginComponent } from './modulos/login/login';
import { AuthGuard } from './guards/auth-guard';

const routes: Routes = [
  // Ruta pública: login
  { path: 'login', component: LoginComponent },

  // Rutas protegidas dentro de Principal
  {
    path: '', component: Principal, canActivate: [AuthGuard],
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'usuarios', loadComponent: () => import('./modulos/usuarios/usuarios').then(m => m.UsuariosComponent) },
      { path: 'ventas', component: VentasComponent },
      { path: 'productos', component: ProductosComponent },
      { path: 'clientes', component: ClientesComponent },
      { path: 'categoria', component: CategoriaComponent },
      { path: 'compras', loadComponent: () => import('./modulos/compras/compras').then(m => m.ComprasComponent) },
      { path: 'stock', component: Stock },
      { path: 'pedidos', loadComponent: () => import('./modulos/pedidos/pedidos').then(m => m.PedidosComponent) },
      { path: 'proveedores', component: ProveedoresComponent },
      { path: 'widgets', component: WidgetsComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },

  // Redirección de cualquier ruta desconocida
  { path: '**', redirectTo: 'login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
