import { Component } from '@angular/core';
import { TableModule } from 'primeng/table';
import { Product } from '../../interface/product.model';
import { CurrencyData, ProductTableService } from './product-table.service';
import { Button } from "primeng/button";
import { Select } from "primeng/select";
import { FormsModule } from '@angular/forms';
import { Router, Routes } from '@angular/router';

@Component({
  selector: 'app-product-table',
  imports: [TableModule, Button, Select, FormsModule],
  templateUrl: './product-table.component.html',
  styleUrl: './product-table.component.css',
  standalone:true

})
export class ProductTableComponent {
    products: any[] = [];

    cols!: any[];
    currencies = ['USD', 'EUR', 'GBP', 'INR', 'JPY', 'AUD', 'CAD', 'SGD'];
    selectedBase = 'USD';
    currencyData: CurrencyData | null = null;
    ratesLoading = false;


    constructor(private productService:ProductTableService, private router:Router){}

    
    ngOnInit() {
    //     this.productService.getProductsMini().then((data) => {
    //         this.products = data;
    //     });
        this.cols = [
            { field: '_id', header: 'Code' },
            { field: 'name', header: 'Name' },
            { field: 'price', header: 'Price' },
            { field: 'description', header: 'Description' },
        ];

        this.productService.getProducts().subscribe({
          next:(data:any)=>{
            this.products=data
          },
          error:(err)=>console.error("Error Fetching",err)
        })

    }
    fetchRates(): void {
      this.ratesLoading = true;
      this.productService.getRates(this.selectedBase).subscribe({
        next: (data) => {
          this.currencyData = data;
          this.ratesLoading = false;
        },
        error: () => this.ratesLoading = false
      });
    }

    getRateEntries(): { currency: string; rate: number }[] {
      if (!this.currencyData) return [];
      return Object.entries(this.currencyData.rates)
        .filter(([key]) => key !== this.currencyData!.base)
        .map(([currency, rate]) => ({ currency, rate }));
    }

    onCreate(){
      return this.router.navigate(['/product-form'])
      
    }
    onEdit(product: any): void {
      this.router.navigate(['/product-form', product._id]);
    }

  onDelete(id: string) {
    if (confirm('Are you sure you want to delete this product?')) {
      this.productService.deleteProduct(id).subscribe({
        next: () => {
          this.products = this.products.filter(p => p._id !== id);
        },
        error: (err) => {
          console.error('Delete failed', err);
        }
      });
    }
  }
}
