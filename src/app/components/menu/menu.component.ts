import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Product, ProductService } from '../../services/product.service';
import { HoverAnimationDirective } from '../../directives/hover-animation.directive';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, FormsModule, HoverAnimationDirective],
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent {
  products: Product[];
  filteredProducts: Product[];
  categories: string[] = ['All'];
  selectedCategory: string = 'All';
  isDarkMode: boolean = false;

  private productService = inject(ProductService);
  private router = inject(Router);

  constructor() {
    this.products = this.productService.getProducts();
    this.filteredProducts = this.products;
    this.updateCategories();
  }

  updateCategories(): void {
    const uniqueCategories = [...new Set(this.products.map(product => product.category).filter(category => category))];
    this.categories = ['All', ...uniqueCategories];
  }

  filterByCategory(): void {
    if (this.selectedCategory === 'All') {
      this.filteredProducts = this.products;
    } else {
      this.filteredProducts = this.products.filter(product => product.category === this.selectedCategory);
    }
  }

  addToCart(product: Product): void {
    this.productService.addToCart(product);
    alert(`${product.name} added to cart!`);
  }

  rateProduct(product: Product, rating: number): void {
    product.rating = rating;
    // In a real application, you would send this rating to a backend service
    alert(`You rated ${product.name} ${rating} stars.`);
  }

  navigateToCart(): void {
    this.router.navigate(['/cart']);
  }

  toggleDarkMode(): void {
    this.isDarkMode = !this.isDarkMode;
    document.body.classList.toggle('dark-mode');
  }
}
