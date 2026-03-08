import { motion } from 'motion/react';
import { Trophy, Award, Medal, Video } from 'lucide-react';

const achievements = [
  {
    title: 'Martian Summer Internship',
    organization: 'Martian Tech',
    date: 'Summer 2025',
    description: 'Developed scalable web solutions and collaborated with a cross-functional team.',
    icon: Award,
    color: 'text-primary',
  },
  {
    title: 'Smart City Internship',
    organization: 'Jaipur Smart City Ltd.',
    date: 'Winter 2024',
    description: 'Contributed to urban data management systems and IoT integration projects.',
    icon: Medal,
    color: 'text-secondary',
  },
  {
    title: '550+ Coding Problems Solved',
    organization: 'LeetCode & GFG',
    date: 'Ongoing',
    description: 'Consistent problem solver with expertise in Data Structures and Algorithms.',
    icon: Trophy,
    color: 'text-accent-cyan',
  },
  {
    title: 'YouTube Educator',
    organization: 'Tech with Harsh',
    date: '2023 - Present',
    description: 'Creating educational content on web development and programming for 10k+ subscribers.',
    icon: Video,
    color: 'text-accent-orange',
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="section-padding bg-bg-light">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h4 className="text-primary font-semibold tracking-wider mb-2 uppercase">My Journey</h4>
          <h2 className="text-4xl font-bold">Achievements & <span className="gradient-text">Awards</span></h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-1 bg-gray-200 -translate-x-1/2 hidden md:block" />

          <div className="space-y-12">
            {achievements.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`flex flex-col md:flex-row items-center ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Content */}
                <div className="w-full md:w-1/2 px-8">
                  <div className={`bg-white p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow ${
                    index % 2 === 0 ? 'text-left md:text-right' : 'text-left'
                  }`}>
                    <span className="text-sm font-bold text-primary mb-2 block">{item.date}</span>
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-gray-medium font-medium mb-4">{item.organization}</p>
                    <p className="text-gray-medium text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>

                {/* Icon Circle */}
                <div className="absolute left-0 md:left-1/2 w-12 h-12 bg-white rounded-full border-4 border-gray-100 flex items-center justify-center -translate-x-1/2 z-10 hidden md:flex">
                  <item.icon className={item.color} size={20} />
                </div>

                {/* Spacer */}
                <div className="hidden md:block w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
