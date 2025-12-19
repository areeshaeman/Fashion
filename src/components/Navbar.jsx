import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { useSelector } from "react-redux";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  const cartItems = useSelector((state) => state.cart.cartItems);
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300
      ${scrolled ? "bg-white shadow-md" : "bg-transparent"}`}
    >
      <div className="flex items-center justify-between px-16 py-6">
        {/* LOGO */}
        <Link to={"/"} className="text-2xl font-semibold tracking-wide">
          FASHION
        </Link>

        {/* MENU */}
        <ul className="hidden md:flex gap-10 text-sm uppercase tracking-widest">
          <Link className="hover:opacity-60 cursor-pointer" to="/">
            home
          </Link>
          <Link className="hover:opacity-60 cursor-pointer" to="/collection">
            Collection
          </Link>
          <Link className="hover:opacity-60 cursor-pointer" to="/shop">
            shop
          </Link>
        </ul>

        {/* RIGHT */}
        <div className="flex items-center gap-6 text-sm uppercase tracking-widest relative">
          {isAuthenticated ? (
            <span className="uppercase text-sm">Hi, {user.name}</span>
          ) : (
            <Link to="/login" className="hover:opacity-60">
              Login
            </Link>
          )}

          <Link
            to="/cart"
            className="border px-4 py-2 hover:bg-black hover:text-white transition relative flex items-center"
          >
            <FaShoppingCart className="mr-2" />
            Cart
            {cartItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full px-2 text-xs font-bold">
                {cartItems.length}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}
