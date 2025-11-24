// app/cart/page.jsx
"use client";
import React, { useState } from "react";
import { assets } from "@/assets/assets";
import OrderSummary from "@/components/OrderSummary";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import { useAppContext } from "@/context/AppContext";
import LoginModal from "@/components/LoginModal";
import Link from "next/link";

const Cart = () => {
  const { user, cart, updateCartQuantity, removeFromCart, router } =
    useAppContext();

  const [showLogin, setShowLogin] = useState(false);

  // EMPTY CART — SHOW FOR BOTH GUEST & LOGGED IN
  if (cart.items.length === 0) {
    return (
      <>
        <Navbar />
        <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
          <Image
            src={assets.empty_cart}
            width={200}
            height={200}
            alt="Empty cart"
          />
          <p className="text-2xl mt-8 text-gray-700">Your cart is empty</p>
          <p className="text-gray-500 mt-2">
            Looks like you haven't added anything yet
          </p>
          <button
            onClick={() => router.push("/all-products")}
            className="mt-8 px-8 py-4 bg-orange-600 text-white rounded-lg font-medium hover:bg-orange-700 transition"
          >
            Shop Now
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="flex flex-col md:flex-row gap-10 px-6 md:px-16 lg:px-32 pt-14 mb-20">
        {/* CART ITEMS */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-8 border-b pb-6">
            <p className="text-3xl">
              Your <span className="font-bold text-orange-600">Cart</span>
            </p>
            <p className="text-lg text-gray-600">
              {cart.item_count} Item{cart.item_count > 1 && "s"}
            </p>
          </div>

          <div className="space-y-6">
            {cart.items.map((item) => {
              const imageUrl = item.primary_image
                ? `${process.env.NEXT_PUBLIC_API_URL}${item.primary_image}`
                : null; // ← null = no broken request

              return (
                <div
                  key={item.cart_item_id}
                  className="flex items-center gap-6 bg-white p-6 rounded-xl shadow-sm border"
                >
                  <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src={imageUrl || "/placeholder.jpg"} // fallback if null
                      alt={item.product_name}
                      width={96}
                      height={96}
                      className="w-full h-full object-cover"
                      unoptimized
                    />  
                  </div>

                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">
                      {item.product_name}
                    </h3>
                    {item.variant_name && (
                      <p className="text-sm text-gray-500">
                        {item.variant_name}
                      </p>
                    )}
                    <p className="text-xl font-bold mt-2">
                      ₦{Number(item.price).toLocaleString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() =>
                        updateCartQuantity(item.cart_item_id, item.quantity - 1)
                      }
                      className="w-10 h-10 rounded-full border hover:bg-gray-100 transition"
                    >
                      −
                    </button>
                    <span className="w-12 text-center font-medium">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        updateCartQuantity(item.cart_item_id, item.quantity + 1)
                      }
                      className="w-10 h-10 rounded-full border hover:bg-gray-100 transition"
                    >
                      +
                    </button>
                  </div>

                  <div className="text-right">
                    <p className="font-bold text-lg">
                      ₦{(item.price * item.quantity).toLocaleString()}
                    </p>
                    <button
                      onClick={() => removeFromCart(item.cart_item_id)}
                      className="text-red-600 text-sm mt-2 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            onClick={() => router.push("/all-products")}
            className="mt-8 flex items-center gap-2 text-orange-600 font-medium hover:gap-4 transition-all"
          >
            <Image src={assets.arrow_left} alt="back" width={20} height={20} />
            Continue Shopping
          </button>
        </div>

        {/* ORDER SUMMARY */}
        <div className="md:w-96">
          <OrderSummary />

          {/* GUEST CHECKOUT MESSAGE */}
          {!user && (
            <div className="mt-6 p-6 bg-blue-50 rounded-xl border border-blue-200">
              <p className="text-sm text-blue-800 font-medium">
                Checkout faster next time
              </p>
              <p className="text-sm text-blue-700 mt-1">
                Create an account or login after payment
              </p>
              <button
                onClick={() => setShowLogin(true)}
                className="mt-4 w-full py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
              >
                Login Now
              </button>
            </div>
          )}
        </div>
      </div>

      <LoginModal isOpen={showLogin} onClose={() => setShowLogin(false)} />
    </>
  );
};

export default Cart;
