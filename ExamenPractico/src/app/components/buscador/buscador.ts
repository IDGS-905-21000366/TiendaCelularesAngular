import { Component, Output, EventEmitter, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-buscador',
  standalone: true,
  imports: [CommonModule],
  templateUrl: `./buscador.html`
})
export class Buscador {
  @Output() cambioBusqueda = new EventEmitter<string>();

  alEscribir(event: Event): void {
    const elemento = event.target as HTMLInputElement;
    this.cambioBusqueda.emit(elemento.value);
  }
}
