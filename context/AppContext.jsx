// context/AppContext.js
"use client";
import { useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";
import { toast } from "react-hot-toast";

const AppContext = createContext();

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context)
    throw new Error("useAppContext must be used within AppContextProvider");
  return context;
};

export const AppContextProvider = ({ children }) => {
  const currency = process.env.NEXT_PUBLIC_CURRENCY || "₦";
  const router = useRouter();

  // STATE
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState({
    items: [],
    total: 0,
    item_count: 0,
    cart_id: null,
  });

  // FETCH USER (check login status)
  const fetchUser = async () => {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/auth/me`,
        {
          credentials: "include",
        }
      );
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
      } else {
        setUser(null);
      }
    } catch (err) {
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  // FETCH CART — WORKS FOR GUESTS & LOGGED-IN USERS
  const fetchCart = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/cart`, {
        credentials: "include", // Sends guest cookie automatically
      });

      if (res.ok) {
        const data = await res.json();
        setCart({
          items: data.items || [],
          total: data.total || 0,
          item_count: data.item_count || 0,
          cart_id: data.cart_id || null,
        });
      } else {
        setCart({ items: [], total: 0, item_count: 0, cart_id: null });
      }
    } catch (err) {
      console.error("Failed to fetch cart:", err);
      setCart({ items: [], total: 0, item_count: 0, cart_id: null });
    }
  };

  // ADD TO CART — GUESTS CAN NOW ADD!
  const addToCart = async (productId, quantity = 1) => {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/cart/add`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ product_id: productId, quantity }),
          credentials: "include", // This sends guest cookie if no login
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to add to cart");
      }

      toast.success("Added to cart!");
      await fetchCart(); // Always refresh — works for guest too
    } catch (err) {
      toast.error(err.message || "Failed to add to cart");
    }
  };

  // UPDATE CART QUANTITY
  const updateCartQuantity = async (cartItemId, quantity) => {
    if (quantity < 1) {
      await removeFromCart(cartItemId);
      return;
    }

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/cart/update`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ cart_item_id: cartItemId, quantity }),
          credentials: "include",
        }
      );

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Update failed");
      }

      await fetchCart();
    } catch (err) {
      toast.error(err.message || "Failed to update cart");
    }
  };

  // REMOVE ITEM
  const removeFromCart = async (cartItemId) => {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/cart/remove`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ cart_item_id: cartItemId }),
          credentials: "include",
        }
      );

      if (!res.ok) throw new Error("Remove failed");

      toast.success("Removed from cart");
      await fetchCart();
    } catch (err) {
      toast.error("Failed to remove item");
    }
  };

  // CART HELPERS
  const getCartCount = () => cart.item_count || 0;
  const getCartTotal = () => cart.total || 0;

  // LOGIN — WITH CART MERGE
  const login = async (email, password) => {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
          credentials: "include",
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Login failed");

      await fetchUser();
      await fetchCart(); // This will show merged cart!

      toast.success("Welcome back! Your cart has been restored");
      router.push("/");
    } catch (err) {
      toast.error(err.message || "Login failed");
      throw err;
    }
  };

  // LOGOUT — CLEARS EVERYTHING
  const logout = async () => {
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/logout`, {
        method: "POST",
        credentials: "include",
      });
    } catch (err) {
      console.log("Logout error (non-critical):", err);
    }

    // Clear cookies
    document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;";
    document.cookie =
      "guest_customer_id=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;";

    setUser(null);
    setCart({ items: [], total: 0, item_count: 0, cart_id: null });
    toast.success("Logged out successfully");
    router.push("/");
  };

  // FETCH PRODUCTS
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/products`
        );
        if (res.ok) {
          const data = await res.json();
          setProducts(data);
        }
      } catch (err) {
        console.error("Failed to load products:", err);
      }
    };
    fetchProducts();
  }, []);

  // INITIAL LOAD
  useEffect(() => {
    fetchUser();
  }, []);

  // FETCH CART ON USER CHANGE OR MOUNT
  useEffect(() => {
    fetchCart();
  }, [user]);

  // OPTIONAL: Auto-refresh cart every 30s
  useEffect(() => {
    const interval = setInterval(fetchCart, 30000);
    return () => clearInterval(interval);
  }, []);

  const value = {
    currency,
    router,
    user,
    isLoading,
    login,
    logout,
    products,
    cart,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    getCartCount,
    getCartTotal,
    fetchCart,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
