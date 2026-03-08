import { motion } from 'motion/react';
import { Code2, Database, Brain, Globe } from 'lucide-react';

const skills = [
  {
    title: 'Web Development',
    description: 'Building responsive and performant web applications using React, Tailwind, and modern frameworks.',
    icon: Globe,
    color: 'bg-primary/10 text-primary',
  },
  {
    title: 'Data Structures & Algorithms',
    description: 'Strong foundation in problem-solving with 550+ problems solved on various coding platforms.',
    icon: Code2,
    color: 'bg-secondary/10 text-secondary',
  },
  {
    title: 'Machine Learning',
    description: 'Exploring AI and ML concepts to build intelligent systems and data-driven solutions.',
    icon: Brain,
    color: 'bg-accent-cyan/10 text-accent-cyan',
  },
  {
    title: 'Database Design',
    description: 'Designing efficient database schemas and managing data with PostgreSQL and SQL.',
    icon: Database,
    color: 'bg-accent-orange/10 text-accent-orange',
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section-padding bg-bg-light">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h4 className="text-primary font-semibold tracking-wider mb-2 uppercase">My Expertise</h4>
          <h2 className="text-4xl font-bold">Services & <span className="gradient-text">Skills</span></h2>
          <p className="text-gray-medium mt-4 max-w-2xl mx-auto">
            I combine technical proficiency with creative problem-solving to deliver high-quality software solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 group"
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${skill.color}`}>
                <skill.icon size={28} />
              </div>
              <h3 className="text-xl font-bold mb-4">{skill.title}</h3>
              <p className="text-gray-medium text-sm leading-relaxed">
                {skill.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
