import { Phone, ArrowRight, ShieldCheck, Award, Star } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onOpenQuote: () => void;
}

export default function Hero({ onOpenQuote }: HeroProps) {
  return (
    <section id="hero" className="relative min-h-[85vh] flex items-center bg-[#EAF6FF]/30 overflow-hidden py-12 lg:py-20">
      {/* Subtle Background Pattern Accent */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-[#D62828] filter blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-blue-400 filter blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Content */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block self-start px-4 py-1.5 bg-red-50 text-[#D62828] font-bold text-xs rounded-full uppercase tracking-widest"
          >
            Trusted Mechanics in Niagara Falls
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            id="hero-headline"
            className="text-4xl sm:text-5xl lg:text-6xl font-sans font-black leading-[1.1] text-[#222222]"
          >
            Professional Auto Repair &amp; <br />
            <span className="text-[#D62828]">Maintenance</span> in Niagara Falls
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            id="hero-subheadline"
            className="text-lg text-slate-600 max-w-xl leading-relaxed"
          >
            Reliable automotive repair, diagnostics, maintenance, and tire services delivered by experienced technicians you can trust.
          </motion.p>

          {/* Feature Highlights Grid */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-4 max-w-xl pt-2 pb-4"
          >
            <div className="flex items-start space-x-3">
              <div className="mt-0.5 text-[#D62828] font-bold">✓</div>
              <p className="text-sm font-medium text-slate-700">Certified Technicians</p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="mt-0.5 text-[#D62828] font-bold">✓</div>
              <p className="text-sm font-medium text-slate-700">Modern Diagnostic Equipment</p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="mt-0.5 text-[#D62828] font-bold">✓</div>
              <p className="text-sm font-medium text-slate-700">Quality Parts &amp; Equipment</p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="mt-0.5 text-[#D62828] font-bold">✓</div>
              <p className="text-sm font-medium text-slate-700">Fast &amp; Efficient Turnaround</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            <button
              onClick={onOpenQuote}
              id="hero-cta-quote"
              className="bg-[#222222] text-white px-8 py-4 rounded font-bold text-lg shadow-xl shadow-slate-300 hover:bg-slate-800 transition-all cursor-pointer text-center"
            >
              Get Service Quote
            </button>

            <div className="flex items-center space-x-3 bg-white p-3 pr-6 rounded-lg border border-slate-100 shadow-sm">
              <div className="w-9 h-9 rounded-full bg-yellow-400 flex items-center justify-center text-white font-bold text-sm">★</div>
              <div>
                <p className="text-xs font-bold text-[#222222]">4.9/5 Rating</p>
                <p className="text-[10px] text-slate-400 font-medium">Based on 200+ Reviews</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Interactive Diagnostic Estimator card mimicking Request Appointment Card style */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-5 flex flex-col space-y-6"
        >
          <div className="bg-white p-8 rounded-2xl shadow-2xl border border-slate-100 relative z-10">
            <h3 className="text-xl font-bold text-[#222222] mb-3 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D62828]"></span>
              <span>Diagnostic Estimator</span>
            </h3>
            <p className="text-xs text-slate-500 mb-5">
              Need an immediate repair check? Choose a common category below to launch a custom quote tailored for your vehicle.
            </p>

            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: 'Engine Diagnostic', name: 'Engine Diagnostics' },
                  { label: 'Brake Repair', name: 'Brake Repair' },
                  { label: 'Oil Change', name: 'Oil Change' },
                  { label: 'Tire Service', name: 'Tire Service' }
                ].map((item) => (
                  <button
                    key={item.label}
                    onClick={() => onOpenQuote()}
                    className="p-3 bg-slate-50 hover:bg-red-50 hover:border-[#D62828]/20 transition-all border border-slate-200 rounded text-left group cursor-pointer"
                  >
                    <p className="text-xs font-bold text-[#222222] group-hover:text-[#D62828] transition-colors">{item.label}</p>
                    <span className="text-[10px] text-[#D62828] group-hover:underline inline-flex items-center gap-0.5 mt-1 font-semibold">
                      Estimate cost <ArrowRight size={8} />
                    </span>
                  </button>
                ))}
              </div>

              <div className="bg-slate-50 border border-slate-100 p-3.5 rounded text-xs flex justify-between items-center mt-2 text-slate-600">
                <span>Want direct priority support?</span>
                <a href="tel:+16479896359" className="text-[#D62828] font-bold hover:underline">
                  Call mechanical expert
                </a>
              </div>

              <button
                onClick={onOpenQuote}
                className="w-full bg-[#D62828] text-white py-3.5 rounded font-bold uppercase tracking-wider hover:bg-red-800 transition-colors shadow-lg shadow-red-200 text-xs mt-2 cursor-pointer"
              >
                Launch Fully Custom Quote
              </button>
            </div>
            <p className="text-[10px] text-center text-slate-400 mt-4 leading-none">
              Dedicated, quality guaranteed services.
            </p>
          </div>

          {/* Quick Contact Info strip matching the design's dark box */}
          <div className="bg-[#222222] p-5 rounded-2xl text-white flex flex-col space-y-3.5 shadow-lg">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded bg-red-600 flex items-center justify-center shrink-0">📍</div>
              <p className="text-xs font-medium">7868 Oakwood Dr Suite A, Niagara Falls, ON</p>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded bg-red-600 flex items-center justify-center shrink-0">📧</div>
              <p className="text-xs font-medium">wmauto3211@gmail.com</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
