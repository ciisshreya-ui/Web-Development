
import { Link, useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("myntraLoggedIn"));

  const handleLogout = () => {
    localStorage.removeItem("myntraLoggedIn");
    alert("Logout Successful!");
    navigate("/login");
  };

  if (!user) {
    return (
      <div className="container text-center py-24">
        <h2 className="text-2xl font-bold">Please Login First</h2>
        <Link
          to="/login"
          className="inline-block bg-pink-600 text-white px-8 py-3 mt-5 rounded"
        >
          LOGIN
        </Link>
      </div>
    );
  }

  return (
    <main className="container py-16">
      <div className="max-w-xl mx-auto border rounded-lg p-8 shadow-sm">
        <h1 className="text-3xl font-bold mb-8">My Profile</h1>

        <div className="bg-pink-50 rounded-full w-20 h-20 flex items-center justify-center text-3xl font-bold text-pink-600 mb-5">
          {user.name.charAt(0).toUpperCase()}
        </div>

        <h2 className="text-xl font-bold">{user.name}</h2>
        <p className="text-gray-500 mt-2">{user.email}</p>

        <div className="border-t mt-8 pt-6 space-y-4">
          <Link
            to="/orders"
            className="block border p-3 rounded hover:bg-gray-50"
          >
            My Orders
          </Link>

          <Link
            to="/wishlist"
            className="block border p-3 rounded hover:bg-gray-50"
          >
            My Wishlist
          </Link>

          <Link
            to="/cart"
            className="block border p-3 rounded hover:bg-gray-50"
          >
            My Shopping Bag
          </Link>

          <button
            onClick={handleLogout}
            className="w-full bg-pink-600 text-white py-3 rounded font-bold"
          >
            LOGOUT
          </button>
        </div>
      </div>
    </main>
  );
}

export default Profile;
