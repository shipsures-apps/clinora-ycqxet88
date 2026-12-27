"use client";

import { useState } from "react";
import Link from "next/link";

export default function CheckoutPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
    deliveryMethod: "standard",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardholderName: ""
  });

  const cartItems = [
    { id: 1, name: "Classic Linen Shirt", price: 49.90, size: "M", color: "Black", quantity: 1 },
    { id: 2, name: "Oversized Cotton Tee", price: 34.90, size: "L", color: "White", quantity: 2 }
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = formData.deliveryMethod === "express" ? 15.00 : 5.00;
  const total = subtotal + shipping;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would process the payment
    alert("Order placed successfully!");
  };

  return (
    <div className="site-wrapper">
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
            </div>
          </nav>
        </div>
      </header>

      <main>
        {/* Breadcrumb */}
        <div className="container">
          <nav className="breadcrumb" style={{ margin: "var(--spacing-md) 0" }}>
            <Link href="/">Home</Link> / <Link href="/cart">Bag</Link> / Checkout
          </nav>
        </div>

        <section className="section">
          <div className="container">
            <div className="checkout-layout">
              {/* Checkout Steps */}
              <div className="checkout-main">
                <div className="checkout-progress">
                  <div className={`progress-step ${currentStep >= 1 ? 'active' : ''}`}>
                    <div className="step-number">1</div>
                    <div className="step-label">Information</div>
                  </div>
                  <div className={`progress-step ${currentStep >= 2 ? 'active' : ''}`}>
                    <div className="step-number">2</div>
                    <div className="step-label">Shipping</div>
                  </div>
                  <div className={`progress-step ${currentStep >= 3 ? 'active' : ''}`}>
                    <div className="step-number">3</div>
                    <div className="step-label">Delivery</div>
                  </div>
                  <div className={`progress-step ${currentStep >= 4 ? 'active' : ''}`}>
                    <div className="step-number">4</div>
                    <div className="step-label">Payment</div>
                  </div>
                </div>

                <form onSubmit={handleSubmit}>
                  {/* Step 1: Customer Information */}
                  {currentStep === 1 && (
                    <div className="checkout-step">
                      <h2>Contact Information</h2>
                      
                      <div className="form-row">
                        <div className="form-group">
                          <label htmlFor="firstName">First Name</label>
                          <input
                            type="text"
                            id="firstName"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                        
                        <div className="form-group">
                          <label htmlFor="lastName">Last Name</label>
                          <input
                            type="text"
                            id="lastName"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                      </div>
                      
                      <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      
                      <div className="form-group">
                        <label htmlFor="phone">Phone Number</label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      
                      <div className="form-actions">
                        <button type="button" className="btn" onClick={nextStep}>
                          Continue to Shipping
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Shipping Address */}
                  {currentStep === 2 && (
                    <div className="checkout-step">
                      <h2>Shipping Address</h2>
                      
                      <div className="form-group">
                        <label htmlFor="address">Street Address</label>
                        <input
                          type="text"
                          id="address"
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      
                      <div className="form-row">
                        <div className="form-group">
                          <label htmlFor="city">City</label>
                          <input
                            type="text"
                            id="city"
                            name="city"
                            value={formData.city}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                        
                        <div className="form-group">
                          <label htmlFor="postalCode">Postal Code</label>
                          <input
                            type="text"
                            id="postalCode"
                            name="postalCode"
                            value={formData.postalCode}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                      </div>
                      
                      <div className="form-group">
                        <label htmlFor="country">Country</label>
                        <select
                          id="country"
                          name="country"
                          value={formData.country}
                          onChange={handleInputChange}
                          required
                        >
                          <option value="">Select Country</option>
                          <option value="DE">Germany</option>
                          <option value="FR">France</option>
                          <option value="IT">Italy</option>
                          <option value="ES">Spain</option>
                          <option value="NL">Netherlands</option>
                          <option value="BE">Belgium</option>
                        </select>
                      </div>
                      
                      <div className="form-actions">
                        <button type="button" className="btn btn-secondary" onClick={prevStep}>
                          Back
                        </button>
                        <button type="button" className="btn" onClick={nextStep}>
                          Continue to Delivery
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Step 3: Delivery Method */}
                  {currentStep === 3 && (
                    <div className="checkout-step">
                      <h2>Delivery Method</h2>
                      
                      <div className="delivery-options">
                        <div 
                          className={`delivery-option ${formData.deliveryMethod === 'standard' ? 'selected' : ''}`}
                          onClick={() => setFormData({...formData, deliveryMethod: 'standard'})}
                        >
                          <div className="delivery-header">
                            <h3>Standard Delivery</h3>
                            <div className="delivery-price">€5.00</div>
                          </div>
                          <p>3-5 business days</p>
                        </div>
                        
                        <div 
                          className={`delivery-option ${formData.deliveryMethod === 'express' ? 'selected' : ''}`}
                          onClick={() => setFormData({...formData, deliveryMethod: 'express'})}
                        >
                          <div className="delivery-header">
                            <h3>Express Delivery</h3>
                            <div className="delivery-price">€15.00</div>
                          </div>
                          <p>1-2 business days</p>
                        </div>
                      </div>
                      
                      <div className="form-actions">
                        <button type="button" className="btn btn-secondary" onClick={prevStep}>
                          Back
                        </button>
                        <button type="button" className="btn" onClick={nextStep}>
                          Continue to Payment
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Step 4: Payment */}
                  {currentStep === 4 && (
                    <div className="checkout-step">
                      <h2>Payment Information</h2>
                      
                      <div className="form-group">
                        <label htmlFor="cardNumber">Card Number</label>
                        <input
                          type="text"
                          id="cardNumber"
                          name="cardNumber"
                          placeholder="1234 5678 9012 3456"
                          value={formData.cardNumber}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      
                      <div className="form-row">
                        <div className="form-group">
                          <label htmlFor="expiryDate">Expiry Date</label>
                          <input
                            type="text"
                            id="expiryDate"
                            name="expiryDate"
                            placeholder="MM/YY"
                            value={formData.expiryDate}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                        
                        <div className="form-group">
                          <label htmlFor="cvv">CVV</label>
                          <input
                            type="text"
                            id="cvv"
                            name="cvv"
                            placeholder="123"
                            value={formData.cvv}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                      </div>
                      
                      <div className="form-group">
                        <label htmlFor="cardholderName">Cardholder Name</label>
                        <input
                          type="text"
                          id="cardholderName"
                          name="cardholderName"
                          value={formData.cardholderName}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      
                      <div className="security-note">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                          <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M12 16V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M12 8H12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        <p>We use secure encryption to protect your payment information.</p>
                      </div>
                      
                      <div className="form-actions">
                        <button type="button" className="btn btn-secondary" onClick={prevStep}>
                          Back
                        </button>
                        <button type="submit" className="btn btn-primary">
                          Complete Order
                        </button>
                      </div>
                    </div>
                  )}
                </form>
              </div>

              {/* Order Summary */}
              <div className="checkout-sidebar">
                <div className="order-summary">
                  <h3>Order Summary</h3>
                  
                  <div className="order-items">
                    {cartItems.map((item) => (
                      <div key={item.id} className="order-item">
                        <div className="item-details">
                          <h4>{item.name}</h4>
                          <p>Size: {item.size} | Color: {item.color}</p>
                          <p>Qty: {item.quantity}</p>
                        </div>
                        <div className="item-price">
                          €{(item.price * item.quantity).toFixed(2)}
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="order-totals">
                    <div className="order-total-line">
                      <span>Subtotal</span>
                      <span>€{subtotal.toFixed(2)}</span>
                    </div>
                    
                    <div className="order-total-line">
                      <span>Shipping</span>
                      <span>€{shipping.toFixed(2)}</span>
                    </div>
                    
                    <div className="order-total-line total">
                      <span>Total</span>
                      <span>€{total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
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
    </div>
  );
}