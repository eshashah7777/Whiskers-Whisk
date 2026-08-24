/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Ticket, CheckCircle, Sparkles, Heart } from 'lucide-react';
import { eventsList } from '../data';
import { CafeEvent } from '../types';

interface RSVPRecord {
  eventId: string;
  ticketId: string;
  name: string;
  email: string;
  dateReserved: string;
}

export default function PageEvents() {
  const [events, setEvents] = useState<CafeEvent[]>([]);
  const [userRSVPs, setUserRSVPs] = useState<RSVPRecord[]>([]);
  const [rsvpModalEvent, setRsvpModalEvent] = useState<CafeEvent | null>(null);
  
  // RSVP Form State
  const [form, setForm] = useState({ name: '', email: '' });
  const [successTicket, setSuccessTicket] = useState<RSVPRecord | null>(null);

  useEffect(() => {
    // Load counts and RSVPs from local storage
    const savedEvents = localStorage.getItem('whiskers_events_data');
    const savedRSVPs = localStorage.getItem('whiskers_user_rsvps');

    if (savedEvents) {
      try {
        const parsed: CafeEvent[] = JSON.parse(savedEvents);
        const merged = eventsList.map((defaultEv) => {
          const matched = parsed.find((p) => p.id === defaultEv.id);
          return matched ? { ...defaultEv, spotsLeft: matched.spotsLeft } : defaultEv;
        });
        setEvents(merged);
      } catch (e) {
        setEvents(eventsList);
      }
    } else {
      setEvents(eventsList);
    }

    if (savedRSVPs) {
      try {
        setUserRSVPs(JSON.parse(savedRSVPs));
      } catch (e) {
        setUserRSVPs([]);
      }
    }
  }, []);

  const saveToStorage = (updatedEvents: CafeEvent[], updatedRSVPs: RSVPRecord[]) => {
    setEvents(updatedEvents);
    setUserRSVPs(updatedRSVPs);
    localStorage.setItem('whiskers_events_data', JSON.stringify(updatedEvents));
    localStorage.setItem('whiskers_user_rsvps', JSON.stringify(updatedRSVPs));
  };

  const handleOpenRsvpModal = (event: CafeEvent) => {
    setRsvpModalEvent(event);
    setForm({ name: '', email: '' });
    setSuccessTicket(null);
  };

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rsvpModalEvent || !form.name || !form.email) return;

    // Check if spots are left
    if (rsvpModalEvent.spotsLeft <= 0) {
      alert('Sorry, this event is already fully booked!');
      return;
    }

    // Check if already registered
    const alreadyRegistered = userRSVPs.some(
      (r) => r.eventId === rsvpModalEvent.id && r.email.toLowerCase() === form.email.toLowerCase()
    );
    if (alreadyRegistered) {
      alert('You have already registered for this event with this email address!');
      return;
    }

    // Generate ticket
    const ticketId = 'W&W-' + Math.floor(Math.random() * 900000 + 100000);
    const newRSVP: RSVPRecord = {
      eventId: rsvpModalEvent.id,
      ticketId,
      name: form.name,
      email: form.email,
      dateReserved: new Date().toLocaleDateString(),
    };

    // Update spot count
    const updatedEvents = events.map((ev) => {
      if (ev.id === rsvpModalEvent.id) {
        return { ...ev, spotsLeft: ev.spotsLeft - 1 };
      }
      return ev;
    });

    const updatedRSVPs = [...userRSVPs, newRSVP];
    saveToStorage(updatedEvents, updatedRSVPs);
    setSuccessTicket(newRSVP);

    // Keep active events synchronized
    const matchingEvent = updatedEvents.find((ev) => ev.id === rsvpModalEvent.id);
    if (matchingEvent) {
      setRsvpModalEvent(matchingEvent);
    }
  };

  const handleCancelRsvp = (ticketId: string, eventId: string) => {
    if (!confirm('Are you sure you want to cancel your RSVP for this event? This will return your reserved spot.')) {
      return;
    }

    // Restore spot
    const updatedEvents = events.map((ev) => {
      if (ev.id === eventId) {
        return { ...ev, spotsLeft: ev.spotsLeft + 1 };
      }
      return ev;
    });

    const updatedRSVPs = userRSVPs.filter((r) => r.ticketId !== ticketId);
    saveToStorage(updatedEvents, updatedRSVPs);
  };

  return (
    <div className="flex flex-col gap-12 text-left relative">
      {/* Page Header */}
      <div className="text-center max-w-xl mx-auto flex flex-col gap-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blush-pink text-dusty-rose font-accent text-xs font-bold self-center">
          <Calendar className="h-3.5 w-3.5 text-dusty-rose" />
          <span>JOIN THE FLUFFY COMMUNITY</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-semibold text-espresso" style={{ fontFamily: 'var(--font-heading)' }}>
          Upcoming Café Events 🌸
        </h1>
        <div className="cozy-divider my-1 mx-auto max-w-[200px]"></div>
        <p className="text-sm font-body text-warm-brown">
          From tranquil cat yoga poses to delicious matcha mixers and shelter adoption drives. Spaces are limited, so reserve your ticket in advance!
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
        {/* Events Grid */}
        <div className="xl:col-span-8 flex flex-col gap-8">
          {events.map((event) => {
            const isRegistered = userRSVPs.some((r) => r.eventId === event.id);
            return (
              <div
                key={event.id}
                className="rounded-3xl border border-rose-100 bg-white shadow-sm overflow-hidden flex flex-col md:flex-row hover:shadow-md transition-shadow duration-300 relative group"
              >
                {/* Event Photo */}
                <div className="md:w-[35%] relative min-h-[220px] bg-rose-50/50">
                  <img
                    src={event.image}
                    alt={event.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                  />
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm border border-rose-100 text-espresso text-[11px] font-accent font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {event.category}
                  </div>
                </div>

                {/* Event Details */}
                <div className="md:w-[65%] p-6 md:p-8 flex flex-col justify-between items-start gap-4">
                  <div className="flex flex-col gap-2 w-full">
                    <div className="flex justify-between items-baseline flex-wrap gap-2">
                      <h3 className="font-heading text-2xl font-semibold text-espresso group-hover:text-dusty-rose transition-colors">
                        {event.title}
                      </h3>
                      <span className="text-base font-accent font-bold text-dusty-rose bg-blush-pink px-3 py-0.5 rounded-full">
                        {event.price === 0 ? 'FREE' : `₹${event.price.toLocaleString('en-IN')}`}
                      </span>
                    </div>

                    {/* Date and Time Specs */}
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-accent text-warm-brown font-semibold">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-dusty-rose" />
                        {event.date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-dusty-rose" />
                        {event.time}
                      </span>
                    </div>

                    <p className="text-xs text-warm-brown font-body leading-relaxed mt-2">
                      {event.description}
                    </p>
                  </div>

                  {/* Actions & Spots Remaining */}
                  <div className="flex justify-between items-center w-full border-t border-rose-50/70 pt-4 flex-wrap gap-3">
                    <div className="text-xs font-accent font-semibold text-warm-brown">
                      {event.spotsLeft > 0 ? (
                        <span>
                          🔥 <span className="font-bold text-rose-500">{event.spotsLeft} Spots Left</span> of 20
                        </span>
                      ) : (
                        <span className="font-bold text-red-400">🚨 Fully Booked!</span>
                      )}
                    </div>

                    <div className="flex gap-2">
                      {isRegistered && (
                        <span className="inline-flex items-center gap-1 text-xs font-accent text-sage-green font-bold bg-green-50 px-3 py-1.5 rounded-full border border-green-100">
                          <CheckCircle className="h-3.5 w-3.5 fill-green-50 text-sage-green" />
                          Registered
                        </span>
                      )}
                      <button
                        onClick={() => handleOpenRsvpModal(event)}
                        disabled={event.spotsLeft <= 0}
                        className={`text-xs px-5 py-2 rounded-full font-bold font-accent transition-all cursor-pointer shadow-sm ${
                          event.spotsLeft <= 0
                            ? 'bg-rose-100 text-rose-300 border border-rose-50 cursor-not-allowed shadow-none'
                            : 'btn-primary'
                        }`}
                      >
                        {event.spotsLeft <= 0 ? 'Sold Out' : 'Book RSVP'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Sidebar: User's Digital Tickets */}
        <div className="xl:col-span-4 flex flex-col gap-6">
          <div className="p-6 rounded-3xl border border-rose-100 bg-white shadow-sm text-left flex flex-col gap-4">
            <h3 className="font-heading text-2xl font-bold text-espresso flex items-center gap-2">
              <Ticket className="h-5 w-5 text-dusty-rose" />
              Your Tickets
            </h3>
            <div className="cozy-divider max-w-[120px]"></div>

            {userRSVPs.length > 0 ? (
              <div className="flex flex-col gap-4 max-h-[450px] overflow-y-auto pr-1">
                {userRSVPs.map((rsvp) => {
                  const ev = events.find((e) => e.id === rsvp.eventId);
                  if (!ev) return null;
                  return (
                    <div
                      key={rsvp.ticketId}
                      className="p-4 rounded-2xl bg-warm-cream/50 border border-rose-100 flex flex-col gap-3 relative overflow-hidden"
                    >
                      {/* Ticket notch visual decorations */}
                      <div className="absolute top-[50%] -left-2 w-4 h-4 rounded-full bg-white border-r border-rose-100 transform -translate-y-1/2"></div>
                      <div className="absolute top-[50%] -right-2 w-4 h-4 rounded-full bg-white border-l border-rose-100 transform -translate-y-1/2"></div>

                      <div className="flex justify-between items-start gap-2 border-b border-rose-100/40 pb-2">
                        <div>
                          <h4 className="font-heading text-base font-bold text-espresso line-clamp-1 leading-tight">
                            {ev.title}
                          </h4>
                          <span className="text-[10px] font-accent text-dusty-rose font-bold uppercase tracking-wider">
                            {ev.date}
                          </span>
                        </div>
                        <span className="text-[10px] font-mono font-bold text-cocoa-brown bg-blush-pink px-2 py-0.5 rounded">
                          {rsvp.ticketId}
                        </span>
                      </div>

                      <div className="text-[11px] font-body text-warm-brown flex flex-col gap-1 pl-2">
                        <div>
                          <span className="font-semibold text-espresso">Guest:</span> {rsvp.name}
                        </div>
                        <div>
                          <span className="font-semibold text-espresso">Time:</span> {ev.time}
                        </div>
                      </div>

                      <button
                        onClick={() => handleCancelRsvp(rsvp.ticketId, rsvp.eventId)}
                        className="text-center text-[10px] font-accent font-bold text-rose-400 hover:text-rose-600 transition-colors mt-1 cursor-pointer"
                      >
                        Cancel RSVP • Refund Spot
                      </button>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-10 bg-warm-cream/35 rounded-2xl border border-dashed border-rose-100/60 p-4 flex flex-col items-center gap-2">
                <span className="text-3xl">🎟️</span>
                <p className="text-xs font-body text-warm-brown max-w-[200px] leading-relaxed">
                  You haven't booked any event tickets yet. Select an event to RSVP!
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* RSVP Booking Form Modal */}
      {rsvpModalEvent && (
        <div
          onClick={() => setRsvpModalEvent(null)}
          className="fixed inset-0 bg-espresso/90 backdrop-blur-sm z-50 flex items-center justify-center p-4 cursor-zoom-out animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl overflow-hidden max-w-md w-full border border-rose-100 p-8 shadow-2xl relative cursor-default animate-scale-up text-left"
          >
            {/* Success Digital Ticket View */}
            {successTicket ? (
              <div className="flex flex-col items-center text-center gap-5">
                <div className="p-3 bg-green-50 rounded-full text-sage-green border border-green-100">
                  <CheckCircle className="h-10 w-10 fill-green-50 text-sage-green" />
                </div>
                <div>
                  <h3 className="font-heading text-2xl font-bold text-espresso leading-tight">
                    Ticket Issued! 🐾
                  </h3>
                  <p className="text-xs font-body text-warm-brown mt-1.5 max-w-[280px]">
                    Congratulations! Your spot is secured. Show your digital pass at the entrance desk when you arrive.
                  </p>
                </div>

                {/* Simulated ticket card */}
                <div className="w-full p-5 rounded-2xl bg-blush-pink/45 border-2 border-dashed border-rose-200 flex flex-col gap-3.5 relative overflow-hidden mt-2">
                  <div className="absolute top-[50%] -left-3 w-6 h-6 rounded-full bg-white border-r-2 border-dashed border-rose-200 transform -translate-y-1/2"></div>
                  <div className="absolute top-[50%] -right-3 w-6 h-6 rounded-full bg-white border-l-2 border-dashed border-rose-200 transform -translate-y-1/2"></div>

                  <div className="border-b border-rose-100 pb-2.5 flex justify-between items-baseline">
                    <span className="text-[10px] font-mono font-bold text-cocoa-brown bg-white border border-rose-100 px-2.5 py-0.5 rounded">
                      {successTicket.ticketId}
                    </span>
                    <span className="text-[9px] font-accent text-dusty-rose font-bold uppercase tracking-wider">
                      Admit One (1)
                    </span>
                  </div>

                  <div className="flex flex-col text-left gap-1.5 pl-3">
                    <h4 className="font-heading text-lg font-bold text-espresso leading-tight">
                      {rsvpModalEvent.title}
                    </h4>
                    <div className="text-[11px] font-body text-warm-brown">
                      <strong>Name:</strong> {successTicket.name} <br />
                      <strong>Date:</strong> {rsvpModalEvent.date} <br />
                      <strong>Time:</strong> {rsvpModalEvent.time}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setRsvpModalEvent(null)}
                  className="btn-primary w-full justify-center mt-3 py-2.5 text-xs"
                >
                  Close & See My Tickets
                </button>
              </div>
            ) : (
              // RSVP Input Fields
              <form onSubmit={handleRsvpSubmit} className="flex flex-col gap-5">
                <div>
                  <h3 className="font-heading text-2xl font-bold text-espresso leading-none">
                    RSVP Registration
                  </h3>
                  <p className="text-xs font-body text-warm-brown mt-1.5">
                    Secure your digital spot for <strong>{rsvpModalEvent.title}</strong>.
                  </p>
                </div>
                <div className="cozy-divider max-w-[150px]"></div>

                <div className="flex flex-col gap-3.5">
                  <div className="flex flex-col gap-1">
                    <label htmlFor="rsvp-name" className="text-xs font-accent font-bold text-espresso">Your Full Name *</label>
                    <input
                      type="text"
                      id="rsvp-name"
                      required
                      value={form.name}
                      onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                      placeholder="E.g., Chloe Simmons"
                      className="px-4 py-2.5 rounded-full border border-rose-100 focus:outline-none focus:border-dusty-rose text-xs font-body"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label htmlFor="rsvp-email" className="text-xs font-accent font-bold text-espresso">Email Address *</label>
                    <input
                      type="email"
                      id="rsvp-email"
                      required
                      value={form.email}
                      onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                      placeholder="E.g., chloe@example.com"
                      className="px-4 py-2.5 rounded-full border border-rose-100 focus:outline-none focus:border-dusty-rose text-xs font-body"
                    />
                  </div>
                </div>

                {/* Notice text */}
                <div className="p-3 rounded-xl bg-rose-50/60 border border-rose-100 text-[10px] font-body text-warm-brown leading-relaxed flex gap-2">
                  <Sparkles className="h-4 w-4 text-dusty-rose shrink-0" />
                  <span>
                    RSVPs can be canceled or rescheduled free of charge anytime from your Tickets side panel.
                  </span>
                </div>

                <div className="flex gap-3.5 mt-2">
                  <button
                    type="button"
                    onClick={() => setRsvpModalEvent(null)}
                    className="flex-1 btn-secondary justify-center py-2 text-xs"
                  >
                    Go Back
                  </button>
                  <button
                    type="submit"
                    className="flex-1 btn-primary justify-center py-2 text-xs"
                  >
                    <span>Issue Ticket</span>
                    <CheckCircle className="h-4 w-4 fill-white text-white" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
