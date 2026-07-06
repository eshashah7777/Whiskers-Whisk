/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Heart, Sparkles, CheckCircle, Send } from 'lucide-react';

export default function PageContact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      alert('Please fill out all required fields to send your message!');
      return;
    }
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => {
      setSubmitted(false);
    }, 4500);
  };

  return (
    <div className="flex flex-col gap-16 md:gap-24 text-left">
      {/* Page Header */}
      <div className="text-center max-w-xl mx-auto flex flex-col gap-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blush-pink text-dusty-rose font-accent text-xs font-bold self-center">
          <Mail className="h-3.5 w-3.5 text-dusty-rose" />
          <span>SAY HELLO TO US</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-semibold text-espresso" style={{ fontFamily: 'var(--font-heading)' }}>
          Get In Touch 🐾
        </h1>
        <div className="cozy-divider my-1 mx-auto max-w-[200px]"></div>
        <p className="text-sm font-body text-warm-brown">
          Have a question about fostering, booking a birthday party, or our specialty treats? Drop us a letter and our team will get back to you!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        {/* Contact Info Pane (left) */}
        <div className="lg:col-span-5 flex flex-col gap-8 justify-between p-8 rounded-3xl border border-rose-100 bg-white shadow-sm relative">
          <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#D98A9A_1px,transparent_1px)] [background-size:16px_16px]"></div>
          
          <div className="relative z-10 flex flex-col gap-6">
            <h3 className="font-heading text-3xl font-bold text-espresso leading-none">
              Café Details
            </h3>
            <div className="cozy-divider max-w-[120px]"></div>

            <div className="flex flex-col gap-5 mt-2">
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-blush-pink rounded-2xl shrink-0 text-dusty-rose">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-heading text-lg font-bold text-espresso">Our Sanctuary</h4>
                  <p className="text-xs font-body text-warm-brown mt-0.5 leading-relaxed">
                    123 Whisker Way, Cozy District, <br />
                    Meowtown, MT 45678
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="p-3 bg-blush-pink rounded-2xl shrink-0 text-dusty-rose">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-heading text-lg font-bold text-espresso">Opening Hours</h4>
                  <p className="text-xs font-body text-warm-brown mt-0.5 leading-relaxed">
                    Monday – Sunday: 9:00 AM – 8:00 PM <br />
                    <span className="text-[10px] text-dusty-rose font-bold font-accent uppercase">
                      * Cats take a little nap from 3:00 PM - 3:30 PM daily
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="p-3 bg-blush-pink rounded-2xl shrink-0 text-dusty-rose">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-heading text-lg font-bold text-espresso">Direct Line</h4>
                  <p className="text-xs font-body text-warm-brown mt-0.5 leading-relaxed">
                    Phone: (123) 456-7890 / (123) MEOW-COZY <br />
                    Email: hello@whiskersandwhisk.com
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Social Icons */}
          <div className="relative z-10 pt-6 border-t border-rose-50/70 flex flex-col gap-2.5">
            <span className="text-xs font-accent font-bold text-espresso">Follow Our Aesthetics</span>
            <div className="flex gap-3">
              {['Instagram', 'TikTok', 'Facebook', 'Pinterest'].map((platform) => (
                <a
                  key={platform}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="px-3.5 py-1.5 rounded-full border border-rose-100 bg-warm-cream/40 text-xs font-accent font-semibold text-cocoa-brown hover:bg-blush-pink hover:text-dusty-rose hover:scale-105 active:scale-95 transition-all shadow-sm"
                >
                  {platform}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Contact Form Pane (right) */}
        <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-rose-100 shadow-sm relative overflow-hidden">
          <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#D98A9A_1px,transparent_1px)] [background-size:16px_16px]"></div>
          
          <div className="relative z-10 flex flex-col gap-6">
            <h3 className="font-heading text-2xl font-bold text-espresso">
              Send a Cozy Letter
            </h3>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-rose-50 border border-dashed border-rose-200 flex flex-col items-center justify-center text-center gap-4 animate-scale-up">
                <div className="w-16 h-16 rounded-full bg-white border border-rose-100 flex items-center justify-center shadow-md text-3xl select-none animate-bounce">
                  🌸💌
                </div>
                <div>
                  <h4 className="font-heading text-2xl font-bold text-espresso">
                    Letter Dispatched!
                  </h4>
                  <p className="text-xs font-body text-warm-brown max-w-[280px] leading-relaxed mt-1.5">
                    Your lovely inquiry has been stamped and sent to the Whiskers & Whisk kitchen team. We will get back to you within 24 hours!
                  </p>
                </div>
                <div className="text-[10px] font-mono text-dusty-rose font-bold uppercase tracking-wider animate-pulse">
                  🐾 POSTMARKED MEOWTOWN
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label htmlFor="con-name" className="text-xs font-accent font-bold text-espresso">Your Name *</label>
                    <input
                      type="text"
                      id="con-name"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleInputChange}
                      placeholder="E.g., Sophia Martinez"
                      className="px-4 py-2.5 rounded-full border border-rose-100 focus:outline-none focus:border-dusty-rose text-xs font-body"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label htmlFor="con-email" className="text-xs font-accent font-bold text-espresso">Email Address *</label>
                    <input
                      type="email"
                      id="con-email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleInputChange}
                      placeholder="E.g., sophia@example.com"
                      className="px-4 py-2.5 rounded-full border border-rose-100 focus:outline-none focus:border-dusty-rose text-xs font-body"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="con-subject" className="text-xs font-accent font-bold text-espresso">Subject</label>
                  <input
                    type="text"
                    id="con-subject"
                    name="subject"
                    value={form.subject}
                    onChange={handleInputChange}
                    placeholder="E.g., Birthday Party Reservation / Shelter inquiry..."
                    className="px-4 py-2.5 rounded-full border border-rose-100 focus:outline-none focus:border-dusty-rose text-xs font-body"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="con-message" className="text-xs font-accent font-bold text-espresso">Your Message *</label>
                  <textarea
                    id="con-message"
                    name="message"
                    required
                    value={form.message}
                    onChange={handleInputChange}
                    rows={4}
                    placeholder="Write your sweet words here..."
                    className="px-4 py-3 rounded-2xl border border-rose-100 focus:outline-none focus:border-dusty-rose text-xs font-body resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="btn-primary justify-center py-3 mt-2"
                >
                  <span>Dispatch Letter</span>
                  <Send className="h-4 w-4 fill-white text-white rotate-45" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Illustrated Cozy Map Area */}
      <section className="flex flex-col gap-6 text-center">
        <div className="max-w-lg mx-auto">
          <h2 className="font-heading text-3xl font-bold text-espresso">
            Where to Find Us 📍
          </h2>
          <div className="cozy-divider my-2 mx-auto max-w-[150px]"></div>
          <p className="text-xs font-accent text-warm-brown">
            We are nestled in the heart of Meowtown's historic district, right across from Catnip Gardens!
          </p>
        </div>

        {/* Custom SVG Illustrated Vector Map */}
        <div className="w-full h-80 rounded-3xl border border-rose-100 bg-warm-cream shadow-sm relative overflow-hidden flex items-center justify-center">
          {/* Pastel Map Grid Background */}
          <div className="absolute inset-0 bg-sage-green/10 p-6 grid grid-cols-4 grid-rows-3 gap-4">
            <div className="bg-white/80 rounded-2xl border border-rose-100/40 p-4 flex flex-col justify-center items-center font-accent text-xs font-bold text-espresso relative">
              <span className="text-xl">🌳🌳</span>
              <span>Catnip Park</span>
              <div className="absolute -bottom-1 w-full border-b border-dashed border-rose-200"></div>
            </div>
            <div className="col-span-2 flex items-center justify-center font-mono text-[10px] tracking-widest text-warm-brown uppercase">
              =========== Pancake Avenue ===========
            </div>
            <div className="bg-white/80 rounded-2xl border border-rose-100/40 p-4 flex flex-col justify-center items-center font-accent text-xs font-bold text-espresso relative">
              <span className="text-xl">🌸🌸</span>
              <span>Cherry Gardens</span>
            </div>
            
            <div className="col-span-2 flex items-center justify-center font-mono text-[10px] tracking-widest text-warm-brown uppercase rotate-90">
              ||| Whisker Blvd |||
            </div>
            
            {/* The actual Café spot! */}
            <div className="col-span-2 bg-blush-pink rounded-3xl border-2 border-dashed border-dusty-rose flex flex-col justify-center items-center gap-1 shadow-md animate-pulse">
              <span className="text-2xl">🐈☕🌸</span>
              <span className="font-heading text-lg font-extrabold text-espresso tracking-wide">
                Whiskers & Whisk
              </span>
              <span className="font-accent text-[10px] text-dusty-rose font-bold">
                * You Are Here *
              </span>
            </div>
            
            <div className="bg-white/80 rounded-2xl border border-rose-100/40 p-4 flex flex-col justify-center items-center font-accent text-xs font-bold text-espresso relative">
              <span className="text-xl">🚊</span>
              <span>Whisker Station</span>
            </div>
            <div className="col-span-3 flex items-center justify-center font-mono text-[10px] tracking-widest text-warm-brown uppercase">
              =========== Cozy Lane ===========
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
