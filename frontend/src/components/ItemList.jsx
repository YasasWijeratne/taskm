import { useState, useEffect } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function ItemList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}/items`);
      setItems(Array.isArray(res.data) ? res.data : []);
      setError(null);
    } catch (err) {
      setError("Failed to fetch items. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchItems(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this item?")) return;
    try {
      await axios.delete(`${API_URL}/items/${id}`);
      fetchItems();
    } catch (err) {
      setError("Failed to delete item.");
    }
  };

  if (loading) return <div className="loading">Loading items...</div>;
  if (error) return <div className="error-msg">{error}</div>;
  if (items.length === 0) {
    return <div className="empty-state">No items yet. <a href="/add">Add your first item!</a></div>;
  }

  return (
    <div>
      <h2>All Items <span className="count-badge">{items.length}</span></h2>
      <div className="tasks-grid">
        {items.map((item) => (
          <div key={item._id} className="task-card">
            <h3>{item.name}</h3>
            <p className="desc">Category: {item.category}</p>
            <p className="due">Price: LKR {Number(item.price).toLocaleString()}</p>
            <p className="due">Quantity: {item.quantity}</p>

            {/* TODO (Task 02): Display the Discount Percentage here */}

            <div className="task-actions">
              <button
                className="btn btn-danger btn-sm"
                onClick={() => handleDelete(item._id)}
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

export default ItemList;
