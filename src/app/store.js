import { configureStore } from "@reduxjs/toolkit";
import productReducer from "../features/cart/productSlice";
import cartReducer from "../features/cart/cartSlice";
import authReducer from "../features/cart/authSlice"

export const store = configureStore({
  reducer: {
    products: productReducer,
    cart: cartReducer,
    auth: authReducer,
  },
});
