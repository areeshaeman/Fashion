import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const images = [
  "https://i.pinimg.com/1200x/ec/33/3a/ec333a6d47bb5346921dd6f624bda342.jpg",
  "https://i.pinimg.com/1200x/23/90/ac/2390accd00230bd8359559fb4481b24f.jpg",
  "https://i.pinimg.com/1200x/b1/8a/30/b18a3097ebe31d839d202c65c9acc23b.jpg",
  "https://i.pinimg.com/736x/fb/95/90/fb95908e7688945f5ddd50475ed2f389.jpg",
  "https://i.pinimg.com/736x/c4/3c/e8/c43ce852c84373cceddc5926ec3f9dcd.jpg",
  "https://i.pinimg.com/736x/ef/ce/ad/efceadc58b734efa64393479ce31fe78.jpg",
];

export default function EditorialSection() {
  const [index, setIndex] = useState(0);


  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 7000); 

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-96 bg-white/70 flex items-center max-w-6xl mx-auto rounded-2xl my-32">
      <div className="grid  grid-cols-1 md:grid-cols-2 gap-20 px-20">
        {/* TEXT */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false }}
          className="flex flex-col justify-center"
        >
          <h2 className="text-5xl font-light mb-6">
            New <span className="font-semibold">Collection</span>
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            Crafted with passion, inspired by street fashion and modern culture.
          </p>

          <button className="w-fit border border-black px-8 py-3 hover:bg-black hover:text-white transition">
            Explore
          </button>
        </motion.div>

        {/* IMAGE SLIDER */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false }}
          className="relative  "
        >
          <AnimatePresence>
            <motion.img
              key={index}
              src={images[index]}
              alt="Fashion"
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{
                duration: 1.2,
                ease: "easeInOut",
              }}
              className="w-full h-[450px] object-contain rounded-lg absolute top-8 inset-0"
            />
          </AnimatePresence>

          {/* height fixer */}
          <div className="h-[500px]"></div>
        </motion.div>
      </div>
    </section>
  );
}
