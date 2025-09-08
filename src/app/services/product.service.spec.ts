import { TestBed } from '@angular/core/testing';
import { ProductService, Product } from './product.service';

describe('ProductService', () => {
  let service: ProductService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProductService);
    // Clear localStorage and reset service state before each test
    localStorage.clear();
    service.clearCart();
    // Reset products
    const products = service.getProducts();
    products.forEach(product => service.deleteProduct(product.id));
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should add a product', () => {
    const product: Product = {
      id: 1,
      name: 'Test Product',
      category: 'Test Category',
      price: 10.99,
      imageUrl: 'test.jpg',
      rating: 4.5
    };

    service.addProduct(product);
    const products = service.getProducts();
    expect(products.length).toBe(1);
    expect(products[0]).toEqual(product);
  });

  it('should update a product', () => {
    const product: Product = {
      id: 1,
      name: 'Test Product',
      category: 'Test Category',
      price: 10.99,
      imageUrl: 'test.jpg',
      rating: 4.5
    };

    service.addProduct(product);

    const updatedProduct: Product = {
      ...product,
      name: 'Updated Product',
      price: 15.99
    };

    service.updateProduct(updatedProduct);
    const products = service.getProducts();
    expect(products[0]).toEqual(updatedProduct);
  });

  it('should delete a product', () => {
    const product: Product = {
      id: 1,
      name: 'Test Product',
      category: 'Test Category',
      price: 10.99,
      imageUrl: 'test.jpg',
      rating: 4.5
    };

    service.addProduct(product);
    expect(service.getProducts().length).toBe(1);

    service.deleteProduct(1);
    expect(service.getProducts().length).toBe(0);
  });

  it('should add product to cart', () => {
    const product: Product = {
      id: 1,
      name: 'Test Product',
      category: 'Test Category',
      price: 10.99,
      imageUrl: 'test.jpg',
      rating: 4.5
    };

    service.addToCart(product);
    const cartItems = service.getCartItems();
    expect(cartItems.length).toBe(1);
    expect(cartItems[0].product).toEqual(product);
    expect(cartItems[0].quantity).toBe(1);
  });

  it('should increase quantity when adding same product to cart', () => {
    const product: Product = {
      id: 1,
      name: 'Test Product',
      category: 'Test Category',
      price: 10.99,
      imageUrl: 'test.jpg',
      rating: 4.5
    };

    service.addToCart(product);
    service.addToCart(product);
    const cartItems = service.getCartItems();
    expect(cartItems.length).toBe(1);
    expect(cartItems[0].quantity).toBe(2);
  });

  it('should remove product from cart', () => {
    const product: Product = {
      id: 1,
      name: 'Test Product',
      category: 'Test Category',
      price: 10.99,
      imageUrl: 'test.jpg',
      rating: 4.5
    };

    service.addToCart(product);
    expect(service.getCartItems().length).toBe(1);

    service.removeFromCart(product);
    expect(service.getCartItems().length).toBe(0);
  });

  it('should decrease quantity when removing product from cart', () => {
    const product: Product = {
      id: 1,
      name: 'Test Product',
      category: 'Test Category',
      price: 10.99,
      imageUrl: 'test.jpg',
      rating: 4.5
    };

    service.addToCart(product);
    service.addToCart(product);
    expect(service.getCartItems()[0].quantity).toBe(2);

    service.removeFromCart(product);
    expect(service.getCartItems()[0].quantity).toBe(1);
  });

  it('should calculate total price correctly', () => {
    const product1: Product = {
      id: 1,
      name: 'Test Product 1',
      category: 'Test Category',
      price: 10.99,
      imageUrl: 'test1.jpg',
      rating: 4.5
    };

    const product2: Product = {
      id: 2,
      name: 'Test Product 2',
      category: 'Test Category',
      price: 5.50,
      imageUrl: 'test2.jpg',
      rating: 4.0
    };

    service.addToCart(product1);
    service.addToCart(product2);
    service.addToCart(product2); // quantity 2

    const totalPrice = service.getTotalPrice();
    expect(totalPrice).toBe(10.99 + 5.50 + 5.50); // 21.99
  });

  it('should clear cart', () => {
    const product: Product = {
      id: 1,
      name: 'Test Product',
      category: 'Test Category',
      price: 10.99,
      imageUrl: 'test.jpg',
      rating: 4.5
    };

    service.addToCart(product);
    expect(service.getCartItems().length).toBe(1);

    service.clearCart();
    expect(service.getCartItems().length).toBe(0);
  });

  it('should persist products in localStorage', () => {
    const product: Product = {
      id: 1,
      name: 'Test Product',
      category: 'Test Category',
      price: 10.99,
      imageUrl: 'test.jpg',
      rating: 4.5
    };

    service.addProduct(product);

    // Create a new service instance to test persistence
    const newService = new ProductService();
    const products = newService.getProducts();
    expect(products.length).toBe(1);
    expect(products[0]).toEqual(product);
  });

  it('should persist cart in localStorage', () => {
    const product: Product = {
      id: 1,
      name: 'Test Product',
      category: 'Test Category',
      price: 10.99,
      imageUrl: 'test.jpg',
      rating: 4.5
    };

    service.addToCart(product);

    // Create a new service instance to test persistence
    const newService = new ProductService();
    const cartItems = newService.getCartItems();
    expect(cartItems.length).toBe(1);
    expect(cartItems[0].product).toEqual(product);
    expect(cartItems[0].quantity).toBe(1);
  });
});
