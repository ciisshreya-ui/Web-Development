
import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import products from "../data/product.jsx";
import { useShop } from "../Context/ShopContext";

function ProductDetails() {
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id));

  const [selectedSize, setSelectedSize] = useState("");

  const { addToCart, addToWishlist } = useShop();

  if (!product) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold">Product Not Found</h2>
        <Link to="/products" className="text-pink-600 underline mt-4 inline-block">
          Back to Products
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size");
      return;
    }

    addToCart(product, selectedSize);
    alert("Product added to bag!");
  };

  return (
    <main className="container py-12">
      <div className="grid md:grid-cols-2 gap-10">
        <img
          src={product.image}
          alt={product.name}
          className="w-full max-h-600px object-cover rounded-lg"
        />

        <div>
          <h2 className="text-3xl font-bold">{product.brand}</h2>
          <p className="text-gray-500 text-lg mt-2">{product.name}</p>

          <p className="mt-5 text-2xl font-bold">
            ₹{product.price}
            <span className="text-gray-400 line-through text-base ml-3">
              ₹{product.originalPrice}
            </span>
          </p>

          <p className="text-green-600 mt-2 font-semibold">
            {Math.round(
              ((product.originalPrice - product.price) /
                product.originalPrice) * 100
            )}% OFF
          </p>

          <p className="mt-5">⭐ {product.rating} / 5</p>

          <h3 className="font-bold mt-8 mb-3">SELECT SIZE</h3>

          <div className="flex flex-wrap gap-3">
            {product.sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`border rounded-full w-12 h-12 ${
                  selectedSize === size
                    ? "border-pink-600 text-pink-600 font-bold"
                    : "border-gray-300"
                }`}
              >
                {size}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-4 mt-8">
            <button
              onClick={handleAddToCart}
              className="bg-pink-600 text-white px-8 py-3 rounded font-bold"
            >
              ADD TO BAG
            </button>

            <button
              onClick={() => {
                addToWishlist(product);
                alert("Added to wishlist!");
              }}
              className="border px-8 py-3 rounded font-bold"
            >
              WISHLIST
            </button>
          </div>

          <div className="border-t mt-10 pt-6">
            <h3 className="font-bold mb-2">PRODUCT DETAILS</h3>
            <p className="text-gray-600">
              Brand: {product.brand}
            </p>
            <p className="text-gray-600">
              Category: {product.category}
            </p>
            <p className="text-gray-600">
              Easy returns and quality fashion products.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;
