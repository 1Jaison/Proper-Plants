import { useState } from "react";
import PLANTS from "./data.js";

export default function App() {
  const [cart, setCart] = useState([]);

  // Add a plant to the cart
  function addToCart(plant) {
    const existing = cart.find(item => item.id === plant.id);

    if (existing) {
      setCart(
        cart.map(item =>
          item.id === plant.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...plant, quantity: 1 }]);
    }
  }

  // Increment quantity in cart
  function increment(id) {
    setCart(
      cart.map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  }

  // Decrement quantity in cart
  function decrement(id) {
    setCart(
      cart
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  }

  return (
    <main>
      <h1>Plant Shop</h1>

      {/* Plant List */}
      <div>
        <h2>Plants</h2>
        {PLANTS.map(plant => (
          <div key={plant.id} style={{ marginBottom: "10px" }}>
            <span style={{ fontSize: "24px", marginRight: "10px" }}>
              {plant.image}
            </span>
            <span style={{ marginRight: "10px" }}>{plant.name}</span>
            <button onClick={() => addToCart(plant)}>Add to Cart</button>
          </div>
        ))}
      </div>

      {/* Cart */}
      <div style={{ marginTop: "30px" }}>
        <h2>Cart</h2>
        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          cart.map(item => (
            <div key={item.id} style={{ marginBottom: "10px" }}>
              <span style={{ fontSize: "24px", marginRight: "10px" }}>
                {item.image}
              </span>
              <span style={{ marginRight: "10px" }}>
                {item.name} x {item.quantity}
              </span>
              <button onClick={() => increment(item.id)}>+</button>
              <button onClick={() => decrement(item.id)}>-</button>
            </div>
          ))
        )}
      </div>
    </main>
  );
}
