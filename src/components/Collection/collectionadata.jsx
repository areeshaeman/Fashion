import { useNavigate } from "react-router-dom";
import products from "./products"; 

export default function Collection() {
  const navigate = useNavigate();

  return (
    <section className="bg-white">

      {/* COLLECTION GRID */}
      <div className="px-6 md:px-24 py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          {products.map((item) => (
            <div
              key={item.id}
              onClick={() => navigate(`/collection/${item.id}`)}
              className="group cursor-pointer relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition"
            >
              {/* IMAGE */}
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-80 object-cover transform group-hover:scale-105 transition duration-500"
              />

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition" />

              {/* TEXT */}
              <div className="absolute inset-0 flex items-center justify-center px-4">
                <h3 className="text-white text-lg font-medium text-center leading-snug">
                  {item.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
