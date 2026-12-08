
import React from "react";
import ProductCard from "../Components/ProductCard";

const products = [
  {
    id: 1,
    brand: "Roadster",
    name: "Men Casual T-Shirt",
    price: 499,
    originalPrice: 999,
    discount: 50,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
  },
  {
    id: 2,
    brand: "Fashion Wear",
    name: "Women Stylish Top",
    price: 699,
    originalPrice: 1399,
    discount: 50,
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500"
  },
  {
    id: 3,
    brand: "Classic",
    name: "Men Denim Jacket",
    price: 1199,
    originalPrice: 1999,
    discount: 40,
    image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=500"
  },
  {
    id: 4,
    brand: "Style Club",
    name: "Women Fashion Dress",
    price: 899,
    originalPrice: 1799,
    discount: 50,
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=500"
  }
];

function Home() {
  return (
    <div className="bg-white">

      {/* Hero Banner */}
      <section className="bg-pink-50 py-16 px-6 text-center">
        <p className="text-pink-600 font-bold tracking-widest">
          BIG FASHION FESTIVAL
        </p>

        <h1 className="text-4xl md:text-6xl font-extrabold mt-4 text-gray-800">
          FASHION SALE
        </h1>

        <h2 className="text-3xl font-bold text-pink-600 mt-3">
          UP TO 70% OFF
        </h2>

        <p className="mt-4 text-gray-600">
          Discover the latest fashion trends
        </p>

        <button className="bg-pink-600 text-white px-8 py-3 mt-6 rounded font-bold hover:bg-pink-700">
          SHOP NOW
        </button>
      </section>

      {/* Categories */}
      <section className="px-6 md:px-12 py-12">
        <h2 className="text-2xl font-bold mb-8">
          SHOP BY CATEGORY
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

          {["Men", "Women", "Kids", "Beauty"].map((category) => (
            <div
              key={category}
              className="bg-pink-50 rounded-lg p-8 text-center hover:bg-pink-100 cursor-pointer"
            >
              <h3 className="text-xl font-bold text-gray-800">
                {category}
              </h3>
              <p className="text-pink-600 mt-2">
                Explore Now →
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* Products */}
      <section className="px-6 md:px-12 py-10">
        <h2 className="text-2xl font-bold mb-8">
          TRENDING PRODUCTS
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}

        </div>
      </section>

    </div>
  );
}

export default Home;
