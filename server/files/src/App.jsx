import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import Products from "./Products";
import Disclaimer from "./Disclaimer";

function App() {
  return (
    <Router>
      <nav style={{ padding: 10 }}>
        <Link to="/">Home</Link> | <Link to="/products">Products</Link> | <Link to="/disclaimer">Disclaimer</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/disclaimer" element={<Disclaimer />} />
      </Routes>
    </Router>
  );
}

export default App;