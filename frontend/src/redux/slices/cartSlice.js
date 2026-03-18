import { createSlice } from '@reduxjs/toolkit';

const cartItemsFromStorage = localStorage.getItem('cartItems')
  ? JSON.parse(localStorage.getItem('cartItems'))
  : [];

const initialState = {
  cartItems: cartItemsFromStorage,
  shippingAddress: localStorage.getItem('shippingAddress')
    ? JSON.parse(localStorage.getItem('shippingAddress'))
    : {},
  paymentMethod: 'Card',
  totalPrice: cartItemsFromStorage.reduce((acc, item) => acc + item.price * item.quantity, 0),
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const existItem = state.cartItems.find((x) => x.product === item.product);

      if (existItem) {
        state.cartItems = state.cartItems.map((x) => {
          if (x.product === existItem.product) {
            const newQty = x.quantity + (item.quantity || 1);
            return { ...x, quantity: newQty > x.stock ? x.stock : newQty };
          }
          return x;
        });
      } else {
        state.cartItems.push(item);
      }

      state.totalPrice = state.cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
      localStorage.setItem('cartItems', JSON.stringify(state.cartItems));
    },
    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter((x) => x.product !== action.payload);
      state.totalPrice = state.cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
      localStorage.setItem('cartItems', JSON.stringify(state.cartItems));
    },
    saveShippingAddress: (state, action) => {
      state.shippingAddress = action.payload;
      localStorage.setItem('shippingAddress', JSON.stringify(action.payload));
    },
    savePaymentMethod: (state, action) => {
      state.paymentMethod = action.payload;
    },
    clearCart: (state) => {
      state.cartItems = [];
      state.totalPrice = 0;
      localStorage.removeItem('cartItems');
    },
    updateQuantity: (state, action) => {
        const { id, quantity } = action.payload;
        const item = state.cartItems.find((x) => x.product === id);
        if (item) {
            item.quantity = quantity;
        }
        state.totalPrice = state.cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
        localStorage.setItem('cartItems', JSON.stringify(state.cartItems));
    }
  },
});

export const { 
    addToCart, 
    removeFromCart, 
    saveShippingAddress, 
    savePaymentMethod, 
    clearCart, 
    updateQuantity 
} = cartSlice.actions;

export default cartSlice.reducer;
