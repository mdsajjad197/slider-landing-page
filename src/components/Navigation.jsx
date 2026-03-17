import React from 'react';
import { ShoppingBag, User } from 'lucide-react';

const Navigation = () => {
  return (
    <nav className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6">
      
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center p-2 shadow-sm shadow-black/10">
          <span className="text-black font-heading font-black text-xs text-center leading-tight">
            Banana<br/>Bliss
          </span>
        </div>
      </div>

      {/* Menu Links */}
      <div className="hidden md:flex bg-white/20 backdrop-blur-md rounded-full px-8 py-3 gap-8">
        {['STORE', 'ABOUT', 'BLOG', 'SHOP', 'CONTACT'].map((item, i) => (
          <a key={i} href="#" className="text-white font-heading text-xs font-bold tracking-wider hover:opacity-75 transition-opacity">
            {item}
          </a>
        ))}
      </div>

      {/* Utilities */}
      <div className="flex items-center gap-6 text-white">
        <button className="hover:opacity-75 transition-opacity">
          <User size={24} />
        </button>
        <button className="relative hover:opacity-75 transition-opacity">
          <ShoppingBag size={24} />
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
            2
          </span>
        </button>
      </div>

    </nav>
  );
};

export default Navigation;
