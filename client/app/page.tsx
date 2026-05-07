"use client";

import { useState } from "react";

const products = [
  {
    id: 1,
    title: "ASUS ROG Gaming Laptop",
    price: 1500,
    rating: 5,
    category: "Gaming",
    sale: true,
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853",
  },

  {
    id: 2,
    title: "MacBook Pro",
    price: 2200,
    rating: 5,
    category: "Apple",
    sale: false,
    image:
      "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?q=80&w=1200&auto=format&fit=crop",
  },

  {
    id: 3,
    title: "Dell XPS 15",
    price: 1800,
    rating: 4,
    category: "Business",
    sale: true,
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475",
  },

  {
    id: 4,
    title: "HP Victus",
    price: 1300,
    rating: 4,
    category: "Gaming",
    sale: false,
    image:
      "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function Home() {

  const [cart, setCart] = useState<any[]>([]);
  const [showCart, setShowCart] = useState(false);

  const addToCart = (product: any) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (id: number) => {
    setCart(cart.filter((item, index) => index !== id));
  };

  const totalPrice = cart.reduce(
    (total, item) => total + item.price,
    0
  );

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <nav className="bg-black text-white p-5 flex flex-col md:flex-row justify-between items-center gap-4 sticky top-0 z-50">

        <h1 className="text-4xl font-extrabold text-orange-400">
          APP_SHOP
        </h1>

        <input
          type="text"
          placeholder="Search laptops..."
          className="w-full md:w-1/3 px-5 py-3 rounded-xl text-black outline-none"
        />

        <div className="space-x-6 flex items-center text-lg">

          <button className="hover:text-orange-400 transition">
            Home
          </button>

          <button className="hover:text-orange-400 transition">
            Products
          </button>

          <button
            onClick={() => setShowCart(!showCart)}
            className="relative hover:text-orange-400 transition"
          >
            Cart

            <span className="absolute -top-3 -right-5 bg-orange-500 text-xs px-2 py-1 rounded-full">
              {cart.length}
            </span>

          </button>

          <button className="hover:text-orange-400 transition">
            Login
          </button>

        </div>

      </nav>

      {/* Cart Sidebar */}
      {showCart && (
        <div className="fixed right-0 top-0 h-full w-96 bg-white shadow-2xl z-50 p-6 overflow-y-auto">

          <div className="flex justify-between items-center mb-6">

            <h2 className="text-3xl font-bold">
              Your Cart
            </h2>

            <button
              onClick={() => setShowCart(false)}
              className="text-red-500 text-2xl"
            >
              ✕
            </button>

          </div>

          {cart.length === 0 ? (
            <p className="text-gray-500">
              Cart is empty
            </p>
          ) : (
            <>
              {cart.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 mb-6 border-b pb-4"
                >

                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-24 h-24 object-cover rounded-xl"
                  />

                  <div className="flex-1">

                    <h3 className="font-bold">
                      {item.title}
                    </h3>

                    <p className="text-orange-500 font-bold">
                      ${item.price}
                    </p>

                    <button
                      onClick={() => removeFromCart(index)}
                      className="text-red-500 mt-2"
                    >
                      Remove
                    </button>

                  </div>

                </div>
              ))}

              <div className="mt-10">

                <h2 className="text-2xl font-bold mb-4">
                  Total: ${totalPrice}
                </h2>

                <button className="bg-orange-500 text-white w-full py-4 rounded-xl text-lg hover:bg-orange-600 transition">
                  Checkout
                </button>

              </div>
            </>
          )}

        </div>
      )}

      {/* Hero */}
      <section className="bg-gradient-to-r from-black to-gray-900 text-white text-center py-24">

        <h2 className="text-6xl font-extrabold mb-6">
          Best Laptop Deals
        </h2>

        <p className="text-xl text-gray-300 mb-8">
          Discover premium laptops with amazing discounts
        </p>

        <button className="bg-orange-500 px-10 py-4 rounded-xl text-xl hover:bg-orange-600 transition">
          Shop Now
        </button>

      </section>

      {/* Categories */}
      <section className="flex flex-wrap justify-center gap-4 py-10">

        <button className="bg-white px-6 py-3 rounded-full shadow hover:bg-orange-500 hover:text-white transition">
          Gaming
        </button>

        <button className="bg-white px-6 py-3 rounded-full shadow hover:bg-orange-500 hover:text-white transition">
          Apple
        </button>

        <button className="bg-white px-6 py-3 rounded-full shadow hover:bg-orange-500 hover:text-white transition">
          Business
        </button>

      </section>

      {/* Products */}
      <section className="p-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-3xl shadow-xl overflow-hidden hover:scale-105 transition duration-300 relative"
          >

            {product.sale && (
              <span className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm">
                SALE
              </span>
            )}

            <img
              src={product.image}
              alt={product.title}
              className="h-64 w-full object-cover"
            />

            <div className="p-5">

              <p className="text-sm text-gray-500 mb-1">
                {product.category}
              </p>

              <h3 className="text-2xl font-bold mb-2">
                {product.title}
              </h3>

              <div className="flex text-yellow-400 mb-3">
                {"⭐".repeat(product.rating)}
              </div>

              <p className="text-orange-500 font-bold text-2xl mb-4">
                ${product.price}
              </p>

              <button
                onClick={() => addToCart(product)}
                className="bg-black text-white w-full py-3 rounded-xl hover:bg-gray-800 transition"
              >
                Add To Cart
              </button>

            </div>

          </div>
        ))}

      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white text-center py-8">

        <h2 className="text-2xl font-bold text-orange-400 mb-2">
          APP_SHOP
        </h2>

        <p className="text-gray-400">
          © 2026 APP_SHOP - All Rights Reserved
        </p>

      </footer>

    </div>
  );
}