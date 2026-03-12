import { useState } from "react";
import PLANTS from "./data.js";

export default function App() {
  const [cart, setCart] = useState([]);

  function addToCart(plant) {
    const existing = cart.find((item) => item.id === plant.id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === plant.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...plant, quantity: 1 }]);
    }
  }

  function increment(id) {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  }

  function decrement(id) {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  return (
    <div className="app">
      <section className="plants-section">
        <h1>Proper Plants</h1>
        <h2>Plants</h2>

        <div className="content">
          <div className="plants-grid">
            {PLANTS.map((plant) => (
              <div key={plant.id} className="plant-card">
                <div className="plant-image">{plant.image}</div>
                <h3>{plant.name}</h3>
                <button onClick={() => addToCart(plant)}>Add to cart</button>
              </div>
            ))}
          </div>

          <div className="cart-section">
            <h2>Cart</h2>

            {cart.length === 0 ? (
              <p>Your cart is empty.</p>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <div className="cart-name">
                    <span>{item.image}</span>
                    <span>{item.name}</span>
                  </div>

                  <div className="cart-controls">
                    <button onClick={() => decrement(item.id)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => increment(item.id)}>+</button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
