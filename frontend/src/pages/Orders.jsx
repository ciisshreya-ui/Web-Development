
import { Link } from "react-router-dom";

function Orders() {
  const orders = JSON.parse(localStorage.getItem("myntraOrders")) || [];

  return (
    <main className="container py-12">
      <h1 className="text-3xl font-bold mb-8">My Orders</h1>

      {orders.length === 0 ? (
        <div className="text-center py-20">
          <h2 className="text-2xl font-bold">No Orders Yet</h2>
          <p className="text-gray-500 mt-3">
            You haven't placed any orders yet.
          </p>

          <Link
            to="/products"
            className="inline-block bg-pink-600 text-white px-8 py-3 mt-6 rounded"
          >
            START SHOPPING
          </Link>
        </div>
      ) : (
        <div className="space-y-5">
          {orders.map((order) => (
            <div key={order.id} className="border rounded-lg p-5">
              <div className="flex justify-between flex-wrap gap-2">
                <h2 className="font-bold">Order #{order.id}</h2>
                <span className="text-green-600 font-semibold">
                  {order.status}
                </span>
              </div>

              <p className="text-gray-500 text-sm mt-2">
                Date: {order.date}
              </p>

              {order.items.map((item, index) => (
                <div key={`${item.id}-${index}`} className="flex gap-4 mt-5">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-24 object-cover rounded"
                  />
                  <div>
                    <h3 className="font-bold">{item.brand}</h3>
                    <p className="text-sm text-gray-600">{item.name}</p>
                    <p className="text-sm mt-1">
                      Size: {item.size} | Qty: {item.quantity}
                    </p>
                  </div>
                </div>
              ))}

              <p className="font-bold mt-5">
                Total: ₹{order.total}
              </p>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default Orders;
