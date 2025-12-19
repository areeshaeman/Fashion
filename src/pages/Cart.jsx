import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  increaseQty,
  decreaseQty,
} from "../features/cart/cartSlice";

const Cart = () => {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();

  const subTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const discount = subTotal * 0.1;
  const delivery = 50;
  const total = subTotal - discount + delivery;

  return (
    <section className="px-6 md:px-20 py-16 bg-gray-50">
      <h2 className="text-3xl font-semibold mb-10">
        Shopping Cart
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* LEFT : CART TABLE */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm p-6">
          {/* Header */}
          <div className="grid grid-cols-4 text-sm text-gray-500 pb-4 border-b">
            <span>Product</span>
            <span className="text-center">Quantity</span>
            <span className="text-center">Total</span>
            <span className="text-right">Action</span>
          </div>

          {/* Items */}
          <div className="space-y-6 mt-6">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-4 items-center"
              >
                {/* Product */}
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div>
                    <p className="font-medium">
                      {item.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      Set · Colour: Neutral
                    </p>
                  </div>
                </div>

                {/* Quantity */}
                <div className="flex justify-center">
                  <div className="flex items-center border rounded-full px-3 py-1 gap-4">
                    <button
                      onClick={() =>
                        dispatch(decreaseQty(item.id))
                      }
                      className="text-lg"
                    >
                      −
                    </button>
                    <span className="text-sm">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        dispatch(increaseQty(item.id))
                      }
                      className="text-lg"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Price */}
                <p className="text-center font-medium">
                  ${item.price * item.quantity}
                </p>

                {/* Remove */}
                <button
                  onClick={() =>
                    dispatch(removeFromCart(item.id))
                  }
                  className="text-right text-gray-500 hover:text-black"
                >
                  🗑
                </button>
              </div>
            ))}
          </div>

          {/* Update Button */}
          <button className="mt-8 px-8 py-3 bg-black text-white rounded-full text-sm">
            Update Cart
          </button>
        </div>

        {/* RIGHT : ORDER SUMMARY */}
        <div className="bg-white rounded-2xl shadow-sm p-6 h-fit">
          <h3 className="text-lg font-semibold mb-6">
            Order Summary
          </h3>

          {/* Voucher */}
          <div className="flex gap-2 mb-6">
            <input
              type="text"
              placeholder="Discount voucher"
              className="border rounded-full px-4 py-2 text-sm w-full"
            />
            <button className="px-6 py-2 border rounded-full text-sm">
              Apply
            </button>
          </div>

          {/* Price Details */}
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span>Sub Total</span>
              <span>${subTotal}</span>
            </div>
            <div className="flex justify-between text-gray-500">
              <span>Discount (10%)</span>
              <span>- ${discount}</span>
            </div>
            <div className="flex justify-between text-gray-500">
              <span>Delivery fee</span>
              <span>${delivery}</span>
            </div>
          </div>

          <hr className="my-6" />

          <div className="flex justify-between font-semibold text-lg mb-6">
            <span>Total</span>
            <span>${total}</span>
          </div>

          <p className="text-xs text-gray-500 mb-6">
            ✔ 90 Day Limited Warranty against manufacturer defects
          </p>

          <button className="w-full bg-black text-white py-4 rounded-full text-sm">
            Checkout Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default Cart;
