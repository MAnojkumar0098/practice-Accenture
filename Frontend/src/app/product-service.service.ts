import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';


@Injectable({ providedIn: 'root' })
export class ProductService {
  private api = 'http://localhost:5000/api/products';

  constructor(private http: HttpClient) {}

  getProducts() {
    return this.http.get<any[]>(this.api);
  }

  addProduct(product: any) {
    return this.http.post(this.api, product);
  }

  updateProduct(id: string, product: any) {
    return this.http.put(`${this.api}/${id}`, product);
  }

  deleteProduct(id: string) {
    return this.http.delete(`${this.api}/${id}`);
  }
}
