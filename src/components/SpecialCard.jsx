import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

const SpecialCard = ({ offer }) => {
  const { title, description, price, badge, linkText, linkUrl, image } = offer;

  return (
    <div className="group bg-white rounded-3xl overflow-hidden border border-burgundy/5 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col h-full">
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-rose-light/20">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Special Badge */}
        {badge && (
          <div className={`absolute top-4 right-4 text-[10px] tracking-wider uppercase font-semibold px-3 py-1.5 rounded-md shadow-sm ${
            badge === 'BEST VALUE' 
              ? 'bg-burgundy text-white' 
              : 'bg-[#EAE1DF]/90 text-burgundy border border-burgundy/10'
          }`}>
            {badge}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-8 flex flex-col flex-1">
        {/* Title */}
        <h3 className="font-serif text-2xl font-bold text-burgundy group-hover:text-burgundy-dark transition-colors mb-3">
          {title}
        </h3>

        {/* Description */}
        <p className="text-sm text-[#3F3335]/70 line-clamp-3 mb-8 flex-1 leading-relaxed">
          {description}
        </p>

        {/* Footer: Price & Link */}
        <div className="flex items-center justify-between mt-auto border-t border-burgundy/5 pt-5">
          {/* Price */}
          <span className={`font-serif text-lg font-bold text-burgundy ${price === 'MEMBERS ONLY' ? 'text-xs tracking-widest uppercase text-[#3F3335]/60 font-sans' : ''}`}>
            {price}
          </span>
          
          {/* Action Link */}
          {linkUrl.startsWith('#') ? (
            <a
              href={linkUrl}
              className="text-burgundy hover:text-burgundy-dark font-medium text-sm flex items-center gap-1 group-hover:gap-2 transition-all"
            >
              <span>{linkText}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          ) : (
            <Link
              href={linkUrl}
              className="text-burgundy hover:text-burgundy-dark font-medium text-sm flex items-center gap-1 group-hover:gap-2 transition-all"
            >
              <span>{linkText}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default SpecialCard;
