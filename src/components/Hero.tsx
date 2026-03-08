import { motion } from 'motion/react';
import { ArrowRight, Download } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white">
      {/* Background Abstract Shapes */}
      <div className="absolute top-20 right-[-5%] w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-10 left-[-5%] w-[300px] h-[300px] bg-secondary/5 rounded-full blur-3xl -z-10" />
      
      <div className="container-custom grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h4 className="text-primary font-semibold tracking-wider mb-4 uppercase">Hi, I am Harsh Anand</h4>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Full Stack <span className="gradient-text italic">Developer</span> & Problem Solver
          </h1>
          <p className="text-gray-medium text-lg mb-8 max-w-lg">
            Computer Science student passionate about building modern web applications and solving complex algorithmic challenges.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <a href="#projects" className="gradient-btn flex items-center gap-2">
              View Projects <ArrowRight size={20} />
            </a>
            <button className="px-8 py-3 rounded-full border-2 border-gray-200 font-medium hover:border-primary hover:text-primary transition-all flex items-center gap-2">
              Download Resume <Download size={20} />
            </button>
          </div>
          
          <div className="mt-12 flex items-center gap-6">
            <div className="flex -space-x-3">
              {[1, 2, 3].map((i) => (
                <img
                  key={i}
                  src={`https://picsum.photos/seed/user${i}/100/100`}
                  alt="User"
                  className="w-10 h-10 rounded-full border-2 border-white object-cover"
                  referrerPolicy="no-referrer"
                />
              ))}
            </div>
            <p className="text-sm text-gray-medium">
              <span className="font-bold text-dark">550+</span> Problems Solved
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
            <img
              src="https://picsum.photos/seed/harsh/600/700"
              alt="Harsh Anand"
              className="w-full h-auto object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          
          {/* Floating Elements */}
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 -right-10 bg-white p-4 rounded-2xl shadow-xl z-20 hidden lg:block"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-accent-cyan/20 rounded-xl flex items-center justify-center text-accent-cyan">
                <span className="font-bold">React</span>
              </div>
              <div>
                <p className="text-xs text-gray-medium">Expertise</p>
                <p className="font-bold">Frontend Dev</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-10 -left-10 bg-white p-4 rounded-2xl shadow-xl z-20 hidden lg:block"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-accent-orange/20 rounded-xl flex items-center justify-center text-accent-orange">
                <span className="font-bold">Py</span>
              </div>
              <div>
                <p className="text-xs text-gray-medium">Backend</p>
                <p className="font-bold">Python & Flask</p>
              </div>
            </div>
          </motion.div>
          
          {/* Decorative shapes */}
          <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border-2 border-dashed border-gray-200 rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}
