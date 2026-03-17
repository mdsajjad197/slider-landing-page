import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '../data/products';

const Decorations = ({ activeIndex }) => {
  const activeProduct = products[activeIndex];

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div 
          key={activeProduct.id + "-desc"}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="absolute bottom-12 left-12 max-w-xs text-white z-20 hidden md:block"
        >
           <p className="text-sm font-body leading-relaxed opacity-90 drop-shadow-sm">
             Discover a world of vibrant flavors with our premium package selection. At Fresh & Juicy, we believe in the power of nature's finest ingredients to bring you...
           </p>
        </motion.div>
      </AnimatePresence>

      {/* Dynamic Floating Badges (Bottom Right) */}
      <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10 flex flex-col items-end gap-2 md:gap-3 z-30 pointer-events-none scale-90 md:scale-100 origin-bottom-right">
        
        <AnimatePresence mode="popLayout">
          {activeProduct.features.map((feature, idx) => (
            <motion.div
              key={`${activeProduct.id}-${feature}`}
              initial={{ opacity: 0, x: 100, scale: 0.5 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -100, scale: 0.5 }}
              transition={{ delay: 0.8 + (idx * 0.15), duration: 0.5, type: "spring" }}
              className={`
                bg-[#FFF5E1] rounded-full flex items-center justify-center text-center
                shadow-lg border-2
                ${idx === 0 ? 'w-16 h-16 text-[10px]' : ''}
                ${idx === 1 ? 'w-20 h-20 text-xs mr-[40%] mb-2' : ''}
                ${idx === 2 ? 'w-16 h-16 text-[10px]' : ''}
              `}
              style={{ color: activeProduct.color.text, borderColor: `${activeProduct.color.bg}40` }}
            >
              <span className="font-heading font-bold p-2">{feature}</span>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {/* Main large explore circle */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={`${activeProduct.id}-explore`}
            initial={{ opacity: 0, x: 150, rotate: 90 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            exit={{ opacity: 0, x: -150, rotate: -90 }}
            transition={{ delay: 1.1, duration: 0.6, type: "spring" }}
            className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 flex flex-col items-center justify-center cursor-pointer pointer-events-auto bg-[#FFF5E1] shadow-xl mt-[-10px] md:mt-[-20px] ml-4 hover:scale-105"
            style={{ borderColor: activeProduct.color.text, color: activeProduct.color.text }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="font-heading font-black text-[10px] md:text-sm uppercase tracking-widest text-center" style={{ transform: 'rotate(-15deg)' }}>
              EXPLORE<br/>PRODUCT
            </span>
            <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-current absolute bottom-4 right-4 md:bottom-6 md:right-6"></div>
          </motion.div>
        </AnimatePresence>

      </div>

      {/* Abstract Floating leaves/fruits in background */}
      <div className="absolute top-1/4 left-1/4 w-8 h-8 rounded-tr-full rounded-bl-full bg-green-500/80 transform rotate-45 blur-[1px] animate-pulse"></div>
      <div className="absolute bottom-1/3 left-1/5 w-12 h-6 rounded-full bg-yellow-200/90 transform -rotate-12 blur-[2px]"></div>
      <div className="absolute top-1/3 right-1/4 w-10 h-10 rounded-full bg-orange-400/80 blur-[2px]"></div>
    </>
  );
};

export default Decorations;
