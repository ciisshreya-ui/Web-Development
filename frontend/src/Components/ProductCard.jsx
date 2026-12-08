
import React from "react";
import { Heart } from "lucide-react";

function ProductCard({ product }) {
  return (
    <div className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition">

      <div className="relative">
        <img
          src={product.image} 
          alt={product.name}
          className="w-full h-64 object-cover"
        />

        <button className="absolute top-3 right-3 bg-white rounded-full p-2 shadow">
          <Heart size={18} />
        </button>
      </div>

      <div className="p-3">
        <h3 className="font-bold text-gray-800">
          {product.brand}
        </h3>

        <p className="text-sm text-gray-500 mt-1">
          {product.name}
        </p>

        <p className="font-bold mt-2">
          ₹{product.price}
          <span className="text-gray-400 line-through text-xs ml-2">
            ₹{product.originalPrice}
          </span>
          <span className="text-green-600 text-xs ml-2">
            {product.discount}% OFF
          </span>
        </p>

        <button className="w-full bg-pink-600 text-white py-2 rounded mt-3 hover:bg-pink-700">
          ADD TO BAG
        </button>
      </div>

    </div>
  );
}

export default ProductCard;
