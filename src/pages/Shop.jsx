
import { useState } from "react";
import useProducts from "../hooks/useProducts";

function Shop() {
  const { products, loading, error } = useProducts();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("All");

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesLocation =
      selectedLocation === "All" ||
      product.origin === selectedLocation;

    return matchesSearch && matchesLocation;
  });

  return (
    <main className="shop-page">
      <header className="shop-header">
        <h1>Our Coffee Collection</h1>
        <p>Discover quality coffee from different locations.</p>
      </header>

      <section className="shop-controls">
        <input
          type="text"
          placeholder="Search for coffee..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />

        <select
          value={selectedLocation}
          onChange={(e) => setSelectedLocation(e.target.value)}
          className="location-select"
        >
          <option value="All">All Locations</option>
          <option value="Location 1">Location 1</option>
          <option value="Location 2">Location 2</option>
          <option value="Location 3">Location 3</option>
          <option value="Location 4">Location 4</option>
        </select>
      </section>

      {loading && <p>Loading coffee products...</p>}

      {error && <p className="error-message">{error}</p>}

      {!loading && !error && (
        <section className="product-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                {product.image && (
                  <img src={product.image} alt={product.name} />
                )}

                <div className="product-info">
                  <h2>{product.name}</h2>
                  <p>{product.description}</p>

                  <span className="product-origin">
                    Origin: {product.origin}
                  </span>

                  <div className="product-bottom">
                    <strong>
                      KSh {Number(product.price).toLocaleString()}
                    </strong>
                    <button>View Details</button>
                  </div>
                </div>
              </article>
            ))
          ) : (
            <p className="no-products">No coffee products found.</p>
          )}
        </section>
      )}
    </main>
  );
}

export default Shop;
