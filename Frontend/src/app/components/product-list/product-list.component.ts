import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  errorMessage: string = '';

  constructor(private productService: ProductService, private router: Router) {}

  ngOnInit(): void { this.loadProducts(); }

  loadProducts(): void {
    this.productService.getAll().subscribe({
      next: (data) => { this.products = data; },
      error: (err) => { this.errorMessage = 'Failed to load products!'; console.error(err); }
    });
  }

  deleteProduct(id: number): void {
    if (confirm('Are you sure you want to delete?')) {
      this.productService.delete(id).subscribe({
        next: () => { this.loadProducts(); },
        error: (err) => { this.errorMessage = 'Failed to delete!'; console.error(err); }
      });
    }
  }

  editProduct(id: number): void { this.router.navigate(['/products/edit', id]); }
}
