import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.css'
})
export class ProductFormComponent implements OnInit {
  productForm: FormGroup;
  isEditMode: boolean = false;
  productId: number = 0;
  errorMessage: string = '';
  successMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      category: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(0)]],
      quantity: [0, [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    this.productId = this.route.snapshot.params['id'];
    if (this.productId) {
      this.isEditMode = true;
      this.loadProduct();
    }
  }

  loadProduct(): void {
    this.productService.getById(this.productId).subscribe({
      next: (product) => {
        this.productForm.patchValue({
          name: product.name,
          category: product.category,
          price: product.price,
          quantity: product.quantity
        });
      },
      error: () => { this.errorMessage = 'Failed to load product!'; }
    });
  }

  onSubmit(): void {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }
    const productData = this.productForm.value;
    if (this.isEditMode) {
      this.productService.update(this.productId, productData).subscribe({
        next: () => {
          this.successMessage = 'Product updated successfully!';
          setTimeout(() => this.router.navigate(['/products']), 1500);
        },
        error: () => { this.errorMessage = 'Failed to update product!'; }
      });
    } else {
      this.productService.create(productData).subscribe({
        next: () => {
          this.successMessage = 'Product added successfully!';
          setTimeout(() => this.router.navigate(['/products']), 1500);
        },
        error: () => { this.errorMessage = 'Failed to add product!'; }
      });
    }
  }

  cancel(): void { this.router.navigate(['/products']); }
}
