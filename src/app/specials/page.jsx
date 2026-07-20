"use client";
import React, { useState, useEffect } from 'react';
import { Clock, Calendar, Users, Star, Sparkles, X, Check } from 'lucide-react';
import SpecialCard from '../../components/SpecialCard';
import Button from '../../components/Button';
import { tastingMenu, weeklyHighlights } from '../../data/specials';

const Specials = () => {
  const [timeLeft, setTimeLeft] = useState(tastingMenu.initialTimeLeft);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingCompleted, setBookingCompleted] = useState(false);
  const [bookingForm, setBookingForm] = useState({ name: '', email: '', date: '', time: '19:00', guests: '2' });

  // Countdown timer effect
  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  // Format seconds into HH : MM : SS
  const formatTime = (totalSeconds) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const pad = (num) => String(num).padStart(2, '0');

    return {
      hours: pad(hours),
      minutes: pad(minutes),
      seconds: pad(seconds)
    };
  };

  const timeFormatted = formatTime(timeLeft);

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    setBookingCompleted(true);
    setTimeout(() => {
      setShowBookingModal(false);
      setBookingCompleted(false);
      setBookingForm({ name: '', email: '', date: '', time: '19:00', guests: '2' });
    }, 2000);
  };

  return (
    <div className="space-y-16 pb-16 animate-fade-in">
      
      {/* Limited Season Exclusive Tasting Banner */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div 
          className="relative rounded-[2.5rem] overflow-hidden min-h-[500px] md:min-h-[580px] flex items-center p-6 sm:p-12 md:p-16 bg-cover bg-center shadow-lg"
          style={{ backgroundImage: `url('${tastingMenu.image}')` }}
        >
          {/* Overlay Darkening */}
          <div className="absolute inset-0 bg-black/60 z-0"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent z-1"></div>

          {/* Content */}
          <div className="relative z-10 w-full max-w-2xl text-left space-y-6 md:space-y-8 text-white">
            
            {/* Badge */}
            <div className="inline-flex items-center gap-1.5 bg-[#5C061C]/90 text-[#FDF8F7] text-[10px] tracking-widest uppercase font-semibold px-4 py-1.5 rounded-full border border-burgundy/10 shadow-sm">
              <Sparkles className="h-3 w-3 animate-pulse" />
              <span>{tastingMenu.badge}</span>
            </div>

            {/* Title with Highlight */}
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.1]">
              {tastingMenu.title} <br />
              <span className="italic text-accent-gold font-normal font-serif">
                {tastingMenu.highlightedTitle}
              </span>
            </h1>

            {/* Description */}
            <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-lg">
              {tastingMenu.description}
            </p>

            {/* CTA & Timer Row */}
            <div className="flex flex-wrap items-center gap-6 sm:gap-10 pt-4">
              <Button 
                variant="primary" 
                className="px-8 py-3.5 bg-burgundy hover:bg-burgundy-dark text-white border-0"
                onClick={() => setShowBookingModal(true)}
              >
                <span>Book Experience</span>
              </Button>

              {/* Timer clock */}
              <div className="flex flex-col text-left space-y-1">
                <span className="text-[10px] tracking-widest uppercase text-white/60 font-semibold flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  <span>Ends In</span>
                </span>
                <div className="flex items-center gap-2 font-mono font-bold text-xl sm:text-2xl text-white">
                  <span>{timeFormatted.hours}</span>
                  <span className="animate-pulse text-accent-gold">:</span>
                  <span>{timeFormatted.minutes}</span>
                  <span className="animate-pulse text-accent-gold">:</span>
                  <span>{timeFormatted.seconds}</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Weekly Culinary Highlights Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-semibold tracking-widest text-accent-gold uppercase block">
            Curated Offers
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-burgundy">
            Weekly Culinary Highlights
          </h2>
          <p className="text-sm sm:text-base text-[#3F3335]/75 max-w-md mx-auto">
            Indulge in our dining experiences, tailored for families, groups, and celebrations.
          </p>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {weeklyHighlights.map((offer) => (
            <SpecialCard key={offer.id} offer={offer} />
          ))}
        </div>
      </section>

      {/* Chef's Tasting Booking Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowBookingModal(false)}
          ></div>
          
          <div className="relative bg-[#FDF8F7] w-full max-w-md rounded-[2.5rem] p-8 shadow-2xl border border-burgundy/10 z-10 animate-fade-in max-h-[95vh] overflow-y-auto">
            <button
              onClick={() => setShowBookingModal(false)}
              className="absolute top-5 right-5 p-1.5 hover:bg-rose-light text-burgundy rounded-full transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {bookingCompleted ? (
              <div className="text-center py-8 space-y-4 animate-fade-in">
                <div className="w-16 h-16 bg-green-100 text-green-700 rounded-full flex items-center justify-center mx-auto">
                  <Check className="h-8 w-8" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-burgundy">Grand Tasting Booked</h3>
                <p className="text-sm text-[#3F3335]/85 max-w-xs mx-auto">
                  Your seat at Chef Krish's Grand Tasting has been reserved. A confirmation email and itinerary has been dispatched to your address.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="text-center">
                  <span className="text-[10px] tracking-widest font-semibold uppercase text-accent-gold">Exquisite Culinary Journey</span>
                  <h3 className="font-serif text-2xl font-bold text-burgundy mt-1">Book tasting experience</h3>
                  <p className="text-xs text-[#3F3335]/70 mt-1">Limited tables available. Reserved seats include the 7-course pairing.</p>
                </div>

                <form onSubmit={handleBookingSubmit} className="space-y-4 text-left">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#3F3335]/70 uppercase tracking-wider block">Full Name</label>
                    <input
                      type="text"
                      required
                      value={bookingForm.name}
                      onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                      placeholder="e.g. Alexis Smith"
                      className="w-full px-4 py-2.5 rounded-xl border border-burgundy/15 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-burgundy/50 focus:border-burgundy"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#3F3335]/70 uppercase tracking-wider block">Email Address</label>
                    <input
                      type="email"
                      required
                      value={bookingForm.email}
                      onChange={(e) => setBookingForm({ ...bookingForm, email: e.target.value })}
                      placeholder="e.g. alexis@example.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-burgundy/15 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-burgundy/50"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-[#3F3335]/70 uppercase tracking-wider block">Select Date</label>
                      <input
                        type="date"
                        required
                        value={bookingForm.date}
                        onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-burgundy/15 text-sm bg-white focus:outline-none focus:ring-2"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-[#3F3335]/70 uppercase tracking-wider block">Arrival Time</label>
                      <select
                        value={bookingForm.time}
                        onChange={(e) => setBookingForm({ ...bookingForm, time: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-burgundy/15 text-sm bg-white focus:outline-none"
                      >
                        <option value="18:00">06:00 PM</option>
                        <option value="19:00">07:00 PM</option>
                        <option value="20:00">08:00 PM</option>
                        <option value="21:00">09:00 PM</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#3F3335]/70 uppercase tracking-wider block">Guests (Covers)</label>
                    <select
                      value={bookingForm.guests}
                      onChange={(e) => setBookingForm({ ...bookingForm, guests: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-burgundy/15 text-sm bg-white"
                    >
                      <option value="1">1 Cover</option>
                      <option value="2">2 Covers</option>
                      <option value="4">4 Covers</option>
                      <option value="6">6 Covers</option>
                    </select>
                  </div>

                  <Button type="submit" className="w-full py-3.5 mt-4 bg-burgundy hover:bg-burgundy-dark">
                    <span>Confirm Grand Reservation</span>
                  </Button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Specials;
