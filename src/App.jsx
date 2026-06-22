import { useState } from 'react';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import './App.css';

const PRODUCTS = [
  {
     id: 1, 
    name: 'Wireless Headphones',
    price: 500.99,
    image: '/wireless headphones.webp'
   },

  {
      id: 2, 
     name: 'Smart Watch',
     price: 450.99,
     image: '/airports.webp'
     },

  { 
     id: 3,
     name: 'Travel Backpack',
     price: 600.99,
    image: '/hand bag.webp'
  
  },
  { id: 4, 
    name: 'White Sneakers',
    price: 700.99, 
    image: '/shoes.webp'
   },

  {  
    id: 5,
   name: 'Camera', 
   price: 499.99,
   image: '/camera.webp'
 },

  {
     id: 6,
     name: 'Sunglasses',
     price: 200.99,
     image: '/sunglasses.webp'
     },

  { 
     id: 7,
     name: 'headphones',
     price: 200.99, 
     image: '/headphones.webp'
   },
  { 
    id: 8, name: 'phone',
    price: 20000.99, 
    image: '/phone.webp'
   }
];

function App() {
  const [cart, setCart] = useState([]);
  const [currentView, setCurrentView] = useState('home'); // Adds Tab Navigation state

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id, amount) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + amount } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  // Render content based on active link tab clicked
  const renderContent = () => {
    if (currentView === 'home' || currentView === 'products') {
      return (
        <main className="shop-layout">
          <ProductList products={PRODUCTS} onAddToCart={addToCart} />
          <Cart cartItems={cart} onUpdateQuantity={updateQuantity} onRemove={removeFromCart} />
        </main>
      );
    }
    if (currentView === 'about') {
      return (
        <div style={{ padding: '3rem', textAlign: 'center', color: '#1e1b4b' }}>
          <h2>About ShopEasy</h2>
          <p style={{ color: '#6b7280', marginTop: '1rem' }}>Welcome to our premium e-commerce platform built with React & Vite.</p>
        </div>
      );
    }
    if (currentView === 'contact') {
      return (
        <div style={{ padding: '3rem', textAlign: 'center', color: '#1e1b4b' }}>
          <h2>Contact Us</h2>
          <p style={{ color: '#6b7280', marginTop: '1rem' }}>Email: muskhankumari246@gmail.com | Phone: 6369831120</p>
        </div>
      );
    }
  };

  return (
    <div className="app-wrapper">
      <Navbar cartItems={cart} onViewChange={setCurrentView} activeView={currentView} />
      {renderContent()}
    </div>
  );
}
export default App;