import { Component, signal, input } from '@angular/core';
import { IProduct } from '../product.model';
import { CurrencyPipe, NgClass } from '@angular/common';
import { CartService } from '../cart.service';

@Component({
  selector: 'bot-product-details',
  imports: [CurrencyPipe, NgClass],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css',
})

export class ProductDetailsComponent {
  //product: IProduct;  
  product = input.required<IProduct>();
  age = signal(0);
  availableInventory = signal(3);

  constructor(private cartService: CartService) {

  }
  /*
  constructor() {
    this.product = {
      id: 2,
      description: 'A friendly robot head with dfd kdf skdflsk dkfs.',
      name: 'Fruendly Bot',
      imageName: 'head-friendly.png',
      category: 'Heads',
      price: 945.0,
      discount: 0.2
    } 
  } */

  getImageUrl(product: IProduct) {
    return '/images/robot-parts/' + product.imageName;
  }

  addToCart(event: MouseEvent) {
    //setTimeout(() => this.availableInventory.set(2), 3000); 
    setTimeout(() => this.availableInventory.update((p) => p - 1), 300); 
    //product.name += ' (Added to cart)';
    //console.log(event);
    this.cartService.addToCart(this.product());
  }

  changeAge() {
    //this.age += 5;
    setTimeout( () => this.age.update((a) => a + 1), 2000);
  }

  getPriceCssClass() {
    return {strikethrough: this.product().discount > 0};
  }
}
