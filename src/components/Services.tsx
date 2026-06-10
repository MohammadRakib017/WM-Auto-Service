import { useState } from 'react';
import {
  Wrench,
  Droplet,
  Disc,
  Cpu,
  Gauge,
  Settings,
  CircleDot,
  Compass,
  BatteryCharging,
  Snowflake,
  Clock,
  DollarSign,
  X,
  CheckCircle,
  CalendarDays
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Service } from '../types';

interface ServicesProps {
  onSelectService: (serviceName: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  // Mapped 10 services with realistic local rates and turnaround metrics
  const servicesData: Service[] = [
    {
      id: 'auto-repair',
      title: 'Auto Repair',
      shortDescription: 'General automotive repair services for steering, suspension, exhausts, and minor electrical components.',
      longDescription: 'Our certified master technicians tackle comprehensive bumper-to-bumper repairs including suspension repairs (struts, shocks, ball joints), power steering issues, exhaust pipe replacements, and automotive electrical troubleshooting. We diagnose structural noises or handling abnormalities to lock down safety and performance.',
      iconName: 'Wrench',
      estimatedTime: '1 - 4 Hours',
      estimatedCost: 'From $85 + parts'
    },
    {
      id: 'oil-change',
      title: 'Oil Change',
      shortDescription: 'Premium synthetic or conventional oil replacement combined with fluid checks and fresh oil filters.',
      longDescription: 'Keep your engine lubricated and running cool with our factory-spec oil changes. Includes draining worn oil, installing a high-grade OEM filter, replenishing premium full-synthetic or high-mileage oil, and performing a complimentary 15-point inspection of fluid reservoirs (coolant, brake, transmission, wipers) and tire inflation.',
      iconName: 'Droplet',
      estimatedTime: '20 - 45 Mins',
      estimatedCost: 'From $59'
    },
    {
      id: 'brake-repair',
      title: 'Brake Repair',
      shortDescription: 'Full replacement of front & rear brake pads, rotors, caliper servicing, and brake fluid flushes.',
      longDescription: 'Brakes are your vehicle\'s critical safety component. We replace worn brake pads and precision-turn or replace rotors. We also service stuck calipers, bleed air lines, and replenish quality hydraulic brake fluid, eliminating squeaking, pulsating, and brake pedal sponginess for smooth stopping power.',
      iconName: 'Disc',
      estimatedTime: '1 - 2 Hours',
      estimatedCost: 'From $149'
    },
    {
      id: 'engine-diagnostics',
      title: 'Engine Diagnostics',
      shortDescription: 'Computerized OBD-II scanning to read error codes, diagnose check engine lights, and evaluate real-time sensors.',
      longDescription: 'Is your Check Engine light on? Our diagnostic experts plug advanced computerized diagnostic scanners directly into your vehicle\'s ECM to read system trouble codes. We analyze real-time oxygen sensor readings, air-to-fuel ratios, misfire graphs, and fuel trims to target the exact mechanical or electrical root cause.',
      iconName: 'Cpu',
      estimatedTime: '30 - 60 Mins',
      estimatedCost: '$89 (Credited if repaired here)'
    },
    {
      id: 'engine-repair',
      title: 'Engine Repair',
      shortDescription: 'Comprehensive engine repairs, gasket replacements, water pumps, belts, and specialized cylinder work.',
      longDescription: 'From replacing leaking valve cover gaskets and faulty water pumps/thermostats to replacing timing belts and completing head-gasket overhauls, we restore engine health. Our technicians handle major internal block repairs to prevent oil consumption, high temperature overheating, or loss of compression.',
      iconName: 'Gauge',
      estimatedTime: '1 - 3 Days',
      estimatedCost: 'Inquire for Custom Quote'
    },
    {
      id: 'transmission-service',
      title: 'Transmission Service',
      shortDescription: 'Transmission fluid flushes, gear shifting diagnosis, transfer case servicing, and manual/auto adjustments.',
      longDescription: 'Prevent costly transmission failures with our specialized maintenance. We perform professional transmission fluid flushes, drop pans to wash internal sludge, inspect filters, replace worn seals, and diagnose issues with hard shifts, slipping gears, or clutch abnormalities on both automatic and manual gearboxes.',
      iconName: 'Settings',
      estimatedTime: '2 - 4 Hours',
      estimatedCost: 'From $180'
    },
    {
      id: 'tire-service',
      title: 'Tire Service',
      shortDescription: 'Tire mounting, balancing, puncture patch repairs, and seasonal tire rotations for optimized tread wear.',
      longDescription: 'Get maximum life out of your tires. We mount and computer-balance new tires and perform puncture repair patches that meet strict safety standards. We advise on dry-rot issues and perform seasonal tire changeovers (summer and winter treads) to keep you sure-footed on Niagara Falls\' roads.',
      iconName: 'CircleDot',
      estimatedTime: '30 - 60 Mins',
      estimatedCost: 'From $25 / tire'
    },
    {
      id: 'wheel-alignment',
      title: 'Wheel Alignment',
      shortDescription: 'Precision 3D wheel alignment to correct steering pull, reduce uneven tire wear, and improve fuel efficiency.',
      longDescription: 'Is your vehicle dragging or pulling to one side? We utilize advanced laser-alignment technology to adjust your vehicle\'s camber, toe, and caster angles back to manufacture specs. Improves tire longevity, restores straight-line stability, and boosts fuel efficiency.',
      iconName: 'Compass',
      estimatedTime: '1 Hour',
      estimatedCost: 'From $99'
    },
    {
      id: 'battery-service',
      title: 'Battery Service',
      shortDescription: 'Diagnostic load testing, cable cleaning, terminal rust prevention, and premium battery replacements.',
      longDescription: 'Avoid getting stranded in the cold winters. We run diagnostic load tests to check charging health and reserve capacity. If your battery is failing, we install premium, high-cranking maintenance-free batteries with strong warranties, cleaning terminals and applying corrosion prevention spray.',
      iconName: 'BatteryCharging',
      estimatedTime: '20 - 30 Mins',
      estimatedCost: 'From $129'
    },
    {
      id: 'ac-repair',
      title: 'A/C Repair',
      shortDescription: 'Air conditioning system testing, refrigerant recharging, leak detection, and compressor repairs.',
      longDescription: 'Stay cool in the summer. We pressure test your A/C loops for micro-leaks using UV tracer dyes, service failing compressors or condenser fans, and perform precise refrigerant recharges (R-134a and modern R-123yf formats) to restore ice-cold blowing air.',
      iconName: 'Snowflake',
      estimatedTime: '1 - 2 Hours',
      estimatedCost: 'From $120'
    }
  ];

  // Helper to map string to actual Lucide Icon components dynamically
  const getIcon = (name: string, size = 26, className = '') => {
    switch (name) {
      case 'Wrench': return <Wrench size={size} className={className} />;
      case 'Droplet': return <Droplet size={size} className={className} />;
      case 'Disc': return <Disc size={size} className={className} />;
      case 'Cpu': return <Cpu size={size} className={className} />;
      case 'Gauge': return <Gauge size={size} className={className} />;
      case 'Settings': return <Settings size={size} className={className} />;
      case 'CircleDot': return <CircleDot size={size} className={className} />;
      case 'Compass': return <Compass size={size} className={className} />;
      case 'BatteryCharging': return <BatteryCharging size={size} className={className} />;
      case 'Snowflake': return <Snowflake size={size} className={className} />;
      default: return <Wrench size={size} className={className} />;
    }
  };

  return (
    <section id="services" className="py-20 lg:py-28 bg-brand-blue/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 bg-brand-white border border-brand-red/10 py-1.5 px-4 rounded-full shadow-xs">
            <span className="w-2 h-2 rounded-full bg-brand-red animate-ping"></span>
            <span className="text-xs font-semibold text-brand-dark uppercase tracking-wider">
              Comprehensive Auto Solutions
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-brand-dark tracking-tight leading-tight">
            Our Professional Automotive Services
          </h2>
          <p className="text-gray-600">
            From computerized diagnostics and routine oil maintenance to major structural and mechanical overhauls, our certified mechanics keep your vehicle performing at its peak.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {servicesData.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(34,34,34,0.08)' }}
              className="bg-white border border-gray-100 rounded-2xl p-5 flex flex-col justify-between transition-all group"
            >
              <div>
                {/* Icon Container with glowing background */}
                <div className="bg-brand-blue text-brand-red p-3.5 rounded-xl inline-block mb-5 transition-colors group-hover:bg-brand-red group-hover:text-white">
                  {getIcon(service.iconName, 24)}
                </div>
                
                {/* Title */}
                <h3 className="text-base font-display font-bold text-brand-dark group-hover:text-brand-red transition-colors mb-2.5">
                  {service.title}
                </h3>
                
                {/* Short Description */}
                <p className="text-xs text-gray-500 leading-relaxed mb-6">
                  {service.shortDescription}
                </p>
              </div>

              {/* Action Button */}
              <button
                onClick={() => setSelectedService(service)}
                className="w-full inline-flex items-center justify-between text-xs font-bold text-brand-dark hover:text-brand-red transition-colors py-2 border-t border-gray-100 mt-2 hover:border-brand-red/20 group-hover:cursor-pointer"
              >
                <span>Learn Details &amp; Rates</span>
                <span className="text-brand-red group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Quick Callout */}
        <div className="mt-14 bg-brand-dark rounded-2xl p-6 lg:p-8 flex flex-col md:flex-row items-center justify-between gap-6 border border-gray-800 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs text-brand-red uppercase tracking-wider font-extrabold">Need custom work?</span>
            <p className="text-white text-lg font-display font-medium">Unsure what mechanical repairs are required?</p>
            <p className="text-xs text-gray-400">Stop in today or click to book an initial assessment scan with code analysis.</p>
          </div>
          <div className="flex gap-4 w-full md:w-auto shrink-0">
            <button
              onClick={() => onSelectService('Engine Diagnostics')}
              className="w-full md:w-auto bg-brand-red hover:bg-brand-red-hover text-white text-xs font-bold px-6 py-3.5 rounded-lg transition-all text-center cursor-pointer"
            >
              Get Computer Scan
            </button>
            <a
              href="tel:+16479896359"
              className="w-full md:w-auto bg-brand-white/10 hover:bg-brand-white/15 text-white border border-white/20 text-xs font-bold px-6 py-3.5 rounded-lg transition-all text-center"
            >
              Call Specialist
            </a>
          </div>
        </div>

      </div>

      {/* SERVICE DETAIL MODAL DRAWER */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-black"
            ></motion.div>

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="bg-white rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl relative z-10 border border-gray-100"
            >
              {/* Colored Header panel with icon background */}
              <div className="bg-brand-dark p-6 text-white relative">
                <button
                  onClick={() => setSelectedService(null)}
                  className="absolute top-4 right-4 text-white/70 hover:text-white hover:bg-white/10 p-1.5 rounded-lg transition-colors cursor-pointer"
                  aria-label="Close details"
                >
                  <X size={18} />
                </button>

                <div className="flex items-center gap-4">
                  <div className="bg-brand-red p-3 rounded-lg text-white">
                    {getIcon(selectedService.iconName, 26)}
                  </div>
                  <div>
                    <span className="text-[10px] text-brand-red uppercase tracking-widest font-extrabold">Service Catalog</span>
                    <h3 className="text-xl font-display font-black tracking-tight">{selectedService.title}</h3>
                  </div>
                </div>
              </div>

              {/* Description Body */}
              <div className="p-6 space-y-6">
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-wider text-gray-400 font-bold">Service Process Overviews</p>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {selectedService.longDescription}
                  </p>
                </div>

                {/* Rates & SLA panel */}
                <div className="grid grid-cols-2 gap-4 bg-brand-blue/50 p-4 rounded-xl border border-brand-blue/70">
                  <div className="space-y-1">
                    <span className="flex items-center gap-1.5 text-[11px] font-bold text-gray-500 uppercase tracking-wide">
                      <Clock size={12} className="text-brand-red" />
                      <span>Duration</span>
                    </span>
                    <p className="text-sm font-extrabold text-brand-dark">{selectedService.estimatedTime}</p>
                  </div>
                  <div className="space-y-1">
                    <span className="flex items-center gap-1.5 text-[11px] font-bold text-gray-500 uppercase tracking-wide">
                      <DollarSign size={12} className="text-brand-red" />
                      <span>Estimated Rates</span>
                    </span>
                    <p className="text-sm font-extrabold text-brand-red">{selectedService.estimatedCost}</p>
                  </div>
                </div>

                {/* Checklist points */}
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-wider text-gray-400 font-bold">WM Auto Service Guarantee</p>
                  <div className="space-y-1.5 text-xs text-gray-600">
                    <div className="flex items-center gap-2">
                      <CheckCircle size={14} className="text-green-500 shrink-0" />
                      <span>Complimentary vehicle diagnostics health scan with repair booking.</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle size={14} className="text-green-500 shrink-0" />
                      <span>OEM factory replacement grade auto components for high reliability.</span>
                    </div>
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => {
                      const serviceName = selectedService.title;
                      setSelectedService(null);
                      onSelectService(serviceName);
                    }}
                    className="flex-1 bg-brand-red hover:bg-brand-red-hover text-white text-xs font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-1.5 shadow-sm transition-colors cursor-pointer"
                  >
                    <CalendarDays size={14} />
                    <span>Quote / Book This Service</span>
                  </button>
                  <button
                    onClick={() => setSelectedService(null)}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold py-3 px-4 rounded-lg transition-colors cursor-pointer"
                  >
                    Go Back
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
