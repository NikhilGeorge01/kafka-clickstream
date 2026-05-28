import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./Dashboard";
import Page from "./Page";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="container">
        <h1>🚀 Clickstream Dashboard</h1>

        {/* Navigation */}
        <div className="button-container">
          <Link to="/"><button>Dashboard</button></Link>
          <Link to="/home"><button>Home</button></Link>
          <Link to="/product"><button>Product</button></Link>
          <Link to="/cart"><button>Cart</button></Link>
          <Link to="/checkout"><button>Checkout</button></Link>
          <Link to="/profile"><button>Profile</button></Link>
        </div>

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/:page" element={<Page />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;