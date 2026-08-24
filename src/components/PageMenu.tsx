/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, Flame, Sparkles } from 'lucide-react';
import { menuItems } from '../data';

interface SeasonalSpecial {
  name: string;
  price: number;
  description: string;
  emoji: string;
  badge: string;
}

interface SeasonData {
  id: string;
  name: string;
  months: string;
  emoji: string;
  bgColor: string;
  borderColor: string;
  accentColor: string;
  textColor: string;
  tagline: string;
  items: SeasonalSpecial[];
}

const seasons: SeasonData[] = [
  {
    id: 'spring',
    name: 'Spring',
    months: 'March – May',
    emoji: '🌸',
    bgColor: 'bg-rose-50/70',
    borderColor: 'border-rose-100',
    accentColor: 'text-rose-500 bg-rose-100',
    textColor: 'text-rose-950',
    tagline: 'Delicate cherry blossoms, fresh organic citrus, and calming floral infusions.',
    items: [
      {
        name: 'Sakura Blossom Latte',
        price: 565,
        description: 'Espresso infused with sweet cherry blossom syrup, steamed oat milk, and pink sugar sprinkles.',
        emoji: '🌸☕',
        badge: 'Spring Favorite'
      },
      {
        name: 'Lavender Lemon Tart',
        price: 695,
        description: 'Buttery shortbread crust filled with tart organic lemon curd and finished with dried organic culinary lavender.',
        emoji: '🍋🍰',
        badge: 'Botanical'
      }
    ]
  },
  {
    id: 'summer',
    name: 'Summer',
    months: 'June – August',
    emoji: '☀️',
    bgColor: 'bg-amber-50/70',
    borderColor: 'border-amber-100',
    accentColor: 'text-amber-600 bg-amber-100',
    textColor: 'text-amber-950',
    tagline: 'Sun-ripened tropical mangoes, sweet peaches, and refreshing chilled matchas.',
    items: [
      {
        name: 'Peach Purr-fect Iced Tea',
        price: 500,
        description: 'Chilled premium jasmine green tea shaken with fresh peach purée, organic mint, and sweet honey pearls.',
        emoji: '🍑🍹',
        badge: 'Thirst Quencher'
      },
      {
        name: 'Mango Soufflé Pancakes',
        price: 1175,
        description: 'Our signature ultra-fluffy soufflé pancakes topped with fresh diced mangoes, coconut whipped cream, and mango glaze.',
        emoji: '🥞🥭',
        badge: 'Chef Special'
      }
    ]
  },
  {
    id: 'autumn',
    name: 'Autumn',
    months: 'September – November',
    emoji: '🍂',
    bgColor: 'bg-orange-50/70',
    borderColor: 'border-orange-100',
    accentColor: 'text-orange-600 bg-orange-100',
    textColor: 'text-orange-950',
    tagline: 'Warm toasted spices, sweet caramelized apples, and roasted maple pecans.',
    items: [
      {
        name: 'Pumpkin Spice Cat-puccino',
        price: 545,
        description: 'Creamy cappuccino with real roasted pumpkin purée, maple syrup, and autumn pumpkin pie spice mix.',
        emoji: '🎃☕',
        badge: 'Classic Spiced'
      },
      {
        name: 'Spiced Apple Caramel Tart',
        price: 740,
        description: 'Cinnamon-spiced honeycrisp apples in a crispy shell, drizzled with homemade salted butter caramel.',
        emoji: '🍎🥧',
        badge: 'Warm Bake'
      }
    ]
  },
  {
    id: 'winter',
    name: 'Winter',
    months: 'December – February',
    emoji: '❄️',
    bgColor: 'bg-sky-50/70',
    borderColor: 'border-sky-100',
    accentColor: 'text-sky-600 bg-sky-100',
    textColor: 'text-sky-950',
    tagline: 'Indulgent melted dark chocolates, roasted hazelnut, and snowy white mint.',
    items: [
      {
        name: 'Peppermint White Mocha',
        price: 565,
        description: 'Rich white chocolate mocha infused with cooling organic peppermint, finished with velvety whipped cream.',
        emoji: '🍬☕',
        badge: 'Holiday Hug'
      },
      {
        name: 'Snowy Coconut Crepes',
        price: 1000,
        description: 'Delicate crepes stuffed with sweet cream cheese, folded and dusted with shredded organic coconut and white glaze.',
        emoji: '🥥🥞',
        badge: 'Winter Sweet'
      }
    ]
  }
];

const getCurrentSeasonId = () => {
  const month = new Date().getMonth(); // 0 = Jan, 11 = Dec
  if (month >= 2 && month <= 4) return 'spring';   // Mar, Apr, May
  if (month >= 5 && month <= 7) return 'summer';   // Jun, Jul, Aug
  if (month >= 8 && month <= 10) return 'autumn';  // Sep, Oct, Nov
  return 'winter';                                 // Dec, Jan, Feb
};

