import { Wrench, Phone, Mail, MapPin, Facebook, Shield } from 'lucide-react';

export default function Footer() {
  const currentYear = 2026;

  const quickLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Services Grid', href: '#services' },
    { name: 'Why Choose Us', href: '#why-choose-us' },
    { name: 'Our Process', href: '#process' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'FAQ Block', href: '#faq' },
    { name: 'Contact Form', href: '#contact' }
  ];

  const servicesMenu = [
    { name: 'Auto Repair', href: '#services' },
    { name: 'Oil Change', href: '#services' },
    { name: 'Brake Repair', href: '#services' },
    { name: 'Engine Diagnostics', href: '#services' },
    { name: 'Engine Repair', href: '#services' },
    { name: 'Transmission Service', href: '#services' },
    { name: 'Tire Service', href: '#services' },
    { name: 'Wheel Alignment', href: '#services' },
    { name: 'Battery Service', href: '#services' },
    { name: 'A/C Repair', href: '#services' }
  ];

  const seoKeywords = [
    'Auto Repair Niagara Falls',
    'Oil Change Niagara Falls',
    'Brake Repair Niagara Falls',
    'Engine Diagnostics Niagara Falls',
    'Transmission Service Niagara Falls',
    'Tire Service Niagara Falls',
    'Wheel Alignment Niagara Falls',
    'Battery Service Niagara Falls',
    'A/C Repair Niagara Falls'
  ];

  return (
    <footer className="bg-brand-dark text-gray-400 text-xs pt-16 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Column 1: Brand details */}
          <div className="space-y-4">
            <a href="#" className="flex items-center gap-2.5">
              <div className="bg-brand-red p-2.5 rounded-lg text-white">
                <Wrench size={18} className="rotate-45" />
              </div>
              <span className="text-lg font-display font-black text-white leading-none tracking-tight">
                WM <span className="text-brand-red font-medium">Auto</span>
              </span>
            </a>
            <p className="leading-relaxed text-gray-400 text-[11px] mt-2">
              WM Auto Service delivers dependable automotive repairs and computer diagnostic assessments in Niagara Falls, ON. Backed by certified mechanical workmanship, we keep your vehicles running safely and reliably.
            </p>
            <div className="pt-3 flex gap-3">
              <a
                href="https://www.facebook.com/p/W-M-Auto-Service-100054381226023/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-gray-800 text-gray-300 hover:text-white hover:bg-brand-red flex items-center justify-center transition-colors border border-gray-700"
                aria-label="Facebook Page Link"
              >
                <Facebook size={16} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-[11px] font-bold text-white uppercase tracking-wider mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-white transition-colors duration-200">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services Menu */}
          <div>
            <h4 className="text-[11px] font-bold text-white uppercase tracking-wider mb-5 font-display">Our Services</h4>
            <ul className="space-y-3">
              {servicesMenu.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-white transition-colors duration-200">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Location Details */}
          <div className="space-y-4">
            <h4 className="text-[11px] font-bold text-white uppercase tracking-wider mb-5 font-display">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex gap-2.5 items-start">
                <MapPin size={15} className="text-brand-red shrink-0 mt-0.5" />
                <span className="leading-normal">
                  7868 Oakwood Dr Suite A,<br />
                  Niagara Falls, ON L2G 0J6, Canada
                </span>
              </div>
              <div className="flex gap-2.5 items-start">
                <Phone size={15} className="text-brand-red shrink-0 mt-0.5" />
                <span>
                  Call: <a href="tel:+16479896359" className="hover:text-white transition-all font-semibold">+164 7-989 6359</a>
                </span>
              </div>
              <div className="flex gap-2.5 items-start">
                <Mail size={15} className="text-brand-red shrink-0 mt-0.5" />
                <span className="truncate">
                  Email: <a href="mailto:wmauto3211@gmail.com" className="hover:text-white transition-all">wmauto3211@gmail.com</a>
                </span>
              </div>
              <div className="pt-2 border-t border-gray-800 text-[10px] text-gray-500 flex items-center gap-1.5">
                <Shield size={12} className="text-green-600" />
                <span>Niagara Fall certified technicians</span>
              </div>
            </div>
          </div>

        </div>

        {/* Local Keywords tag cloud / SEO footer booster */}
        <div className="mt-12 pt-8 border-t border-gray-800 space-y-3">
          <h5 className="text-[10px] font-extrabold text-gray-300 uppercase tracking-widest text-center sm:text-left">
            Local Auto Service Keywords
          </h5>
          <div className="flex flex-wrap justify-center sm:justify-start gap-2">
            {seoKeywords.map((kw) => (
              <span
                key={kw}
                className="text-[10px] bg-gray-800/65 border border-gray-800 text-gray-500 py-1 px-2.5 rounded-md hover:text-white hover:border-gray-700 transition-colors"
              >
                {kw}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom copyright notice */}
        <div className="mt-12 pt-6 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-gray-500 text-center sm:text-left">
          <p>
            &copy; {currentYear} WM Auto Service. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-gray-300 transition-all">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300 transition-all">Terms of Service</a>
            <a href="#navbar" className="hover:text-gray-300 transition-all font-medium text-brand-red">Scroll To Top &uarr;</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
