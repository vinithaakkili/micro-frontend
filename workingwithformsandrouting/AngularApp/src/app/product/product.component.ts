import { Component } from '@angular/core';
import { Product } from '../product';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html'
})
export class ProductComponent {

  // REQUIRED variables
  prodList: Product[] = [];
  model: Product = new Product();

  // Add Product
  addProduct() {
    // push copy (important)
    this.prodList.push({ ...this.model });

    // reset form
    this.model = new Product();
  }

  // Delete Product (on row click)
  deleteProduct(index: number) {
    this.prodList.splice(index, 1);
  }
}