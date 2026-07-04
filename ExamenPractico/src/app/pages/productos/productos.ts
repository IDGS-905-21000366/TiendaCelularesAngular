import { Component, OnInit } from '@angular/core';
import { CommonModule, NgFor, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../services/producto';
import { Celular, Categoria } from '../../models/celular';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, FormsModule, NgFor, DecimalPipe],
  templateUrl: './productos.html',
  styleUrl: './productos.css'
})
export class Productos implements OnInit {
  categorias: Categoria[] = [];
  celulares: Celular[] = [];
  celularesFiltrados: Celular[] = [];
  terminoBusqueda: string = '';
  categoriaSeleccionada: number | null = null;

  constructor(private productoService: ProductoService) {}

  ngOnInit(): void {
  this.productoService.getCategorias().subscribe(cats => {
    this.categorias = cats;
  });

  this.productoService.getCelulares().subscribe(cels => {
    this.celulares = cels;
    this.celularesFiltrados = cels;
  });
}

  filtrarProductos(): void {
    this.celularesFiltrados = this.celulares.filter(celular => {
      // Busca tu método de filtrado dentro de este archivo y corrígelo para que use Mayúsculas:
      const coincideTexto = celular.Nombre.toLowerCase().includes(this.terminoBusqueda.toLowerCase());
      const coincideCategoria = !this.categoriaSeleccionada || celular.CategoriaId === this.categoriaSeleccionada;
      return coincideTexto && coincideCategoria;
    });
  }

  seleccionarCategoria(id: number | null): void {
    this.categoriaSeleccionada = id;
    this.filtrarProductos();
  }
}
