import { useState, useEffect } from "react";
import ProductGrid from "./components/ProductGrid";
import AdminPanel from "./components/AdminPanel";
import productsData from "./data/products.json";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    setProducts(productsData);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-blue-600 text-white p-4 text-center text-2xl font-bold">
        PC Store
      </header>
      <div className="max-w-7xl mx-auto">
        <AdminPanel products={products} setProducts={setProducts} />
        <ProductGrid products={products} />
      </div>
    </div>
  );
}

export default App;