import { Injectable } from '@angular/core';
import { Product } from '../../interface/product.model';
import { HttpClient, HttpClientModule, HttpHeaders } from '@angular/common/http';
import { environment } from '../../environment/environment';
import { Observable } from 'rxjs';

export interface CurrencyData {
  base: string;
  date: string;
  rates: { [key: string]: number };
}

@Injectable({
  providedIn: 'root'
})
export class ProductTableService {


  constructor(private http: HttpClient) { }

  httpHeaders = new HttpHeaders({'Content-Type': 'application/json'});


  createProducts(data:any){
    return this.http.post(`${environment.apiBaseUrl}/product/create-products`, data);
  }

  getProducts(){
    return this.http.get(`${environment.apiBaseUrl}/product/get-products`)
  }

  getRates(base: string): Observable<CurrencyData> {
    return this.http.get<CurrencyData>(`${environment.apiBaseUrl}/currency?base=${base}`);
  }

  deleteProduct(id: string) {
    return this.http.delete(`${environment.apiBaseUrl}/product/delete-product/${id}`);
  }

  getProductById(id: string): Observable<any> {
    return this.http.get(`${environment.apiBaseUrl}/product/get-product/${id}`);
  }

  updateProduct(id: string, product: any): Observable<any> {
    return this.http.put(`${environment.apiBaseUrl}/product/update-product/${id}`, product);
  }
}
