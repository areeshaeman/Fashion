import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";



// 12 clothing items with related modal images
const clothingItems = [
  { id: 1, name: "Trench Coat", src: "https://i.pinimg.com/736x/72/c1/ab/72c1ab01b397b9e9fc41a6630d16bb69.jpg", modalSrc: "https://i.pinimg.com/736x/72/c1/ab/72c1ab01b397b9e9fc41a6630d16bb69.jpg" },
  { id: 2, name: "Black suit", src: "https://i.pinimg.com/1200x/51/1d/15/511d1540116328a194651ee845996716.jpg", modalSrc: "https://i.pinimg.com/1200x/51/1d/15/511d1540116328a194651ee845996716.jpg" },
  { id: 3, name: "Black Shoes", src: "https://i.pinimg.com/736x/a7/bd/d6/a7bdd6fe0a230299ed0420f58ee04f6b.jpg", modalSrc: "https://i.pinimg.com/736x/a7/bd/d6/a7bdd6fe0a230299ed0420f58ee04f6b.jpg" },
  { id: 4, name: "mens watch", src: "https://i.pinimg.com/736x/c2/84/75/c284755e60ed9cff6c4fd19724d9e1da.jpg", modalSrc: "https://i.pinimg.com/736x/c2/84/75/c284755e60ed9cff6c4fd19724d9e1da.jpg" },
  { id: 5, name: "Green Jacket", src: "https://i.pinimg.com/736x/1b/a7/60/1ba760ffcd087487213218de087c4723.jpg", modalSrc: "https://i.pinimg.com/736x/1b/a7/60/1ba760ffcd087487213218de087c4723.jpg" },
  { id: 6, name: "White Shirt", src: "https://i.pinimg.com/1200x/a5/e7/c1/a5e7c122d62bd2bd7433f6b613e0be98.jpg", modalSrc: "https://i.pinimg.com/1200x/a5/e7/c1/a5e7c122d62bd2bd7433f6b613e0be98.jpg" },
  { id: 7, name: "Blue Jeans", src: "https://i.pinimg.com/1200x/b8/50/cb/b850cbc30bdefefc150033561460c1b6.jpg", modalSrc: "https://i.pinimg.com/1200x/b8/50/cb/b850cbc30bdefefc150033561460c1b6.jpg" },
  { id: 8, name: "Sneakers", src: "https://i.pinimg.com/1200x/34/3d/a4/343da4564584c6ca1089b58371eea168.jpg", modalSrc: "https://i.pinimg.com/1200x/34/3d/a4/343da4564584c6ca1089b58371eea168.jpg" },
  { id: 9, name: "Black Hat", src: "https://i.pinimg.com/1200x/6c/21/f7/6c21f7e308e3c484a55e773495c70614.jpg", modalSrc: "https://i.pinimg.com/1200x/6c/21/f7/6c21f7e308e3c484a55e773495c70614.jpg" },
  { id: 10, name: "Scarf", src: "https://i.pinimg.com/736x/e5/4d/56/e54d56f418b6c5e4560b897e30731a61.jpg", modalSrc: "https://i.pinimg.com/736x/e5/4d/56/e54d56f418b6c5e4560b897e30731a61.jpg" },
  { id: 11, name: "Sunglasses", src: "https://i.pinimg.com/1200x/61/94/90/619490ffcfdd6bbc7fc82b99ce56fd30.jpg", modalSrc: "https://i.pinimg.com/1200x/61/94/90/619490ffcfdd6bbc7fc82b99ce56fd30.jpg" },
  { id: 12, name: "Handbag", src: "https://i.pinimg.com/1200x/65/ec/a9/65eca9f8ce112000cd540cd609bc1ee8.jpg", modalSrc: "https://i.pinimg.com/1200x/65/ec/a9/65eca9f8ce112000cd540cd609bc1ee8.jpg" },
];

const ShopTheLook = () => {
  const [activeItem, setActiveItem] = useState(null);

  return (
    <div className="relative h-screen  flex">
      {/* Central Model */}
      <div className="relative flex-1 flex justify-center items-center">
      <div>
       <h1>  Get 30% Discount </h1>
       <h3>Your Outfit Your Style</h3>
      </div>

        {/* Modal Overlay */}
        <AnimatePresence>
          {activeItem && (
            <>
              {/* Background blur */}
              <motion.div
                className="absolute inset-0  bg-opacity-30  z-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                onClick={() => setActiveItem(null)}
              />

              {/* Clothing modal */}
              <motion.img
                key={activeItem.id}
                src={activeItem.modalSrc}
                alt={activeItem.name}
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 max-h-[80vh] z-20"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5 }}
              />
            </>
          )}
        </AnimatePresence>
      </div>

      {/* Right Panel */}
      <div className="w-80 p-4 bg-white border-l border-gray-200 overflow-y-auto">
        <h2 className="text-xl font-bold mb-4">Shop The Look</h2>
        <div className="flex flex-col gap-4">
          {clothingItems.map((item) => (
            <div
              key={item.id}
              className="cursor-pointer border rounded-lg overflow-hidden hover:ring-2 hover:ring-blue-500 transition-all"
              onClick={() => setActiveItem(item)}
            >
              <img
                src={item.src}
                alt={item.name}
                className="w-full h-64 object-cover"
              />
              <div className="p-2 text-sm text-center">{item.name}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShopTheLook;
