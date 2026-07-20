import React from 'react';
import { Search } from 'lucide-react';

const HeroSearch = ({ value, onChange, placeholder = "Search for your favorite dish..." }) => {
  return (
    <div className="w-full max-w-2xl mx-auto px-4 mb-8">
      <div className="relative group">
        {/* Input Icon */}
        <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-burgundy/60 group-focus-within:text-burgundy transition-colors">
          <Search className="h-5 w-5" />
        </div>
        
        {/* Search Field */}
        <input
          type="text"
          value={value}
          onChange={(e) => onChange && onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-12 pr-6 py-4 rounded-full border border-burgundy/5 bg-rose-light/30 focus:bg-white text-sm sm:text-base text-[#3F3335] placeholder-[#3F3335]/50 focus:outline-none focus:ring-2 focus:ring-burgundy/40 focus:border-burgundy shadow-sm hover:shadow transition-all duration-300"
        />
      </div>
    </div>
  );
};

export default HeroSearch;
