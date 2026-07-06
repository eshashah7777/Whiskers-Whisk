/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Smile, Sparkles, Shield, Heart } from 'lucide-react';
import { IMAGES } from '../data';

export default function PageAbout() {
  const values = [
    {
      icon: <Heart className="h-5 w-5 text-dusty-rose" />,
      title: 'Compassion First',
      desc: 'All our resident cats are rescues from safe-haven shelters. We provide them a cage-free, loving temporary home where they can socialize with gentle humans at their own pace.',
    },
    {
      icon: <Smile className="h-5 w-5 text-sage-green" />,
      title: 'Mindful Sanctuary',
      desc: 'We designed Whiskers & Whisk as a slow-down space. Whether you are studying, reading, or playing with kittens, we encourage a gentle, screen-friendly environment.',
    },
    {
      icon: <Sparkles className="h-5 w-5 text-dusty-rose" />,
      title: 'Honest Baking',
      desc: 'Everything served in our kitchen is crafted with fresh, premium organic ingredients. No artificial colors or preservatives—just wholesome, sweet comfort treats.',
    },
    {
      icon: <Shield className="h-5 w-5 text-sage-green" />,
      title: 'Safety & Hygiene',
      desc: 'We maintain strict cleanliness guidelines. Our double-door entry system keeps cats safe, and our dining/kitchen counters are completely sanitized and separated from play structures.',
    },
  ];

  return (
    <div className="flex flex-col gap-16 md:gap-24 text-left">
      {/* Page Header */}
      <div className="text-center max-w-xl mx-auto flex flex-col gap-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blush-pink text-dusty-rose font-accent text-xs font-bold self-center">
          <Smile className="h-3.5 w-3.5 text-dusty-rose" />
          <span>OUR COZY STORY</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-semibold text-espresso" style={{ fontFamily: 'var(--font-heading)' }}>
          About Whiskers & Whisk 🎀
        </h1>
        <div className="cozy-divider my-1 mx-auto max-w-[200px]"></div>
        <p className="text-sm font-body text-warm-brown">
          Discover how our little café became a warm sanctuary where fresh coffee meets fuzzy paws.
        </p>
      </div>

      {/* The Story Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 flex flex-col gap-5">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-espresso leading-tight">
            How it all began... 🐾
          </h2>
          <div className="cozy-divider max-w-[150px]"></div>
          
          <div className="text-sm font-body text-warm-brown flex flex-col gap-4 leading-relaxed">
            <p>
              Whiskers & Whisk was born out of a simple, cozy dream: to fuse the warm, buttery smell of freshly baked soufflé pancakes with the comforting purr of sleeping rescue kittens.
            </p>
            <p>
              Founded in 2024 by a small team of passionate bakers and animal welfare advocates, our mission has always been two-fold. First, to serve high-quality, aesthetic comfort foods in a sunlit space that feels like a quiet Sunday morning. Second, to provide a cozy, cage-free environment for cats waiting to find their forever homes.
            </p>
            <p>
              Every single cat walking on our shelves or napping in our baskets is a rescue. We partner closely with the <span className="font-semibold text-espresso">Safe-Haven Shelter Network</span> to provide foster care, socialization, and adoption opportunities for cats of all ages, helping them transition securely into sweet permanent families.
            </p>
          </div>
        </div>

        <div className="lg:col-span-5 relative group">
          <div className="absolute -inset-2 rounded-3xl bg-blush-pink rotate-2 scale-102 -z-10"></div>
          <div className="rounded-2xl overflow-hidden shadow-lg border border-rose-100 bg-white">
            <img
              src={IMAGES.heroCafe}
              alt="Our cozy cafe space with sleeping cats"
              referrerPolicy="no-referrer"
              className="w-full h-[320px] object-cover hover:scale-103 transition-transform duration-500 ease-out"
            />
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="flex flex-col gap-12 bg-blush-pink/20 p-8 md:p-12 rounded-3xl border border-rose-50/70">
        <div className="text-center max-w-lg mx-auto flex flex-col gap-2">
          <h2 className="text-2xl md:text-3xl font-semibold text-espresso" style={{ fontFamily: 'var(--font-heading)' }}>
            What We Live By 🌸
          </h2>
          <div className="cozy-divider my-2 mx-auto max-w-[150px]"></div>
          <p className="text-xs font-accent text-warm-brown">
            Our values guide how we treat our guests, our ingredients, and above all, our furry family members.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          {values.map((val, index) => (
            <div
              key={index}
              className="p-6 bg-white rounded-2xl border border-rose-100 shadow-sm flex items-start gap-4 hover:-translate-y-0.5 hover:shadow-md transition-all duration-300"
            >
              <div className="p-3 bg-blush-pink rounded-xl shrink-0">
                {val.icon}
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-heading text-lg font-bold text-espresso leading-tight">
                  {val.title}
                </h3>
                <p className="text-xs font-body text-warm-brown leading-relaxed">
                  {val.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Fostering Support Call */}
      <section className="rounded-3xl bg-white border border-rose-100 p-8 md:p-12 shadow-sm text-center flex flex-col items-center gap-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#D98A9A_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <div className="relative z-10 max-w-xl flex flex-col gap-4 items-center">
          <span className="text-4xl">🏡💓</span>
          <h2 className="font-heading text-3xl font-semibold text-espresso">
            Make a Life-Changing Difference
          </h2>
          <p className="text-xs font-body text-warm-brown leading-relaxed">
            Over 250 of our resident cats have successfully been adopted into happy, permanent homes since we opened. Fostering and adopting saves lives. If you fall in love with any of our hosts, let our team know! We will happily walk you through the adoption application process.
          </p>
          <div className="cozy-divider my-1 max-w-[180px]"></div>
          <p className="text-[11px] font-accent text-dusty-rose font-bold">
            All adoption fees go 100% directly back to local animal rescues.
          </p>
        </div>
      </section>
    </div>
  );
}
