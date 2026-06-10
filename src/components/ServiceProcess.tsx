import { Eye, Search, PenTool, CheckCircle, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { ProcessStep } from '../types';

export default function ServiceProcess() {
  const processSteps: ProcessStep[] = [
    {
      step: '01',
      title: 'Vehicle Inspection',
      description: 'We perform a visual walkaround and safety fluid inspection, checking critical belts, safety modules, and tire pressures first.',
      iconName: 'Eye'
    },
    {
      step: '02',
      title: 'Diagnostic Assessment',
      description: 'Using high-resolution computer scans, we read fault codes and check system parameters to pinpoint the source of issues.',
      iconName: 'Search'
    },
    {
      step: '03',
      title: 'Repair & Maintenance',
      description: 'With your approval, our mechanics perform the necessary automotive maintenance or repairs using OEM replacement parts.',
      iconName: 'PenTool'
    },
    {
      step: '04',
      title: 'Quality Check & Delivery',
      description: 'We test-drive, scan for cleared trouble codes, and deliver your vehicle back to you after complete quality verification.',
      iconName: 'CheckCircle'
    }
  ];

  const getIcon = (name: string, className = '') => {
    switch (name) {
      case 'Eye': return <Eye size={22} className={className} />;
      case 'Search': return <Search size={22} className={className} />;
      case 'PenTool': return <PenTool size={22} className={className} />;
      case 'CheckCircle': return <CheckCircle size={22} className={className} />;
      default: return <Eye size={22} className={className} />;
    }
  };

  return (
    <section id="process" className="py-20 lg:py-28 bg-brand-blue/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 bg-brand-white border border-brand-red/10 py-1.5 px-4 rounded-full shadow-xs">
            <span className="w-2 h-2 rounded-full bg-brand-red"></span>
            <span className="text-xs font-semibold text-brand-dark uppercase tracking-wider">
              Transparent Workflows
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-brand-dark tracking-tight leading-tight">
            Our Care-Free 4-Step Service Process
          </h2>
          <p className="text-gray-600">
            From arrival to delivery, we keep you informed with zero-hassle steps. No surprises, just honest, step-by-step auto repair.
          </p>
        </div>

        {/* Process Timeline/Cards */}
        <div className="grid md:grid-cols-4 gap-8 relative">
          
          {/* Connector Line (Desktop Only) */}
          <div className="hidden md:block absolute top-[68px] left-[15%] right-[15%] h-0.5 bg-gray-200 -z-10"></div>

          {processSteps.map((stepItem, index) => (
            <motion.div
              key={stepItem.step}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className="relative text-center flex flex-col items-center group bg-white p-6 rounded-2xl border border-gray-100 shadow-xs"
            >
              {/* Step indicator */}
              <span className="absolute -top-3 left-6 bg-brand-red text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                Step {stepItem.step}
              </span>

              {/* Icon Container linked to vertical marker */}
              <div className="bg-brand-blue text-brand-red w-14 h-14 rounded-full flex items-center justify-center mb-6 border-4 border-white shadow-md relative z-10 group-hover:bg-brand-red group-hover:text-white transition-colors duration-300">
                {getIcon(stepItem.iconName)}
              </div>

              {/* Title */}
              <h3 className="text-base font-display font-bold text-brand-dark group-hover:text-brand-red transition-colors duration-300 mb-3">
                {stepItem.title}
              </h3>

              {/* Description */}
              <p className="text-xs text-gray-500 leading-relaxed max-w-xs">
                {stepItem.description}
              </p>

              {/* Step connector decoration for mobile */}
              <div className="md:hidden w-px h-6 bg-brand-red/30 my-4 last:hidden bg-linear-to-b from-brand-red to-transparent"></div>
            </motion.div>
          ))}
        </div>

        {/* Diagnostic scan conversion help */}
        <div className="mt-16 text-center max-w-xl mx-auto bg-white p-5 rounded-xl border border-gray-100 shadow-xs">
          <p className="text-xs text-gray-500 flex items-center justify-center flex-wrap gap-1.5">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            <span>Need a safety scan or scheduled servicing? We accept bookings online.</span>
            <a href="#contact" className="text-brand-red font-bold hover:underline inline-flex items-center gap-0.5">
              <span>View Location</span>
              <ArrowRight size={10} />
            </a>
          </p>
        </div>

      </div>
    </section>
  );
}
