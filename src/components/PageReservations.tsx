/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Calendar, Clock, Smile, Trash2, Edit2, CheckCircle, Heart, ClipboardList } from 'lucide-react';
import { Booking } from '../types';

interface PageReservationsProps {
  bookings: Booking[];
  onAddBooking: (booking: Omit<Booking, 'id' | 'createdAt'>) => void;
  onCancelBooking: (id: string) => void;
  onUpdateBookingNotes: (id: string, notes: string) => void;
}

export default function PageReservations({
  bookings,
  onAddBooking,
  onCancelBooking,
  onUpdateBookingNotes,
}: PageReservationsProps) {
  // Form State
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    guests: 2,
    date: '',
    time: '12:00 PM',
    notes: '',
  });
  
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editedNotes, setEditedNotes] = useState('');
  const [successMsg, setSuccessMsg] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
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

    // Reset Form
    setForm({
      name: '',
      email: '',
      phone: '',
      guests: 2,
      date: '',
      time: '12:00 PM',
      notes: '',
    });

    setSuccessMsg(true);
    setTimeout(() => {
      setSuccessMsg(false);
    }, 4000);
  };

  const handleStartEditing = (booking: Booking) => {
    setEditingId(booking.id);
    setEditedNotes(booking.notes || '');
  };

  const handleSaveNotes = (id: string) => {
    onUpdateBookingNotes(id, editedNotes);
    setEditingId(null);
  };

  return (
    <div className="flex flex-col gap-12 text-left">
      {/* Header */}
      <div className="text-center max-w-xl mx-auto flex flex-col gap-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blush-pink text-dusty-rose font-accent text-xs font-bold self-center">
          <Calendar className="h-3.5 w-3.5 text-dusty-rose" />
          <span>GUARANTEED CAT CUDDLES</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-semibold text-espresso" style={{ fontFamily: 'var(--font-heading)' }}>
          Table Reservations 🌸
        </h1>
        <div className="cozy-divider my-1 mx-auto max-w-[200px]"></div>
        <p className="text-sm font-body text-warm-brown">
          Book your cozy slot at Whiskers & Whisk. There is no cover charge or mandatory food spend—simply register a table so we can guarantee a sweet seating nook for you!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Reservation Form (left side) */}
        <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-rose-100 shadow-sm relative overflow-hidden">
          <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#D98A9A_1px,transparent_1px)] [background-size:16px_16px]"></div>
          
          <div className="relative z-10 flex flex-col gap-6">
            <h3 className="font-heading text-2xl font-bold text-espresso">
              New Booking Request
            </h3>
            
            {successMsg && (
              <div className="p-4 rounded-xl bg-green-50 border border-green-100 flex items-center gap-3 text-sage-green animate-bounce">
                <CheckCircle className="h-5 w-5 shrink-0 text-sage-green fill-green-50" />
                <div className="text-xs font-body">
                  <span className="font-bold">Reservation confirmed!</span> Your booking was added to the table organizer registry. See your ticket list below!
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label htmlFor="res-name" className="text-xs font-accent font-bold text-espresso">Your Name *</label>
                  <input
                    type="text"
                    id="res-name"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleInputChange}
                    placeholder="E.g., Emily Watson"
                    className="px-4 py-2.5 rounded-full border border-rose-100 focus:outline-none focus:border-dusty-rose text-xs font-body"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="res-email" className="text-xs font-accent font-bold text-espresso">Email Address *</label>
                  <input
                    type="email"
                    id="res-email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleInputChange}
                    placeholder="E.g., emily@example.com"
                    className="px-4 py-2.5 rounded-full border border-rose-100 focus:outline-none focus:border-dusty-rose text-xs font-body"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex flex-col gap-1">
                  <label htmlFor="res-phone" className="text-xs font-accent font-bold text-espresso">Phone Number *</label>
                  <input
                    type="tel"
                    id="res-phone"
                    name="phone"
                    required
                    value={form.phone}
                    onChange={handleInputChange}
                    placeholder="E.g., (123) 456-7890"
                    className="px-4 py-2.5 rounded-full border border-rose-100 focus:outline-none focus:border-dusty-rose text-xs font-body"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="res-guests" className="text-xs font-accent font-bold text-espresso">Guests</label>
                  <select
                    id="res-guests"
                    name="guests"
                    value={form.guests}
                    onChange={handleInputChange}
                    className="px-4 py-2.5 rounded-full border border-rose-100 focus:outline-none focus:border-dusty-rose text-xs font-body bg-white"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                      <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="res-date" className="text-xs font-accent font-bold text-espresso">Select Date *</label>
                  <input
                    type="date"
                    id="res-date"
                    name="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={form.date}
                    onChange={handleInputChange}
                    className="px-4 py-2.5 rounded-full border border-rose-100 focus:outline-none focus:border-dusty-rose text-xs font-body bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label htmlFor="res-time" className="text-xs font-accent font-bold text-espresso">Select Time</label>
                  <select
                    id="res-time"
                    name="time"
                    value={form.time}
                    onChange={handleInputChange}
                    className="px-4 py-2.5 rounded-full border border-rose-100 focus:outline-none focus:border-dusty-rose text-xs font-body bg-white"
                  >
                    {['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM'].map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="res-notes" className="text-xs font-accent font-bold text-espresso">Special Instructions</label>
                  <input
                    type="text"
                    id="res-notes"
                    name="notes"
                    value={form.notes}
                    onChange={handleInputChange}
                    placeholder="E.g., Window table, celebrate birthday..."
                    className="px-4 py-2.5 rounded-full border border-rose-100 focus:outline-none focus:border-dusty-rose text-xs font-body"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn-primary justify-center mt-3 py-3"
              >
                <span>Book My Cozy Reservation</span>
                <Heart className="h-4 w-4 fill-white text-white" />
              </button>
            </form>
          </div>
        </div>

        {/* Bookings Tracker Registry List (right side) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="p-6 rounded-3xl border border-rose-100 bg-white shadow-sm flex flex-col gap-4">
            <h3 className="font-heading text-2xl font-bold text-espresso flex items-center gap-2">
              <ClipboardList className="h-5 w-5 text-dusty-rose" />
              My Reservations
            </h3>
            <div className="cozy-divider max-w-[120px]"></div>

            {bookings.length > 0 ? (
              <div className="flex flex-col gap-4 max-h-[500px] overflow-y-auto pr-1">
                {bookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="p-4 rounded-2xl bg-warm-cream/40 border border-rose-100 flex flex-col gap-3 text-xs"
                  >
                    <div className="flex justify-between items-start pb-2 border-b border-rose-100/40">
                      <div>
                        <h4 className="font-heading text-base font-bold text-espresso">
                          {booking.name}
                        </h4>
                        <span className="text-[10px] font-accent text-dusty-rose font-bold">
                          {booking.guests} {booking.guests === 1 ? 'Guest' : 'Guests'} • {booking.time}
                        </span>
                      </div>
                      <span className="text-[9px] font-accent text-sage-green font-bold bg-green-50 border border-green-100 px-2 py-0.5 rounded-full uppercase">
                        Confirmed
                      </span>
                    </div>

                    <div className="flex flex-col gap-1.5 font-body text-warm-brown text-[11px] pl-1">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-3 w-3 text-dusty-rose shrink-0" />
                        <span>Date: <strong>{booking.date}</strong></span>
                      </div>
                      <div>
                        <strong>Phone:</strong> {booking.phone}
                      </div>

                      {/* Display or Edit Notes */}
                      {editingId === booking.id ? (
                        <div className="flex gap-2 items-center mt-1">
                          <input
                            type="text"
                            value={editedNotes}
                            onChange={(e) => setEditedNotes(e.target.value)}
                            className="flex-grow px-2 py-1 border border-rose-100 rounded focus:outline-none focus:border-dusty-rose text-[10px]"
                          />
                          <button
                            onClick={() => handleSaveNotes(booking.id)}
                            className="bg-cocoa-brown text-white px-2 py-1 rounded text-[10px] font-accent font-semibold cursor-pointer"
                          >
                            Save
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-start justify-between gap-2 mt-1">
                          <div className="italic text-[10px] line-clamp-2">
                            <strong>Note:</strong> {booking.notes || 'None'}
                          </div>
                          <button
                            onClick={() => handleStartEditing(booking)}
                            className="text-dusty-rose hover:text-rose-600 transition-colors cursor-pointer"
                            title="Edit notes"
                          >
                            <Edit2 className="h-3 w-3" />
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="border-t border-rose-100/30 pt-2 flex justify-between items-center text-[10px] font-accent mt-1">
                      <span className="text-warm-brown/65">
                        Reserved on {booking.createdAt}
                      </span>
                      <button
                        onClick={() => onCancelBooking(booking.id)}
                        className="text-rose-400 hover:text-red-500 font-bold flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-3 w-3" />
                        Cancel Table
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-10 bg-warm-cream/35 rounded-2xl border border-dashed border-rose-100/60 p-4 flex flex-col items-center gap-2">
                <span className="text-3xl">☕🐈</span>
                <p className="text-xs font-body text-warm-brown max-w-[200px] leading-relaxed">
                  You don't have any table reservations registered yet. Complete the request form to save a table!
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
