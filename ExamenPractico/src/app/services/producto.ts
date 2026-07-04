import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Celular, Categoria } from '../models/celular';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private apiUrl = `${environment.apiUrl}/productos`;
  private catUrl = `${environment.apiUrl}/categorias`;

  constructor(private http: HttpClient) { }

  getCelulares(): Observable<Celular[]> {
    return this.http.get<Celular[]>(this.apiUrl);
  }

  // SOLUCIÓN AL ERROR: Añadir este método que faltaba
  getCategorias(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>(this.catUrl);
  }
}
