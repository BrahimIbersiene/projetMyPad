import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

const generateCartItemId = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    if (!savedCart) return [];
    return JSON.parse(savedCart).map((item) => ({
      ...item,
      cartItemId: item.cartItemId || generateCartItemId(),
      customization: item.customization || '',
    }));
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const customizationValue = product.customization || '';
      const existingItem = prevCart.find(
        (item) =>
          item.id === product.id &&
          (item.customization || '') === customizationValue
      );
      if (existingItem) {
        return prevCart.map((item) =>
          item.cartItemId === existingItem.cartItemId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prevCart,
        {
          ...product,
          quantity: 1,
          customization: customizationValue,
          cartItemId: generateCartItemId(),
        },
      ];
    });
  };

  const removeFromCart = (cartItemId) => {
    setCart((prevCart) =>
      prevCart.filter((item) =>
        item.cartItemId ? item.cartItemId !== cartItemId : item.id !== cartItemId
      )
    );
  };

  const updateQuantity = (cartItemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        (item.cartItemId ? item.cartItemId === cartItemId : item.id === cartItemId)
          ? { ...item, quantity }
          : item
      )
    );
  };

  const updateCustomization = (cartItemId, customization) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        (item.cartItemId ? item.cartItemId === cartItemId : item.id === cartItemId)
          ? { ...item, customization }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        updateCustomization,
        clearCart,
        getTotalItems,
        getTotalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

