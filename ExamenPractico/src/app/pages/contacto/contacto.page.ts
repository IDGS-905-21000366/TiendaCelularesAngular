import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contacto.page.html'
})
export class ContactoComponent {

  nombre = signal<string>('');
  correo = signal<string>('');
  mensaje = signal<string>('');
  enviado = signal<boolean>(false);

  enviarFormulario() {
    if (this.nombre() && this.correo() && this.mensaje()) {
      console.log('Datos enviados:', {
        nombre: this.nombre(),
        correo: this.correo(),
        mensaje: this.mensaje()
      });
      this.enviado.set(true);
    }
  }
}
