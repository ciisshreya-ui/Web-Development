
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useShop } from "../Context/ShopContext";

function Checkout() {
  const { cart, cartTotal, setCart } = useShop();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");
  const [payment, setPayment] = useState("COD");

  const deliveryCharge = cartTotal >= 999 || cart.length === 0 ? 0 : 99;
  const finalTotal = cartTotal + deliveryCharge;

  const handleOrder = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty!");
      navigate("/products");
      return;
    }

    const order = {
      id: Date.now(),
      date: new Date().toLocaleDateString(),
      name,
      phone,
      address,
      city,
      pincode,
      payment,
      items: cart,
      total: finalTotal,
      status: "Order Placed"
    };

    const previousOrders =
      JSON.parse(localStorage.getItem("myntraOrders")) || [];

    localStorage.setItem(
      "myntraOrders",
      JSON.stringify([order, ...previousOrders])
    );

    setCart([]);

    alert("Order placed successfully!");
    navigate("/orders");
  };

  if (cart.length === 0) {
    return (
      <div className="container text-center py-20">
        <h2 className="text-2xl font-bold">Your cart is empty</h2>
        <Link to="/products" className="text-pink-600 underline mt-4 inline-block">
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <main className="container py-12">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <form
          onSubmit={handleOrder}
          className="lg:col-span-2 border rounded-lg p-6 space-y-5"
        >
          <h2 className="text-xl font-bold">Delivery Address</h2>

          <div>
            <label className="block font-semibold mb-2">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border p-3 rounded"
              placeholder="Enter your name"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">Phone Number</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border p-3 rounded"
              placeholder="10 digit mobile number"
              pattern="[0-9]{10}"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">Address</label>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full border p-3 rounded"
              placeholder="House number, street, area"
              rows="3"
              required
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold mb-2">City</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full border p-3 rounded"
                placeholder="Enter city"
                required
              />
            </div>

            <div>
              <label className="block font-semibold mb-2">Pincode</label>
              <input
                type="text"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                className="w-full border p-3 rounded"
                placeholder="6 digit pincode"
                pattern="[0-9]{6}"
                required
              />
            </div>
          </div>

          <h2 className="text-xl font-bold pt-4">Payment Method</h2>

          <label className="flex items-center gap-3 border p-4 rounded">
            <input
              type="radio"
              value="COD"
              checked={payment === "COD"}
              onChange={(e) => setPayment(e.target.value)}
            />
            Cash on Delivery
          </label>

          <label className="flex items-center gap-3 border p-4 rounded">
            <input
              type="radio"
              value="Online"
              checked={payment === "Online"}
              onChange={(e) => setPayment(e.target.value)}
            />
            Online Payment (Demo Only)
          </label>

          <button
            type="submit"
            className="w-full bg-pink-600 text-white py-3 rounded font-bold"
          >
            PLACE ORDER
          </button>
        </form>

        <div className="border rounded-lg p-6 h-fit">
          <h2 className="text-xl font-bold mb-5">Order Summary</h2>

          <p className="flex justify-between mb-3">
            <span>Price</span>
            <span>₹{cartTotal}</span>
          </p>

          <p className="flex justify-between mb-3">
            <span>Delivery</span>
            <span>{deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge}`}</span>
          </p>

          <div className="border-t pt-4 flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>₹{finalTotal}</span>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Checkout;
