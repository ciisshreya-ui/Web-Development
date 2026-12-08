import { useEffect, useState } from "react";
import API from "./api/axios";

function TestApi() {
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    API.get("/products")
      .then((res) => {
        setProducts(res.data);
        setMessage("Backend API Connected Successfully!");
      })
      .catch((error) => {
        console.error(error);
        setMessage("API Connection Failed!");
      });
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">{message}</h1>

      {products.map((product) => (
        <div key={product._id || product.id} className="border p-4 my-3">
          <h2>{product.name}</h2>
          <p>Price: ₹{product.price}</p>
        </div>
      ))}
    </div>
  );
}

export default TestApi;