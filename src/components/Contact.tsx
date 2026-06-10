import React, { useState } from 'react';
import { Mail, Phone, MapPin, Facebook, Send, CheckCircle2, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Auto Repair Inquiry',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
    if (fieldErrors) setFieldErrors(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.phone.trim() || !formState.message.trim()) {
      setFieldErrors('Please fill out all required fields (Name, Phone, and Message).');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API storage / dispatch pipeline
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      // Reset form variables
      setFormState({
        name: '',
        email: '',
        phone: '',
        subject: 'General Auto Repair Inquiry',
        message: ''
      });
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 bg-brand-blue py-1 px-3.5 rounded-full text-brand-blue-dark">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-red"></span>
            <span className="text-xs font-extrabold text-brand-dark tracking-wider uppercase">Contact Details</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-brand-dark tracking-tight leading-tight">
            Connect With Our Niagara Falls Workshop
          </h2>
          <p className="text-gray-600">
            Have an auto mechanical diagnostic query or need a customized quote? Give us a call, drop by, or send us an email. Our technicians are ready to assist.
          </p>
        </div>

        {/* Info & Form Container Layout Grid */}
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Info Side (Col-5) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-brand-dark rounded-2xl p-8 text-white relative overflow-hidden group border border-gray-800 shadow-xl">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-red/10 rounded-full blur-2xl pointer-events-none"></div>

              <h3 className="text-lg font-display font-black pb-4 border-b border-gray-800 flex items-center gap-2 uppercase tracking-wide">
                <span>WM Auto Service</span>
              </h3>

              <div className="space-y-6 pt-6">
                {/* Physical Address */}
                <div className="flex gap-4 items-start">
                  <div className="mt-1 bg-brand-red/20 text-brand-red p-2.5 rounded-lg border border-brand-red/10 shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1 leading-none">Workshop Location</h4>
                    <p className="text-sm text-gray-200 mt-1.5 font-medium leading-relaxed">
                      7868 Oakwood Dr Suite A,<br />
                      Niagara Falls, ON L2G 0J6,<br />
                      Canada
                    </p>
                    <a
                      href={`https://maps.google.com/?q=7868+Oakwood+Dr+Suite+A,+Niagara+Falls,+ON+L2G+0J6,+Canada`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brand-red hover:underline text-[11px] font-bold inline-flex items-center gap-1 mt-2.5"
                    >
                      Get Directions on Google Maps →
                    </a>
                  </div>
                </div>

                {/* Direct Line */}
                <div className="flex gap-4 items-start">
                  <div className="mt-1 bg-brand-red/20 text-brand-red p-2.5 rounded-lg border border-brand-red/10 shrink-0">
                    <Phone size={18} className="fill-brand-red" />
                  </div>
                  <div>
                    <h4 className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1 leading-none">Phone Call Support</h4>
                    <p className="text-sm text-gray-200 mt-1.5 font-bold">
                      <a href="tel:+16479896359" className="hover:text-brand-red transition-colors">+164 7-989 6359</a>
                    </p>
                    <p className="text-[10px] text-gray-500 mt-1.5 leading-none">Mon-Fri: 8am - 5:30pm | Sat: 8am - 1pm</p>
                  </div>
                </div>

                {/* Direct Email */}
                <div className="flex gap-4 items-start">
                  <div className="mt-1 bg-brand-red/20 text-brand-red p-2.5 rounded-lg border border-brand-red/10 shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1 leading-none">Digital Mail Desk</h4>
                    <p className="text-sm text-blue-300 hover:text-white transition-colors mt-1.5 font-medium">
                      <a href="mailto:wmauto3211@gmail.com">wmauto3211@gmail.com</a>
                    </p>
                  </div>
                </div>

                {/* Facebook Social link */}
                <div className="flex gap-4 items-start">
                  <div className="mt-1 bg-brand-red/20 text-brand-red p-2.5 rounded-lg border border-brand-red/10 shrink-0">
                    <Facebook size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1 leading-none">Social Network</h4>
                    <p className="text-xs text-gray-300 mt-1.5">
                      Check updates on our Facebook page.
                    </p>
                    <a
                      href="https://www.facebook.com/p/W-M-Auto-Service-100054381226023/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brand-red hover:underline text-[11px] font-bold inline-flex items-center gap-1 mt-2.5"
                    >
                      Visit Facebook Page →
                    </a>
                  </div>
                </div>

              </div>

            </div>

            {/* CLICK TO CALL CONVERSION MODULE */}
            <div className="bg-brand-blue/50 p-6 rounded-2xl border border-brand-blue flex items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-extrabold text-brand-dark uppercase tracking-wider">Fast Service Line</p>
                <p className="text-[11px] text-gray-500">Need immediate tow coordination or roadside advice?</p>
              </div>
              <a
                href="tel:+16479896359"
                id="btn-contact-call"
                className="bg-brand-red hover:bg-brand-red-hover text-white font-bold text-xs py-3 px-5 rounded-lg transition-colors shadow-sm inline-flex items-center gap-1.5 uppercase tracking-wide cursor-pointer text-center"
              >
                <Phone size={13} className="fill-current" />
                <span>Call Now</span>
              </a>
            </div>

          </div>

          {/* Form and Google map Side (Col-7) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Form Box */}
            <div className="bg-gray-50 border border-gray-100 p-6 sm:p-8 rounded-2xl shadow-xs relative">
              <h3 className="text-lg font-display font-bold text-brand-dark mb-6">
                Send Digital Message
              </h3>

              {isSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-green-50 border border-green-200 rounded-xl p-8 text-center space-y-4"
                >
                  <div className="bg-green-100 text-green-700 w-12 h-12 rounded-full flex items-center justify-center mx-auto shadow-sm">
                    <CheckCircle2 size={24} />
                  </div>
                  <h4 className="text-base font-display font-black text-green-800">Message Delivered Successfully!</h4>
                  <p className="text-xs text-green-700 leading-relaxed max-w-md mx-auto">
                    Thank you for connecting with WM Auto Service. A service coordinator will review your request details and call or write back within 1 to 2 business hours.
                  </p>
                  <button
                    onClick={() => setIsSuccess(false)}
                    className="mt-2 text-xs font-bold text-green-800 hover:underline cursor-pointer"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {fieldErrors && (
                    <div className="bg-red-50 border border-red-200 p-3 rounded-lg flex items-center gap-2 text-xs text-red-600">
                      <ShieldAlert size={14} className="shrink-0" />
                      <span>{fieldErrors}</span>
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label htmlFor="name" className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                        Full Name <span className="text-brand-red">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formState.name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2.5 text-xs focus:ring-1 focus:ring-brand-red focus:border-brand-red outline-hidden"
                      />
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="phone" className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                        Phone <span className="text-brand-red">*</span>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formState.phone}
                        onChange={handleInputChange}
                        placeholder="+1-905-555-5555"
                        className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2.5 text-xs focus:ring-1 focus:ring-brand-red focus:border-brand-red outline-hidden"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label htmlFor="email" className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formState.email}
                        onChange={handleInputChange}
                        placeholder="john@example.com"
                        className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2.5 text-xs focus:ring-1 focus:ring-brand-red focus:border-brand-red outline-hidden"
                      />
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="subject" className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                        Inquiry Topic
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formState.subject}
                        onChange={handleInputChange}
                        className="w-full bg-white border border-gray-200 rounded-lg p-2.5 text-xs focus:ring-1 focus:ring-brand-red focus:border-brand-red outline-hidden"
                      >
                        <option value="General Auto Repair Inquiry">General Auto Repair</option>
                        <option value="Brake Servicing / Rotors">Brakes &amp; Stopping</option>
                        <option value="Oil Maintenance Service">Oil Maintenance</option>
                        <option value="Engine Diagnosis Codes">Engine Diagnostics scan</option>
                        <option value="Transmission & Gears Repair">Transmission / Gears</option>
                        <option value="Tire & Wheel Adjustment">Tires &amp; Wheel Alignment</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="message" className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                      Message details <span className="text-brand-red">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      value={formState.message}
                      onChange={handleInputChange}
                      placeholder="Please share year, make, model and the symptoms or scheduled services you need..."
                      className="w-full bg-white border border-gray-200 rounded-lg p-3 text-xs focus:ring-1 focus:ring-brand-red focus:border-brand-red outline-hidden resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    id="btn-contact-submit"
                    disabled={isSubmitting}
                    className="w-full bg-brand-red hover:bg-brand-red-hover disabled:bg-red-400 text-white font-bold py-3 px-4 rounded-lg text-xs tracking-wider uppercase inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>{isSubmitting ? 'Sending Request...' : 'Send Message'}</span>
                    <Send size={12} className={isSubmitting ? 'animate-bounce' : ''} />
                  </button>
                </form>
              )}

            </div>

            {/* Google Map Box */}
            <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-xs h-[250px] relative">
              <iframe
                title="WM Auto Service Niagara Location"
                src="https://maps.google.com/maps?q=7868%20Oakwood%20Dr%20Suite%20A,%20Niagara%20Falls,%20ON%20L2G%200J6,%20Canada&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                className="border-none absolute inset-0"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
