"use client";

import { useState } from "react";
import Link from "next/link";

interface CartItem {
  id: number;
  name: string;
  price: number;
  size: string;
  color: string;
  quantity: number;
}

export default function Home() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Sample product data
  const collections = [
    { id: 1, name: "T-shirts & Tops", slug: "t-shirts-tops" },
    { id: 2, name: "Hoodies & Sweatshirts", slug: "hoodies-sweatshirts" },
    { id: 3, name: "Sweaters & Knitwear", slug: "sweaters-knitwear" },
    { id: 4, name: "Jackets & Coats", slug: "jackets-coats" },
    { id: 5, name: "Trousers & Pants", slug: "trousers-pants" },
  ];

  const newArrivals = [
    { id: 1, name: "Classic Linen Shirt", price: 49.90 },
    { id: 2, name: "Oversized Cotton Tee", price: 34.90 },
    { id: 3, name: "Wool Blend Sweater", price: 79.90 },
    { id: 4, name: "Tailored Trousers", price: 64.90 },
  ];

  const bestsellers = [
    { id: 5, name: "Essential T-Shirt", price: 29.90 },
    { id: 6, name: "Minimalist Hoodie", price: 69.90 },
    { id: 7, name: "Cashmere Scarf", price: 89.90 },
    { id: 8, name: "Slim Fit Jeans", price: 74.90 },
  ];

  const toggleCart = () => {
    setCartOpen(!cartOpen);
  };

  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="site-wrapper">
      {/* Announcement Bar */}
      <div className="announcement-bar">
        Complimentary shipping on orders over €100
      </div>

      {/* Header */}
      <header className="site-header">
        <div className="container">
          <nav className="main-navigation">
            <Link href="/" className="logo">STYLIEN</Link>
            
            <ul className="nav-links">
              <li><Link href="/new-arrivals">New Arrivals</Link></li>
              <li><Link href="/clothing">Clothing</Link></li>
              <li><Link href="/collections">Collections</Link></li>
              <li><Link href="/about">About</Link></li>
            </ul>
            
            <div className="nav-icons">
              <button className="icon-button">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M21 21L15 15M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              
              <button className="icon-button cart-icon-container" onClick={toggleCart}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M3 3H5L5.4 5M7 13H17L21 5H5.4M7 13L5.4 5M7 13L4.7 15.3C4.3 15.7 4.5 16.5 5 16.5H17M17 13V16.5M17 16.5C17 17.3284 16.3284 18 15.5 18C14.6716 18 14 17.3284 14 16.5M17 16.5C17 17.3284 17.6716 18 18.5 18C19.3284 18 20 17.3284 20 16.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                {cartItemCount > 0 && (
                  <span className="cart-count">{cartItemCount}</span>
                )}
              </button>
            </div>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="hero">
          <div className="hero-content">
            <h1>DRESS BEYOND THE ORDINARY.</h1>
            <p>Discover our curated collection of premium essentials designed for the modern wardrobe.</p>
            <Link href="/collections" className="btn">EXPLORE COLLECTION</Link>
          </div>
        </section>

        {/* Featured Collections */}
        <section className="section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Collections</h2>
            </div>
            
            <div className="collections-grid">
              {collections.map((collection) => (
                <Link 
                  key={collection.id} 
                  href={`/collections/${collection.slug}`}
                  className="collection-card"
                >
                  <div className="collection-image-placeholder">
                    <span>{collection.name.charAt(0)}</span>
                  </div>
                  <h3>{collection.name}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* New Arrivals */}
        <section className="section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">New Arrivals</h2>
            </div>
            
            <div className="products-grid">
              {newArrivals.map((product) => (
                <Link 
                  key={product.id} 
                  href={`/products/${product.id}`}
                  className="product-card"
                >
                  <div className="product-image">
                    <div className="product-image-placeholder">
                      <span>{product.name.charAt(0)}</span>
                    </div>
                  </div>
                  <div className="product-info">
                    <h3>{product.name}</h3>
                    <div className="product-price">€{product.price.toFixed(2)}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Brand Campaign */}
        <section className="campaign-section">
          <div className="container">
            <div className="campaign-content">
              <h2>The STYLIEN Identity</h2>
              <p>Crafted for those who appreciate the finer details. Our collection embodies timeless elegance with a contemporary edge, designed to seamlessly integrate into your everyday life.</p>
            </div>
          </div>
        </section>

        {/* Bestsellers */}
        <section className="section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Bestsellers</h2>
            </div>
            
            <div className="products-grid">
              {bestsellers.map((product) => (
                <Link 
                  key={product.id} 
                  href={`/products/${product.id}`}
                  className="product-card"
                >
                  <div className="product-image">
                    <div className="product-image-placeholder">
                      <span>{product.name.charAt(0)}</span>
                    </div>
                  </div>
                  <div className="product-info">
                    <h3>{product.name}</h3>
                    <div className="product-price">€{product.price.toFixed(2)}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="newsletter-section">
          <div className="container">
            <h2>ENTER THE WORLD OF STYLIEN</h2>
            <p>Subscribe to receive updates on new arrivals, special offers and other news.</p>
            <form className="newsletter-form">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="newsletter-input"
                required 
              />
              <button type="submit" className="newsletter-button">Subscribe</button>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-column">
              <h3>Customer Service</h3>
              <ul>
                <li><Link href="/contact">Contact Us</Link></li>
                <li><Link href="/faq">FAQ</Link></li>
                <li><Link href="/shipping">Shipping Policy</Link></li>
                <li><Link href="/returns">Returns & Exchanges</Link></li>
              </ul>
            </div>
            
            <div className="footer-column">
              <h3>About STYLIEN</h3>
              <ul>
                <li><Link href="/our-story">Our Story</Link></li>
                <li><Link href="/sustainability">Sustainability</Link></li>
                <li><Link href="/careers">Careers</Link></li>
                <li><Link href="/press">Press</Link></li>
              </ul>
            </div>
            
            <div className="footer-column">
              <h3>Legal</h3>
              <ul>
                <li><Link href="/terms">Terms & Conditions</Link></li>
                <li><Link href="/privacy">Privacy Policy</Link></li>
                <li><Link href="/cookies">Cookie Policy</Link></li>
              </ul>
            </div>
            
            <div className="footer-column">
              <h3>Connect</h3>
              <div className="social-links">
                <a href="#" className="social-link">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M18 2H15C13.6739 2 12.4021 2.52678 11.4645 3.46447C10.5268 4.40215 10 5.67392 10 7V10H7V14H10V22H14V14H17L18 10H14V7C14 6.73478 14.1054 6.48043 14.2929 6.29289C14.4804 6.10536 14.7348 6 15 6H18V2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
                <a href="#" className="social-link">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M17 2H7C4.23858 2 2 4.23858 2 7V17C2 19.7614 4.23858 22 7 22H17C19.7614 22 22 19.7614 22 17V7C22 4.23858 19.7614 2 17 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M16 11.37C16.1234 12.2022 15.9813 13.0522 15.5938 13.799C15.2063 14.5458 14.5931 15.1514 13.8416 15.5297C13.0901 15.9079 12.2384 16.0396 11.4078 15.9059C10.5771 15.7723 9.80976 15.3799 9.21484 14.785L5 17L7.5 12.5C6.90405 11.9052 6.51123 11.1383 6.37734 10.3078C6.24345 9.47715 6.37476 8.62518 6.75295 7.87354C7.13115 7.12191 7.7364 6.50869 8.48316 6.12118C9.22992 5.73367 10.0799 5.59174 10.9125 5.715C11.745 5.83826 12.5183 6.22048 13.125 6.808C13.7317 7.39552 14.1414 8.15893 14.3 8.999C14.4586 9.83907 14.3578 10.7155 13.999 11.511L19 17L16 11.37Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
                <a href="#" className="social-link">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M23 3.00005C22.0424 3.67552 20.9821 4.19216 19.86 4.53005C19.2577 3.83756 18.4573 3.34674 17.567 3.12397C16.6767 2.90121 15.7395 2.95724 14.8821 3.2845C14.0247 3.61176 13.2884 4.19445 12.773 4.95376C12.2575 5.71308 11.9877 6.61238 12 7.53005V8.53005C10.2426 8.57561 8.50127 8.18586 6.93101 7.39549C5.36074 6.60513 4.01032 5.43868 3 4.00005C3 4.00005 -1 13 8 17C5.94053 18.398 3.48716 19.099 1 19C10 24 21 19 21 7.50005C20.9991 7.2215 20.9723 6.94364 20.92 6.67005C21.9406 5.66354 22.6608 4.39276 23 3.00005Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          
          <div className="copyright">
            &copy; {new Date().getFullYear()} STYLIEN. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Shopping Cart Drawer */}
      <div className={`cart-overlay ${cartOpen ? 'open' : ''}`} onClick={toggleCart}></div>
      
      <div className={`cart-drawer ${cartOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h3 className="cart-title">Your Bag</h3>
          <button className="close-cart" onClick={toggleCart}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M6 18L18 6M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
        
        <div className="cart-items">
          {cartItems.length === 0 ? (
            <p>Your bag is empty</p>
          ) : (
            <>
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-image"></div>
                  <div className="cart-item-details">
                    <h4 className="cart-item-name">{item.name}</h4>
                    <div className="cart-item-price">€{(item.price * item.quantity).toFixed(2)}</div>
                    <div className="cart-item-meta">
                      Size: {item.size} | Color: {item.color}
                    </div>
                    <div className="quantity-controls">
                      <button 
                        className="quantity-btn"
                        onClick={() => {
                          if (item.quantity > 1) {
                            setCartItems(cartItems.map(cartItem => 
                              cartItem.id === item.id 
                                ? {...cartItem, quantity: cartItem.quantity - 1} 
                                : cartItem
                            ));
                          }
                        }}
                      >
                        -
                      </button>
                      <span className="quantity">{item.quantity}</span>
                      <button 
                        className="quantity-btn"
                        onClick={() => {
                          setCartItems(cartItems.map(cartItem => 
                            cartItem.id === item.id 
                              ? {...cartItem, quantity: cartItem.quantity + 1} 
                              : cartItem
                          ));
                        }}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button 
                    className="remove-item"
                    onClick={() => {
                      setCartItems(cartItems.filter(cartItem => cartItem.id !== item.id));
                    }}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </>
          )}
        </div>
        
        <div className="cart-footer">
          <div className="cart-summary">
            <span>Subtotal</span>
            <span className="cart-total">
              €{cartItems.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2)}
            </span>
          </div>
          <button className="checkout-btn">Proceed to Checkout</button>
        </div>
      </div>
    </div>
  );
}