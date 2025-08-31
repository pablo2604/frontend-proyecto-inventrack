import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';

// Componentes no standalone
import { Principal } from './estructura/principal';
import { Aside } from './estructura/aside/aside';
import { Footer } from './estructura/footer/footer';
import { Content } from './estructura/content/content';

// Componentes standalone
import { Nav } from './estructura/nav/nav';
import { LoginComponent } from './modulos/login/login';
import { CategoriaComponent } from './modulos/categoria/categoria';

@NgModule({
  declarations: [
    App,
    Principal,
    Aside,
    Footer,
    Content
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,          // necesario para ngModel
    AppRoutingModule,
    Nav,
    LoginComponent,
    CategoriaComponent
    // NO ponemos ComprasComponent aquí porque es standalone
  ],
  bootstrap: [App]
})
export class AppModule { }
