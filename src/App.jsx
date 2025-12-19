import Navbar from "./components/Navbar";

import BackgroundVideo from "./components/Home/BackgroundVideo";
import Home from "./pages/Home";
import { Routes, Route } from "react-router-dom";
import ProductDetail from "./components/Home/ProductPreview";
import Footer from "./components/Footer";
import Collection from "./pages/Collection/Collection";
import Shop from "./pages/Shop/Shop";
import Cart from "./pages/Cart";
import Login from "./pages/Login";

function App() {
  return (
    <div className="relative min-h-screen  overflow-x-hidden">
      {/* Background Video */}
      <BackgroundVideo />

      {/* Dark Overlay */}
      <div className="fixed inset-0 bg-black/20 -z-10"></div>

      {/* CONTENT */}
      <div className="relative z-10">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login/>} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/collection" element={<Collection/>} />
          <Route path="/shop" element={<Shop/>} />
          <Route path="/cart" element={<Cart/>} />
        </Routes>
        <Footer />
      </div>
    </div>
  );
}

export default App;
