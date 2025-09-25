import React from 'react';
import chanelperf from './chanelperf.jpg';
import './App.css';
import { FaShoppingCart } from 'react-icons/fa'; 

function App() {
  const handleClick = () => {
    alert("Item has been added to cart!");
  };

  return (
    <div className="app-container">
      <div className="Card-container">
        <header className="Thecard">
      
          <div className="card-image">
            <img src={chanelperf} alt="Perfume" />
          </div>

       
          <div className="card-info">
            <p className="card-category">Perfume</p>
            <h2 className="card-title">Gabrielle Essence Eau De Parfum</h2>
            <p className="card-description">
              A floral, solar and voluptuous interpretation composed by Olivier
              Polge, Perfumer-Creator for the House of CHANEL.
            </p>
            <div className="card-prices">
              <span className="price">$149.99</span>
              <span className="old-price">$169.99</span>
            </div>
            <button className="add-to-cart" onClick={handleClick}>
              <FaShoppingCart style={{ marginRight: '8px' }} /> Add to Cart
            </button>
          </div>
        </header>
      </div>
    </div>
  );
}

export default App;
