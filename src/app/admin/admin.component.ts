import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductService, Product } from '../services/product.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit {
  products: Product[] = [];
  showAddForm: boolean = false;
  showEditForm: boolean = false;
  newProduct: Partial<Product> = {
    name: '',
    price: 0,
    imageUrl: '',
    category: 'General',
    rating: 0,
    quantity: 0
  };
  editingProduct: Product | null = null;
  currentProduct: Partial<Product> = {};
  selectedFile: File | null = null;
  imagePreview: string = '';
  isDarkMode: boolean = false;

  constructor(private productService: ProductService, private router: Router) {}

  ngOnInit(): void {
    this.productService.products$.subscribe(products => {
      this.products = products;
    });
  }

  addToCart(product: Product) {
    this.productService.addToCart(product);
  }

  toggleAddForm(): void {
    this.showAddForm = !this.showAddForm;
    if (!this.showAddForm) {
      this.resetForm();
    }
  }

  onFileSelected(event: any): void {
    this.selectedFile = event.target.files[0];
    if (this.selectedFile) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (this.showEditForm && this.editingProduct) {
          this.editingProduct.imageUrl = e.target?.result as string;
        } else {
          this.newProduct.imageUrl = e.target?.result as string;
        }
        this.imagePreview = e.target?.result as string;
      };
      reader.readAsDataURL(this.selectedFile);
    }
  }

  addNewProduct(): void {
    if (this.newProduct.name && this.newProduct.price && this.newProduct.imageUrl) {
      // Create new product object
      const product: Product = {
        id: Date.now(), // Simple ID generation
        name: this.newProduct.name,
        price: this.newProduct.price,
        imageUrl: this.newProduct.imageUrl,
        category: this.newProduct.category || 'General',
        rating: this.newProduct.rating || 0,
        quantity: this.newProduct.quantity || 0
      };

      // Add to service
      this.productService.addProduct(product);

      // Reset form and hide
      this.resetForm();
      this.showAddForm = false;

      // Refresh products list
      this.products = this.productService.getProducts();

      // Notify menu component to update categories if needed
      // This will be handled automatically since menu gets products from service
    }
  }

  editProduct(product: Product): void {
    this.editingProduct = { ...product };
    this.currentProduct = { ...product };
    this.showEditForm = true;
    this.imagePreview = product.imageUrl.startsWith('data:') ? product.imageUrl : '/Public/' + product.imageUrl;
  }

  updateProduct(): void {
    if (this.editingProduct && this.editingProduct.name && this.editingProduct.price && this.editingProduct.imageUrl) {
      this.productService.updateProduct(this.editingProduct);
      this.products = this.productService.getProducts();
      this.cancelEdit();
    }
  }

  cancelEdit(): void {
    this.editingProduct = null;
    this.showEditForm = false;
    this.currentProduct = {};
  }

  deleteProduct(productId: number): void {
    if (confirm('Are you sure you want to delete this product?')) {
      this.productService.deleteProduct(productId);
      this.products = this.productService.getProducts();
    }
  }

  navigateToMenu(): void {
    this.router.navigate(['/menu']);
  }

  navigateToCart(): void {
    this.router.navigate(['/cart']);
  }

  toggleDarkMode(): void {
    this.isDarkMode = !this.isDarkMode;
    document.body.classList.toggle('dark-mode');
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
    this.selectedFile = null;
    this.imagePreview = '';
  }
}
