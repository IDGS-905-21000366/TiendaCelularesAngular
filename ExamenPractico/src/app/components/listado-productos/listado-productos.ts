import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductoService } from '../../services/producto';
import { Celular, Categoria } from '../../models/celular';
import { ActivatedRoute } from '@angular/router';
import { Buscador } from '../buscador/buscador';

@Component({
  selector: 'app-listado-productos',
  standalone: true,
  imports: [CommonModule, Buscador],
  templateUrl: './listado-productos.html'
})
export class ListadoProductosComponent implements OnInit {
  listaCelulares = signal<Celular[]>([]);
  celularesFiltrados = signal<Celular[]>([]);
  categorias = signal<Categoria[]>([]);
  isResultLoaded = signal<boolean>(false);
  categoriaSeleccionada: number | null = null;
  esPaginaInicio: boolean = false;
  textoBusqueda = signal<string>('');

  constructor(
    private _productoService: ProductoService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.esPaginaInicio = this.route.snapshot.data['esInicio'] === true;
    this.obtenerCategorias();
    this.obtenerCelulares();
  }

  manejarBusqueda(texto: string): void {
    this.textoBusqueda.set(texto);
    this.aplicarFiltros();
  }

  obtenerCategorias() {
    this._productoService.getCategorias().subscribe({
      next: (catData) => this.categorias.set(catData),
      error: (e) => console.error(e)
    });
  }

  obtenerCelulares() {
    this._productoService.getCelulares().subscribe({
      next: (data: Celular[]) => {
        this.listaCelulares.set(data);
        this.aplicarFiltros();
        this.isResultLoaded.set(true);
      },
      error: (e) => console.error("Error al conectar con la API: ", e)
    });
  }

  aplicarFiltros(): void {
    let resultado = this.listaCelulares();

    if (this.esPaginaInicio) {
      resultado = resultado.slice(0, 3);
    }

    if (this.categoriaSeleccionada !== null) {
      resultado = resultado.filter(cel => cel.CategoriaId === this.categoriaSeleccionada);
    }

    const busqueda = this.textoBusqueda().toLowerCase().trim();
    if (busqueda !== '') {
      resultado = resultado.filter(cel =>
        cel.Nombre.toLowerCase().includes(busqueda) ||
        cel.Descripcion.toLowerCase().includes(busqueda)
      );
    }

    this.celularesFiltrados.set(resultado);
  }

  filtrarPorCategoria(id: number | null): void {
    this.categoriaSeleccionada = id;
    this.aplicarFiltros();
  }
}
