
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import products from "../data/product";
import ProductCard from "../Components/ProductCard";

function Products() {
  const [searchParams] = useSearchParams();

  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "";

  const [sort, setSort] = useState("default");
  const [selectedCategory, setSelectedCategory] = useState(category);

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.brand.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        !selectedCategory || product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [search, selectedCategory, sort]);

  return (
    <main className="container py-10">
      <h1 className="text-3xl font-bold mb-2">Fashion Products</h1>

      <p className="text-gray-500 mb-7">
        Home / Products / {selectedCategory || "All"}
      </p>

      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div className="flex flex-wrap gap-2">
          {["", "Men", "Women", "Kids", "Beauty"].map((item) => (
            <button
              key={item || "All"}
              onClick={() => setSelectedCategory(item)}
              className={`px-4 py-2 rounded border text-sm ${
                selectedCategory === item
                  ? "bg-pink-600 text-white border-pink-600"
                  : "bg-white text-gray-700"
              }`}
            >
              {item || "All"}
            </button>
          ))}
        </div>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border p-2 rounded outline-none"
        >
          <option value="default">Sort By: Recommended</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>

      <p className="mb-5 text-gray-600">
        {filteredProducts.length} Products Found
      </p>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <h2 className="text-xl font-bold">No Products Found</h2>
          <p className="text-gray-500 mt-2">
            Try another search or category.
          </p>
        </div>
      )}
    </main>
  );
}

export default Products;
