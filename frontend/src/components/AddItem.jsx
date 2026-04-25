import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function AddItem() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    quantity: "",
    discountPercentage: 0,
    // TODO (Task 02): Add discountPercentage to the initial state
  });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await axios.post(`${API_URL}/items`, formData);
      setSuccess(true);
      setTimeout(() => navigate("/"), 1200);
    } catch (err) {
      setError("Failed to add item. Please check all fields.");
    }
  };

  return (
    <div className="form-card">
      <h2>Add New Item</h2>

      {success && <div className="success-msg">Item added! Redirecting...</div>}
      {error && <div className="error-msg">{error}</div>}

      <form onSubmit={handleSubmit}>

        <div className="form-group">
          <label>Item Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter item name"
            required
          />
        </div>

        <div className="form-group">
          <label>Category *</label>
          <input
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
            placeholder="Enter category"
            required
          />
        </div>

        <div className="form-group">
          <label>Price (LKR) *</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="0.00"
            min="0"
            step="0.01"
            required
          />
        </div>

        <div className="form-group">
          <label>Quantity *</label>
          <input
            type="number"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            placeholder="0"
            min="0"
            required
          />
        </div>
      
      <div className="form-group">
        <label>Quality</label>
        <input 
          type="number"
          name="discountPercentage"
          value={formData.quantity}
          onChange={handleChange}
          placeholder="0"
          min="0"
          max="0"
          required
        />
      </div>

        {/* TODO (Task 02): Add the Discount Percentage input field here */}

        <div style={{ marginTop: "6px" }}>
          <button type="submit" className="btn btn-primary">Add Item</button>
        </div>

      </form>
    </div>
  );
}

export default AddItem;
