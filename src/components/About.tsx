import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

const points = [
  'React Developer',
  'Python Developer',
  'Competitive Programmer',
  'Data Analytics',
];

export default function About() {
  return (
    <section id="about" className="section-padding bg-white overflow-hidden">
      <div className="container-custom grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="https://picsum.photos/seed/about/600/600"
              alt="About Harsh"
              className="w-full h-auto object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Decorative elements */}
          <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary/20 rounded-full blur-2xl -z-10" />
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-secondary/20 rounded-full blur-2xl -z-10" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h4 className="text-primary font-semibold tracking-wider mb-2 uppercase">About Me</h4>
          <h2 className="text-4xl font-bold mb-6">Passionate Developer & <span className="gradient-text">CS Student</span></h2>
          <p className="text-gray-medium mb-6 leading-relaxed">
            I am a Computer Science student with a deep interest in full-stack development and algorithmic problem-solving. My journey in tech is driven by a desire to build impactful solutions and continuously learn new technologies.
          </p>
          <p className="text-gray-medium mb-8 leading-relaxed">
            With experience in internships and personal projects, I have developed a strong foundation in React, Python, and C++. I enjoy the challenge of turning complex problems into simple, elegant code.
          </p>

          <div className="grid grid-cols-2 gap-4 mb-10">
            {points.map((point) => (
              <div key={point} className="flex items-center gap-3">
                <CheckCircle2 className="text-primary" size={20} />
                <span className="font-medium text-dark">{point}</span>
              </div>
            ))}
          </div>

          <a href="#contact" className="gradient-btn inline-block">
            Get In Touch
          </a>
        </motion.div>
      </div>
    </section>
  );
}
