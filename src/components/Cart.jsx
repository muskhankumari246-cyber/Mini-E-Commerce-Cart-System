import React from 'react';

export default function Cart({ cartItems = [], onUpdateQuantity, onRemove }) {
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity, 
    0
  );
  
  const shipping = cartItems.length > 0 ? 5.00 : 0.00;
  const total = subtotal + shipping;

  return (
    <div className="cart-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
        <h2 style={{ margin: 0, fontSize: '1.3rem' }}>Your Cart</h2>
      </div>
      
      {cartItems.length === 0 ? (
        <p style={{ color: '#6b7280' }}>Your cart is empty.</p>
      ) : (
        <>
          <div className="cart-items-list">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-img" />
                
                <div className="item-details">
                  <h4>{item.name}</h4>
                  <p>${item.price.toFixed(2)}</p>
                  
                  <div style={{ display: 'flex', alignItems: 'center', marginTop: '0.4rem', gap: '0.5rem' }}>
                    <div className="item-actions">
                      <button onClick={() => onUpdateQuantity(item.id, -1)}>-</button>
                      <span className="qty-display">{item.quantity}</span>
                      <button onClick={() => onUpdateQuantity(item.id, 1)}>+</button>
                    </div>
                    <button className="remove-btn" onClick={() => onRemove(item.id)}>🗑️</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="cart-summary">
            <div className="summary-line">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-line">
              <span>Shipping</span>
              <span>${shipping.toFixed(2)}</span>
            </div>
            <div className="total-line" style={{ marginTop: '1rem' }}>
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button className="checkout-btn">🔒 Proceed to Checkout</button>
          </div>
        </>
      )}
    </div>
  );
}