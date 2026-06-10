import { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQItem } from '../types';

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: 'How often should I change my oil?',
      answer: 'For most modern passenger cars running full-synthetic engine oils, we recommend servicing every 7,500 to 10,000 kilometers (or about every 6 months, whichever comes first). If your vehicle uses conventional motor oil or experiences strenuous conditions like heavy towing or cold winter starts in Niagara, shortening the cycle to 5,000 kilometers is highly recommended.'
    },
    {
      question: 'Do you provide engine diagnostics?',
      answer: 'Yes, absolutely. We provide state-of-the-art computerized OBD-II scanning and live ECU sensor tracing. This covers reading historical trouble codes, checking active engine cylinder misfire patterns, diagnosing dashboard check engine lights, assessing oxygen sensors, and troubleshooting mechanical throttle systems.'
    },
    {
      question: 'Can you repair brakes and transmissions?',
      answer: 'Yes! Our mechanical credentials empower us to cover comprehensive brake replacements (rotors, high-reliability brake pads, cylinder lines, and fluid flushes) as well as transmission maintenance services (fluid flushes, manual/automatic transmission pan drops, filter replacements, and structural replacements/adjustments).'
    },
    {
      question: 'Do you offer wheel alignment services?',
      answer: 'We do! We feature precision 3D wheel alignment technology that returns caster, toe, and camber settings perfectly to manufacturer specifications. Restoring wheel alignment reduces premature tire tread wear, corrects steering pull, and optimizes your overall fuel efficiency on highways.'
    },
    {
      question: 'How can I schedule an appointment?',
      answer: 'You can schedule by clicking "Get Service Quote" anywhere on this website to input your vehicle detail request, calling us directly at +164 7-989 6359 to select an open timeslot, or dropping by our Niagara Falls workshop address at 7868 Oakwood Dr Suite A. We offer fast service check-ins.'
    }
  ];

  return (
    <section id="faq" className="py-20 lg:py-28 bg-brand-blue/30 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 bg-brand-white border border-brand-red/10 py-1.5 px-4 rounded-full shadow-xs">
            <span className="w-2 h-2 rounded-full bg-brand-red"></span>
            <span className="text-xs font-semibold text-brand-dark uppercase tracking-wider">
              Common Questions
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-brand-dark tracking-tight leading-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600">
            Have questions about auto servicing cycles or mechanical processes? Find straight-forward explanations from our service advisors.
          </p>
        </div>

        {/* FAQs Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <div
                key={faq.question}
                className="bg-white border border-gray-100 rounded-2xl overflow-hidden transition-shadow duration-300 hover:shadow-xs"
              >
                {/* Accordion Toggle Bar */}
                <button
                  onClick={() => setActiveIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between text-left p-6 gap-4 font-display font-bold text-sm sm:text-base text-brand-dark hover:text-brand-red transition-all cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle size={18} className="text-brand-red shrink-0" />
                    <span>{faq.question}</span>
                  </span>
                  <span className="p-1 rounded-lg bg-brand-blue text-brand-red shrink-0 font-bold group">
                    {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </span>
                </button>

                {/* Accordion Content Block */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-gray-500 leading-relaxed border-t border-gray-55 bg-gray-50/50">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Still Need Help Panel */}
        <div className="mt-12 text-center p-6 bg-brand-dark rounded-xl text-white border border-gray-800">
          <p className="text-xs text-gray-300">
            Have a different automotive problem? Talk to a technician right now.
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-4">
            <a href="tel:+16479896359" className="text-xs bg-brand-red hover:bg-brand-red-hover text-white font-bold py-2.5 px-6 rounded-lg transition-colors inline-block shadow-sm">
              Call Advisor: +164 7-989 6359
            </a>
            <a href="#contact" className="text-xs bg-transparent border border-white/20 hover:bg-white/5 text-white font-semibold py-2.5 px-5 rounded-lg transition-all inline-block">
              Send Email Message
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
