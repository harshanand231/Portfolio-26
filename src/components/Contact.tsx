import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h4 className="text-primary font-semibold tracking-wider mb-2 uppercase">Contact Me</h4>
          <h2 className="text-4xl font-bold">Let's Work <span className="gradient-text">Together</span></h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-bg-light p-10 rounded-[40px]"
          >
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold mb-2 ml-2">First Name</label>
                  <input
                    type="text"
                    placeholder="John"
                    className="w-full px-6 py-4 rounded-2xl bg-white border-none focus:ring-2 focus:ring-primary outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2 ml-2">Last Name</label>
                  <input
                    type="text"
                    placeholder="Doe"
                    className="w-full px-6 py-4 rounded-2xl bg-white border-none focus:ring-2 focus:ring-primary outline-none transition-all"
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold mb-2 ml-2">Phone</label>
                  <input
                    type="tel"
                    placeholder="+91 00000 00000"
                    className="w-full px-6 py-4 rounded-2xl bg-white border-none focus:ring-2 focus:ring-primary outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2 ml-2">Email</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full px-6 py-4 rounded-2xl bg-white border-none focus:ring-2 focus:ring-primary outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold mb-2 ml-2">Message</label>
                <textarea
                  rows={5}
                  placeholder="Your message here..."
                  className="w-full px-6 py-4 rounded-2xl bg-white border-none focus:ring-2 focus:ring-primary outline-none transition-all resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="gradient-btn w-full flex items-center justify-center gap-2 py-4"
              >
                Send Message <Send size={20} />
              </button>
            </form>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-between"
          >
            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Mail size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1">Email Me</h4>
                  <p className="text-gray-medium">harshanand8499@gmail.com</p>
                </div>
              </div>
              
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                  <Phone size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1">Call Me</h4>
                  <p className="text-gray-medium">+91 12345 67890</p>
                </div>
              </div>
              
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 rounded-2xl bg-accent-cyan/10 flex items-center justify-center text-accent-cyan shrink-0">
                  <MapPin size={28} />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1">Location</h4>
                  <p className="text-gray-medium">Jharkhand, India</p>
                </div>
              </div>
            </div>

            {/* Placeholder for Map */}
            <div className="w-full h-80 rounded-[40px] overflow-hidden bg-bg-light relative">
              <img
                src="https://picsum.photos/seed/map/800/600"
                alt="Map Placeholder"
                className="w-full h-full object-cover opacity-50 grayscale"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white">
                    <MapPin size={20} />
                  </div>
                  <span className="font-bold">Find me here!</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
