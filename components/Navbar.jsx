// components/Navbar.jsx
"use client";
import React, { useState, useEffect } from "react";
import { assets } from "@/assets/assets";
import Link from "next/link";
import { useAppContext } from "@/context/AppContext";
import Image from "next/image";
import LoginModal from "@/components/LoginModal";

const Navbar = () => {
  const { user, logout, cart, router } = useAppContext(); // ← Now reacts to cart changes!
  const [showLogin, setShowLogin] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  // This will update LIVE when cart changes
  const cartCount = cart.item_count || 0;

  // Optional: Force re-render on cart change (extra safe)
  useEffect(() => {}, [cart]);

  return (
    <>
      <nav className="flex items-center justify-between px-6 md:px-16 lg:px-32 py-3 shadow-lg text-gray-700">
        {/* Logo */}
        <Image
          className="cursor-pointer w-40 md:w-40"
          onClick={() => router.push("/")}
          src={assets.logo}
          alt="logo"
        />

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-4 lg:gap-8">
          <Link href="/" className="hover:text-gray-900 transition font-bold">
            Home
          </Link>
          <Link
            href="/all-products"
            className="hover:text-gray-900 transition font-bold"
          >
            Shop
          </Link>
          <Link
            href="/contact"
            className="hover:text-gray-900 transition font-bold"
          >
            Contact
          </Link>
        </div>

        {/* Right Icons - Desktop */}
        <ul className="hidden md:flex items-center gap-6">
          {/* Cart with LIVE Badge */}
          <Link href="/cart" className="relative">
            <Image className="w-6 h-6" src={assets.cart_icon} alt="cart" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Profile / Login */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setShowProfile(!showProfile)}
                className="flex items-center gap-2 hover:text-gray-900 transition font-medium"
              >
                <Image src={assets.user_icon} alt="user" className="w-6 h-6" />
                <span>{user.first_name || user.firstName}</span>
              </button>

              {showProfile && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border py-2 z-50">
                  <Link
                    href="/profile"
                    className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() => setShowProfile(false)}
                  >
                    My Profile
                  </Link>
                  <Link
                    href="/orders"
                    className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() => setShowProfile(false)}
                  >
                    My Orders
                  </Link>
                  <hr className="my-1" />
                  <button
                    onClick={() => {
                      logout();
                      setShowProfile(false);
                    }}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600 font-medium"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => setShowLogin(true)}
              className="flex items-center gap-2 hover:text-gray-900 transition font-medium"
            >
              <Image src={assets.user_icon} alt="login" className="w-6 h-6" />
              Login
            </button>
          )}
        </ul>

        {/* Mobile */}
        <div className="flex items-center md:hidden gap-4">
          <Link href="/cart" className="relative">
            <Image className="w-6 h-6" src={assets.cart_icon} alt="cart" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {user ? (
            <button onClick={() => setShowProfile(!showProfile)}>
              <Image src={assets.user_icon} alt="user" className="w-6 h-6" />
            </button>
          ) : (
            <button onClick={() => setShowLogin(true)}>
              <Image src={assets.user_icon} alt="login" className="w-6 h-6" />
            </button>
          )}
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {showProfile && user && (
        <div className="md:hidden fixed inset-x-0 top-16 bg-white shadow-lg border-t z-50 py-4 px-6">
          <p className="font-semibold mb-3">
            Hi, {user.first_name || user.firstName}!
          </p>
          <Link
            href="/profile"
            className="block py-2"
            onClick={() => setShowProfile(false)}
          >
            My Profile
          </Link>
          <Link
            href="/orders"
            className="block py-2"
            onClick={() => setShowProfile(false)}
          >
            My Orders
          </Link>
          <hr className="my-2" />
          <button
            onClick={() => {
              logout();
              setShowProfile(false);
            }}
            className="text-red-600 py-2 w-full text-left font-medium"
          >
            Logout
          </button>
        </div>
      )}

      <LoginModal isOpen={showLogin} onClose={() => setShowLogin(false)} />
    </>
  );
};

export default Navbar;
