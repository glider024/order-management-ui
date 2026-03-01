import { Component, signal, OnInit } from '@angular/core';
import { ProductTableService } from '../product-table/product-table.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { FloatLabelModule } from 'primeng/floatlabel';
import { InputTextModule } from 'primeng/inputtext';
import { Button } from 'primeng/button';
import { Product } from '../../interface/product.model';

@Component({
  selector: 'app-product-form',
  imports: [FloatLabelModule, InputTextModule, FormsModule, Button],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.css'
})
export class ProductFormComponent implements OnInit {
  productForm = signal<Product>({ name: '', price: 0, description: '' });
  productName = signal('');
  productPrice = signal(0);
  productDescription = signal('');
  productId: string | null = null;
  isEditMode = false;

  constructor(
    private productService: ProductTableService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.productId = this.route.snapshot.paramMap.get('id');
    if (this.productId) {
      this.isEditMode = true;
      this.productService.getProductById(this.productId).subscribe({
        next: (data: any) => {
          this.productName.set(data.name);
          this.productPrice.set(data.price);
          this.productDescription.set(data.description);
        },
        error: (err) => console.error('Error fetching product', err)
      });
    }
  }

  onSubmit(): void {
    this.productForm.set({
      name: this.productName(),
      price: this.productPrice(),
      description: this.productDescription()
    });

    if (this.isEditMode && this.productId) {
      this.productService.updateProduct(this.productId, this.productForm()).subscribe({
        next: () => this.router.navigate(['/product-table']),
        error: (err) => console.error('Error updating product:', err)
      });
    } else {
      this.productService.createProducts(this.productForm()).subscribe({
        next: () => this.router.navigate(['/product-table']),
        error: (err) => console.error('Error creating product:', err)
      });
    }
  }
}