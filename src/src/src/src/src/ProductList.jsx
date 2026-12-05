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
          description: 'Produces oxygen at night and is easy to care for.',
          cost: '$15',
        },
        {
          name: 'Spider Plant',
          image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=600&q=80',
          description: 'Filters indoor pollutants and thrives in indirect light.',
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
          cost: '$20',
        },
        {
          name: 'Jasmine',
          image: 'https://images.unsplash.com/photo-1592729645009-b2b08413587c?auto=format&fit=crop&w=600&q=80',
          description: 'Sweet aroma and lush green foliage.',
          cost: '$18',
        },
      ],
    },
  ];

  const isAddedToCart = (plantName) =>
    cartItems.some((item) => item.name === plantName);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div>
      <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '16px', background: '#2e7d32', color: '#fff' }}>
        <button onClick={onHomeClick} style={{ background: 'transparent', color: '#fff', border: 'none', fontSize: '18px', cursor: 'pointer' }}>
          Paradise Nursery
        </button>
        <div>
          <button onClick={() => setShowCart(false)} style={{ marginRight: '12px', cursor: 'pointer' }}>
            Plants
          </button>
          <button onClick={() => setShowCart(true)} style={{ cursor: 'pointer' }}>
            Cart ({totalQuantity})
          </button>
        </div>
      </nav>

      {!showCart ? (
        <div style={{ padding: '24px' }}>
          {plantsArray.map((categoryObj) => (
            <div key={categoryObj.category} style={{ marginBottom: '32px' }}>
              <h2>{categoryObj.category}</h2>
              <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                {categoryObj.plants.map((plant) => (
                  <div key={plant.name} style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '12px', width: '240px' }}>
                    <img
                      src={plant.image}
                      alt={plant.name}
                      style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '6px' }}
                    />
                    <h3>{plant.name}</h3>
                    <p>{plant.description}</p>
                    <p><strong>{plant.cost}</strong></p>
                    <button
                      disabled={isAddedToCart(plant.name)}
                      onClick={() => handleAddToCart(plant)}
                    >
                      {isAddedToCart(plant.name) ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                ))}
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
