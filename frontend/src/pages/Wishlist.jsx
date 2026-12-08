
import { Link } from "react-router-dom";
import { useShop } from "../Context/ShopContext";

function Wishlist() {
  const { wishlist, removeFromWishlist, addToCart } = useShop();

  return (
    <main className="container py-12">
      <h1 className="text-3xl font-bold mb-8">My Wishlist</h1>

      {wishlist.length === 0 ? (
        <div className="text-center py-20">
          <h2 className="text-2xl font-bold">Your Wishlist is Empty</h2>
          <p className="text-gray-500 mt-3">
            Save your favourite products here.
          </p>
          <Link
            to="/products"
            className="inline-block bg-pink-600 text-white px-8 py-3 mt-6 rounded"
          >
            EXPLORE PRODUCTS
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {wishlist.map((product) => (
            <div key={product.id} className="border rounded-lg overflow-hidden">
              <Link to={`/product/${product.id}`}>
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover"
                />
              </Link>

              <div className="p-4">
                <h3 className="font-bold">{product.brand}</h3>
                <p className="text-sm text-gray-600 mt-1">{product.name}</p>
                <p className="font-bold mt-2">₹{product.price}</p>

                <button
                  onClick={() => {
                    addToCart(product, product.sizes[0]);
                    alert("Added to bag!");
                  }}
                  className="w-full border border-pink-600 text-pink-600 py-2 mt-4 rounded"
                >
                  ADD TO BAG
                </button>

                <button
                  onClick={() => removeFromWishlist(product.id)}
                  className="w-full text-red-500 text-sm mt-3"
                >
                  REMOVE
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default Wishlist;
