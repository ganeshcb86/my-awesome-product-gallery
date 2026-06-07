import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import SearchBar from "./components/SearchBar";
import ProductCard from "./components/ProductCard";
import Header from "./components/Header";
function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  useEffect(() => {
    console.log("App component mounted");
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        console.log("Fetched products:", data);
        setProducts(data);
      });
  }, []);
    const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div className="max-w-6xl mx-auto p-6">
      <Header/>
      <br/>
      <h1 className="text-3xl font-bold mb-6 text-center">
        My Awesome Product Gallery
      </h1>
      <SearchBar search={search} setSearch={setSearch} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {products && products.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>
    </div>
  );
}
export default App;