export default function PageMenu() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [dietFilter, setDietFilter] = useState<string>('All');
  const [selectedSeasonId, setSelectedSeasonId] = useState<string>(getCurrentSeasonId());

  const categories = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Desserts', 'Drinks'];
  const diets = ['All', 'Vegetarian', 'Vegan', 'Gluten-Free'];

  // Filter items based on category, search query, and dietary tags
  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    let matchesDiet = true;
    if (dietFilter !== 'All') {
      matchesDiet = item.tags.some((tag) => tag.toLowerCase().includes(dietFilter.toLowerCase()));
    }

    return matchesCategory && matchesSearch && matchesDiet;
  });

  const activeSeason = seasons.find((s) => s.id === selectedSeasonId) || seasons[1];

  return (
    <div className="flex flex-col gap-12 text-left">
      {/* Page Header */}
      <div className="text-center max-w-xl mx-auto flex flex-col gap-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blush-pink text-dusty-rose font-accent text-xs font-bold self-center">
          <Sparkles className="h-3 w-3 text-dusty-rose" />
          <span>BAKED WITH LOVE & PURRS</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-semibold text-espresso" style={{ fontFamily: 'var(--font-heading)' }}>
          The Cozy Kitchen Menu 🎀
        </h1>
        <div className="cozy-divider my-1 mx-auto max-w-[200px]"></div>
        <p className="text-sm font-body text-warm-brown">
          Explore our handcrafted menu of sweet brunch dishes, comforting lunches, savory dinners, delicate desserts, and award-winning specialty drinks.
        </p>
      </div>

      {/* Dynamic Seasonal Specials Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch my-2">
        {/* Large Main Bento Box */}
        <div className={`lg:col-span-8 p-8 rounded-[40px] border transition-all duration-500 ease-out flex flex-col justify-between relative overflow-hidden ${activeSeason.bgColor} ${activeSeason.borderColor}`}>
          {/* Subtle decoration */}
          <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>
          
          <div className="relative z-10">
            {/* Header / Badges */}
            <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/75 text-espresso font-accent text-[11px] font-bold shadow-sm">
                <span className="text-base">{activeSeason.emoji}</span>
                <span>ROTATING SEASONAL SPECIALS</span>
              </div>
              <div className="flex items-center gap-2">
                {activeSeason.id === getCurrentSeasonId() && (
                  <span className="inline-block px-2.5 py-0.5 bg-rose-500 text-white text-[9px] font-accent font-extrabold rounded-full tracking-wider animate-pulse shadow-sm">
                    LIVE NOW
                  </span>
                )}
                <span className="text-[11px] font-accent font-bold text-warm-brown/80">
                  {activeSeason.months}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2 max-w-xl text-left mb-6">
              <h2 className="text-3xl font-semibold text-espresso" style={{ fontFamily: 'var(--font-heading)' }}>
                {activeSeason.name} Specials
              </h2>
              <p className="text-xs text-warm-brown/90 font-body leading-relaxed">
                {activeSeason.tagline} Handcrafted fresh daily in limited portions.
              </p>
            </div>

            {/* List of Seasonal Specials */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-2">
              {activeSeason.items.map((item, index) => (
                <div key={index} className="bg-white/85 hover:bg-white rounded-[28px] p-5 border border-white/60 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between gap-3">
                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between items-start gap-2">
                      <span className="inline-block px-2.5 py-0.5 bg-rose-50 text-[10px] font-accent font-extrabold text-dusty-rose rounded-full">
                        {item.badge}
                      </span>
                      <span className="font-accent text-xs font-bold text-dusty-rose bg-blush-pink/60 px-2 py-0.5 rounded-full">
                        ₹{item.price.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <h4 className="font-heading text-base font-bold text-espresso flex items-center gap-1.5 mt-1">
                      <span className="text-lg shrink-0">{item.emoji}</span>
                      <span>{item.name}</span>
                    </h4>
                    <p className="text-[11px] font-body text-warm-brown/95 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="text-[9px] font-mono text-dusty-rose font-bold uppercase tracking-widest mt-1">
                    🐾 Lounge Approved
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mt-6 text-left flex items-center gap-2 relative z-10 text-[10px] font-accent text-warm-brown/70 italic border-t border-rose-100/40 pt-4">
            <span>✨ Note: Seasonal ingredients are organic, locally sourced, and rotate based on natural solstice.</span>
          </div>
        </div>

        {/* Seasonal Selector Side Bento Box */}
        <div className="lg:col-span-4 rounded-[40px] border border-blush-pink bg-white p-6 flex flex-col justify-between shadow-sm relative overflow-hidden">
          {/* background design element */}
          <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none translate-x-8 translate-y-8 select-none text-9xl">
            🍂
          </div>

          <div className="relative z-10 flex flex-col gap-4">
            <div>
              <span className="inline-block px-2.5 py-0.5 bg-rose-50 rounded-full text-[9px] font-extrabold text-dusty-rose uppercase tracking-wider mb-2">
                Interactive Solstice
              </span>
              <h3 className="text-lg font-bold text-espresso leading-snug" style={{ fontFamily: 'var(--font-heading)' }}>
                Solstice Specials 🐾
              </h3>
              <p className="text-xs text-warm-brown/80 leading-relaxed font-body mt-1">
                Select a season below to preview our lovely rotating creations.
              </p>
            </div>

            <div className="flex flex-col gap-2 mt-1">
              {seasons.map((s) => {
                const isActive = s.id === selectedSeasonId;
                const isRealSeason = s.id === getCurrentSeasonId();
                
                return (
                  <button
                    key={s.id}
                    onClick={() => setSelectedSeasonId(s.id)}
                    className={`w-full p-3 rounded-2xl border text-left flex items-center justify-between transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'bg-espresso text-white border-espresso shadow-md scale-[1.01]'
                        : 'bg-warm-cream/40 text-espresso border-rose-100/40 hover:bg-rose-50/40'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-base">{s.emoji}</span>
                      <div className="flex flex-col">
                        <span className="text-xs font-bold font-accent tracking-wide leading-none">{s.name}</span>
                        <span className={`text-[9px] leading-tight mt-0.5 ${isActive ? 'text-white/70' : 'text-warm-brown/70'}`}>
                          {s.months}
                        </span>
                      </div>
                    </div>
                    
                    {isRealSeason && (
                      <span className={`px-2 py-0.5 text-[8px] font-accent font-extrabold rounded-full ${
                        isActive ? 'bg-rose-500 text-white animate-pulse' : 'bg-blush-pink text-dusty-rose'
                      }`}>
                        Current
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative z-10 mt-6 pt-4 border-t border-rose-50 flex items-center justify-between text-[11px] font-accent text-warm-brown/80">
            <div className="flex items-center gap-1">
              <span className="text-sm">🥞</span>
              <span>100% Organic</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-sm">🥛</span>
              <span>Oat & Almond Opts</span>
            </div>
          </div>
        </div>
      </div>

      {/* Search & Dietary Filters Bar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between p-6 rounded-[40px] bg-white border border-blush-pink shadow-sm">
        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search treats (e.g. pancakes, latte)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-full border border-rose-100 focus:outline-none focus:border-dusty-rose text-sm font-body"
          />
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-rose-300" />
        </div>

        {/* Dietary Filters */}
        <div className="flex flex-wrap gap-2 justify-center">
          {diets.map((diet) => (
            <button
              key={diet}
              onClick={() => setDietFilter(diet)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold font-accent cursor-pointer transition-all ${
                dietFilter === diet
                  ? 'bg-sage-green text-white shadow-sm'
                  : 'bg-warm-cream text-warm-brown hover:bg-rose-50 hover:text-dusty-rose'
              }`}
            >
              {diet === 'All' ? 'All Diets' : diet}
            </button>
          ))}
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 md:gap-3 justify-center border-b border-rose-100 pb-4">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full text-xs md:text-sm font-bold font-accent cursor-pointer transition-all ${
              activeCategory === cat
                ? 'bg-cocoa-brown text-white shadow-md'
                : 'bg-white text-espresso border border-rose-100 hover:border-dusty-rose/40 hover:text-dusty-rose'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Menu Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div key={item.id} className="cozy-card group flex flex-col h-full bg-white">
              {/* Product Image */}
              <div className="relative overflow-hidden aspect-[4/3] bg-rose-50/50">
                <img
                  src={item.image}
                  alt={item.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
                />
                
                {/* Chef recommendation flag */}
                {item.chefRecommendation && (
                  <div className="absolute top-3 left-3 bg-rose-500 text-white text-xs font-accent font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-md">
                    <Flame className="h-3 w-3 fill-white" />
                    <span>Must Try</span>
                  </div>
                )}
                
                <span className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm text-espresso font-accent text-xs font-bold px-2.5 py-1 rounded-md border border-rose-100">
                  {item.category}
                </span>
              </div>

              {/* Product Specs */}
              <div className="p-6 flex flex-col flex-grow gap-2">
                <div className="flex justify-between items-start w-full">
                  <h3 className="font-heading text-xl font-bold text-espresso group-hover:text-dusty-rose transition-colors leading-tight">
                    {item.name}
                  </h3>
                  <span className="font-accent text-base font-bold text-dusty-rose bg-blush-pink px-2.5 py-0.5 rounded-full">
                    ₹{item.price.toLocaleString('en-IN')}
                  </span>
                </div>
                
                <p className="text-xs text-warm-brown font-body leading-relaxed flex-grow">
                  {item.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mt-3 border-t border-rose-50/50 pt-3">
                  {item.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-[10px] font-accent font-semibold px-2 py-0.5 bg-warm-cream text-cocoa-brown border border-rose-50 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-[40px] border border-blush-pink p-8 flex flex-col items-center gap-3 shadow-sm">
          <span className="text-5xl">🧁🐾</span>
          <h3 className="font-heading text-2xl font-bold text-espresso">No Treats Found</h3>
          <p className="text-sm font-body text-warm-brown max-w-sm">
            We couldn't find any menu items that match your current search filters. Try resetting the filters or typing a different keyword!
          </p>
          <button
            onClick={() => {
              setActiveCategory('All');
              setDietFilter('All');
              setSearchQuery('');
            }}
            className="btn-primary mt-2"
          >
            Reset All Filters
          </button>
        </div>
      )}
    </div>
  );
}
