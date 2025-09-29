import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Producto } from '../../models/producto';
import { ProductoService } from '../../services/producto.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-crear-producto',
  templateUrl: './crear-producto.component.html',
  styleUrls: ['./crear-producto.component.css'],
})
export class CrearProductoComponent implements OnInit {
  productoForm: FormGroup;
  id: string | null;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private productoService: ProductoService,
    private toastr: ToastrService,
    private aRouter: ActivatedRoute,
  ) {
    this.productoForm = this.fb.group({
      nombre: ['', Validators.required],
      categoria: ['', Validators.required],
      ubicacion: ['', Validators.required],
      precio: ['', [Validators.required, Validators.min(0.01)]],
    });
    this.id = this.aRouter.snapshot.paramMap.get('id');
  }

  ngOnInit(): void {
    this.verificarEdicion();
  }

  verificarEdicion() {
    if (this.id) {
      this.productoService.obtenerProducto(this.id).subscribe((producto) => {
        this.productoForm.patchValue({
          nombre: producto.nombre,
          categoria: producto.categoria,
          ubicacion: producto.ubicacion,
          precio: producto.precio,
        });
      });
    }
  }

  guardarProducto() {
    const PRODUCTO: Producto = {
      nombre: this.productoForm.get('nombre')?.value,
      categoria: this.productoForm.get('categoria')?.value,
      ubicacion: this.productoForm.get('ubicacion')?.value,
      precio: this.productoForm.get('precio')?.value,
    };

    if (this.id) {
      // Actualizar
      this.productoService
        .actualizarProducto(this.id, PRODUCTO)
        .subscribe(() => {
          this.toastr.success('Producto actualizado correctamente', 'Éxito');
          this.router.navigate(['/']);
        });
    } else {
      // Crear
      this.productoService.crearProducto(PRODUCTO).subscribe(() => {
        this.toastr.success('Producto creado correctamente', 'Éxito');
        this.router.navigate(['/']);
      });
    }
  }
}
