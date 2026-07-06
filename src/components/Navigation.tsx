/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Menu as MenuIcon, X, Heart } from 'lucide-react';

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'cats', label: 'Meet Our Cats' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'events', label: 'Events' },
  { id: 'reservations', label: 'Reservations' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export default function Navigation({ activeTab, setActiveTab }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="sticky top-4 z-40 mx-auto w-[92%] max-w-7xl rounded-full border border-blush-pink bg-white/80 px-8 py-3.5 shadow-sm backdrop-blur-md transition-all duration-300">
      <div className="flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 group cursor-pointer"
        >
          <img
            src="https://i.ibb.co/H5M35bg/whiskers-and-whisk-logo.png"
            alt="Whiskers & Whisk Logo"
            className="h-8 w-8 object-contain rounded-full bg-rose-50/50 p-0.5 border border-rose-100 transition-transform group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <span className="text-2xl font-semibold tracking-wide text-espresso transition-all group-hover:text-dusty-rose" style={{ fontFamily: 'var(--font-logo)' }}>
            Whiskers & Whisk
          </span>
          <div className="relative">
            <span className="text-xl inline-block group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300">🐾</span>
            <Heart className="absolute -top-1 -right-1 h-3.5 w-3.5 fill-rose-400 text-rose-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse" />
          </div>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            const isHovered = hoveredTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                onMouseEnter={() => setHoveredTab(item.id)}
                onMouseLeave={() => setHoveredTab(null)}
                className={`relative px-4 py-2 text-sm font-semibold transition-all duration-300 rounded-full cursor-pointer flex items-center gap-1 ${
                  isActive
                    ? 'bg-cocoa-brown text-white shadow-sm'
                    : 'text-warm-brown hover:text-dusty-rose'
                }`}
                style={{ fontFamily: 'var(--font-accent)' }}
              >
                {item.label}
                {isHovered && !isActive && (
                  <Heart className="h-3 w-3 fill-rose-400 text-rose-400 animate-bounce" />
                )}
              </button>
            );
          })}
        </div>

        {/* Call to Action Button */}
        <div className="hidden sm:flex items-center gap-2">
          <button
            onClick={() => handleNavClick('reservations')}
            className="group px-5 py-2 text-sm font-bold text-white bg-dusty-rose hover:bg-rose-500 rounded-full shadow-sm transition-all duration-300 hover:scale-105 flex items-center gap-2 cursor-pointer"
            style={{ fontFamily: 'var(--font-accent)' }}
          >
            <span>Book a Table</span>
            <Heart className="h-3.5 w-3.5 fill-white text-white group-hover:scale-125 transition-transform duration-300" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden flex items-center gap-3">
          <button
            onClick={() => handleNavClick('reservations')}
            className="px-4 py-1.5 text-xs font-bold text-white bg-dusty-rose rounded-full cursor-pointer"
            style={{ fontFamily: 'var(--font-accent)' }}
          >
            Book
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-espresso hover:text-dusty-rose transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="lg:hidden mt-4 rounded-2xl bg-white/95 border border-rose-50 p-4 shadow-xl flex flex-col gap-2">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-4 py-3 rounded-xl text-base font-bold transition-all cursor-pointer flex items-center justify-between ${
                  isActive
                    ? 'bg-rose-50 text-dusty-rose'
                    : 'text-warm-brown hover:bg-rose-50/50 hover:text-dusty-rose'
                }`}
                style={{ fontFamily: 'var(--font-accent)' }}
              >
                <span>{item.label}</span>
                {isActive && <Heart className="h-4 w-4 fill-dusty-rose text-dusty-rose" />}
              </button>
            );
          })}
        </div>
      )}
    </nav>
  );
}
