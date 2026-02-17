import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {

  @Output() addProduct = new EventEmitter<any>();

  searchText = '';
  selectedCategory = 'All';

  products = [
    {
      name: 'M4A1 Carbine',
      category: 'Rifle',
      price: 1250,
      available: true,
      image: 'https://media.istockphoto.com/id/162838005/photo/assault-rifle.jpg?s=2048x2048&w=is&k=20&c=9r0gz3i_31nsOXQ0CPuH90TrrpNo-PkfOafCr2Hu_mw='
    },
    {
      name: 'AK-47 Classic',
      category: 'Rifle',
      price: 1050,
      available: true,
      image: 'https://images.unsplash.com/photo-1598192318535-67e4ae3fe0e4?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    },
    {
      name: 'Sniper AWM',
      category: 'Sniper',
      price: 2800,
      available: false,
      image: 'https://media.istockphoto.com/id/498804416/photo/sniper-rifle-chezet-cz-750.webp?a=1&b=1&s=612x612&w=0&k=20&c=ivgbvc612W33HfKcchKEnr-43jLa-qP3tIVXR8i1_mg='
    }
  ];

  get filteredProducts() {
    return this.products.filter(p =>
      (this.selectedCategory === 'All' || p.category === this.selectedCategory) &&
      p.name.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  addToCart(product: any) {
    if (product.available) {
      this.addProduct.emit(product);
      alert(product.name + ' added to cart!');
    }
  }

}
