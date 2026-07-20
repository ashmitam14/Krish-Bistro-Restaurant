import React from 'react';
import Image from 'next/image';
import { Star, ShoppingCart } from 'lucide-react';

const FoodCard = ({ item, onAddToCart }) => {
  const { name, price, rating, isVeg, isChefSpecial, description, image } = item;

  return (
    <div className="group bg-white rounded-3xl overflow-hidden border border-burgundy/5 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col h-full">
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-rose-light/20">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Chef Special Badge */}
        {isChefSpecial && (
          <div className="absolute top-4 left-4 bg-burgundy/80 backdrop-blur-md text-[#FDF8F7] text-[10px] tracking-wider uppercase font-semibold px-3 py-1 rounded-full shadow-sm">
            Chef Special
          </div>
        )}
        
        {/* Rating Badge */}
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-sm text-xs font-semibold text-[#3F3335]">
          <Star className="h-3.5 w-3.5 fill-amber-400 stroke-amber-400" />
          <span>{rating.toFixed(1)}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        {/* Title and Diet Indicator */}
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="font-serif text-lg font-bold text-burgundy group-hover:text-burgundy-dark transition-colors line-clamp-2">
            {name}
          </h3>
          
          {/* Veg/Non-Veg Dot Indicator */}
          <div 
            className={`border ${isVeg ? 'border-green-600' : 'border-red-600'} p-0.5 rounded-sm w-4 h-4 flex items-center justify-center flex-shrink-0 mt-1`}
            title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
          >
            <div className={`w-1.5 h-1.5 rounded-full ${isVeg ? 'bg-green-600' : 'bg-red-600'}`}></div>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-[#3F3335]/70 line-clamp-3 mb-6 flex-1 leading-relaxed">
          {description}
        </p>

        {/* Footer: Price & Add button */}
        <div className="flex items-center justify-between mt-auto">
          <span className="font-serif text-xl font-bold text-[#3F3335]">
            ${price.toFixed(2)}
          </span>
          <button
            onClick={() => onAddToCart && onAddToCart(item)}
            className="p-3 bg-burgundy text-[#FDF8F7] rounded-xl hover:bg-burgundy-dark active:scale-90 transition-all shadow-sm hover:shadow cursor-pointer"
            aria-label={`Add ${name} to cart`}
          >
            <ShoppingCart className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
