import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from './data/products';
import Navigation from './components/Navigation';
import Slider from './components/Slider';
import Decorations from './components/Decorations';

function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const activeProduct = products[activeIndex];

  return (
    <motion.main
      className="relative w-full min-h-screen overflow-hidden text-white"
      animate={{ backgroundColor: activeProduct.color.bg }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <Navigation />

      <div className="relative w-full h-screen flex items-center justify-center pt-16">
        
        {/* Dynamic Background Title Elements */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProduct.id + "-title"}
            initial={{ opacity: 0, y: -150 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.3, type: "spring" } }}
            exit={{ opacity: 0, y: 150, transition: { duration: 0.4 } }}
            className="absolute top-[15%] md:top-1/4 z-10 text-center w-full max-w-lg pointer-events-none px-4"
          >
            <h2 className="font-heading font-black text-[3.5rem] leading-[1.1] md:text-[9rem] w-full mb-2 drop-shadow-md tracking-tight md:leading-none">
              {activeProduct.title}
            </h2>
          </motion.div>
        </AnimatePresence>

        <Decorations activeIndex={activeIndex} />
        
        <Slider 
          activeIndex={activeIndex} 
          setActiveIndex={setActiveIndex} 
          direction={direction}
          setDirection={setDirection}
        />
        
      </div>
    </motion.main>
  );
}

export default App;
