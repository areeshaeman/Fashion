import { motion } from "framer-motion";

const modals = [
  {
    id: 1,
    img: "https://i.pinimg.com/1200x/0d/92/12/0d9212facf9089df2636f27308c154a6.jpg",
  },
  {
    id: 2,
    img: "https://i.pinimg.com/1200x/c8/3b/cd/c83bcdbc8a9c99dac23294158448aacb.jpg",
  },
  {
    id: 3,
    img: "https://i.pinimg.com/1200x/41/4d/f8/414df878b1c8413564dead9c5d22d0fa.jpg",
  },
  {
    id: 4,
    img: "https://i.pinimg.com/736x/9a/49/cb/9a49cb8484c3403f1ee83976461e5818.jpg",
  },
  {
    id: 5,
    img: "https://i.pinimg.com/736x/8a/13/11/8a1311642bc58a1347829bbe35e92004.jpg",
  },
  {
    id: 6,
    img: "https://i.pinimg.com/1200x/58/f6/d8/58f6d80ebbf4bb61144ffe403c1c0773.jpg",
  },
  {
    id: 7,
    img: "https://i.pinimg.com/1200x/72/db/64/72db647c8fccbf88ef63ee78132a1358.jpg",
  },
  {
    id: 8,
    img: "https://i.pinimg.com/736x/0e/4e/eb/0e4eeb66c53c68aca2e7864b6f160e07.jpg",
  },
];

export default function HeroModalSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center bg-gray-100 overflow-hidden py-32">
      {/* CENTER TEXT */}

      {/* First Modal Appears Sequentially */}
      <motion.div
        className="w-72 md:w-96 bg-white rounded-2xl shadow-xl overflow-hidden mb-32"
        initial={{ opacity: 0, scale: 0.8, x: -200 }}
        whileInView={{ opacity: 1, scale: 1, x: 0 }}
        viewport={{ once: false, amount: 0.5 }}
        transition={{ duration: 1 }}
      >
        <img
          src={modals[0].img}
          alt="First Collection"
          className="w-full h-96 object-cover rounded-t-xl"
        />
        <div className="p-4 text-center">
          <h2 className="text-xl font-semibold">Featured Collection</h2>
        </div>
      </motion.div>
      <motion.h1
        className="text-4xl md:text-6xl font-bold text-center z-20 "
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 1 }}
      >
        Explore Our Exclusive Collections
      </motion.h1>

      {/* Multiple Modals Appear at Different Positions */}
      <div className="relative w-full h-[600px] md:h-[600px]">
        {modals.slice(1).map((modal, index) => {
          // Random positions: left/top/right/bottom
          const positions = [
            { bottom: "110%", left: "5%" },
            { bottom: "110%", right: "5%" },
            { bottom: "10%", left: "10%" },
            { bottom: "20%", right: "10%" },
            { top: "40%", left: "40%" },
            { top: "10%", left: "35%" },
            { top: "50%", right: "25%" },
          ];
          const pos = positions[index % positions.length];

          return (
            <motion.div
              key={modal.id}
              className="absolute w-48 md:w-64 bg-white rounded-2xl shadow-lg overflow-hidden"
              style={pos}
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 1, delay: index * 0.2, ease: "easeOut" }}
            >
              <img
                src={modal.img}
                alt={`Collection ${modal.id}`}
                className="w-full h-48 md:h-64 object-cover rounded-t-xl"
              />
              <div className="p-2 text-center">
                <h3 className="text-sm md:text-base font-semibold">
                  Collection {modal.id}
                </h3>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
