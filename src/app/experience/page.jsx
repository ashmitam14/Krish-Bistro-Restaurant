"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import { 
  Users, 
  Heart, 
  User, 
  ArrowRight, 
  ShieldCheck, 
  Check, 
  X, 
  CalendarRange, 
  CircleCheck, 
  Sparkles,
  Info
} from 'lucide-react';
import Button from '../../components/Button';

const Experience = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedExperience, setSelectedExperience] = useState(null);
  const [bookingCompleted, setBookingCompleted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    time: '19:00',
    guests: '2'
  });

  const experiences = [
    {
      id: 'family',
      title: 'Family & Friends',
      description: 'Spacious tables for families and groups to enjoy togetherness and shared platters.',
      seats: '4 - 12 Seats',
      price: 'From ₹85/pp',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800',
      icon: Users,
      defaultGuests: '6'
    },
    {
      id: 'couples',
      title: 'Couples',
      description: 'Intimate seating for two, perfect for a special anniversary or a quiet, curated evening.',
      seats: '2 Seats',
      price: 'From ₹95/pp',
      image: 'https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?auto=format&fit=crop&q=80&w=800',
      icon: Heart,
      defaultGuests: '2'
    },
    {
      id: 'solo',
      title: 'Solo Workspace',
      description: 'Comfortable, quiet corners designed for solo dining, reading, or focused remote working.',
      seats: '1 Seat',
      price: 'From ₹75/pp',
      image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=800',
      icon: User,
      defaultGuests: '1'
    }
  ];

  const handleOpenBooking = (exp) => {
    setSelectedExperience(exp);
    setFormData(prev => ({
      ...prev,
      guests: exp.defaultGuests
    }));
    setShowModal(true);
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    setBookingCompleted(true);
    setTimeout(() => {
      setShowModal(false);
      setBookingCompleted(false);
      setFormData({ name: '', email: '', date: '', time: '19:00', guests: '2' });
    }, 2200);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in space-y-12 bg-cream">
      
      {/* Title block */}
      <div className="text-center space-y-4">
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-burgundy tracking-tight">
          Reserve Your Table
        </h1>
        <p className="text-sm text-[#3F3335]/75 font-medium">
          Perfect seating for every occasion.
        </p>

        {/* Separator with Star */}
        <div className="flex items-center justify-center gap-4 py-2">
          <div className="h-[1px] bg-burgundy/10 w-24"></div>
          <span className="text-accent-gold text-sm">★</span>
          <div className="h-[1px] bg-burgundy/10 w-24"></div>
        </div>

        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-burgundy mt-4">
          Choose Your Experience
        </h2>
        <p className="text-[10px] sm:text-xs tracking-widest uppercase text-[#3F3335]/65 font-bold font-sans">
          SELECT THE TYPE OF SEATING THAT SUITS YOUR VISIT
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6">
        {experiences.map((exp) => {
          const ExpIcon = exp.icon;
          return (
            <div key={exp.id} className="group bg-white rounded-3xl overflow-hidden border border-burgundy/5 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col h-full">
              {/* Image Container */}
              <div className="relative aspect-[4/3] overflow-hidden bg-rose-light/20">
                <Image
                  src={exp.image}
                  alt={exp.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Floating circular icon badge overlapping image bottom center */}
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-[#FDF8F7] text-burgundy rounded-full flex items-center justify-center border-4 border-white shadow-md z-10">
                  <ExpIcon className="h-5 w-5" />
                </div>
              </div>

              {/* Card Content */}
              <div className="p-8 pt-10 flex flex-col flex-grow text-center space-y-4">
                <h3 className="font-serif text-2xl font-bold text-burgundy group-hover:text-burgundy-dark transition-colors">
                  {exp.title}
                </h3>
                
                <p className="text-sm text-[#3F3335]/70 leading-relaxed flex-grow">
                  {exp.description}
                </p>

                {/* Info row */}
                <div className="flex items-center justify-center gap-4 text-[11px] font-bold uppercase tracking-wider text-[#3F3335]/60 border-t border-burgundy/5 pt-5">
                  <span className="flex items-center gap-1.5">
                    <span>A</span> {exp.seats}
                  </span>
                  <span className="text-[#3F3335]/30">|</span>
                  <span className="flex items-center gap-1.5">
                    <span>@</span> {exp.price}
                  </span>
                </div>

                {/* Action button */}
                <Button 
                  variant="primary" 
                  className="w-full mt-4 py-3.5 bg-burgundy hover:bg-burgundy-dark text-white rounded-2xl flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  onClick={() => handleOpenBooking(exp)}
                >
                  <span>Reserve Now</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Reservation features row */}
      <div className="bg-rose-light/30 border border-burgundy/10 rounded-[2.5rem] p-8 sm:p-10 max-w-5xl mx-auto mt-16 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          
          {/* Feature 1 */}
          <div className="flex flex-col items-center text-center space-y-3">
            <div className="w-12 h-12 bg-burgundy/5 text-burgundy rounded-full flex items-center justify-center border border-burgundy/10">
              <CalendarRange className="h-5 w-5" />
            </div>
            <h4 className="font-serif font-bold text-burgundy text-lg">
              Instant Confirmation
            </h4>
            <p className="text-xs text-[#3F3335]/75 leading-relaxed max-w-[240px]">
              Your table is locked in seconds with real-time availability sync.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="flex flex-col items-center text-center space-y-3">
            <div className="w-12 h-12 bg-burgundy/5 text-burgundy rounded-full flex items-center justify-center border border-burgundy/10">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h4 className="font-serif font-bold text-burgundy text-lg">
              Secure Reservations
            </h4>
            <p className="text-xs text-[#3F3335]/75 leading-relaxed max-w-[240px]">
              Encrypted booking system protecting your personal dining data.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="flex flex-col items-center text-center space-y-3">
            <div className="w-12 h-12 bg-burgundy/5 text-burgundy rounded-full flex items-center justify-center border border-burgundy/10">
              <Sparkles className="h-5 w-5" />
            </div>
            <h4 className="font-serif font-bold text-burgundy text-lg">
              Earn Bite Points
            </h4>
            <p className="text-xs text-[#3F3335]/75 leading-relaxed max-w-[240px]">
              Unlock exclusive rewards and tasting menus with every visit.
            </p>
          </div>

        </div>
      </div>

      {/* Booking Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          ></div>
          
          <div className="relative bg-[#FDF8F7] w-full max-w-md rounded-[2.5rem] p-8 shadow-2xl border border-burgundy/10 z-10 animate-fade-in max-h-[95vh] overflow-y-auto">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-5 right-5 p-1.5 hover:bg-rose-light text-burgundy rounded-full transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {bookingCompleted ? (
              <div className="text-center py-8 space-y-4 animate-fade-in">
                <div className="w-16 h-16 bg-burgundy/10 text-burgundy rounded-full flex items-center justify-center mx-auto">
                  <Check className="h-8 w-8" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-burgundy">Table Reserved</h3>
                <p className="text-sm text-[#3F3335]/85 max-w-xs mx-auto">
                  Your reservation for the <strong className="text-burgundy">{selectedExperience?.title}</strong> experience is confirmed. Details have been sent to your email.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="text-center">
                  <span className="text-[10px] tracking-widest font-semibold uppercase text-accent-gold">Exquisite Dining Booking</span>
                  <h3 className="font-serif text-2xl font-bold text-burgundy mt-1">Book your table</h3>
                  <p className="text-xs text-[#3F3335]/70 mt-1">Experience: <span className="font-semibold text-accent-gold">{selectedExperience?.title}</span></p>
                </div>

                <form onSubmit={handleBookingSubmit} className="space-y-4 text-left">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#3F3335]/70 uppercase tracking-wider block">Full Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Alexis Smith"
                      className="w-full px-4 py-2.5 rounded-xl border border-burgundy/15 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-burgundy/50 focus:border-burgundy"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#3F3335]/70 uppercase tracking-wider block">Email Address</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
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
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-burgundy/15 text-sm bg-white focus:outline-none focus:ring-2"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-[#3F3335]/70 uppercase tracking-wider block">Arrival Time</label>
                      <select
                        value={formData.time}
                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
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
                      value={formData.guests}
                      onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-burgundy/15 text-sm bg-white"
                    >
                      {selectedExperience?.id === 'solo' && <option value="1">1 Cover</option>}
                      {selectedExperience?.id === 'couples' && <option value="2">2 Covers</option>}
                      {selectedExperience?.id === 'family' && (
                        <>
                          <option value="4">4 Covers</option>
                          <option value="6">6 Covers</option>
                          <option value="8">8 Covers</option>
                          <option value="12">12 Covers</option>
                        </>
                      )}
                    </select>
                  </div>

                  <Button type="submit" className="w-full py-3.5 mt-4 bg-burgundy hover:bg-burgundy-dark">
                    <span>Confirm Reservation</span>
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

export default Experience;
