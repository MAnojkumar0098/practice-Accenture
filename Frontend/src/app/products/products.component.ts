import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { ProductService } from '../product-service.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  selector: 'app-product',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductComponent {
  products: any[] = [];
  product: any = {};
  editId: string | null = null;

  constructor(private service: ProductService) {
    this.loadProducts();
  }

  loadProducts() {
    this.service.getProducts().subscribe(data => this.products = data);
  }

  submit() {
    if (this.editId) {
      this.service.updateProduct(this.editId, this.product)
        .subscribe(() => this.reset());
    } else {
      this.service.addProduct(this.product)
        .subscribe(() => this.reset());
    }
  }

  edit(p: any) {
    this.product = { ...p };
    this.editId = p._id;
  }

  delete(id: string) {
    this.service.deleteProduct(id)
      .subscribe(() => this.loadProducts());
  }

  reset() {
    this.product = {};
    this.editId = null;
    this.loadProducts();
  }
}

