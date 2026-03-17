import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '../data/products';
import { ChevronRight, ChevronLeft } from 'lucide-react';

const SWIPE_CONFIDENCE_THRESHOLD = 10000;
const swipePower = (offset, velocity) => Math.abs(offset) * velocity;

const Slider = ({ activeIndex, setActiveIndex, direction, setDirection }) => {
  const [isHovered, setIsHovered] = useState(false);
  const activeProduct = products[activeIndex];

  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => {
        let nextIndex = prev + 1;
        if (nextIndex >= products.length) return 0;
        return nextIndex;
      });
    }, 4000);
    return () => clearInterval(timer);
  }, [isHovered, setActiveIndex, setDirection]);

  const paginate = (newDirection) => {
    setDirection(newDirection);
    setActiveIndex((prev) => {
      let nextIndex = prev + newDirection;
      if (nextIndex < 0) return products.length - 1;
      if (nextIndex >= products.length) return 0;
      return nextIndex;
    });
  };

  const getVisibleProducts = () => {
    const prev = activeIndex === 0 ? products.length - 1 : activeIndex - 1;
    const next = activeIndex === products.length - 1 ? 0 : activeIndex + 1;
    return {
      prevProd: products[prev],
      nextProd: products[next],
    };
  };

  const { prevProd, nextProd } = getVisibleProducts();

  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.8,
      rotate: direction > 0 ? 15 : -15
    }),
    center: {
      zIndex: 10,
      x: 0,
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: { duration: 0.6, delay: 0.1, type: "spring", stiffness: 100, damping: 20 }
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 300 : -300,
      opacity: 0,
      scale: 0.8,
      rotate: direction < 0 ? -15 : 15,
      transition: { duration: 0.4 }
    })
  };

  const sideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 50 : -50,
      opacity: 0,
      scale: 0.5,
    }),
    center: {
      x: 0,
      opacity: 0.6,
      scale: 0.75,
      transition: { duration: 0.8, delay: 0.4, type: "spring", stiffness: 80, damping: 15 }
    },
    exit: (direction) => ({
      x: direction < 0 ? 50 : -50,
      opacity: 0,
      scale: 0.5,
      transition: { duration: 0.6 }
    })
  };

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
      
      {/* Background massive text */}
      <AnimatePresence mode="wait">
        <motion.h1
          key={activeProduct.id + "-bg"}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 0.4, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          className="absolute font-heading font-black text-[22vw] md:text-[20vw] leading-none text-[#FFF5E1] whitespace-nowrap z-0 blur-[2px] md:blur-sm"
          style={{ bottom: '15%' }}
        >
          BANANA BLISS
        </motion.h1>
      </AnimatePresence>

      <div 
        className="relative w-full max-w-7xl h-[450px] md:h-[600px] flex items-center justify-center pointer-events-auto mt-[-2vh] md:mt-0"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        
        {/* Previous Product Ghost */}
        <div className="absolute left-[10%] md:left-[20%] z-0 blur-[1px] hidden md:block w-48 h-48">
          <AnimatePresence mode="popLayout" initial={false} custom={direction}>
            <motion.img 
              key={`prev-${prevProd.id}`}
              src={prevProd.image} 
              alt="Previous" 
              custom={direction}
              variants={sideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute w-48 h-auto object-contain drop-shadow-xl transform -rotate-6 origin-bottom"
            />
          </AnimatePresence>
        </div>

        {/* Next Product Ghost */}
        <div className="absolute right-[10%] md:right-[20%] z-0 blur-[1px] hidden md:block w-48 h-48">
          <AnimatePresence mode="popLayout" initial={false} custom={direction}>
            <motion.img 
              key={`next-${nextProd.id}`}
              src={nextProd.image} 
              alt="Next" 
              custom={direction}
              variants={sideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute w-48 h-auto object-contain drop-shadow-xl transform rotate-6 origin-bottom"
            />
          </AnimatePresence>
        </div>

        {/* Main Active Product */}
        <AnimatePresence initial={false} custom={direction}>
          <motion.img
            key={activeProduct.id}
            src={activeProduct.image}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={1}
            onDragEnd={(e, { offset, velocity }) => {
              const swipe = swipePower(offset.x, velocity.x);
              if (swipe < -SWIPE_CONFIDENCE_THRESHOLD) {
                paginate(1);
              } else if (swipe > SWIPE_CONFIDENCE_THRESHOLD) {
                paginate(-1);
              }
            }}
            className="absolute w-[80%] max-w-[280px] md:max-w-sm h-auto object-contain z-20 pointer-events-auto cursor-grab active:cursor-grabbing"
            style={{ filter: "drop-shadow(0px 30px 40px rgba(0,0,0,0.4))" }}
          />
        </AnimatePresence>
      </div>

      {/* Controls Container */}
      <div className="absolute bottom-12 md:bottom-10 z-30 flex gap-4 pointer-events-auto left-1/2 -translate-x-1/2 pt-8 md:pt-0">
        <button 
          onClick={() => paginate(-1)}
          className="bg-[#FFF5E1] text-[#A67B5B] w-12 h-12 rounded-full font-heading font-bold hover:scale-110 transition-transform flex items-center justify-center shadow-lg active:scale-95"
          aria-label="Previous"
        >
          <ChevronLeft size={24} strokeWidth={3} />
        </button>
        <button 
          onClick={() => paginate(1)}
          className="bg-[#FFF5E1] text-[#A67B5B] w-12 h-12 rounded-full font-heading font-bold hover:scale-110 transition-transform flex items-center justify-center shadow-lg active:scale-95"
          aria-label="Next"
        >
          <ChevronRight size={24} strokeWidth={3} />
        </button>
      </div>
    </div>
  );
};

export default Slider;
