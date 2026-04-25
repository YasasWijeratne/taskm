import { Routes, Route, Link, useLocation } from "react-router-dom";
import ItemList from "./components/ItemList";
import AddItem from "./components/AddItem";

function App() {
  const location = useLocation();

  return (
    <div>
      <nav className="navbar">
        <span className="navbar-brand">Item Manager</span>
        <div className="nav-links">
          <Link to="/" className={location.pathname === "/" ? "active" : ""}>
            Home
          </Link>
          <Link to="/add" className={location.pathname === "/add" ? "active" : ""}>
            Add Item
          </Link>
        </div>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/" element={<ItemList />} />
          <Route path="/add" element={<AddItem />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
