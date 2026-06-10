import { Star, ShieldCheck, Quote } from 'lucide-react';
import { motion } from 'motion/react';
import { Review } from '../types';

export default function Reviews() {
  const reviewsData: Review[] = [
    {
      id: '1',
      name: 'Liam Henderson',
      rating: 5,
      date: '2 weeks ago',
      comment: 'My Check Engine light came on, causing the car to run rough. The team at WM plugged in their computer diagnostic tool and immediately targeted a minor cylinder sensor malfunction. They fixed it fast and saved me hundreds of dollars compared to the local dealer quotes. Honest, transparent, and absolutely professional!',
      serviceReceived: 'Engine Diagnostics & Repair',
    },
    {
      id: '2',
      name: 'Sarah G.',
      rating: 5,
      date: '1 month ago',
      comment: 'Brought my SUV in for winter tire swaps and a brake inspection. They showed me my front brake pads were still perfectly fine but my rears were worn out. I really appreciate their honesty — they easily could have sold me a full set of pads. Fast turnaround and extremely reasonable billing!',
      serviceReceived: 'Brake Servicing & Tires',
    },
    {
      id: '3',
      name: 'Marcus Avery',
      rating: 5,
      date: '2 months ago',
      comment: 'The absolute best mechanical repair workshop in Niagara Falls. WM Auto Service is our family\'s go-to for all of our oil services, suspensions, and alignments. They walk you through the diagnostic screens and explain everything before turning a wrench. Incredible local crew!',
      serviceReceived: 'Routine Maintenance & Steering',
    }
  ];

  return (
    <section id="reviews" className="py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header & Rating Breakdown summary */}
        <div className="grid lg:grid-cols-12 gap-8 items-center mb-16">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 bg-brand-blue py-1 px-3.5 rounded-full text-brand-blue-dark">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-red"></span>
              <span className="text-xs font-extrabold text-brand-dark tracking-wider uppercase">Local Customer Opinions</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-brand-dark tracking-tight leading-tight">
              What Niagara Falls Drivers Are Saying
            </h2>
            <p className="text-gray-600 max-w-2xl">
              We pride ourselves on long-term client relations and high quality workmanship. See real, verified feedback left by vehicle owners from across our local area.
            </p>
          </div>

          <div className="lg:col-span-4 bg-brand-blue/40 border border-brand-blue p-6 rounded-2xl flex flex-col items-center justify-center text-center">
            <span className="text-4xl font-display font-black text-brand-dark">4.9</span>
            <div className="flex gap-1 my-2">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} size={18} className="fill-brand-red text-brand-red" />
              ))}
            </div>
            <p className="text-xs font-bold text-brand-dark uppercase tracking-wider">Niagara Community Rated</p>
            <p className="text-[10px] text-gray-500 mt-1">Based on 250+ Google workshop reviews</p>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {reviewsData.map((review, inx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: inx * 0.08 }}
              className="bg-gray-50 border border-gray-100 rounded-2xl p-6 relative flex flex-col justify-between hover:shadow-md transition-shadow group"
            >
              {/* Quote Mark background decorator */}
              <Quote size={50} className="absolute top-4 right-4 text-gray-100 -z-0 pointer-events-none group-hover:scale-110 group-hover:text-brand-red/5 duration-300 transition-transform" />

              <div className="relative z-10 space-y-4">
                {/* Stars and Service tags */}
                <div className="flex justify-between items-center flex-wrap gap-2 pb-2">
                  <div className="flex gap-0.5">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} size={14} className="fill-brand-red text-brand-red" />
                    ))}
                  </div>
                  <span className="text-[10px] font-extrabold bg-brand-white px-2 py-1 border border-gray-200 text-brand-dark rounded-full">
                    {review.serviceReceived}
                  </span>
                </div>

                {/* Review Message */}
                <p className="text-xs text-gray-600 leading-relaxed font-normal italic">
                  &ldquo;{review.comment}&rdquo;
                </p>
              </div>

              {/* Reviewer signature panel */}
              <div className="relative z-10 flex items-center gap-3 mt-6 pt-4 border-t border-gray-200/60">
                <div className="w-10 h-10 rounded-full bg-brand-red/10 text-brand-red flex items-center justify-center font-display font-black text-sm">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-display font-extrabold text-sm text-brand-dark leading-none">{review.name}</h4>
                  <div className="flex items-center gap-1 text-gray-400 text-[10px] mt-1.5 leading-none">
                    <ShieldCheck size={12} className="text-green-600" />
                    <span>Verified Customer &bull; {review.date}</span>
                  </div>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Local trust banner details */}
        <div className="mt-14 p-5 rounded-2xl bg-brand-dark text-center text-white flex flex-col sm:flex-row items-center justify-center gap-4 border border-gray-800">
          <p className="text-xs text-gray-400">
            Own a vehicle and serviced it with us? Your feedback drives our Niagaran growth. Consider rating us!
          </p>
          <a
            href="https://www.facebook.com/p/W-M-Auto-Service-100054381226023/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold bg-brand-red hover:bg-brand-red-hover text-white py-2 px-4 rounded-lg transition-colors inline-block"
          >
            Post a Review
          </a>
        </div>

      </div>
    </section>
  );
}
