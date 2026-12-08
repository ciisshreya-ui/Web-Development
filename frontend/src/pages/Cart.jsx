
import { Link } from "react-router-dom";
import { useShop } from "../Context/ShopContext";

function Cart() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    cartTotal
  } = useShop();

  const deliveryCharge = cartTotal >= 999 || cart.length === 0 ? 0 : 99;
  const finalTotal = cartTotal + deliveryCharge;

  if (cart.length === 0) {
    return (
      <div className="container text-center py-24">
        <h1 className="text-3xl font-bold">Your Shopping Bag is Empty!</h1>
        <p className="text-gray-500 mt-3">
          Add some products to your shopping bag.
        </p>
        <Link
          to="/products"
          className="inline-block bg-pink-600 text-white px-8 py-3 mt-6 rounded"
        >
          CONTINUE SHOPPING
        </Link>
      </div>
    );
  }

  return (
    <main className="container py-12">
      <h1 className="text-3xl font-bold mb-8">My Shopping Bag</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-5">
          {cart.map((item) => (
            <div
              key={`${item.id}-${item.size}`}
              className="border rounded-lg p-4 flex gap-5"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-32 h-40 object-cover rounded"
              />

              <div className="flex-1">
                <h3 className="font-bold">{item.brand}</h3>
                <p className="text-gray-600 text-sm mt-1">{item.name}</p>

                <p className="text-sm mt-2">Size: {item.size}</p>

                <p className="font-bold mt-3">₹{item.price}</p>

                <div className="flex items-center gap-3 mt-4">
                  <span className="text-sm">Quantity:</span>

                  <button
                    onClick={() =>
                      updateQuantity(item.id, item.size, item.quantity - 1)
                    }
                    className="border rounded px-3 py-1"
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      updateQuantity(item.id, item.size, item.quantity + 1)
                    }
                    className="border rounded px-3 py-1"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => removeFromCart(item.id, item.size)}
                  className="text-red-500 text-sm mt-4"
                >
                  REMOVE
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="border rounded-lg p-6 h-fit">
          <h2 className="font-bold text-lg mb-5">PRICE DETAILS</h2>

          <div className="flex justify-between mb-3 text-sm">
            <span>Total MRP</span>
            <span>₹{cartTotal}</span>
          </div>

          <div className="flex justify-between mb-3 text-sm">
            <span>Delivery Charges</span>
            <span>
              {deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge}`}
            </span>
          </div>

          <div className="border-t pt-4 flex justify-between font-bold text-lg">
            <span>Total Amount</span>
            <span>₹{finalTotal}</span>
          </div>

          <Link
            to="/checkout"
            className="block text-center bg-pink-600 text-white py-3 mt-6 rounded font-bold"
          >
            PLACE ORDER
          </Link>
        </div>
      </div>
    </main>
  );
}

export default Cart;
