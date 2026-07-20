import React from 'react';

const MenuCategory = ({ categories, activeCategory, onSelectCategory }) => {
  return (
    <div className="w-full border-b border-burgundy/10 mb-8 overflow-x-auto scrollbar-none">
      <div className="flex justify-start md:justify-center space-x-8 px-4 pb-3 min-w-max">
        {categories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              onClick={() => onSelectCategory(category)}
              className={`text-xs sm:text-sm font-semibold tracking-widest cursor-pointer uppercase pb-2 transition-all duration-300 relative ${
                isActive
                  ? 'text-burgundy font-bold border-b-2 border-burgundy'
                  : 'text-[#3F3335]/65 hover:text-burgundy'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default MenuCategory;
