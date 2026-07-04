export interface Celular {
  Id: number;
  Nombre: string;
  Descripcion: string;
  Precio: number;
  Imagen: string;
  CategoriaId: number;
  Categoria?: Categoria;
}

export interface Categoria {
  Id: number;
  Nombre: string;
}
