import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd, RouterLink } from '@angular/router';
import { filter } from 'rxjs/operators';
import { FormsModule } from '@angular/forms';
import { Product, ProductService } from '../../services/product.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  currentRoute: string = '';
  showAddForm: boolean = false;
  newProduct: Partial<Product> = {
    name: '',
    price: 0,
    imageUrl: '',
    category: 'General',
    rating: 0,
    quantity: 0
  };
  imagePreview: string = '';

  constructor(private router: Router, private productService: ProductService) {}

  ngOnInit(): void {
    this.currentRoute = this.router.url;
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.currentRoute = event.url;
    });
  }

  toggleAddForm(): void {
    this.showAddForm = !this.showAddForm;
    if (!this.showAddForm) {
      this.resetForm();
    }
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        this.newProduct.imageUrl = e.target?.result as string;
        this.imagePreview = e.target?.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  addNewProduct(): void {
    if (this.newProduct.name && this.newProduct.price && this.newProduct.imageUrl) {
      const product: Product = {
        id: Date.now(),
        name: this.newProduct.name,
        price: this.newProduct.price,
        imageUrl: this.newProduct.imageUrl,
        category: this.newProduct.category || 'General',
        rating: this.newProduct.rating || 0,
        quantity: this.newProduct.quantity || 0
      };

      this.productService.addProduct(product);
      this.resetForm();
      this.showAddForm = false;
    }
  }

  private resetForm(): void {
    this.newProduct = {
      name: '',
      price: 0,
      imageUrl: '',
      category: 'General',
      rating: 0,
      quantity: 0
    };
    this.imagePreview = '';
  }
}
