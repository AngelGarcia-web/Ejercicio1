import { Component } from '@angular/core';

@Component({
  selector: 'app-body',
  standalone: false,
  templateUrl: './body.component.html',
  styleUrl: './body.component.scss',
})
export class BodyComponent {
  productosRegistrados = "La cantidad de productos registrados actualmente es de: ";
  
  // Two-way binding para el buscador
  terminoBusqueda: string = "";

  productos = [
    { id: 1, nombre: "Laptop Lenovo", categoria: "Computadoras", precio: 6500, stock: 5, activo: "si" },
    { id: 2, nombre: "Mouse Logitech", categoria: "Accesorios", precio: 175, stock: 0, activo: "si" },
    { id: 3, nombre: "Teclado Mecánico", categoria: "Accesorios", precio: 450, stock: 8, activo: "si" },
    { id: 4, nombre: "Monitor Samsung 24", categoria: "Monitores", precio: 1850, stock: 2, activo: "si" },
    { id: 5, nombre: "Webcam Logitech", categoria: "Accesorios", precio: 550, stock: 0, activo: "no" },
  ];
 
  controlVisibilidad = true;
  productoSeleccionado: any = null;
 
  verProductos() {
    this.controlVisibilidad = true;
  }
 
  ocultarProductos() {
    this.controlVisibilidad = false;
  }

  seleccionarProducto(producto: any) {
    this.productoSeleccionado = producto;
  }

  aumentarStock(producto: any) {
    producto.stock++;
  }

  disminuirStock(producto: any) {
    if (producto.stock > 0) {
      producto.stock--;
    }
  }

  get productosFiltrados() {
    if (!this.terminoBusqueda.trim()) {
      return this.productos;
    }
    return this.productos.filter(p => 
      p.nombre.toLowerCase().includes(this.terminoBusqueda.toLowerCase().trim())
    );
  }

  get totalProductos() {
    return this.productos.length;
  }

  get productosDisponibles() {
    return this.productos.filter(p => p.stock > 0).length;
  }

  get productosAgotados() {
    return this.productos.filter(p => p.stock === 0).length;
  }
}