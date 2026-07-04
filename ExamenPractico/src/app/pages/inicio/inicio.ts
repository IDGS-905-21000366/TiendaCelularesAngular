import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductoService } from '../../services/producto';
import { Celular } from '../../models/celular';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css'
})
export class Inicio implements OnInit {
  productosDestacados: Celular[] = [];

  constructor(private productoService: ProductoService) {}

  ngOnInit(): void {
  this.productoService.getCelulares().subscribe(celulares => {
    this.productosDestacados = celulares.slice(0, 3);
  });
}
}
