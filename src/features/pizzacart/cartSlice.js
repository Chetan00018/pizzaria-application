import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartItems: [],
};

const saveCart = (cart) => {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if (!currentUser) return;
  localStorage.setItem(`cart_${currentUser.email}`, JSON.stringify(cart));
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    setCart(state, action) {
      state.cartItems = action.payload;
    },

    addToCart(state, action) {
      const pizza = action.payload;
      if (pizza.isCustom) {
        state.cartItems.push({
          ...pizza,
          quantity: 1,
        });

        saveCart(state.cartItems);
        return;
      }

      const existingPizza = state.cartItems.find(
        (item) => item.id === pizza.id && item.isCustom === false,
      );

      if (existingPizza) {
        existingPizza.quantity += 1;
      } else {
        state.cartItems.push({
          ...pizza,
          quantity: 1,
        });
      }

      saveCart(state.cartItems);
    },

    increaseQuantity(state, action) {
      const item = state.cartItems.find((item) => item.id === action.payload);
      if (item) {
        item.quantity += 1;
      }
      saveCart(state.cartItems);
    },

    decreaseQuantity(state, action) {
      const item = state.cartItems.find((item) => item.id === action.payload);
      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
      saveCart(state.cartItems);
    },

    removeFromCart(state, action) {
      state.cartItems = state.cartItems.filter(
        (item) => item.id !== action.payload,
      );
      saveCart(state.cartItems);
    },

    clearCart(state) {
      state.cartItems = [];
      saveCart(state.cartItems);
    },
  },
});

export const {
  setCart,
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
