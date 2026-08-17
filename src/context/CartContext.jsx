import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    const existing = cart.find((food) => food.name === item.name);

    if (existing) {
      setCart(
        cart.map((food) =>
          food.name === item.name
            ? { ...food, quantity: food.quantity + 1 }
            : food
        )
      );
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const removeFromCart = (name) => {
    setCart(cart.filter((food) => food.name !== name));
  };

  const increaseQuantity = (name) => {
    setCart(
      cart.map((food) =>
        food.name === name
          ? { ...food, quantity: food.quantity + 1 }
          : food
      )
    );
  };

  const decreaseQuantity = (name) => {
    setCart(
      cart
        .map((food) =>
          food.name === name
            ? { ...food, quantity: food.quantity - 1 }
            : food
        )
        .filter((food) => food.quantity > 0)
    );
  };

  const total = cart.reduce((sum, item) => {
    const price = Number(
      String(item.price).replace("₹", "").replace(",", "")
    );
    return sum + price * item.quantity;
  }, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}