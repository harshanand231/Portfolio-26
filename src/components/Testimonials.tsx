import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    name: 'Rahul Sharma',
    role: 'Senior Developer, TechCorp',
    image: 'https://picsum.photos/seed/rahul/100/100',
    text: 'Harsh is an exceptional developer who brings both technical skill and creative thinking to every project. His problem-solving abilities are top-notch.',
  },
  {
    name: 'Priya Verma',
    role: 'Product Manager, InnovateX',
    image: 'https://picsum.photos/seed/priya/100/100',
    text: 'Working with Harsh was a great experience. He is proactive, communicative, and delivers high-quality code on time. Highly recommended!',
  },
  {
    name: 'Amit Singh',
    role: 'Founder, StartupHub',
    image: 'https://picsum.photos/seed/amit/100/100',
    text: 'Harsh has a unique ability to understand complex requirements and translate them into user-friendly applications. A true asset to any team.',
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="section-padding bg-bg-light">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h4 className="text-primary font-semibold tracking-wider mb-2 uppercase">Testimonials</h4>
          <h2 className="text-4xl font-bold">What People <span className="gradient-text">Say</span></h2>
        </div>

        <div className="max-w-4xl mx-auto relative px-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="bg-white p-12 rounded-[40px] shadow-sm text-center relative"
            >
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white shadow-lg">
                <Quote size={24} fill="currentColor" />
              </div>
              
              <p className="text-xl italic text-gray-medium mb-10 leading-relaxed">
                "{testimonials[currentIndex].text}"
              </p>
              
              <div className="flex flex-col items-center">
                <img
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].name}
                  className="w-20 h-20 rounded-full border-4 border-bg-light object-cover mb-4"
                  referrerPolicy="no-referrer"
                />
                <h4 className="text-xl font-bold">{testimonials[currentIndex].name}</h4>
                <p className="text-sm text-primary font-medium">{testimonials[currentIndex].role}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center text-dark hover:bg-primary hover:text-white transition-all"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center text-dark hover:bg-primary hover:text-white transition-all"
          >
            <ChevronRight size={24} />
          </button>
          
          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`w-3 h-3 rounded-full transition-all ${
                  i === currentIndex ? 'bg-primary w-8' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
