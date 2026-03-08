import { motion } from 'motion/react';
import { Github, ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'Movie Recommendation System',
    category: 'Machine Learning',
    image: 'https://picsum.photos/seed/movie/600/400',
    tech: ['Python', 'Scikit-Learn', 'Flask'],
    github: '#',
    demo: '#',
  },
  {
    title: 'AI Caption Generator',
    category: 'Artificial Intelligence',
    image: 'https://picsum.photos/seed/ai/600/400',
    tech: ['PyTorch', 'React', 'FastAPI'],
    github: '#',
    demo: '#',
  },
  {
    title: 'React Blinkit Clone',
    category: 'Web Development',
    image: 'https://picsum.photos/seed/blinkit/600/400',
    tech: ['React', 'Tailwind', 'Redux'],
    github: '#',
    demo: '#',
  },
  {
    title: 'Jharkhand Question Paper Website',
    category: 'Educational Tool',
    image: 'https://picsum.photos/seed/paper/600/400',
    tech: ['Next.js', 'PostgreSQL', 'Prisma'],
    github: '#',
    demo: '#',
  },
  {
    title: 'Portfolio Website',
    category: 'Web Development',
    image: 'https://picsum.photos/seed/portfolio/600/400',
    tech: ['React', 'Framer Motion', 'Tailwind'],
    github: '#',
    demo: '#',
  },
  {
    title: 'DSA Visualizer',
    category: 'Educational Tool',
    image: 'https://picsum.photos/seed/dsa/600/400',
    tech: ['React', 'Canvas API'],
    github: '#',
    demo: '#',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h4 className="text-primary font-semibold tracking-wider mb-2 uppercase">Portfolio</h4>
          <h2 className="text-4xl font-bold">Featured <span className="gradient-text">Projects</span></h2>
          <p className="text-gray-medium mt-4 max-w-2xl mx-auto">
            A collection of my recent work, ranging from web applications to machine learning models.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500"
            >
              {/* Project Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-4">
                  <a
                    href={project.github}
                    className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-dark hover:bg-primary hover:text-white transition-colors"
                    title="GitHub Repository"
                  >
                    <Github size={20} />
                  </a>
                  <a
                    href={project.demo}
                    className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-dark hover:bg-primary hover:text-white transition-colors"
                    title="Live Demo"
                  >
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-8">
                <span className="text-xs font-bold text-primary uppercase tracking-widest mb-2 block">
                  {project.category}
                </span>
                <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-bold bg-bg-light px-2 py-1 rounded-md text-gray-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <a
            href="https://github.com/harshanand8499"
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-4 rounded-full border-2 border-gray-200 font-bold hover:border-primary hover:text-primary transition-all inline-flex items-center gap-2"
          >
            View More on GitHub <Github size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}
