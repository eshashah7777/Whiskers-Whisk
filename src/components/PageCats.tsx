/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Heart, Sparkles, AlertCircle } from 'lucide-react';
import { catsList } from '../data';
import { Cat } from '../types';
import { soundEngine } from '../utils/audio';

interface FloatingHeart {
  id: number;
  left: number;
}

export default function PageCats() {
  const [cats, setCats] = useState<Cat[]>([]);
  const [activeFilter, setActiveFilter] = useState<string>('All');
  
  // Track heart particle animations per cat
  const [petHearts, setPetHearts] = useState<{ [catId: string]: FloatingHeart[] }>({});
  const [showAdoptInfo, setShowAdoptInfo] = useState<string | null>(null);

  useEffect(() => {
    // Load counts from local storage or use defaults
    const savedCatsData = localStorage.getItem('whiskers_cats_data');
    if (savedCatsData) {
      try {
        setCats(JSON.parse(savedCatsData));
      } catch (e) {
        setCats(catsList);
      }
    } else {
      setCats(catsList);
    }
  }, []);

  const saveCatsToStorage = (updatedCats: Cat[]) => {
    setCats(updatedCats);
    localStorage.setItem('whiskers_cats_data', JSON.stringify(updatedCats));
  };

  const handlePetCat = (catId: string) => {
    // Play cozy purr and gentle meow sound
    soundEngine.playPurrSound();

    // Increment count
    const updated = cats.map((c) => {
      if (c.id === catId) {
        return {
          ...c,
          purrCount: c.purrCount + 1,
          lovePoints: c.lovePoints + 1,
        };
      }
      return c;
    });
    saveCatsToStorage(updated);

    // Trigger floating heart particle animation
    const heartId = Date.now();
    const newHeart: FloatingHeart = {
      id: heartId,
      left: Math.random() * 80 + 10, // random left position percentage
    };

    setPetHearts((prev) => ({
      ...prev,
      [catId]: [...(prev[catId] || []), newHeart],
    }));

    // Cleanup heart particle after animation finishes
    setTimeout(() => {
      setPetHearts((prev) => ({
        ...prev,
        [catId]: (prev[catId] || []).filter((h) => h.id !== heartId),
      }));
    }, 1200);
  };

  const filters = ['All', 'Sleepy', 'Sweet', 'Playful', 'Sassy'];

  const filteredCats = cats.filter((cat) => {
    if (activeFilter === 'All') return true;
    return cat.personality.toLowerCase() === activeFilter.toLowerCase();
  });

  return (
    <div className="flex flex-col gap-12 text-left">
      <style>{`
        @keyframes heartRise {
          0% {
            transform: translateY(0) scale(0.6);
            opacity: 0;
          }
          20% {
            opacity: 0.9;
          }
          100% {
            transform: translateY(-80px) scale(1.2);
            opacity: 0;
          }
        }
        .floating-heart-particle {
          animation: heartRise 1.2s cubic-bezier(0.25, 1, 0.5, 1) forwards;
        }
      `}</style>

      {/* Page Header */}
      <div className="text-center max-w-xl mx-auto flex flex-col gap-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blush-pink text-dusty-rose font-accent text-xs font-bold self-center">
          <Heart className="h-3.5 w-3.5 fill-dusty-rose text-dusty-rose animate-pulse" />
          <span>MEET THE FLUFFY HOSTS</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-semibold text-espresso" style={{ fontFamily: 'var(--font-heading)' }}>
          Our Resident Purr-sonalities 🐾
        </h1>
        <div className="cozy-divider my-1 mx-auto max-w-[200px]"></div>
        <p className="text-sm font-body text-warm-brown">
          All our resident cats are rescued, deeply cared for, and absolutely adore meeting new friends. Click the <strong>Pet Me</strong> button to hear them purr!
        </p>
      </div>

      {/* Personality Filters */}
      <div className="flex flex-wrap gap-2 md:gap-3 justify-center border-b border-rose-100 pb-5">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-5 py-2 rounded-full text-xs md:text-sm font-bold font-accent cursor-pointer transition-all ${
              activeFilter === filter
                ? 'bg-cocoa-brown text-white shadow-md'
                : 'bg-white text-espresso border border-rose-100 hover:border-dusty-rose/40 hover:text-dusty-rose'
            }`}
          >
            {filter === 'All' ? 'All Cats' : `${filter} Cats`}
          </button>
        ))}
      </div>

      {/* Cats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCats.map((cat) => {
          const hearts = petHearts[cat.id] || [];
          return (
            <div key={cat.id} className="cozy-card bg-white relative group flex flex-col h-full">
              {/* Floating Hearts Container */}
              <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-30 overflow-hidden">
                {hearts.map((h) => (
                  <Heart
                    key={h.id}
                    className="absolute bottom-40 h-8 w-8 text-rose-400 fill-rose-300 floating-heart-particle"
                    style={{ left: `${h.left}%` }}
                  />
                ))}
              </div>

              {/* Cat Portrait */}
              <div className="relative aspect-square overflow-hidden bg-rose-50/50">
                <img
                  src={cat.image}
                  alt={cat.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                
                {/* Personality stamp in top corner */}
                <div className="absolute top-4 right-4 bg-cocoa-brown text-white text-xs font-accent font-bold px-3 py-1.5 rounded-full shadow-sm">
                  👑 {cat.personality}
                </div>

                {/* Breed Tag in bottom corner */}
                <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm border border-rose-100 text-espresso text-[11px] font-accent font-bold px-2.5 py-1 rounded-md">
                  {cat.breed}
                </div>
              </div>

              {/* Bio & Details */}
              <div className="p-6 flex flex-col flex-grow text-left gap-3.5">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-heading text-2xl font-bold text-espresso">
                    {cat.name}
                  </h3>
                  <span className="text-xs font-accent text-dusty-rose font-bold bg-blush-pink px-2.5 py-0.5 rounded-full">
                    Age {cat.age}
                  </span>
                </div>

                <p className="text-xs text-warm-brown font-body leading-relaxed flex-grow">
                  {cat.bio}
                </p>

                {/* Favorite Snacks & Stats */}
                <div className="border-t border-rose-50/60 pt-4 mt-2 flex flex-col gap-2">
                  <div className="text-xs text-warm-brown font-accent">
                    <span className="font-bold text-espresso">Favorite Snack:</span> {cat.favoriteSnack}
                  </div>
                  
                  <div className="flex justify-between items-center text-xs font-accent text-warm-brown pt-1">
                    <span className="flex items-center gap-1">
                      🔊 <span className="font-bold text-espresso">{cat.purrCount} Purrs</span>
                    </span>
                    <span className="flex items-center gap-1 text-rose-400">
                      💖 <span className="font-bold">{cat.lovePoints} Points</span>
                    </span>
                  </div>
                </div>

                {/* Interactive Action Area */}
                <div className="flex gap-2.5 mt-2">
                  <button
                    onClick={() => handlePetCat(cat.id)}
                    className="flex-1 btn-primary justify-center text-xs py-2 group cursor-pointer"
                  >
                    <span>Pet {cat.name}</span>
                    <Heart className="h-3.5 w-3.5 fill-white text-white group-hover:scale-125 transition-transform" />
                  </button>
                  <button
                    onClick={() => setShowAdoptInfo(showAdoptInfo === cat.id ? null : cat.id)}
                    className="btn-secondary text-xs px-3 py-2 cursor-pointer"
                  >
                    Fostering Info
                  </button>
                </div>

                {showAdoptInfo === cat.id && (
                  <div className="mt-3 p-3.5 rounded-xl bg-rose-50/70 border border-rose-100 text-[11px] font-body text-warm-brown leading-relaxed flex gap-2 animate-fade-in">
                    <AlertCircle className="h-4 w-4 text-dusty-rose shrink-0" />
                    <div>
                      <span className="font-bold text-espresso">Interested in Fostering {cat.name}?</span> All our cats are adoptable in partnership with safe-haven rescues. Speak to our cat tenders on-site to learn more about the cozy application process!
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
