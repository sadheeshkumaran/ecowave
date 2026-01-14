import { useState, useEffect } from "react";
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct
} from "../services/productService";
import EmptyState from "../components/EmptyState";

export default function Admin() {
  const emptyForm = {
    name: "",
    category: "",
    description: "",
    price: "",
    imageUrl: ""
  };

  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Load products
  const loadProducts = () => {
    getProducts().then(res => setProducts(res.data));
  };

  useEffect(() => {
    loadProducts();
  }, []);

  // Validation
  const validate = () => {
    if (
      !form.name ||
      !form.category ||
      !form.description ||
      !form.price ||
      !form.imageUrl
    ) {
      setError("All fields are required");
      return false;
    }

    if (isNaN(form.price) || Number(form.price) <= 0) {
      setError("Price must be a valid number");
      return false;
    }

    setError("");
    return true;
  };

 
  const handleSubmit = () => {
    if (!validate()) return;

    setLoading(true);

    if (editingId) {
      updateProduct(editingId, form).then(() => {
        resetForm();
        loadProducts();
        alert("Product updated successfully");
      });
    } else {
      createProduct(form).then(() => {
        resetForm();
        loadProducts();
        alert("Product added successfully");
      });
    }
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setLoading(false);
    setError("");
  };

  const handleEdit = (product) => {
    setEditingId(product._id);
    setForm({
      name: product.name,
      category: product.category,
      description: product.description,
      price: product.price,
      imageUrl: product.imageUrl
    });
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this product?")) {
      deleteProduct(id).then(() => {
        loadProducts();
        alert("Product deleted");
      });
    }
  };

  return (
    <div className="container">
      <h2>Admin Panel</h2>

      <h3>{editingId ? "Update Product" : "Add Product"}</h3>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <input
        placeholder="Product Name"
        value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })}
      />

      <input
        placeholder="Category"
        value={form.category}
        onChange={e => setForm({ ...form, category: e.target.value })}
      />

      <input
        placeholder="Price"
        value={form.price}
        onChange={e => setForm({ ...form, price: e.target.value })}
      />

      <input
        placeholder="Image URL"
        value={form.imageUrl}
        onChange={e => setForm({ ...form, imageUrl: e.target.value })}
      />

      <textarea
        placeholder="Description"
        value={form.description}
        onChange={e => setForm({ ...form, description: e.target.value })}
      />

      <button onClick={handleSubmit} disabled={loading}>
        {editingId ? "Update Product" : "Add Product"}
      </button>

      {editingId && (
        <button
          style={{ marginLeft: "10px", background: "#777" }}
          onClick={resetForm}
        >
          Cancel
        </button>
      )}

      <hr />

      <h3>Existing Products</h3>

      {products.length === 0 && (
        <EmptyState message="No products added yet" />
      )}

      <div className="admin-list">
        {products.map(p => (
          <div key={p._id} className="card">
            <strong>{p.name}</strong>
            <p>₹{p.price}</p>

            <div style={{ display: "flex", gap: "10px" }}>
              <button onClick={() => handleEdit(p)}>Edit</button>
              <button
                style={{ background: "#c62828" }}
                onClick={() => handleDelete(p._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
