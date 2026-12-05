import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';

function ProductList({ onHomeClick }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [showCart, setShowCart] = useState(false);

  const plantsArray = [
    {
      category: 'Air Purifying Plants',
      plants: [
        {
          name: 'Snake Plant',
          image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?auto=format&fit=crop&w=600&q=80',
          description: 'Produces oxygen at night and requires minimal water.',
          cost: '$15',
        },
        {
          name: 'Spider Plant',
          image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=600&q=80',
          description: 'Thrives in indirect light and helps clean indoor air.',
          cost: '$12',
        },
      ],
    },
    {
      category: 'Aromatic Fragrant Plants',
      plants: [
        {
          name: 'Lavender',
          image: 'https://images.unsplash.com/photo-1565011523534-747a8601f10a?auto=format&fit=crop&w=600&q=80',
          description: 'Calming fragrance and attractive purple blooms.',
          cost: '$18',
        },
        {
          name: 'Jasmine',
          image: 'https://images.unsplash.com/photo-1592729645009-b21d1e32ae58?auto=format&fit=crop&w=600&q=80',
          description: 'Sweet-scented white flowers ideal for sunny spots.',
          cost: '$20',
        },
      ],
    },
  ];

  const totalCartQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  const isInCart = (plantName) => cartItems.some((item) => item.name === plantName);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  return (
    <div>
      <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 24px', background: '#2e7d32', color: '#fff' }}>
        <button onClick={onHomeClick} style={{ background: 'transparent', color: '#fff', border: 'none', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer' }}>
          Paradise Nursery
        </button>
        <div>
          <button onClick={() => setShowCart(false)} style={{ marginRight: '12px', padding: '8px 14px', cursor: 'pointer' }}>
            Plants
          </button>
          <button onClick={() => setShowCart(true)} style={{ padding: '8px 14px', cursor: 'pointer' }}>
            Cart ({totalCartQuantity})
          </button>
        </div>
      </nav>

      {!showCart ? (
        <div style={{ padding: '24px' }}>
          {plantsArray.map((categoryGroup) => (
            <div key={categoryGroup.category} style={{ marginBottom: '32px' }}>
              <h2>{categoryGroup.category}</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '20px' }}>
                {categoryGroup.plants.map((plant) => {
                  const added = isInCart(plant.name);
                  return (
                    <div key={plant.name} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '16px', background: '#fff' }}>
                      <img src={plant.image} alt={plant.name} style={{ width: '100%', height: '160px', objectFit: 'cover', borderRadius: '6px' }} />
                      <h3>{plant.name}</h3>
                      <p>{plant.description}</p>
                      <p><strong>{plant.cost}</strong></p>
                      <button
                        disabled={added}
                        onClick={() => handleAddToCart(plant)}
                        style={{ padding: '10px 16px', background: added ? '#9e9e9e' : '#4caf50', color: '#fff', border: 'none', borderRadius: '5px', cursor: added ? 'default' : 'pointer' }}
                      >
                        {added ? 'Added to Cart' : 'Add to Cart'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={() => setShowCart(false)} />
      )}
    </div>
  );
}

export default ProductList;
