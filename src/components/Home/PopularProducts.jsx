import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "../../features/cart/cartSlice";
import { useNavigate } from "react-router-dom";

const ProductList = () => {
  const products = useSelector((state) => state.products.products);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleViewProduct = (productId) => {
    navigate(`/product/${productId}`);
  };

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  return (
    <section className="px-6 md:px-20 py-16 bg-gray-50">
      {/* Heading */}
      <h2 className="text-3xl font-semibold text-center mb-12">Products</h2>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 justify-center">
        {products.slice(0,3).map((product) => (
          <div
            key={product.id}
            className="group w-full bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition duration-300"
          >
            {/* Image */}
            <div className="overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="h-64 w-full object-cover transform group-hover:scale-105 transition duration-500"
              />
            </div>

            {/* Content */}
            <div className="p-5 text-center flex flex-col gap-3">
              <h4 className="text-lg font-medium tracking-wide">{product.name}</h4>
              <p className="text-gray-500 mt-1">{product.price}</p>

              {/* Buttons */}
              <button
                onClick={() => handleViewProduct(product.id)}
                className="mt-3 w-full rounded-full border border-black py-2 text-sm font-medium
                  hover:bg-gray-900 hover:text-white transition duration-300"
              >
                View Product
              </button>

              <button
                onClick={() => handleAddToCart(product)}
                className="mt-2 w-full py-3 rounded-full bg-black text-white font-medium
                  hover:bg-gray-800 transition duration-300"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductList;
