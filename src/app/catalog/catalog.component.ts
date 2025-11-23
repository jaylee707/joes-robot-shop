import { Component, Signal } from '@angular/core';
import { ProductDetailsComponent } from "../product-details/product-details.component";
import { ProductsService } from '../products.service';
import { IProduct } from '../product.model';
//import allProducts from '../products.json';

@Component({
  selector: 'bot-catalog',
  imports: [ProductDetailsComponent],
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.css',
})

export class CatalogComponent {
  //products = allProducts;
  //products: IProduct[] = [];
  products!: Signal<IProduct[]>;

  constructor(private productsService: ProductsService) {

  }

  ngOnInit() {
    this.products = this.productsService.getProducts();
  }
}
