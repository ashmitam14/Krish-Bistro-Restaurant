import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Play, Compass, DollarSign, Clock } from 'lucide-react';
import Button from './Button';

const Hero = () => {
  return (
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12">
      {/* Outer container with rounded corners */}
      <div className="relative rounded-[2.5rem] overflow-hidden min-h-[550px] md:min-h-[620px] flex flex-col justify-end p-6 sm:p-12 md:p-16 shadow-lg">
        {/* Next.js optimized background image */}
        <Image
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1200"
          alt="Krish Bistro Ambience"
          fill
          priority
          sizes="(max-width: 1280px) 100vw, 1280px"
          className="object-cover -z-10"
        />
        
        {/* Gradients to fade out at bottom and left overlay */}
        <div className="absolute inset-0 bg-black/35 z-0"></div>
        <div className="absolute inset-0 hero-vignette-dark hidden md:block z-1"></div>
        <div className="absolute inset-0 hero-vignette z-2"></div>

        {/* Content Container */}
        <div className="relative z-10 w-full max-w-2xl text-left space-y-6 md:space-y-8">
          
          {/* Main Titles */}
          <div className="space-y-3">
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white md:text-[#5C061C] leading-[1.1] drop-shadow-sm md:drop-shadow-none">
              Experience the Warmth <br className="hidden sm:inline" />of Krish Bistro
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-[#FDF8F7] md:text-[#3F3335]/90 font-medium max-w-lg leading-relaxed">
              Discover our menu, ambience, pricing, and seating before your first visit. A premium culinary journey awaits.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 items-center">
            <Link href="/flavours">
              <Button variant="primary" className="px-8 py-3.5 shadow-md">
                <span>Explore Flavors</span>
              </Button>
            </Link>
            <a href="#virtual-tour">
              <Button variant="secondary" className="px-8 py-3.5 bg-rose-light/80 backdrop-blur-sm text-burgundy hover:bg-[#FCEEEF]">
                <Play className="h-4 w-4 fill-burgundy" />
                <span>Take a Virtual Tour</span>
              </Button>
            </a>
          </div>

          {/* Before You Visit Card */}
          <div className="space-y-3 pt-4">
            <h3 className="font-serif text-lg font-bold text-white md:text-[#5C061C] flex items-center gap-2">
              <Compass className="h-5 w-5 text-white md:text-burgundy" />
              <span>Before You Visit</span>
            </h3>
            <p className="text-xs text-[#FDF8F7]/80 md:text-[#3F3335]/75 -mt-2">
              Quick info for your first trip.
            </p>

            {/* Live Card Info */}
            <div className="inline-flex items-center justify-between w-full max-w-md bg-rose-light/95 backdrop-blur-sm rounded-2xl p-4 sm:p-5 border border-burgundy/10 shadow-md group hover:shadow-lg transition-shadow duration-300">
              <div className="space-y-1 text-left">
                <div className="flex items-center gap-2">
                  <span className="flex h-2.5 w-2.5 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-600"></span>
                  </span>
                  <span className="text-[10px] tracking-wider uppercase font-bold text-green-700">Live</span>
                </div>
                <h4 className="font-bold text-sm text-burgundy leading-snug">
                  Open | Moderate Busy
                </h4>
                <div className="flex flex-wrap items-center gap-x-2 text-[10px] sm:text-xs text-[#3F3335]/70">
                  <span>Average cost ₹300–₹800</span>
                  <span>•</span>
                  <span>5 mins away</span>
                </div>
              </div>
              
              <Link 
                href="/visit" 
                className="p-3 bg-burgundy/10 text-burgundy hover:bg-burgundy hover:text-white rounded-full transition-all flex items-center justify-center self-center"
                aria-label="View locations page"
              >
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Hero;
