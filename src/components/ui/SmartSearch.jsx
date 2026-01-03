import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaSearch, FaTimes, FaFilter, FaClock, FaFire, FaStar,
  FaDollarSign, FaLeaf, FaPepperHot, FaSeedling, FaSortAmountDown
} from 'react-icons/fa';

const SmartSearch = ({ onClose, onSearch }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilters, setSelectedFilters] = useState({
    diet: [],
    prepTime: null,
    priceRange: [0, 50],
    rating: 0,
    tags: []
  });

  // Refined Color Palette & Options
  const dietOptions = [
    { id: 'vegetarian', label: 'Vegetarian', icon: <FaLeaf /> },
    { id: 'vegan', label: 'Vegan', icon: <FaSeedling /> },
    { id: 'gluten-free', label: 'Gluten-Free', icon: '🌾' },
    { id: 'dairy-free', label: 'Dairy-Free', icon: '🥛' },
    { id: 'keto', label: 'Keto', icon: '🥩' },
  ];

  const tagOptions = [
    { id: 'spicy', label: 'Spicy', icon: <FaPepperHot />, activeColor: 'bg-red-500' },
    { id: 'popular', label: 'Popular', icon: <FaFire />, activeColor: 'bg-orange-500' },
    { id: 'chef', label: "Chef's Pick", icon: '👨‍🍳', activeColor: 'bg-yellow-500' },
    { id: 'healthy', label: 'Healthy', icon: '🥗', activeColor: 'bg-green-500' },
    { id: 'quick', label: 'Quick', icon: <FaClock />, activeColor: 'bg-orange-600' },
    { id: 'premium', label: 'Premium', icon: '💎', activeColor: 'bg-purple-500' }
  ];

  const prepTimeOptions = [10, 20, 30, 45, 60];

  const handleFilterToggle = (type, value) => {
    if (type === 'diet' || type === 'tags') {
      setSelectedFilters(prev => ({
        ...prev,
        [type]: prev[type].includes(value)
          ? prev[type].filter(item => item !== value)
          : [...prev[type], value]
      }));
    } else {
      setSelectedFilters(prev => ({
        ...prev,
        [type]: prev[type] === value ? null : value
      }));
    }
  };

  const handleSearch = () => {
    if (onSearch) {
      onSearch({ ...selectedFilters, query: searchQuery });
    }
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedFilters({
      diet: [],
      prepTime: null,
      priceRange: [0, 50],
      rating: 0,
      tags: []
    });
  };

  const getSelectedCount = () => {
    let count = 0;
    if (searchQuery) count++;
    count += selectedFilters.diet.length;
    count += selectedFilters.tags.length;
    if (selectedFilters.prepTime) count++;
    if (selectedFilters.rating > 0) count++;
    return count;
  };

  return (
    <div className="w-full text-white">
      {/* --- HEADER & SEARCH BAR --- */}
      <div className="p-6 md:p-8 flex flex-col gap-6 border-b border-white/5">
        <div className="flex flex-col md:flex-row gap-4 items-center">
          {/* Icon Box */}
          <div className="w-14 h-14 shrink-0 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center shadow-lg shadow-orange-500/20">
            <FaSearch className="text-xl text-white mix-blend-plus-lighter" />
          </div>

          {/* Search Input Container */}
          <div className="w-full relative group">
            <input
              type="text"
              placeholder="What are you craving? (e.g., 'Spicy Pasta')"
              className="w-full bg-[#0a0a0f] border border-white/10 rounded-2xl py-4 pl-14 pr-12 text-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50 focus:ring-4 focus:ring-orange-500/10 transition-all shadow-inner"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-orange-500 transition-colors text-lg" />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-all"
              >
                <FaTimes />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* --- FILTERS BODY --- */}
      <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">

        {/* Left Column (Main Filters) */}
        <div className="lg:col-span-8 flex flex-col gap-8">

          {/* Dietary Intolerances */}
          <div>
            <h5 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <FaLeaf className="text-green-500" /> Dietary Preferences
            </h5>
            <div className="flex flex-wrap gap-3">
              {dietOptions.map(option => {
                const isActive = selectedFilters.diet.includes(option.id);
                return (
                  <button
                    key={option.id}
                    onClick={() => handleFilterToggle('diet', option.id)}
                    className={`
                                        px-4 py-3 rounded-xl text-sm font-semibold transition-all border flex items-center gap-2 select-none
                                        ${isActive
                        ? 'bg-gradient-to-r from-green-600 to-emerald-600 border-transparent text-white shadow-lg shadow-green-500/20 transform scale-[1.02]'
                        : 'bg-white/5 border-white/5 text-gray-400 hover:border-white/20 hover:text-white hover:bg-white/10'
                      }
                                    `}
                  >
                    <span>{option.icon}</span> {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mood & Tags */}
          <div>
            <h5 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <FaFire className="text-orange-500" /> Mood & Cravings
            </h5>
            <div className="flex flex-wrap gap-2">
              {tagOptions.map(option => {
                const isActive = selectedFilters.tags.includes(option.id);
                return (
                  <button
                    key={option.id}
                    onClick={() => handleFilterToggle('tags', option.id)}
                    className={`
                                        px-4 py-2 rounded-lg text-sm font-medium transition-all border flex items-center gap-2 select-none
                                        ${isActive
                        ? `${option.activeColor || 'bg-white'} border-transparent text-white shadow-md transform scale-105`
                        : 'bg-transparent border-white/10 text-gray-400 hover:text-white hover:border-white/30'
                      }
                                    `}
                  >
                    <span className={isActive ? 'text-white' : ''}>{option.icon}</span>
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column (Controls) */}
        <div className="lg:col-span-4 flex flex-col gap-8 lg:border-l lg:border-white/10 lg:pl-8">

          {/* Price Range Slider */}
          <div>
            <div className="flex justify-between items-end mb-4">
              <h5 className="text-sm font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                <FaDollarSign className="text-yellow-500" /> Max Price
              </h5>
              <div className="text-xl font-bold text-white bg-white/10 px-3 py-1 rounded-lg">
                ${selectedFilters.priceRange[1]}
              </div>
            </div>
            <div className="relative h-2 bg-gray-700 rounded-full w-full">
              <div
                className="absolute left-0 top-0 h-full bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full"
                style={{ width: `${selectedFilters.priceRange[1]}%` }}
              />
              <input
                type="range"
                min="0"
                max="100"
                value={selectedFilters.priceRange[1]}
                onChange={(e) => setSelectedFilters(prev => ({ ...prev, priceRange: [0, parseInt(e.target.value)] }))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
            </div>
            <div className="flex justify-between text-xs text-gray-500 mt-2 font-mono">
              <span>$0</span>
              <span>$100+</span>
            </div>
          </div>

          {/* Prep Time Buttons */}
          <div>
            <h5 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <FaClock className="text-orange-500" /> Time (mins)
            </h5>
            <div className="grid grid-cols-5 gap-2">
              {prepTimeOptions.map(time => (
                <button
                  key={time}
                  onClick={() => handleFilterToggle('prepTime', time)}
                  className={`
                                    h-10 rounded-lg flex items-center justify-center text-sm font-bold transition-all border
                                    ${selectedFilters.prepTime === time
                      ? 'bg-gradient-to-br from-orange-500 to-red-600 border-transparent text-white shadow-lg shadow-orange-500/30'
                      : 'bg-white/5 border-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                    }
                                `}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>

          {/* Primary Action Button */}
          <div className="mt-auto">
            <button
              onClick={handleSearch}
              className="w-full py-4 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 text-white text-lg font-bold rounded-2xl transition-all shadow-[0_10px_30px_rgba(255,87,34,0.3)] hover:shadow-[0_15px_40px_rgba(255,87,34,0.5)] transform hover:-translate-y-1 flex items-center justify-center gap-2 group"
            >
              <FaSearch className="group-hover:scale-110 transition-transform" />
              Find Best Matches
            </button>

            {getSelectedCount() > 0 && (
              <button
                onClick={clearFilters}
                className="w-full mt-4 py-2 text-gray-500 hover:text-white text-sm font-medium transition-colors flex items-center justify-center gap-2 hover:bg-white/5 rounded-lg"
              >
                <FaTimes /> Clear All Filters
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SmartSearch;