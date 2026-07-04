import { Routes } from '@angular/router';
import { ListadoProductosComponent } from './components/listado-productos/listado-productos';
import { ContactoComponent } from './pages/contacto/contacto.page';

export const routes: Routes = [
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },
  { path: 'inicio', component: ListadoProductosComponent, data: { esInicio: true } },
  { path: 'productos', component: ListadoProductosComponent },

  // 🌟 REGISTRAMOS LA RUTA DE CONTACTO
  { path: 'contacto', component: ContactoComponent },

  { path: '**', redirectTo: 'inicio' }
];
