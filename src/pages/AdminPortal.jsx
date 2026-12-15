
import { useState } from "react";
import useProducts from "../hooks/useProducts";

function AdminPortal() {
  const { products, loading, error: fetchError, addProduct, updateProduct, deleteProduct } = useProducts();

  const emptyForm = {
    name: "",
    description: "",
    origin: "",
    price: "",
    image: "",
  };

  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setMessage("");
      setError("");

      const productData = {
        ...formData,
        price: Number(formData.price),
      };

      if (editingId) {
        await updateProduct(editingId, productData);
        setMessage("Coffee product updated successfully!");
        setEditingId(null);
      } else {
        await addProduct(productData);
        setMessage("Coffee product added successfully!");
      }

      setFormData(emptyForm);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (product) => {
    setEditingId(product.id);

    setFormData({
      name: product.name,
      description: product.description,
      origin: product.origin,
      price: String(product.price),
      image: product.image || "",
    });

    setMessage("");
    setError("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this coffee product?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setMessage("");

      await deleteProduct(id);
      setMessage("Coffee product deleted successfully!");

      if (editingId === id) {
        setEditingId(null);
        setFormData(emptyForm);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData(emptyForm);
    setMessage("");
    setError("");
  };

  return (
    <main className="admin-page">
      <div className="admin-header">
        <h1>Admin Portal</h1>
        <p>Add and manage your coffee products.</p>
      </div>

      <form className="product-form" onSubmit={handleSubmit}>
        <h2>{editingId ? "Edit Coffee Product" : "Add New Coffee Product"}</h2>

        <div className="form-group">
          <label htmlFor="name">Coffee Name</label>
          <input
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter coffee name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe the coffee"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="origin">Origin</label>
          <select
            id="origin"
            name="origin"
            value={formData.origin}
            onChange={handleChange}
            required
          >
            <option value="">Select origin</option>
            {[1, 2, 3, 4].map((number) => (
              <option key={number} value={`Location ${number}`}>
                Location {number}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="price">Price (KSh)</label>
          <input
            id="price"
            name="price"
            type="number"
            min="1"
            value={formData.price}
            onChange={handleChange}
            placeholder="Enter price"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="image">Image URL</label>
          <input
            id="image"
            name="image"
            type="url"
            value={formData.image}
            onChange={handleChange}
            placeholder="Paste image URL"
          />
        </div>

        {message && <p className="success-message">{message}</p>}
        {error && <p className="error-message">{error}</p>}
        {fetchError && <p className="error-message">{fetchError}</p>}

        <button type="submit" className="submit-button" disabled={saving}>
          {saving
            ? "Saving..."
            : editingId
              ? "Update Coffee Product"
              : "Add Coffee Product"}
        </button>

        {editingId && (
          <button type="button" onClick={handleCancelEdit}>
            Cancel Editing
          </button>
        )}
      </form>

      <section className="admin-products">
        <h2>Manage Coffee Products</h2>

        {loading ? (
          <p>Loading products...</p>
        ) : products.length === 0 ? (
          <p>No coffee products available.</p>
        ) : (
          <div className="admin-product-list">
            {products.map((product) => (
              <article className="admin-product-card" key={product.id}>
                <div>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <span>{product.origin}</span>
                  <strong>
                    KSh {Number(product.price).toLocaleString()}
                  </strong>
                </div>

                <div className="admin-product-actions">
                  <button
                    type="button"
                    onClick={() => handleEdit(product)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(product.id)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default AdminPortal;
