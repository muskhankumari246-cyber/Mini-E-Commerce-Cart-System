import React from 'react';

export default function Navbar({ cartItems = [], onViewChange, activeView }) {
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="navbar">
      <div className="nav-logo" onClick={() => onViewChange('home')} style={{ cursor: 'pointer' }}>
        ShopEasy
      </div>
      <ul className="nav-links">
        <li 
          onClick={() => onViewChange('home')} 
          style={{ color: activeView === 'home' ? '#4f46e5' : '#6b7280', fontWeight: activeView === 'home' ? '700' : '500' }}
        >
          Home
        </li>
        <li 
          onClick={() => onViewChange('products')} 
          style={{ color: activeView === 'products' ? '#4f46e5' : '#6b7280', fontWeight: activeView === 'products' ? '700' : '500' }}
        >
          Products
        </li>
        <li 
          onClick={() => onViewChange('about')} 
          style={{ color: activeView === 'about' ? '#4f46e5' : '#6b7280', fontWeight: activeView === 'about' ? '700' : '500' }}
        >
          About
        </li>
        <li 
          onClick={() => onViewChange('contact')} 
          style={{ color: activeView === 'contact' ? '#4f46e5' : '#6b7280', fontWeight: activeView === 'contact' ? '700' : '500' }}
        >
          Contact
        </li>
      </ul>
      <div className="nav-cart-icon">
        <span> Cart ({totalItems})</span>
      </div>
    </nav>
  );
}