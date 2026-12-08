
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("myntraUser"));

    if (!user || user.email !== email || user.password !== password) {
      alert("Invalid email or password");
      return;
    }

    localStorage.setItem(
      "myntraLoggedIn",
      JSON.stringify({
        name: user.name,
        email: user.email
      })
    );

    alert("Login Successful!");
    navigate("/profile");
  };

  return (
    <main className="min-h-[75vh] flex justify-center items-center bg-gray-50 py-12 px-4">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center">Login</h1>

        <p className="text-gray-500 text-center mt-2">
          Welcome back to Myntra
        </p>

        <form onSubmit={handleLogin} className="mt-8 space-y-5">
          <div>
            <label className="block font-semibold mb-2">Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border p-3 rounded outline-pink-500"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border p-3 rounded outline-pink-500"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-pink-600 text-white py-3 rounded font-bold"
          >
            LOGIN
          </button>
        </form>

        <p className="text-center text-sm mt-6">
          New to Myntra?{" "}
          <Link to="/signup" className="text-pink-600 font-bold">
            Create Account
          </Link>
        </p>
      </div>
    </main>
  );
}

export default Login;
