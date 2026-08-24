import React, { useState } from 'react';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { Download, FileText, X, CheckCircle, Printer, Sparkles } from 'lucide-react';

interface PrdModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrdModal: React.FC<PrdModalProps> = ({ isOpen, onClose }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  if (!isOpen) return null;

  const handleDownloadPdf = async () => {
    setIsGenerating(true);
    setDownloadSuccess(false);

    try {
      const element = document.getElementById('prd-content-to-print');
      if (!element) return;

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#FAF7F2',
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      
      const imgWidth = pdfWidth - 20; // 10mm margins
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      let heightLeft = imgHeight;
      let position = 10; // top margin

      // First page
      pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
      heightLeft -= (pdfHeight - 20);

      // Subsequent pages if long
      while (heightLeft > 0) {
        position = heightLeft - imgHeight + 10;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
        heightLeft -= (pdfHeight - 20);
      }

      pdf.save('Whiskers_and_Whisk_Cafe_PRD.pdf');
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 4000);
    } catch (err) {
      console.error('Failed to generate PDF:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleNativePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-espresso/60 backdrop-blur-sm overflow-y-auto animate-fadeIn">
      <div className="bg-warm-cream w-full max-w-4xl rounded-2xl shadow-2xl border border-rose-100/80 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header Bar */}
        <div className="bg-white px-6 py-4 border-b border-rose-100 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blush-pink/60 rounded-xl text-dusty-rose">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading text-lg font-bold text-espresso">Product Requirements Document (PRD)</h3>
              <p className="text-xs text-warm-brown font-body">Whiskers & Whisk Café — Web Application Specification</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={handleNativePrint}
              className="px-3 py-1.5 rounded-lg border border-rose-200 text-espresso text-xs font-accent font-semibold hover:bg-rose-50/50 transition-colors flex items-center gap-1.5 cursor-pointer"
              title="Print directly or save via browser PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>

            <button
              onClick={handleDownloadPdf}
              disabled={isGenerating}
              className="px-4 py-1.5 rounded-lg bg-dusty-rose text-white text-xs font-accent font-bold hover:bg-rose-500 transition-all flex items-center gap-1.5 shadow-sm cursor-pointer disabled:opacity-50"
            >
              {isGenerating ? (
                <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : downloadSuccess ? (
                <CheckCircle className="w-3.5 h-3.5" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              <span>{isGenerating ? 'Generating PDF...' : downloadSuccess ? 'Downloaded!' : 'Download PDF'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 text-warm-brown hover:text-espresso rounded-lg hover:bg-rose-100/50 transition-colors cursor-pointer ml-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Printable PRD Container */}
        <div className="overflow-y-auto p-6 sm:p-10 font-body text-espresso space-y-8 bg-[#FAF7F2]" id="prd-content-to-print">
          
          {/* Document Title Header */}
          <div className="border-b-2 border-rose-200/80 pb-6">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs uppercase tracking-widest font-bold text-dusty-rose bg-blush-pink/60 px-3 py-1 rounded-full">
                  Official Specification
                </span>
                <h1 className="text-3xl font-heading font-extrabold text-espresso mt-3">
                  Product Requirements Document (PRD)
                </h1>
                <p className="text-sm font-accent text-warm-brown mt-1">
                  Whiskers & Whisk Café — Interactive Web Application
                </p>
              </div>
              <div className="text-right text-xs font-mono text-warm-brown space-y-1">
                <div><strong>Version:</strong> 1.0.0</div>
                <div><strong>Date:</strong> August 24, 2026</div>
                <div><strong>Status:</strong> Approved / Live</div>
              </div>
            </div>
          </div>

          {/* Section 1: Executive Summary */}
          <section className="space-y-3">
            <h2 className="text-xl font-heading font-bold text-espresso border-l-4 border-dusty-rose pl-3">
              1. Executive Summary & Vision
            </h2>
            <p className="text-sm leading-relaxed text-espresso/90">
              <strong>Whiskers & Whisk Café</strong> is a responsive web application designed for a dual-purpose lifestyle sanctuary: an artisanal Japanese-inspired bakery/café and a calm cat lounge housing adoptable rescue kitties. The digital platform provides real-time exploration of seasonal menus (in Indian Rupees ₹), rescue cat profiles with interactive engagement counters, table & lounge reservations, community events booking, and transparent shelter adoption partnerships.
            </p>
          </section>

          {/* Section 2: Goals & Objectives */}
          <section className="space-y-4">
            <h2 className="text-xl font-heading font-bold text-espresso border-l-4 border-dusty-rose pl-3">
              2. Goals & Objectives
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-xl border border-rose-100 shadow-sm">
                <h3 className="text-sm font-bold text-dusty-rose font-heading mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" /> Business Objectives
                </h3>
                <ul className="text-xs space-y-1.5 text-warm-brown list-disc pl-4">
                  <li>Drive seamless online table reservations & lounge time bookings.</li>
                  <li>Promote rescue cat adoption visibility through interactive personality cards.</li>
                  <li>Showcase food and specialty drinks with localized INR (₹) pricing.</li>
                  <li>Facilitate signups for high-margin community events (Cat Yoga, Book Clubs).</li>
                </ul>
              </div>

              <div className="bg-white p-4 rounded-xl border border-rose-100 shadow-sm">
                <h3 className="text-sm font-bold text-dusty-rose font-heading mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" /> User Experience Objectives
                </h3>
                <ul className="text-xs space-y-1.5 text-warm-brown list-disc pl-4">
                  <li>Deliver a serene, cozy aesthetic (dusty rose, blush pink, warm cream).</li>
                  <li>Delight users with playful ambient touches (paw trailing, gooey tabs, purr sounds).</li>
                  <li>Ensure single-line controls, zero layout shifting, and mobile responsiveness.</li>
                  <li>Frictionless booking flow with instant summary feedback.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Section 3: User Personas */}
          <section className="space-y-3">
            <h2 className="text-xl font-heading font-bold text-espresso border-l-4 border-dusty-rose pl-3">
              3. User Personas
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse bg-white rounded-xl overflow-hidden border border-rose-100">
                <thead>
                  <tr className="bg-blush-pink/40 text-espresso font-heading font-bold">
                    <th className="p-3 border-b border-rose-100">Persona</th>
                    <th className="p-3 border-b border-rose-100">Primary Goal</th>
                    <th className="p-3 border-b border-rose-100">Core Feature Need</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rose-50 text-warm-brown">
                  <tr>
                    <td className="p-3 font-bold text-espresso">Priya (Cat Enthusiast / Student)</td>
                    <td className="p-3">Wants a relaxing environment to study surrounded by friendly cats.</td>
                    <td className="p-3">Cat lounge guidelines, cat temperament bios, weekday slot booking.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-espresso">Arjun & Ananya (Couples / Foodies)</td>
                    <td className="p-3">Seeking weekend dates with signature soufflé pancakes & matcha art.</td>
                    <td className="p-3">Categorized menu with ₹ pricing, seasonal specials, weekend reservations.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-espresso">Rohan (Potential Adopter)</td>
                    <td className="p-3">Looking to adopt a friendly cat into a loving forever home.</td>
                    <td className="p-3">Rescue partnership details, cat profiles, shelter adoption inquiry flow.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 4: Functional Feature Modules */}
          <section className="space-y-4">
            <h2 className="text-xl font-heading font-bold text-espresso border-l-4 border-dusty-rose pl-3">
              4. Feature Breakdown & Functional Requirements
            </h2>

            <div className="space-y-3">
              <div className="bg-white p-4 rounded-xl border border-rose-100">
                <h4 className="text-sm font-bold text-espresso font-heading">4.1 Navigation & Global Branding</h4>
                <p className="text-xs text-warm-brown mt-1">
                  Single-row top bar featuring the official logo, browser tab favicon, and fluid GooeyNav indicator. Interactive paw cursor trail and animated ambient floating background doodles.
                </p>
              </div>

              <div className="bg-white p-4 rounded-xl border border-rose-100">
                <h4 className="text-sm font-bold text-espresso font-heading">4.2 Artisanal Menu & Pricing (₹ INR)</h4>
                <p className="text-xs text-warm-brown mt-1">
                  Categorized menu (Breakfast, Lunch, Dinner, Desserts, Drinks) and Seasonal Specials (Sakura, Lavender, Mango, Pumpkin Spice). All items feature high-res photography, dietary tags (Vegan, Gluten-Free, Warm, Iced), and formatted Indian Rupee pricing.
                </p>
              </div>

              <div className="bg-white p-4 rounded-xl border border-rose-100">
                <h4 className="text-sm font-bold text-espresso font-heading">4.3 Meet the Rescue Cats</h4>
                <p className="text-xs text-warm-brown mt-1">
                  Card grid detailing name, age, breed, favorite treat, and personality badges. Includes live click-to-purr audio simulation, love points tracker, and a modal inquiry flow for shelter adoption.
                </p>
              </div>

              <div className="bg-white p-4 rounded-xl border border-rose-100">
                <h4 className="text-sm font-bold text-espresso font-heading">4.4 Table & Lounge Reservation Engine</h4>
                <p className="text-xs text-warm-brown mt-1">
                  Allows users to select dates, times, guest counts, seating area preference (Dining Café vs. Cat Lounge), and dietary restrictions with real-time validation and instant confirmation summaries.
                </p>
              </div>

              <div className="bg-white p-4 rounded-xl border border-rose-100">
                <h4 className="text-sm font-bold text-espresso font-heading">4.5 Community Events & Workshops</h4>
                <p className="text-xs text-warm-brown mt-1">
                  Listings for Cat Yoga (₹2,175), Matcha Socials (₹1,565), Book Club Nights (₹1,045), and Free Adoption Days with remaining spot counters and signup triggers.
                </p>
              </div>
            </div>
          </section>

          {/* Section 5: Technical Architecture */}
          <section className="space-y-3">
            <h2 className="text-xl font-heading font-bold text-espresso border-l-4 border-dusty-rose pl-3">
              5. Technical Architecture
            </h2>
            <div className="bg-white p-4 rounded-xl border border-rose-100 text-xs space-y-2 text-warm-brown">
              <div><strong>Core Framework:</strong> React 18 (TypeScript) + Vite Bundler</div>
              <div><strong>Styling System:</strong> Tailwind CSS v4 with custom design tokens</div>
              <div><strong>Typography:</strong> DM Serif Display (Logo), Playfair Display (Headings), Quicksand & Inter (Body)</div>
              <div><strong>Analytics:</strong> Google Tag Manager / gtag.js (ID: <code>G-SLL4KHGJMB</code>)</div>
              <div><strong>PDF Generator:</strong> jsPDF + html2canvas integration for dynamic document generation</div>
            </div>
          </section>

          {/* Section 6: Non-Functional Requirements */}
          <section className="space-y-3">
            <h2 className="text-xl font-heading font-bold text-espresso border-l-4 border-dusty-rose pl-3">
              6. Non-Functional & Quality Standards
            </h2>
            <ul className="text-xs text-warm-brown space-y-1.5 list-disc pl-5 bg-white p-4 rounded-xl border border-rose-100">
              <li><strong>Accessibility:</strong> WCAG 2.1 AA compliant contrast ratios across all buttons and text elements.</li>
              <li><strong>Responsive Design:</strong> Clean fluid layouts tested on Mobile (375px+), Tablet (768px), and Desktop (1280px+).</li>
              <li><strong>Zero Layout Overflow:</strong> Strict single-line control rules with truncation fallbacks.</li>
              <li><strong>Performance:</strong> Sub-second client navigation and optimized compressed media assets.</li>
            </ul>
          </section>

          {/* Footer of the PDF */}
          <div className="border-t border-rose-200/80 pt-4 text-center text-[10px] text-warm-brown/70">
            Whiskers & Whisk Café • Confidential Product Requirements Document • Generated August 2026
          </div>
        </div>
      </div>
    </div>
  );
};
