"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Tag, QrCode, Lock, Users, ArrowRight } from "lucide-react";
import Button from "../../components/Button";

const Points = () => {
  const [activeTab, setActiveTab] = useState("All");

  const tabs = ["All", "Appetizers", "Desserts", "Wine"];

  const rewards = [
    {
      id: 1,
      title: "Signature Dessert",
      description: "Choice of molten lava cake or panna cotta.",
      points: 500,
      image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&q=80&w=800",
      isReady: true,
      category: "Desserts",
    },
    {
      id: 2,
      title: "Wine Pairing",
      description: "A curated glass of house-selected reserve wine.",
      points: 800,
      image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=800",
      isReady: true,
      category: "Wine",
    },
    {
      id: 3,
      title: "Chef's Tasting",
      description: "A private 3-course appetizer exploration.",
      points: 1500,
      image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=800",
      isLocked: true,
      lockedMessage: "250 MORE POINTS TO UNLOCK",
      category: "Appetizers",
    },
  ];

  const filteredRewards = activeTab === "All" ? rewards : rewards.filter((r) => r.category === activeTab);

  return (
    <div className="space-y-16 pb-24 animate-fade-in bg-cream">
      
      {/* Header & Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Circular Progress (Left) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start relative">
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center">
              {/* SVG Progress Ring */}
              <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                {/* Background Track */}
                <circle cx="50" cy="50" r="45" fill="white" stroke="#F1DEDE" strokeWidth="8" />
                {/* Progress */}
                <circle 
                  cx="50" cy="50" r="45" 
                  fill="transparent" 
                  stroke="#D1B0B4" 
                  strokeWidth="8" 
                  strokeDasharray="283" 
                  strokeDashoffset="70" 
                  strokeLinecap="round" 
                />
              </svg>
              
              {/* Center Content */}
              <div className="relative z-10 flex flex-col items-center text-center px-8">
                <span className="text-xs font-semibold tracking-widest text-[#3F3335]/70 uppercase mb-2">Your Balance</span>
                <div className="flex items-baseline gap-1 text-burgundy">
                  <span className="font-serif text-5xl sm:text-6xl font-bold">1,250</span>
                  <span className="font-serif text-2xl italic">pts</span>
                </div>
                <div className="mt-4 bg-[#F9F0CE] text-[#A67C00] text-[10px] sm:text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full">
                  Gold Tier Member
                </div>
              </div>

              {/* Tag Icon Badge */}
              <div className="absolute top-4 right-4 bg-burgundy text-white p-2.5 rounded-xl shadow-lg transform rotate-12 border-2 border-white">
                <Tag className="h-5 w-5" />
              </div>
            </div>
          </div>

          {/* Intro Text & Stats (Right) */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h1 className="font-serif text-4xl sm:text-5xl font-bold text-burgundy mb-4">
                Feast on the Rewards.
              </h1>
              <p className="text-base sm:text-lg text-[#3F3335]/80 leading-relaxed max-w-xl">
                You're just <strong className="text-burgundy">250 points</strong> away from your next reward: <span className="italic">The Signature Chocolate Ganache</span>. Keep dining to unlock exclusive culinary experiences.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-burgundy/5">
                <span className="text-[10px] tracking-widest uppercase text-[#3F3335]/50 font-bold block mb-2">Lifetime Earned</span>
                <span className="font-serif text-3xl font-bold text-burgundy">8,420</span>
              </div>
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-burgundy/5">
                <span className="text-[10px] tracking-widest uppercase text-[#3F3335]/50 font-bold block mb-2">Rewards Claimed</span>
                <span className="font-serif text-3xl font-bold text-burgundy">12</span>
              </div>
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-burgundy/5 col-span-2 sm:col-span-1">
                <span className="text-[10px] tracking-widest uppercase text-[#3F3335]/50 font-bold block mb-2">Visits This Month</span>
                <span className="font-serif text-3xl font-bold text-burgundy">04</span>
              </div>
            </div>

            {/* Member Card Action */}
            <div className="pt-2">
              <Button variant="primary" className="bg-burgundy hover:bg-burgundy-dark rounded-xl px-6 py-4 flex items-center gap-3">
                <span className="font-semibold text-sm">View Digital Member Card</span>
                <QrCode className="h-5 w-5" />
              </Button>
            </div>
          </div>
          
        </div>
      </section>

      {/* Available Rewards Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-burgundy/10 pb-6 mb-10">
          <div>
            <h2 className="font-serif text-3xl font-bold text-burgundy mb-2">Available Rewards</h2>
            <p className="text-sm text-[#3F3335]/70">Redeem your points for these exquisite house specialties.</p>
          </div>
          
          {/* Filters */}
          <div className="flex gap-2 overflow-x-auto pb-2 -mb-2 md:pb-0 md:mb-0 hide-scrollbar">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                  activeTab === tab
                    ? 'bg-rose-light text-burgundy'
                    : 'text-[#3F3335]/70 hover:bg-rose-light/50'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Rewards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRewards.map((reward) => (
            <div key={reward.id} className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-burgundy/5 flex flex-col group hover:shadow-md transition-all">
              
              {/* Image Container */}
              <div className="relative h-56 overflow-hidden">
                <Image 
                  src={reward.image} 
                  alt={reward.title} 
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className={`object-cover transition-transform duration-700 group-hover:scale-105 ${reward.isLocked ? 'grayscale opacity-60' : ''}`}
                />
                
                {reward.isReady && (
                  <div className="absolute top-4 left-4 bg-burgundy text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full shadow-md">
                    Ready to Redeem
                  </div>
                )}

                {reward.isLocked && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white/90 backdrop-blur-sm text-[#3F3335] p-3 rounded-full shadow-lg">
                      <Lock className="h-6 w-6" />
                    </div>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-3">
                  <h3 className={`font-serif text-2xl font-bold ${reward.isLocked ? 'text-[#3F3335]/50' : 'text-burgundy'}`}>
                    {reward.title}
                  </h3>
                  <div className={`text-right ${reward.isLocked ? 'text-[#3F3335]/50' : 'text-burgundy'}`}>
                    <span className="font-serif text-2xl font-bold block leading-none">{reward.points}</span>
                    <span className="text-[9px] tracking-widest uppercase font-semibold">Points</span>
                  </div>
                </div>
                
                <p className={`text-sm mb-8 ${reward.isLocked ? 'text-[#3F3335]/40' : 'text-[#3F3335]/70'}`}>
                  {reward.description}
                </p>

                <div className="mt-auto">
                  {reward.isLocked ? (
                    <div className="relative pt-4 border-t border-[#3F3335]/10">
                      <div className="h-1 bg-[#3F3335]/10 rounded-full mb-3">
                        <div className="h-full bg-[#3F3335]/30 rounded-full" style={{ width: '80%' }}></div>
                      </div>
                      <span className="text-[10px] font-semibold tracking-widest uppercase text-[#3F3335]/50 text-center block">
                        {reward.lockedMessage}
                      </span>
                    </div>
                  ) : (
                    <Button variant="primary" className="w-full bg-burgundy hover:bg-burgundy-dark py-3.5 rounded-xl">
                      <span>Redeem Now</span>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How to Earn More Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <h2 className="font-serif text-3xl font-bold text-burgundy mb-8">How to Earn More</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          <div className="lg:col-span-2 relative rounded-[2rem] overflow-hidden min-h-[320px] flex items-center p-8 sm:p-10">
            <Image
              src="https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&q=80&w=1200"
              alt="Double Points Weekends"
              fill
              sizes="(max-width: 768px) 100vw, 800px"
              className="object-cover -z-10"
            />
            <div className="absolute inset-0 bg-white/70 sm:bg-gradient-to-r sm:from-white/90 sm:to-white/20"></div>
            <div className="relative z-10 max-w-sm">
              <div className="bg-[#FFD65B] text-[#735C00] text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full inline-block mb-4 shadow-sm">
                Limited Time
              </div>
              <h3 className="font-serif text-3xl font-bold text-burgundy mb-3">Double Points Weekends</h3>
              <p className="text-sm text-[#3F3335]/80 mb-6 leading-relaxed">
                Dine with us every Friday through Sunday and earn 2x points on all signature cocktails and appetizers.
              </p>
              <button className="text-burgundy font-semibold text-sm flex items-center gap-2 hover:underline group cursor-pointer">
                Reserve a Table <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Refer a Friend Card */}
          <div className="bg-burgundy rounded-[2rem] p-10 text-center flex flex-col justify-center text-white shadow-md relative overflow-hidden">
            {/* Subtle background decoration */}
            <div className="absolute -top-12 -right-12 w-40 h-40 bg-white/5 rounded-full blur-2xl"></div>
            
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-6">
                <Users className="h-7 w-7 text-white" />
                <div className="absolute -mr-8 -mt-8 bg-burgundy border-2 border-white text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  +
                </div>
              </div>
              
              <h3 className="font-serif text-2xl font-bold mb-3 text-white">
                Refer a Friend
              </h3>

              <p className="text-white/90">
                Gift a free dessert to a friend and earn 200 points when they visit.
              </p>
              
              <Button variant="primary" className="bg-white text-burgundy hover:bg-cream hover:text-burgundy-dark w-full py-3.5 rounded-xl font-bold">
                <span>Share Invite</span>
              </Button>
            </div>
          </div>
          
        </div>
      </section>
      
    </div>
  );
};

export default Points;
