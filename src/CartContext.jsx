// src/CartContext.jsx
import React, { createContext, useReducer, useContext } from 'react';

const initialState = {
  cart: [],
  totalAmount: 0,
};

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingItem = state.cart.find(
        (item) => item.id === action.payload.id
      );

      if (existingItem) {
        const updatedCart = state.cart.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
        return {
          ...state,
          cart: updatedCart,
          totalAmount: state.totalAmount + action.payload.price,
        };
      } else {
        return {
          ...state,
          cart: [...state.cart, { ...action.payload, quantity: 1 }],
          totalAmount: state.totalAmount + action.payload.price,
        };
      }
    }

    case 'CLEAR_CART':
      return {
        ...state,
        cart: [],
        totalAmount: 0,
      };

    default:
      return state;
  }
};

const CartContext = createContext(initialState);

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const addItem = (item) => {
    dispatch({ type: 'ADD_ITEM', payload: item });
  };

  // Checkout function – called from CheckoutPage
  const checkoutOrder = async (customerDetails) => {
    const API_URL =
      'https://50zmc1d46b.execute-api.us-east-1.amazonaws.com/order';

    const subTotal = state.totalAmount;
    const gst = Math.round(subTotal * 0.05); // 5% GST
    const deliveryFee = subTotal > 0 ? 30 : 0;
    const grandTotal = subTotal + gst + deliveryFee;

    const orderData = {
      items: state.cart.map((item) => ({
        name: item.name,
        qty: item.quantity,
        price: item.price,
      })),
      subTotal,
      gst,
      deliveryFee,
      amount: grandTotal, // final amount for Lambda / billing
      customerName: customerDetails.name,
      customerPhone: customerDetails.phone,
      customerAddress: customerDetails.address,
    };

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData),
      });

      const result = await response.json().catch(() => ({}));

      if (response.ok) {
        dispatch({ type: 'CLEAR_CART' });
        return { success: true, orderId: result.orderId || 'N/A' };
      } else {
        return {
          success: false,
          error: result.error || 'Server error, please try again.',
        };
      }
    } catch (e) {
      return {
        success: false,
        error: 'Network connection error. Please check your internet.',
      };
    }
  };

  return (
    <CartContext.Provider value={{ state, addItem, checkoutOrder }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
