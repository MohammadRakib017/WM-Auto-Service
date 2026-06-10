import { CheckCircle2, UserCheck, ShieldCheck, Zap, Coins, HeartHandshake } from 'lucide-react';
import { motion } from 'motion/react';

export default function AboutUs() {
  const values = [
    {
      title: 'Experienced Technicians',
      description: 'Our certified mechanical technicians are continually trained to troubleshoot, inspect, and service all vehicle makes and models.',
      icon: UserCheck,
      color: 'text-brand-red bg-brand-red/10',
    },
    {
      title: 'Quality Parts & Equipment',
      description: 'We use high-grade, guaranteed replacement parts and modern computer-based diagnostic systems for pinpoint accuracy.',
      icon: ShieldCheck,
      color: 'text-green-600 bg-green-50',
    },
    {
      title: 'Fast Turnaround',
      description: 'Your time is valuable. We optimize our repair streams to get your vehicle back in peak condition without unnecessary wait times.',
      icon: Zap,
      color: 'text-amber-600 bg-amber-50',
    },
    {
      title: 'Affordable Pricing',
      description: 'No hidden fees. We provide fully detailed quotes before performing any work so you are always in complete control.',
      icon: Coins,
      color: 'text-blue-600 bg-blue-50',
    },
    {
      title: 'Customer-Focused Service',
      description: 'We prioritize honest recommendations, clear progress updates, and a welcoming, trust-driven family workshop environment.',
      icon: HeartHandshake,
      color: 'text-purple-600 bg-purple-50',
    },
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      {/* Subtle architectural lines */}
      <div className="absolute top-0 left-1/4 w-px h-full bg-gray-100 hidden md:block"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Visual Column (Left) */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&q=80&w=800"
                alt="WM Auto Service master mechanic at work"
                referrerPolicy="no-referrer"
                className="w-full h-[450px] object-cover hover:scale-105 transition-transform duration-700"
              />
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent"></div>
              
              {/* FLOATING BADGE */}
              <div className="absolute bottom-6 left-6 right-6 bg-brand-dark/95 backdrop-blur-sm border border-gray-800 p-5 rounded-xl text-white">
                <p className="text-xs font-bold text-brand-red uppercase tracking-wider">Niagara Falls Local Shop</p>
                <h4 className="text-lg font-display font-extrabold mt-1">Honest, Dependable Service</h4>
                <div className="flex gap-4 mt-3 pt-3 border-t border-gray-800 text-xs text-gray-300">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 size={14} className="text-brand-red" />
                    <span>Safety Approved</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 size={14} className="text-brand-red" />
                    <span>EPA Standards</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Behind Background Decorative Box */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-brand-red -z-10 bg-transparent rounded-tl-xl"></div>
            <div className="absolute -bottom-4 -right-4 w-44 h-44 bg-brand-blue -z-10 rounded-br-2xl"></div>
          </div>

          {/* Narrative Column (Right) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <div className="inline-block px-4 py-1.5 bg-red-50 text-[#D62828] font-bold text-xs rounded-full uppercase tracking-widest">
                Who We Are
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-black text-brand-dark tracking-tight leading-tight">
                Quality Workmanship &amp; Honest Repairs You Can Rely On
              </h2>
              <p className="text-gray-600 leading-relaxed text-base">
                At <strong>WM Auto Service</strong>, we provide Niagara Falls area drivers with dependable, professional automotive repairs and maintenance. We believe that caring for your vehicle shouldn't be stressful, which is why we center our operations on quality workmanship, direct customer communication, and honest, fair diagnostics.
              </p>
              <p className="text-gray-600 leading-relaxed text-base">
                Whether you need a simple factory-scheduled oil change, electronic diagnostics, or complex engine and transmission repairs, our expert technicians deploy premium parts and state-of-the-art repair tools to keep your vehicle running smoothly.
              </p>
            </div>

            {/* Core Values grid */}
            <div className="space-y-4 pt-2">
              <h3 className="text-lg font-display font-bold text-brand-dark flex items-center gap-2">
                <span>Our Customer Commitments</span>
              </h3>
              
              <div className="grid sm:grid-cols-2 gap-4">
                {values.map((v, idx) => (
                  <motion.div
                    key={v.title}
                    whileHover={{ y: -2 }}
                    className="p-5 bg-white border border-slate-100 rounded-2xl flex items-start gap-4 shadow-sm transition-shadow hover:shadow-md"
                  >
                    <div className={`p-2 rounded-lg shrink-0 ${v.color}`}>
                      <v.icon size={18} />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-sm text-brand-dark leading-tight">{v.title}</h4>
                      <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">{v.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Direct Phone Trust */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 border-t border-gray-100">
              <a
                href="tel:+16479896359"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-hover text-white py-3 px-6 rounded-lg font-bold text-sm transition-all"
              >
                <span>Call +164 7-989 6359</span>
              </a>
              <span className="text-xs text-gray-500 text-center sm:text-left">
                Speak directly with an expert advisor to discuss your diagnostic concerns.
              </span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
