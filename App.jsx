import React, { useState } from 'react';
import { Provider } from 'react-redux';
import store from './store';
import ProductList from './ProductList';
import AboutUs from './AboutUs';
import './App.css';

function App() {
  const [showProductList, setShowProductList] = useState(false);

  const handleGetStarted = () => {
    setShowProductList(true);
  };

  return (
    <Provider store={store}>
      <div className="app-container">
        {!showProductList ? (
          <div className="landing-page">
            <div className="landing-content">
              <h1>Paradise Nursery</h1>
              <p>Where Green Meets Serenity</p>
              <button className="get-started-btn" onClick={handleGetStarted}>
                Get Started
              </button>
            </div>
            <AboutUs />
          </div>
        ) : (
          <ProductList onHomeClick={() => setShowProductList(false)} />
        )}
      </div>
    </Provider>
  );
}

export default App;
