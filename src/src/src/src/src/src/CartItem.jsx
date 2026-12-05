import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';

function CartItem({ onContinueShopping }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const parseCost = (cost) => parseFloat(String(cost).replace(/[^0-9.]/g, '')) || 0;

  const calculateTotalAmount = () => {
    return cartItems
      .reduce((total, item) => total + parseCost(item.cost) * item.quantity, 0)
      .toFixed(2);
  };

  const calculateSubtotal = (item) => {
    return (parseCost(item.cost) * item.quantity).toFixed(2);
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  const handleCheckout = () => {
    alert('Checkout functionality coming soon!');
  };

  return (
    <div style={{ padding: '24px' }}>
      <h2>Total Cart Amount: ${calculateTotalAmount()}</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        cartItems.map((item) => (
          <div
            key={item.name}
            style={{ display: 'flex', alignItems: 'center', gap: '16px', borderBottom: '1px solid #ddd', padding: '12px 0' }}
          >
            <img
              src={item.image}
              alt={item.name}
              style={{ width: '90px', height: '90px', objectFit: 'cover', borderRadius: '6px' }}
            />
            <div style={{ flex: 1 }}>
              <h3>{item.name}</h3>
              <p>Unit Cost: {item.cost}</p>
              <p>Subtotal: ${calculateSubtotal(item)}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button onClick={() => handleDecrement(item)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => handleIncrement(item)}>+</button>
                <button onClick={() => handleRemove(item)} style={{ marginLeft: '12px' }}>
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))
      )}

      <div style={{ marginTop: '24px', display: 'flex', gap: '12px' }}>
        <button onClick={onContinueShopping}>Continue Shopping</button>
        <button onClick={handleCheckout}>Checkout</button>
      </div>
    </div>
  );
}

export default CartItem;
