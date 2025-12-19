import { useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "../../features/cart/cartSlice";

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const product = useSelector((state) =>
    state.products.products.find((p) => p.id.toString() === id)
  );

  if (!product) return <p className="text-center mt-20">Product not found</p>;

  return (
    <section className="h-screen items-center px-6 md:px-20 py-16 bg-gray-50 flex flex-col md:flex-row gap-10">
      <div className="flex-1">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-96 object-cover rounded-2xl"
        />
      </div>
      <div className="flex-1 flex flex-col gap-5">
        <h1 className="text-3xl font-semibold">{product.name}</h1>
        <p className="text-gray-500 text-xl">{product.price}</p>
        <p className="text-gray-700">{product.description || "No description available."}</p>

        <button
          onClick={() => dispatch(addToCart(product))}
          className="mt-5 w-1/2 py-3 rounded-full bg-black text-white font-medium
            hover:bg-gray-800 transition duration-300"
        >
          Add to Cart
        </button>
      </div>
    </section>
  );
};

export default ProductDetail;
