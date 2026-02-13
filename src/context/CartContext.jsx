import React, { createContext, useContext, useState, useEffect } from 'react';

// Create Context
const CartContext = createContext(null);

// Custom Hook để sử dụng CartContext
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};

// CartProvider Component
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [totalItems, setTotalItems] = useState(0);

  // Key cho localStorage
  const CART_STORAGE_KEY = 'guest_cart';

  // Auto-load cart from localStorage khi app khởi động (Guest Cart)
  useEffect(() => {
    const loadCartFromStorage = () => {
      try {
        const storedCart = localStorage.getItem(CART_STORAGE_KEY);
        if (storedCart) {
          const parsedCart = JSON.parse(storedCart);
          setCartItems(parsedCart);
          console.log('✅ Guest cart loaded:', parsedCart.length, 'items');
        } else {
          console.log('ℹ️ No saved cart found');
        }
      } catch (error) {
        console.error('❌ Error loading cart from storage:', error);
        localStorage.removeItem(CART_STORAGE_KEY);
      }
    };

    loadCartFromStorage();
  }, []);

  // Auto-save cart to localStorage mỗi khi cartItems thay đổi
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
      console.log('💾 Cart saved to localStorage');
    } catch (error) {
      console.error('❌ Error saving cart to storage:', error);
    }
  }, [cartItems]);

  // Auto-calculate totalPrice và totalItems khi cartItems thay đổi
  useEffect(() => {
    const calculateTotals = () => {
      const price = cartItems.reduce((sum, item) => {
        return sum + (item.price * item.quantity);
      }, 0);

      const items = cartItems.reduce((sum, item) => {
        return sum + item.quantity;
      }, 0);

      setTotalPrice(price);
      setTotalItems(items);
    };

    calculateTotals();
  }, [cartItems]);

  // Add to Cart function
  const addToCart = (product, quantity = 1) => {
    try {
      setCartItems((prevItems) => {
        // Check if product already exists in cart
        const existingItemIndex = prevItems.findIndex(
          (item) => item.id === product.id
        );

        if (existingItemIndex !== -1) {
          // Product exists → Cộng dồn số lượng
          const updatedItems = [...prevItems];
          updatedItems[existingItemIndex] = {
            ...updatedItems[existingItemIndex],
            quantity: updatedItems[existingItemIndex].quantity + quantity,
          };
          console.log('✅ Updated quantity for:', product.title);
          return updatedItems;
        } else {
          // Product doesn't exist → Thêm mới
          const newItem = {
            id: product.id,
            title: product.title,
            author: product.author,
            price: product.price,
            image: product.image,
            quantity: quantity,
          };
          console.log('✅ Added to cart:', product.title);
          return [...prevItems, newItem];
        }
      });
    } catch (error) {
      console.error('❌ Error adding to cart:', error);
      throw error;
    }
  };

  // Remove from Cart function
  const removeFromCart = (productId) => {
    try {
      setCartItems((prevItems) => {
        const updatedItems = prevItems.filter((item) => item.id !== productId);
        console.log('✅ Removed from cart:', productId);
        return updatedItems;
      });
    } catch (error) {
      console.error('❌ Error removing from cart:', error);
    }
  };

  // Update quantity function
  const updateQuantity = (productId, newQuantity) => {
    try {
      if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
      }

      setCartItems((prevItems) => {
        const updatedItems = prevItems.map((item) => {
          if (item.id === productId) {
            return { ...item, quantity: newQuantity };
          }
          return item;
        });
        console.log('✅ Updated quantity for:', productId);
        return updatedItems;
      });
    } catch (error) {
      console.error('❌ Error updating quantity:', error);
    }
  };

  // Clear Cart function
  const clearCart = () => {
    try {
      setCartItems([]);
      localStorage.removeItem(CART_STORAGE_KEY);
      console.log('✅ Cart cleared');
    } catch (error) {
      console.error('❌ Error clearing cart:', error);
    }
  };

  // Get item count for a specific product
  const getItemQuantity = (productId) => {
    const item = cartItems.find((item) => item.id === productId);
    return item ? item.quantity : 0;
  };

  // Check if product is in cart
  const isInCart = (productId) => {
    return cartItems.some((item) => item.id === productId);
  };

  // Get total for specific item
  const getItemTotal = (productId) => {
    const item = cartItems.find((item) => item.id === productId);
    return item ? item.price * item.quantity : 0;
  };

  // Context value
  const value = {
    cartItems,
    totalPrice,
    totalItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getItemQuantity,
    isInCart,
    getItemTotal,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export default CartContext;
