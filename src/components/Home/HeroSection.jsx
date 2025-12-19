


import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="h-screen  flex items-center justify-center  max-w-full">
      <div className="text-center  px-6">
        <motion.h1
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-[70px] md:text-[90px] font-light leading-tight"
        >
          Modern <span className="font-semibold">Fashion</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-6 text-gray-600 text-lg"
        >
          Discover premium styles for everyday elegance
        </motion.p>
      </div>
    </section>
  );
}
