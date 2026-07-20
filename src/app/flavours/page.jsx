"use client";
import React, { useState, useMemo } from 'react';
import { ChevronDown, MessageSquareCode, SlidersHorizontal, X, Send } from 'lucide-react';
import HeroSearch from '../../components/HeroSearch';
import MenuCategory from '../../components/MenuCategory';
import FoodCard from '../../components/FoodCard';
import Button from '../../components/Button';
import { menuItems } from '../../data/menu';

const Flavours = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('STARTERS');
  const [filters, setFilters] = useState({
    vegetarian: false,
    chefSpecial: false,
    budgetFriendly: false
  });
  
  const [showInquiryModal, setShowInquiryModal] = useState(false);
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [inquiryForm, setInquiryForm] = useState({ name: '', email: '', date: '', guests: '2', message: '' });
  const [visibleCount, setVisibleCount] = useState(6); // Default show 6 items, click explore more to show all

  const categories = ['STARTERS', 'MAIN COURSE', 'RICE & BIRYANI', 'PASTA & NOODLES', 'BEVERAGES', 'DESSERTS'];

  // Handle filter changes
  const handleFilterChange = (filterName) => {
    setFilters(prev => ({
      ...prev,
      [filterName]: !prev[filterName]
    }));
    setVisibleCount(6); // Reset visibility when filters change
  };

  // Filter items
  const filteredItems = useMemo(() => {
    return menuItems.filter(item => {
      // Category filter
      if (item.category !== activeCategory) return false;

      // Search query filter
      if (searchQuery.trim() !== '') {
        const matchesName = item.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesDesc = item.description.toLowerCase().includes(searchQuery.toLowerCase());
        if (!matchesName && !matchesDesc) return false;
      }

      // Checkbox filters
      if (filters.vegetarian && !item.isVeg) return false;
      if (filters.chefSpecial && !item.isChefSpecial) return false;
      if (filters.budgetFriendly && !item.isBudgetFriendly) return false;

      return true;
    });
  }, [activeCategory, searchQuery, filters]);

  const visibleItems = useMemo(() => {
    return filteredItems.slice(0, visibleCount);
  }, [filteredItems, visibleCount]);

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    setInquirySubmitted(true);
    setTimeout(() => {
      setShowInquiryModal(false);
      setInquirySubmitted(false);
      setInquiryForm({ name: '', email: '', date: '', guests: '2', message: '' });
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in space-y-10">
      
      {/* Title Header */}
      <div className="text-center space-y-4">
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-burgundy tracking-tight">
          Discover Our Flavors
        </h1>
        <p className="text-xs sm:text-sm tracking-wider uppercase text-[#3F3335]/65 font-medium">
          Fresh Ingredients • Masterful Cooking • Premium Presentation
        </p>
      </div>

      {/* Search Widget */}
      <HeroSearch value={searchQuery} onChange={setSearchQuery} />

      {/* Categories Horizontal Tabs */}
      <MenuCategory
        categories={categories}
        activeCategory={activeCategory}
        onSelectCategory={(cat) => {
          setActiveCategory(cat);
          setVisibleCount(6);
        }}
      />

      {/* Main Container: Sidebar + Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        
        {/* Sidebar Filters */}
        <div className="space-y-6 bg-rose-light/20 p-6 rounded-3xl border border-burgundy/5 lg:sticky lg:top-24">
          <div className="flex items-center justify-between pb-3 border-b border-burgundy/10">
            <h3 className="font-bold text-sm tracking-wider uppercase text-burgundy flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4" />
              <span>Curated Filters</span>
            </h3>
          </div>

          {/* Checkbox filters */}
          <div className="flex flex-col space-y-3.5">
            <label className="flex items-center gap-3 cursor-pointer group text-sm select-none">
              <input
                type="checkbox"
                checked={filters.vegetarian}
                onChange={() => handleFilterChange('vegetarian')}
                className="w-4.5 h-4.5 rounded border-burgundy/20 text-burgundy focus:ring-burgundy accent-burgundy cursor-pointer"
              />
              <span className="text-[#3F3335] group-hover:text-burgundy font-medium transition-colors">
                Vegetarian
              </span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer group text-sm select-none">
              <input
                type="checkbox"
                checked={filters.chefSpecial}
                onChange={() => handleFilterChange('chefSpecial')}
                className="w-4.5 h-4.5 rounded border-burgundy/20 text-burgundy focus:ring-burgundy accent-burgundy cursor-pointer"
              />
              <span className="text-[#3F3335] group-hover:text-burgundy font-medium transition-colors">
                Chef Special
              </span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer group text-sm select-none">
              <input
                type="checkbox"
                checked={filters.budgetFriendly}
                onChange={() => handleFilterChange('budgetFriendly')}
                className="w-4.5 h-4.5 rounded border-burgundy/20 text-burgundy focus:ring-burgundy accent-burgundy cursor-pointer"
              />
              <span className="text-[#3F3335] group-hover:text-burgundy font-medium transition-colors">
                Budget Friendly
              </span>
            </label>
          </div>

          {/* Private Dining Card */}
          <div className="bg-rose-light/50 border border-burgundy/10 rounded-2xl p-5 text-left space-y-4 shadow-sm">
            <h4 className="font-serif font-bold text-[#5C061C] text-lg">
              Private Dining?
            </h4>
            <p className="text-xs text-[#3F3335]/75 leading-relaxed">
              Book a signature experience for your special occasions.
            </p>
            <Button
              variant="outline"
              className="w-full py-2 text-xs font-semibold rounded-xl bg-white/70 hover:bg-white border-burgundy/30"
              onClick={() => setShowInquiryModal(true)}
            >
              Inquire Now
            </Button>
          </div>
        </div>

        {/* Food Grid Column */}
        <div className="lg:col-span-3 space-y-8">
          
          {visibleItems.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {visibleItems.map((item) => (
                <FoodCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-3xl border border-burgundy/5 p-8 space-y-3">
              <p className="text-lg font-serif text-burgundy font-semibold">No Delights Found</p>
              <p className="text-sm text-[#3F3335]/60 max-w-xs mx-auto">
                We couldn't find any dishes in <span className="font-semibold">{activeCategory.toLowerCase()}</span> matching your active filters. Try adjusting your selections.
              </p>
              <Button
                variant="outline"
                className="mx-auto mt-4 py-2"
                onClick={() => {
                  setSearchQuery('');
                  setFilters({ vegetarian: false, chefSpecial: false, budgetFriendly: false });
                }}
              >
                Clear All Filters
              </Button>
            </div>
          )}

          {/* Explore More button */}
          {filteredItems.length > visibleCount && (
            <div className="text-center pt-4">
              <button
                onClick={() => setVisibleCount(filteredItems.length)}
                className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase text-burgundy hover:text-burgundy-dark transition-colors cursor-pointer group"
              >
                <span>Explore More Delights</span>
                <ChevronDown className="h-4 w-4 transition-transform group-hover:translate-y-1" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Private Dining Inquiry Modal */}
      {showInquiryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowInquiryModal(false)}
          ></div>
          
          {/* Modal Card */}
          <div className="relative bg-[#FDF8F7] w-full max-w-md rounded-[2rem] p-8 shadow-2xl border border-burgundy/10 z-10 animate-fade-in max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setShowInquiryModal(false)}
              className="absolute top-5 right-5 p-1.5 hover:bg-rose-light text-burgundy rounded-full transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {inquirySubmitted ? (
              <div className="text-center py-8 space-y-4 animate-fade-in">
                <div className="w-16 h-16 bg-burgundy/10 text-burgundy rounded-full flex items-center justify-center mx-auto">
                  <Send className="h-6 w-6" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-burgundy">Inquiry Received</h3>
                <p className="text-sm text-[#3F3335]/85 max-w-xs mx-auto">
                  Thank you for your inquiry. Our event concierge will reach out to you within 24 hours to confirm your private dining arrangement.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-burgundy">Private Dining Inquiry</h3>
                  <p className="text-xs text-[#3F3335]/70 mt-1">Submit your details to host a bespoke event with Chef Krish.</p>
                </div>

                <form onSubmit={handleInquirySubmit} className="space-y-4 text-left">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#3F3335]/70 uppercase tracking-wider block">Full Name</label>
                    <input
                      type="text"
                      required
                      value={inquiryForm.name}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })}
                      placeholder="e.g. John Doe"
                      className="w-full px-4 py-2.5 rounded-xl border border-burgundy/15 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-burgundy/50 focus:border-burgundy"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#3F3335]/70 uppercase tracking-wider block">Email Address</label>
                    <input
                      type="email"
                      required
                      value={inquiryForm.email}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, email: e.target.value })}
                      placeholder="e.g. john@example.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-burgundy/15 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-burgundy/50 focus:border-burgundy"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-[#3F3335]/70 uppercase tracking-wider block">Preferred Date</label>
                      <input
                        type="date"
                        required
                        value={inquiryForm.date}
                        onChange={(e) => setInquiryForm({ ...inquiryForm, date: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-burgundy/15 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-burgundy/50 focus:border-burgundy"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-[#3F3335]/70 uppercase tracking-wider block">No. of Guests</label>
                      <select
                        value={inquiryForm.guests}
                        onChange={(e) => setInquiryForm({ ...inquiryForm, guests: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-burgundy/15 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-burgundy/50"
                      >
                        <option value="2">2 Guests</option>
                        <option value="4">4 Guests</option>
                        <option value="8">8 Guests</option>
                        <option value="12">12+ Guests</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#3F3335]/70 uppercase tracking-wider block">Special Notes</label>
                    <textarea
                      rows="3"
                      value={inquiryForm.message}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, message: e.target.value })}
                      placeholder="Dietary requests, event descriptions..."
                      className="w-full px-4 py-2.5 rounded-xl border border-burgundy/15 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-burgundy/50"
                    ></textarea>
                  </div>

                  <Button type="submit" className="w-full py-3 mt-4">
                    <span>Submit Inquiry</span>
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

export default Flavours;
