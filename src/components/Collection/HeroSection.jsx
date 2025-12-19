import { useNavigate } from "react-router-dom";

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <img
        src="https://i.pinimg.com/736x/0f/45/f3/0f45f36a48e16d780d17e91efaa19892.jpg"
        alt="Fashion Hero"
        className="absolute inset-0 opacity-40 w-full h-full object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 " />

      {/* Content */}
      <div className="relative z-10 h-full flex items-center px-6 md:px-24">
        <div className="max-w-xl ">
          <p className="uppercase tracking-[3px] text-sm  mb-4">
            New Collection 2025
          </p>

          <h1 className="text-4xl md:text-6xl font-semibold leading-tight">
            Discover Your <br /> Signature Style
          </h1>

          <p className="mt-6  leading-relaxed">
            Curated fashion pieces designed to elevate your everyday look.
            Premium quality, timeless design.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex gap-4">
            <button
              onClick={() => navigate("/collections")}
              className="bg-white text-black px-8 py-3 text-sm tracking-wide hover:bg-gray-200 transition"
            >
              Shop Collection
            </button>

            <button
              onClick={() => navigate("/products")}
              className="border border-white px-8 py-3 text-sm tracking-wide hover:bg-white hover:text-black transition"
            >
              View Products
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white text-xs tracking-wide">
        Scroll Down
      </div>
    </section>
  );
}
