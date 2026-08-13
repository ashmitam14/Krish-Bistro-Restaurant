"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Play, Sparkles, Award, Clock, ArrowRight, HelpCircle, X } from 'lucide-react';
import Hero from '../../components/Hero';
import FoodCard from '../../components/FoodCard';
import Newsletter from '../../components/Newsletter';
import Button from '../../components/Button';
import { menuItems } from '../../data/menu';

const Home = () => {
  const [isPlayingTour, setIsPlayingTour] = useState(false);
  
  // Get 3 chef specials for highlights
  const highlightedDishes = menuItems.filter(item => item.isChefSpecial).slice(0, 3);

  return (
    <div className="space-y-16 pb-12 animate-fade-in">
      {/* Hero Section */}
      <Hero />

      {/* Culinary Highlights Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="text-center space-y-3 mb-12">
          <div className="flex items-center justify-center gap-1.5 text-xs font-semibold tracking-widest text-burgundy uppercase">
            <Sparkles className="h-4 w-4" />
            <span>Curated Selection</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-burgundy">
            Chef's Handpicked Delights
          </h2>
          <p className="text-sm sm:text-base text-[#3F3335]/75 max-w-md mx-auto">
            Sample a few of our signature dishes prepared with artisanal touch.
          </p>
        </div>

        {/* Highlight Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {highlightedDishes.map((dish) => (
            <FoodCard key={dish.id} item={dish} />
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link href="/flavours">
            <Button variant="outline" className="px-8 py-3">
              <span>View Full Menu</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Points & Loyalty Banner (#points) */}
      <section id="points" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="bg-gradient-to-br from-burgundy to-burgundy-dark rounded-[2.5rem] p-8 sm:p-12 md:p-16 text-white relative overflow-hidden shadow-lg flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Decorative backdrop elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-12 translate-x-12 pointer-events-none"></div>
          <div className="absolute -bottom-10 -left-10 w-96 h-96 bg-black/10 rounded-full blur-2xl pointer-events-none"></div>

          <div className="space-y-6 text-left max-w-xl">
            <div className="inline-flex items-center gap-2 bg-white/15 px-3 py-1 rounded-full text-xs font-semibold tracking-wide backdrop-blur-sm">
              <Award className="h-4 w-4" />
              <span>BISTRO ROYALTY</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
              Dine, Earn &amp; Relish <br />
              with Bistro Points
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              Every dining experience at Krish Bistro gets rewarded. Earn 10 points for every ₹100 spent. Redeem points for signature desserts, wine pairings, and premium seating upgrades.
            </p>
            
            {/* Features Row */}
            <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
              <div>
                <span className="block text-2xl font-bold text-white">10%</span>
                <span className="text-[10px] text-white/60 tracking-wider uppercase font-semibold">Points Rebate</span>
              </div>
              <div>
                <span className="block text-2xl font-bold text-white">500</span>
                <span className="text-[10px] text-white/60 tracking-wider uppercase font-semibold">Welcome Points</span>
              </div>
              <div>
                <span className="block text-2xl font-bold text-white">Free</span>
                <span className="text-[10px] text-white/60 tracking-wider uppercase font-semibold">Birthday Cake</span>
              </div>
            </div>
          </div>

          <div className="bg-[#FDF8F7] text-[#3F3335] rounded-3xl p-6 sm:p-8 w-full max-w-sm shadow-xl flex flex-col items-center text-center">
            <h3 className="font-serif text-xl font-bold text-burgundy mb-2">Check Rewards</h3>
            <p className="text-xs text-[#3F3335]/70 mb-6">Enter details to see your status.</p>
            
            <div className="space-y-3 w-full">
              <input
                type="text"
                placeholder="Enter Membership ID..."
                className="w-full px-4 py-2.5 rounded-full border border-burgundy/15 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-burgundy/50 focus:border-burgundy"
              />
              <Button variant="primary" className="w-full py-2.5">
                <span>Search Status</span>
              </Button>
            </div>
            <span className="text-[10px] text-[#3F3335]/50 mt-4 block">
              Not a member? Join on your next visit!
            </span>
          </div>
        </div>
      </section>

      {/* Virtual Tour section (#virtual-tour) */}
      <section id="virtual-tour" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="text-center space-y-3 mb-10">
          <span className="text-xs font-semibold tracking-widest text-burgundy uppercase block">
            VIRTUAL EXPERIENCE
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-burgundy">
            Step Inside the Ambience
          </h2>
          <p className="text-sm sm:text-base text-[#3F3335]/75 max-w-md mx-auto">
            Take a 3D tour of our dining halls, chef bar, and private garden lounges.
          </p>
        </div>

        {/* Video Mockup Container */}
        <div className="relative rounded-[2rem] overflow-hidden aspect-video max-w-5xl mx-auto shadow-md group">
          <Image
            src="https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=1200"
            alt="Krish Bistro Virtual Ambience"
            fill
            sizes="(max-width: 1024px) 100vw, 1024px"
            className={`object-cover transition-transform duration-1000 ${
              isPlayingTour ? 'scale-110 translate-y-2 translate-x-2 filter blur-[1px] animate-pulse' : 'group-hover:scale-102'
            }`}
          />
          
          {/* Overlay Darkening */}
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/35 transition-colors"></div>

          {isPlayingTour ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-white text-center z-10 animate-fade-in bg-black/70">
              <button 
                onClick={() => setIsPlayingTour(false)}
                className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white cursor-pointer transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
              
              {/* Panning simulation */}
              <div className="space-y-4 max-w-lg">
                <h3 className="font-serif text-xl sm:text-2xl font-bold italic text-white">Simulated 360° Ambience</h3>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                  Enjoy the visual showcase of our mahogany bars, ambient warm globes, and custom leather seating designed for maximum hospitality.
                </p>
                <div className="flex justify-center gap-2 mt-4">
                  <div className="w-2.5 h-2.5 rounded-full bg-white animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-white animate-bounce" style={{ animationDelay: '200ms' }}></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-white animate-bounce" style={{ animationDelay: '400ms' }}></div>
                </div>
              </div>
            </div>
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-4">
              <button
                onClick={() => setIsPlayingTour(true)}
                className="w-16 h-16 sm:w-20 sm:h-20 bg-burgundy hover:bg-burgundy-dark text-white rounded-full flex items-center justify-center shadow-lg transform hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer"
                aria-label="Play tour video"
              >
                <Play className="h-8 w-8 fill-white ml-1" />
              </button>
              <span className="mt-4 font-semibold tracking-wider text-xs uppercase drop-shadow-md">
                Click to Start Tour
              </span>
            </div>
          )}
        </div>
      </section>

      {/* Visit Info Section (#visit) */}
      <section id="visit" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 border-t border-burgundy/5 pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text and Hours */}
          <div className="space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-semibold tracking-widest text-burgundy uppercase block">
                VISIT KRISH BISTRO
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-burgundy">
                Find Your Perfect Seating
              </h2>
              <p className="text-sm sm:text-base text-[#3F3335]/75 leading-relaxed">
                Located in the heart of the culinary district, Krish Bistro offers warm hospitality, hand-curated menu highlights, and cozy banquet niches.
              </p>
            </div>

            {/* Timings */}
            <div className="space-y-4">
              <h3 className="font-bold text-sm text-burgundy tracking-wider uppercase">Operating Hours</h3>
              <div className="grid grid-cols-2 gap-4 max-w-sm">
                <div className="border-l-2 border-burgundy/20 pl-4">
                  <span className="block text-xs text-[#3F3335]/60">Mon - Thu</span>
                  <span className="font-medium text-sm">11:00 AM - 10:00 PM</span>
                </div>
                <div className="border-l-2 border-burgundy/20 pl-4">
                  <span className="block text-xs text-[#3F3335]/60">Fri - Sun</span>
                  <span className="font-medium text-sm">11:00 AM - 11:30 PM</span>
                </div>
              </div>
            </div>

            {/* Address */}
            <div className="space-y-2">
              <h3 className="font-bold text-sm text-burgundy tracking-wider uppercase">Location</h3>
              <p className="text-sm">
                742 Evergreen Terrace, Culinary District, Ste. 100 <br />
                Mumbai, MH 400001
              </p>
            </div>
          </div>

          {/* Interactive map placeholder */}
          <div className="relative rounded-[2rem] overflow-hidden aspect-[4/3] bg-rose-light/20 border border-burgundy/10 shadow-inner">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.7968536128084!2d72.82737671490242!3d18.962507687151027!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7ce0e4b85c181%3A0xe963db8bd671f11!2sCulinary%20Plaza%20Mumbai!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Krish Bistro Location Map"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Newsletter signup at bottom */}
      <Newsletter />
    </div>
  );
};

export default Home;
