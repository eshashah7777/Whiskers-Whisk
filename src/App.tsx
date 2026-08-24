/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Instagram, Facebook, Compass, FileText } from 'lucide-react';

import Navigation from './components/Navigation';
import CursorPawPrints from './components/CursorPawPrints';
import FloatingDoodles from './components/FloatingDoodles';

import PageHome from './components/PageHome';
import PageMenu from './components/PageMenu';
import PageCats from './components/PageCats';
import PageGallery from './components/PageGallery';
import PageEvents from './components/PageEvents';
import PageReservations from './components/PageReservations';
import PageAbout from './components/PageAbout';
import PageContact from './components/PageContact';
import { PrdModal } from './components/PrdModal';
import { AudioWidget } from './components/AudioWidget';

import { Booking } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isPrdOpen, setIsPrdOpen] = useState<boolean>(false);

  useEffect(() => {
    // Load bookings from local storage
    const savedBookings = localStorage.getItem('whiskers_bookings_data');
    if (savedBookings) {
      try {
        setBookings(JSON.parse(savedBookings));
      } catch (e) {
        setBookings([]);
      }
    } else {
      // Pre-seed a cute sample booking so the list is initialized realistically
      const sampleBookings: Booking[] = [
        {
          id: 'b-sample-1',
          name: 'Emily Watson',
          email: 'emily@example.com',
          phone: '(555) 321-7654',
          guests: 2,
          date: '2026-07-11',
          time: '2:00 PM',
          notes: 'Hoping to sit near the window or near Biscuit if possible! 🐾',
          createdAt: new Date().toLocaleDateString(),
        },
      ];
      setBookings(sampleBookings);
      localStorage.setItem('whiskers_bookings_data', JSON.stringify(sampleBookings));
    }
  }, []);

  const handleAddBooking = (newBookingData: Omit<Booking, 'id' | 'createdAt'>) => {
    const newBooking: Booking = {
      ...newBookingData,
      id: 'b-' + Math.floor(Math.random() * 900000 + 100000),
      createdAt: new Date().toLocaleDateString(),
    };
    const updated = [newBooking, ...bookings];
    setBookings(updated);
    localStorage.setItem('whiskers_bookings_data', JSON.stringify(updated));
  };

  const handleCancelBooking = (id: string) => {
    if (!confirm('Are you sure you want to cancel your table reservation? This cannot be undone.')) {
      return;
    }
    const updated = bookings.filter((b) => b.id !== id);
    setBookings(updated);
    localStorage.setItem('whiskers_bookings_data', JSON.stringify(updated));
  };

  const handleUpdateBookingNotes = (id: string, notes: string) => {
    const updated = bookings.map((b) => (b.id === id ? { ...b, notes } : b));
    setBookings(updated);
    localStorage.setItem('whiskers_bookings_data', JSON.stringify(updated));
  };

  // Render the currently active page component
  const renderPage = () => {
    switch (activeTab) {
      case 'home':
        return <PageHome setActiveTab={setActiveTab} onAddBooking={handleAddBooking} />;
      case 'menu':
        return <PageMenu />;
      case 'cats':
        return <PageCats />;
      case 'gallery':
        return <PageGallery />;
      case 'events':
        return <PageEvents />;
      case 'reservations':
        return (
          <PageReservations
            bookings={bookings}
            onAddBooking={handleAddBooking}
            onCancelBooking={handleCancelBooking}
            onUpdateBookingNotes={handleUpdateBookingNotes}
          />
        );
      case 'about':
        return <PageAbout />;
      case 'contact':
        return <PageContact />;
      default:
        return <PageHome setActiveTab={setActiveTab} onAddBooking={handleAddBooking} />;
    }
  };

  return (
    <div className="relative min-h-screen bg-warm-cream font-body text-warm-brown flex flex-col selection:bg-blush-pink selection:text-dusty-rose">
      {/* Dynamic Cursor Paw Print Trails & Decals */}
      <CursorPawPrints />
      
      {/* Decorative Header Sparkles and Clouds */}
      <div className="absolute top-0 inset-x-0 h-40 pointer-events-none select-none z-0">
        <FloatingDoodles />
      </div>

      {/* Main Sticky Navigation Bar */}
      <header className="relative z-40 py-6">
        <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      </header>

      {/* Core Animated Page Stage */}
      <main className="flex-grow w-[92%] max-w-7xl mx-auto py-10 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Cute Footer Section */}
      <footer className="bg-white border-t border-rose-100 py-12 relative z-10 text-left mt-24">
        <div className="w-[92%] max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Col 1: Brand details */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <img
                src="https://i.ibb.co/H5M35bg/whiskers-and-whisk-logo.png"
                alt="Whiskers & Whisk Logo"
                className="h-8 w-8 object-contain rounded-full bg-rose-50/50 p-0.5 border border-rose-100"
                referrerPolicy="no-referrer"
              />
              <span className="text-2xl font-bold tracking-wide text-espresso italic" style={{ fontFamily: 'var(--font-logo)' }}>
                Whiskers & Whisk
              </span>
            </div>
            <p className="text-xs text-warm-brown/85 font-body leading-relaxed max-w-xs">
              A serene neighborhood sanctuary where handcrafted coffee, delicious comfort desserts, and lovable shelter-rescue cats live together in harmony.
            </p>
            <div className="flex gap-2 text-xs font-accent font-bold text-dusty-rose mt-1 items-center">
              <span>Coffee, Cats & Cozy Moments.</span>
              <span>🐾</span>
            </div>
          </div>

          {/* Col 2: Opening Hours */}
          <div className="flex flex-col gap-3.5">
            <h4 className="font-heading text-lg font-bold text-espresso">Opening Hours</h4>
            <div className="text-xs font-body text-warm-brown flex flex-col gap-1.5 leading-relaxed">
              <div>Monday – Sunday</div>
              <div className="font-bold text-espresso">9:00 AM – 8:00 PM</div>
              <div className="text-[10px] italic text-warm-brown/70 mt-1">
                * Tenders take 30 mins to clean the cat lounge at 3:00 PM daily.
              </div>
            </div>
          </div>

          {/* Col 3: Coordinates */}
          <div className="flex flex-col gap-3.5">
            <h4 className="font-heading text-lg font-bold text-espresso">Our Sanctuary</h4>
            <div className="text-xs font-body text-warm-brown flex flex-col gap-1.5 leading-relaxed">
              <div>123 Whisker Way, Cozy District</div>
              <div>Meowtown, MT 45678</div>
              <div>Phone: (123) 456-7890</div>
            </div>
          </div>

          {/* Col 4: Quick Connections */}
          <div className="flex flex-col gap-3.5">
            <h4 className="font-heading text-lg font-bold text-espresso">Newsletter & Socials</h4>
            <p className="text-xs font-body text-warm-brown/85 leading-relaxed">
              Subscribe to get adoption notifications or event invites!
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="kitty@love.com"
                className="px-3.5 py-1.5 rounded-l-full border border-rose-100 focus:outline-none focus:border-dusty-rose text-xs w-full bg-warm-cream/30 font-body"
              />
              <button
                onClick={() => alert('Sweet! You are now subscribed to our cozy newsletter! 🐾')}
                className="bg-cocoa-brown text-white text-xs font-accent font-bold px-4 py-1.5 rounded-r-full hover:bg-rose-950 transition-colors cursor-pointer shrink-0"
              >
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Bottom copyright stamp */}
        <div className="w-[92%] max-w-7xl mx-auto border-t border-rose-50/70 pt-6 mt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] font-accent text-warm-brown">
          <div>
            &copy; {new Date().getFullYear()} Whiskers & Whisk Café. All rights reserved. • Built with love and treats.
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => setIsPrdOpen(true)}
              className="px-2.5 py-1 rounded-md bg-rose-100/70 text-dusty-rose font-bold hover:bg-dusty-rose hover:text-white transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <FileText className="h-3 w-3" />
              <span>PRD Document (PDF)</span>
            </button>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-dusty-rose transition-colors flex items-center gap-1">
              <Instagram className="h-3 w-3" /> Instagram
            </a>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-dusty-rose transition-colors flex items-center gap-1">
              <Facebook className="h-3 w-3" /> Facebook
            </a>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-dusty-rose transition-colors flex items-center gap-1">
              <Compass className="h-3 w-3" /> Fostering Partnerships
            </a>
          </div>
        </div>
      </footer>

      {/* Audio Ambient Widget */}
      <AudioWidget />

      {/* PRD Document PDF Viewer & Downloader Modal */}
      <PrdModal isOpen={isPrdOpen} onClose={() => setIsPrdOpen(false)} />
    </div>
  );
}
