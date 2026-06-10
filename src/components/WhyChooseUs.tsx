import {
  Award,
  ThumbsUp,
  Coins,
  Cpu,
  Zap,
  Heart,
  Wrench,
  MapPin
} from 'lucide-react';
import { motion } from 'motion/react';

export default function WhyChooseUs() {
  const customReasons = [
    {
      title: 'Certified Technicians',
      description: 'Our mechanical technicians hold active automotive trade certifications and are extensively trained across diverse makes.',
      icon: Award,
      color: 'border-l-4 border-l-brand-red bg-white',
      badgeColor: 'bg-brand-red/10 text-brand-red'
    },
    {
      title: 'Honest Recommendations',
      description: 'We diagnose your vehicle and write direct, transparent suggestions. No unnecessary line items, no pressure tactics.',
      icon: ThumbsUp,
      color: 'hover:border-l-4 hover:border-l-brand-red bg-white',
      badgeColor: 'bg-amber-100 text-amber-700'
    },
    {
      title: 'Competitive Pricing',
      description: 'Get dealership-level equipment diagnostics and master adjustments at a fraction of standard franchise service dealer pricing.',
      icon: Coins,
      color: 'hover:border-l-4 hover:border-l-brand-red bg-white',
      badgeColor: 'bg-green-100 text-green-700'
    },
    {
      title: 'Modern Diagnostic Equipment',
      description: 'We invest heavily in digital diagnostic tools, scoping hardware, and ECM programming equipment for precise, fast error locating.',
      icon: Cpu,
      color: 'hover:border-l-4 hover:border-l-brand-red bg-white',
      badgeColor: 'bg-blue-100 text-blue-700'
    },
    {
      title: 'Fast Service',
      description: 'Equipped with multiple service bays and efficient workflows, we complete oil, brake, and tire rotations rapidly to save your day.',
      icon: Zap,
      color: 'hover:border-l-4 hover:border-l-brand-red bg-white',
      badgeColor: 'bg-orange-100 text-orange-700'
    },
    {
      title: 'Customer Satisfaction',
      description: 'Our pride rests on repeat references and local trust. We consistently go the extra mile to guarantee full vehicle health.',
      icon: Heart,
      color: 'hover:border-l-4 hover:border-l-brand-red bg-white',
      badgeColor: 'bg-rose-100 text-rose-700'
    },
    {
      title: 'Quality Workmanship',
      description: 'Every nut tightened, every caliper lubricated, and every weld checked — we adhere strictly to official vehicle repair specifications.',
      icon: Wrench,
      color: 'hover:border-l-4 hover:border-l-brand-red bg-white',
      badgeColor: 'bg-purple-100 text-purple-700'
    },
    {
      title: 'Local Trusted Shop',
      description: 'We are a proud family-centric Niagara Falls auto care workshop, dedicated to keeping our community neighbors moving safely.',
      icon: MapPin,
      color: 'hover:border-l-4 hover:border-l-brand-red bg-white',
      badgeColor: 'bg-emerald-100 text-emerald-700'
    }
  ];

  return (
    <section id="why-choose-us" className="py-20 lg:py-28 bg-white relative">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-blue/20 rounded-full blur-3xl -z-10 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header section */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-block px-4 py-1.5 bg-red-50 text-[#D62828] font-bold text-xs rounded-full uppercase tracking-widest">
            Our Service Standards
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-brand-dark tracking-tight leading-tight">
            Why Choose WM Auto Service?
          </h2>
          <p className="text-gray-600">
            For honest guidance, certified repair methods, and customer-focused mechanics in Niagara Falls, drivers count on the WM team.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {customReasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              whileHover={{ y: -4 }}
              className={`p-6 border border-gray-100 rounded-2xl shadow-xs transition-all ${reason.color} group`}
            >
              {/* Badge/Icon Container */}
              <div className={`p-3 rounded-xl inline-block mb-4 transition-colors ${reason.badgeColor} group-hover:scale-105 duration-300`}>
                <reason.icon size={22} />
              </div>
              
              {/* Title */}
              <h3 className="text-base font-display font-bold text-brand-dark group-hover:text-brand-red transition-all duration-300 mb-2">
                {reason.title}
              </h3>
              
              {/* Short subtext */}
              <p className="text-xs text-gray-500 leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Dynamic guarantee message */}
        <div className="mt-12 bg-brand-blue/35 border border-brand-blue/60 max-w-4xl mx-auto rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left justify-between">
          <div className="space-y-1">
            <p className="text-sm font-extrabold text-brand-dark">Our 100% Quality &amp; Precision Guarantee</p>
            <p className="text-xs text-gray-500">We inspect all work before delivery and use industry-standard diagnostics to ensure safety.</p>
          </div>
          <a
            href="tel:+16479896359"
            className="shrink-0 bg-brand-dark hover:bg-brand-dark/90 text-white font-semibold text-xs py-2.5 px-5 rounded-lg transition-colors border border-transparent"
          >
            Call Advisory Desk
          </a>
        </div>

      </div>
    </section>
  );
}
