/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Heart, Star, Sparkles, Coffee, Wifi, Leaf, Smile, ClipboardList, Flame } from 'lucide-react';
import { menuItems, catsList, reviewsList, galleryItems } from '../data';
import { Booking } from '../types';

interface PageHomeProps {
  setActiveTab: (tab: string) => void;
  onAddBooking: (booking: Omit<Booking, 'id' | 'createdAt'>) => void;
}

export default function PageHome({ setActiveTab, onAddBooking }: PageHomeProps) {
  // Booking Form State
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    guests: 2,
    date: '',
    time: '12:00 PM',
    notes: '',
  });
  const [isBooked, setIsBooked] = useState(false);
  const [heartCount, setHeartCount] = useState(0);

  const featuredDishes = menuItems.slice(0, 6);
  const previewCats = catsList.slice(0, 3);
  const previewGallery = galleryItems.slice(0, 6);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.date) {
      alert('Please fill out all required fields to reserve your table!');
      return;
    }
    onAddBooking({
      name: form.name,
      email: form.email,
      phone: form.phone,
      guests: Number(form.guests),
      date: form.date,
      time: form.time,
      notes: form.notes,
    });
    setIsBooked(true);
    // Reset form
    setForm({
      name: '',
      email: '',
      phone: '',
      guests: 2,
      date: '',
      time: '12:00 PM',
      notes: '',
    });
    // Trigger success feedback
    setTimeout(() => {
      setIsBooked(false);
      setActiveTab('reservations');
    }, 2800);
  };

  const whyVisit = [
    {
      icon: <Leaf className="h-6 w-6 text-sage-green" />,
      title: 'Fresh Ingredients',
      desc: '100% wholesome, locally sourced organic berries, grains, and meats for our homemade comfort dishes.',
    },
    {
      icon: <Smile className="h-6 w-6 text-dusty-rose" />,
      title: 'Friendly Cats',
      desc: 'Our 6 sweet resident cats are fully socialized, love human interaction, and are ready for play or cuddles.',
    },
    {
      icon: <Wifi className="h-6 w-6 text-sage-green" />,
      title: 'Free Cozy Wi-Fi',
      desc: 'Enjoy high-speed internet in quiet, comfy corners equipped with soft pillows and charging plugs.',
    },
    {
      icon: <Coffee className="h-6 w-6 text-dusty-rose" />,
      title: 'Specialty Brews',
      desc: 'Crafted espresso, sweet organic matcha whisked to order, and decorative milk foam cat silhouettes.',
    },
    {
      icon: <Coffee className="h-6 w-6 text-sage-green" />,
      title: 'Cozy Atmosphere',
      desc: 'Japanese-inspired warm wood interiors, sleeping nooks, fresh flowers, and soothing lo-fi tunes.',
    },
    {
      icon: <Sparkles className="h-6 w-6 text-dusty-rose" />,
      title: 'Pet Loving Team',
      desc: 'Support a café that actively collaborates with local shelters to help rescue cats find their forever homes.',
    },
  ];

  return (
    <div className="flex flex-col gap-16 md:gap-24">
      {/* 1. Hero & Sidebar Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Large Hero Card (col-span-8) */}
        <section className="lg:col-span-8 relative overflow-hidden rounded-[40px] border border-blush-pink bg-blush-pink/40 p-8 md:p-10 lg:p-12 shadow-sm flex items-center min-h-[460px]">
          {/* Absolute Background Pattern */}
          <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#D98A9A_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>
          <div className="absolute -top-10 -right-10 w-64 h-64 bg-white/30 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="relative z-10 w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Left Column: Text Content */}
            <div className="flex flex-col items-start gap-6 text-left md:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/60 text-dusty-rose font-accent text-xs font-bold tracking-wider shadow-sm">
                <Sparkles className="h-3.5 w-3.5 animate-spin text-dusty-rose" />
                <span>COFFEE • CATS • COZY VIBES</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-semibold leading-tight text-espresso" style={{ fontFamily: 'var(--font-heading)' }}>
                Coffee, Cats & <br />
                <span className="text-dusty-rose italic relative">
                  Cozy Moments
                  <span className="absolute -bottom-1 left-0 w-full h-1.5 bg-rose-200 rounded-full opacity-60"></span>
                </span> 🐾
              </h1>
              
              <p className="text-sm text-warm-brown font-body leading-relaxed max-w-md">
                Escape into a little corner filled with homemade comfort food, handcrafted drinks, and adorable rescue cats waiting to brighten your day. It's like a warm hug with a cup of matcha.
              </p>
              
              <div className="flex flex-wrap gap-4 mt-2">
                <button
                  onClick={() => setActiveTab('menu')}
                  className="btn-primary"
                >
                  Explore Menu 🥞
                </button>
                <button
                  onClick={() => {
                    const element = document.getElementById('reserve-section');
                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="btn-secondary"
                >
                  Reserve a Table
                </button>
              </div>
            </div>

            {/* Right Column: Hero Image */}
            <div className="md:col-span-5 w-full relative group">
              <div className="w-full rounded-[32px] overflow-hidden border-4 border-white shadow-md aspect-[4/3] md:aspect-square relative z-10">
                <img
                  src="https://i.ibb.co/N6LLD38k/cozy-cafe-interior-stockcake.jpg"
                  alt="Cozy Cafe Interior with Cats"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Subtle visual decoration behind the image */}
              <div className="absolute -inset-1 bg-gradient-to-tr from-rose-200 to-amber-100 rounded-[34px] blur-sm opacity-50 group-hover:opacity-70 transition-opacity pointer-events-none"></div>
            </div>
          </div>
        </section>

        {/* Sidebar Bento Column (col-span-4) */}
        <div className="lg:col-span-4 flex flex-col gap-6 justify-between">
          {/* Quick Stats Bento Box */}
          <div className="bento-card-green p-6 border border-[#B8C8B2]/40 flex items-center justify-around shadow-sm min-h-[120px] lg:h-auto">
            <div className="text-center">
              <span className="block text-2xl font-bold text-espresso">12</span>
              <span className="text-[10px] uppercase tracking-widest font-accent font-bold text-[#5A6A55]">Happy Cats</span>
            </div>
            <div className="w-px h-8 bg-[#B8C8B2]/40"></div>
            <div className="text-center">
              <span className="block text-2xl font-bold text-espresso">48</span>
              <span className="text-[10px] uppercase tracking-widest font-accent font-bold text-[#5A6A55]">Daily Brews</span>
            </div>
            <div className="w-px h-8 bg-[#B8C8B2]/40"></div>
            <div className="text-center">
              <span className="block text-2xl font-bold text-espresso">∞</span>
              <span className="text-[10px] uppercase tracking-widest font-accent font-bold text-[#5A6A55]">Purrs</span>
            </div>
          </div>

          {/* Save a Spot Bento Box */}
          <div className="bento-card-brown p-8 text-white flex flex-col justify-between shadow-sm relative overflow-hidden h-full min-h-[220px]">
            <div className="absolute -right-6 -bottom-6 opacity-15 flex gap-4 pointer-events-none select-none">
              <span className="text-6xl grayscale">🐾</span>
            </div>
            
            <div className="relative z-10 flex flex-col gap-2">
              <span className="inline-block px-3 py-0.5 bg-white/20 rounded-full text-[9px] font-bold text-white uppercase tracking-wider self-start">
                SAVE A SPOT
              </span>
              <h4 className="text-2xl font-semibold mb-1 text-white" style={{ fontFamily: 'var(--font-heading)' }}>
                Save a Spot 🎀
              </h4>
              <p className="text-xs text-white/80 leading-relaxed font-body">
                Our cozy kitten lounge fills up quickly. Secure your cuddling hour today!
              </p>
            </div>

            <button
              onClick={() => {
                const element = document.getElementById('reserve-section');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="relative z-10 w-full mt-4 py-3.5 bg-white text-espresso rounded-2xl text-xs font-bold font-accent shadow-md hover:bg-white/90 active:scale-98 transition-all"
            >
              Check Availability 🗓️
            </button>
          </div>
        </div>
      </div>

      {/* 2. Featured Menu Section */}
      <section className="text-center flex flex-col gap-10">
        <div>
          <div className="text-center max-w-lg mx-auto">
            <h2 className="text-3xl md:text-4xl font-semibold text-espresso" style={{ fontFamily: 'var(--font-heading)' }}>
              Our Signature Treats 🥞
            </h2>
            <div className="cozy-divider my-3 mx-auto max-w-[200px]"></div>
            <p className="text-sm font-accent text-warm-brown mt-1">
              Freshly baked desserts, comforting breakfasts, and handcrafted lattes with cute paw art.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredDishes.map((dish) => (
            <div key={dish.id} className="cozy-card group relative flex flex-col">
              {/* Image Container with Hover Shift */}
              <div className="relative overflow-hidden aspect-[4/3] bg-rose-50/50">
                <img
                  src={dish.image}
                  alt={dish.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
                />
                
                {/* Dietary or Chef Badge */}
                {dish.chefRecommendation && (
                  <div className="absolute top-3 left-3 bg-rose-500 text-white text-xs font-accent font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-md">
                    <Flame className="h-3 w-3 fill-white" />
                    <span>Must Try</span>
                  </div>
                )}
                <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm text-espresso font-accent text-xs font-bold px-2.5 py-1 rounded-md border border-rose-100">
                  {dish.category}
                </div>
              </div>

              {/* Text Area */}
              <div className="p-6 flex flex-col flex-grow items-start text-left gap-2.5">
                <div className="flex justify-between items-start w-full">
                  <h3 className="font-heading text-xl font-bold text-espresso group-hover:text-dusty-rose transition-colors leading-tight">
                    {dish.name}
                  </h3>
                  <span className="font-accent text-base font-bold text-dusty-rose bg-blush-pink px-2.5 py-0.5 rounded-full">
                    ₹{dish.price.toLocaleString('en-IN')}
                  </span>
                </div>
                
                <p className="text-xs text-warm-brown font-body leading-relaxed flex-grow">
                  {dish.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {dish.tags.map((tag, i) => (
                    <span key={i} className="text-[10px] font-accent font-semibold px-2 py-0.5 bg-warm-cream text-cocoa-brown border border-rose-50 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={() => setActiveTab('menu')}
            className="btn-secondary group"
          >
            <span>View Full Menu</span>
            <span className="group-hover:translate-x-1 transition-transform inline-block">🐾</span>
          </button>
        </div>
      </section>

      {/* 3. Meet Our Cats Section */}
      <section className="rounded-3xl border border-rose-50 bg-blush-pink/45 p-8 md:p-12 flex flex-col gap-10">
        <div className="text-center max-w-lg mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold text-espresso" style={{ fontFamily: 'var(--font-heading)' }}>
            Meet the Resident Kitties 🐱
          </h2>
          <div className="cozy-divider my-3 mx-auto max-w-[200px]"></div>
          <p className="text-sm font-accent text-warm-brown mt-1">
            All our sweet residents are fully vaccinated, incredibly loving rescue cats searching for playmates (and quiet naps).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {previewCats.map((cat) => (
            <div key={cat.id} className="cozy-card group bg-white flex flex-col">
              <div className="relative aspect-square overflow-hidden bg-rose-50">
                <img
                  src={cat.image}
                  alt={cat.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Personality Badge */}
                <div className="absolute top-3 right-3 bg-cocoa-brown text-white text-xs font-accent font-semibold px-3 py-1 rounded-full shadow-sm">
                  🐱 {cat.personality}
                </div>
              </div>

              <div className="p-6 text-left flex flex-col gap-2">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-heading text-2xl font-semibold text-espresso">
                    {cat.name}
                  </h3>
                  <span className="text-xs font-accent text-dusty-rose font-bold">
                    Age {cat.age} • {cat.breed}
                  </span>
                </div>
                
                <p className="text-xs text-warm-brown font-body leading-relaxed line-clamp-3">
                  {cat.bio}
                </p>

                <div className="border-t border-rose-50/70 pt-3 mt-2 text-xs flex justify-between items-center text-warm-brown font-accent">
                  <div>
                    <span className="font-semibold text-espresso">Snack:</span> {cat.favoriteSnack}
                  </div>
                  <button
                    onClick={() => setHeartCount((c) => c + 1)}
                    className="flex items-center gap-1.5 text-dusty-rose hover:scale-110 active:scale-95 transition-transform duration-200 cursor-pointer"
                  >
                    <Heart className="h-4 w-4 fill-rose-300 text-rose-400" />
                    <span className="font-bold">{cat.lovePoints + heartCount % 10} Love</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={() => setActiveTab('cats')}
            className="btn-primary group"
          >
            <span>Meet All Our Cats</span>
            <Heart className="h-4 w-4 fill-white text-white group-hover:scale-125 transition-transform" />
          </button>
        </div>
      </section>

      {/* 4. Why Choose Us (Icon Cards) */}
      <section className="text-center flex flex-col gap-12">
        <div className="max-w-lg mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold text-espresso" style={{ fontFamily: 'var(--font-heading)' }}>
            Why Visit Whiskers & Whisk? ✨
          </h2>
          <div className="cozy-divider my-3 mx-auto max-w-[200px]"></div>
          <p className="text-sm font-accent text-warm-brown">
            We are more than just a typical café; we are a dedicated cozy sanctuary designed for peaceful humans and sleepy animals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyVisit.map((item, index) => {
            const isPink = index % 3 === 0;
            const isGreen = index % 3 === 1;
            
            return (
              <div
                key={index}
                className={`p-8 rounded-[40px] flex flex-col items-center text-center gap-4 transition-all duration-400 ease-out hover:-translate-y-1.5 ${
                  isPink
                    ? 'bg-blush-pink/60 border border-blush-pink/80 hover:bg-blush-pink text-espresso'
                    : isGreen
                    ? 'bg-sage-green/20 border border-sage-green/30 hover:bg-sage-green/30 text-espresso'
                    : 'bg-white border border-blush-pink/50 shadow-sm hover:shadow-md hover:border-dusty-rose/40'
                }`}
              >
                <div className={`p-4 rounded-2xl ${isPink ? 'bg-white' : isGreen ? 'bg-white' : 'bg-blush-pink'}`}>
                  {item.icon}
                </div>
                <h3 className="font-heading text-xl font-bold text-espresso">
                  {item.title}
                </h3>
                <p className="text-xs font-body leading-relaxed text-warm-brown">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Gallery Section */}
      <section className="text-center flex flex-col gap-10">
        <div className="max-w-lg mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold text-espresso" style={{ fontFamily: 'var(--font-heading)' }}>
            Café Moments & Aesthetics 📸
          </h2>
          <div className="cozy-divider my-3 mx-auto max-w-[200px]"></div>
          <p className="text-sm font-accent text-warm-brown">
            A beautiful Pinterest mood board from the sunlit corners of our cozy storefront sanctuary.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {previewGallery.map((item) => (
            <div
              key={item.id}
              className="relative rounded-2xl overflow-hidden group aspect-square cursor-pointer border border-rose-50"
              onClick={() => setActiveTab('gallery')}
            >
              <img
                src={item.image}
                alt={item.caption}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 text-left">
                <div>
                  <span className="text-[10px] font-accent text-rose-300 font-bold uppercase tracking-wider">
                    {item.category}
                  </span>
                  <p className="text-xs font-body text-white font-medium line-clamp-1 mt-0.5">
                    {item.caption}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={() => setActiveTab('gallery')}
            className="btn-secondary"
          >
            Explore Gallery
          </button>
        </div>
      </section>

      {/* 6. Customer Reviews */}
      <section className="flex flex-col gap-10">
        <div className="text-center max-w-lg mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold text-espresso" style={{ fontFamily: 'var(--font-heading)' }}>
            Fluffy Recommendations ⭐
          </h2>
          <div className="cozy-divider my-3 mx-auto max-w-[200px]"></div>
          <p className="text-sm font-accent text-warm-brown">
            Read heartwarming stories and recommendations from other cat café enthusiasts who visited us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviewsList.map((rev, index) => {
            const isPink = index === 1;
            const isGreen = index === 2;
            
            return (
              <div
                key={rev.id}
                className={`p-8 rounded-[40px] border flex flex-col justify-between gap-4 text-left relative transition-all duration-300 hover:-translate-y-1 ${
                  isPink
                    ? 'bg-blush-pink/60 border-blush-pink/80 hover:bg-blush-pink'
                    : isGreen
                    ? 'bg-sage-green/20 border-sage-green/30 hover:bg-sage-green/30'
                    : 'bg-white border-blush-pink/50 shadow-sm hover:shadow-md'
                }`}
              >
                <div className="flex flex-col gap-3">
                  {/* Star Rating */}
                  <div className="flex gap-0.5 text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs italic leading-relaxed text-warm-brown font-body">
                    "{rev.text}"
                  </p>
                </div>
                <div className="border-t border-rose-100/50 pt-3 mt-1 flex justify-between items-center text-[11px] font-accent text-warm-brown">
                  <span className="font-bold text-espresso">{rev.author}</span>
                  <span>{rev.date}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. Reservation Section */}
      <section id="reserve-section" className="relative scroll-mt-24 rounded-3xl border border-rose-100 bg-white p-8 md:p-12 shadow-sm overflow-hidden flex flex-col gap-10">
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#D98A9A_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <div className="relative z-10 max-w-xl mx-auto w-full text-center flex flex-col gap-8">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-semibold text-espresso" style={{ fontFamily: 'var(--font-heading)' }}>
              Reserve a Cozy Table 🌸
            </h2>
            <div className="cozy-divider my-3 mx-auto max-w-[200px]"></div>
            <p className="text-sm font-accent text-warm-brown mt-1">
              Select your date, time, and table preferences. Each booking includes access to our resident cats. No entry fees!
            </p>
          </div>

          {isBooked ? (
            <div className="p-8 rounded-2xl bg-rose-50 border border-rose-100 flex flex-col items-center justify-center text-center gap-4 animate-pulse">
              <span className="text-5xl animate-bounce">🎟️🐾</span>
              <h3 className="font-heading text-2xl font-bold text-espresso">
                Booking Approved!
              </h3>
              <p className="text-sm font-body text-warm-brown max-w-sm">
                Congratulations! Your table has been reserved. Check your email shortly for confirmation. We can't wait to introduce you to our cats!
              </p>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="flex flex-col gap-4 text-left">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-xs font-accent font-bold text-espresso">Your Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleInputChange}
                    placeholder="E.g., Emily Watson"
                    required
                    className="px-4 py-2.5 rounded-full border border-rose-100 focus:outline-none focus:border-dusty-rose text-sm font-body"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-xs font-accent font-bold text-espresso">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleInputChange}
                    placeholder="E.g., emily@example.com"
                    required
                    className="px-4 py-2.5 rounded-full border border-rose-100 focus:outline-none focus:border-dusty-rose text-sm font-body"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="phone" className="text-xs font-accent font-bold text-espresso">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={form.phone}
                    onChange={handleInputChange}
                    placeholder="E.g., (123) 456-7890"
                    required
                    className="px-4 py-2.5 rounded-full border border-rose-100 focus:outline-none focus:border-dusty-rose text-sm font-body"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="guests" className="text-xs font-accent font-bold text-espresso">Number of Guests</label>
                  <select
                    id="guests"
                    name="guests"
                    value={form.guests}
                    onChange={handleInputChange}
                    className="px-4 py-2.5 rounded-full border border-rose-100 focus:outline-none focus:border-dusty-rose text-sm font-body bg-white"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="date" className="text-xs font-accent font-bold text-espresso">Select Date *</label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={form.date}
                    onChange={handleInputChange}
                    required
                    min={new Date().toISOString().split('T')[0]}
                    className="px-4 py-2.5 rounded-full border border-rose-100 focus:outline-none focus:border-dusty-rose text-sm font-body bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="time" className="text-xs font-accent font-bold text-espresso">Select Time</label>
                  <select
                    id="time"
                    name="time"
                    value={form.time}
                    onChange={handleInputChange}
                    className="px-4 py-2.5 rounded-full border border-rose-100 focus:outline-none focus:border-dusty-rose text-sm font-body bg-white"
                  >
                    {['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM'].map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="notes" className="text-xs font-accent font-bold text-espresso">Special requests / Allergies</label>
                  <input
                    type="text"
                    id="notes"
                    name="notes"
                    value={form.notes}
                    onChange={handleInputChange}
                    placeholder="E.g., High chair needed, wheat-allergy..."
                    className="px-4 py-2.5 rounded-full border border-rose-100 focus:outline-none focus:border-dusty-rose text-sm font-body"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn-primary w-full justify-center py-3 mt-4"
              >
                <span>Reserve My Cozy Table</span>
                <Heart className="h-4 w-4 fill-white text-white animate-pulse" />
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
