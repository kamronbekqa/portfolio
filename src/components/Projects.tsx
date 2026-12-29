'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';

interface ProjectsProps {
  dict: Record<string, any>;
}

const projectDetails = [
  {
    id: 1,
    category: 'fintech',
    tags: ['Next.js', 'TypeScript', 'Tailwind', 'D3.js'],
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop',
    liveLink: 'https://example.com',
    githubLink: 'https://github.com/example',
  },
  {
    id: 2,
    category: 'ecommerce',
    tags: ['React', 'Three.js', 'Stripe', 'Framer Motion'],
    thumbnail: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=2070&auto=format&fit=crop',
    liveLink: 'https://example.com',
    githubLink: 'https://github.com/example',
  },
  {
    id: 3,
    category: 'ai',
    tags: ['Next.js', 'OpenAI', 'Prisma', 'PostgreSQL'],
    thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format&fit=crop',
    liveLink: 'https://example.com',
    githubLink: 'https://github.com/example',
  },
  {
    id: 4,
    category: 'web',
    tags: ['React', 'Mapbox', 'Node.js', 'MongoDB'],
    thumbnail: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2073&auto=format&fit=crop',
    liveLink: 'https://example.com',
    githubLink: 'https://github.com/example',
  },
];

function ProjectCard({ project, index, dict }: { project: typeof projectDetails[0] & { title: string; description: string }; index: number; dict: Record<string, any> }) {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="glass rounded-2xl overflow-hidden group border border-slate-200 dark:border-white/5 hover:border-neon-purple/30 transition-all duration-500 hover:shadow-soft-lg dark:hover:shadow-glow-lg flex flex-col md:flex-row"
    >
      {/* Thumbnail */}
      <div className="md:w-1/2 relative overflow-hidden h-64 md:h-auto">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
          style={{ backgroundImage: `url(${project.thumbnail})` }}
        />
        <div className="absolute inset-0 bg-white/30 dark:bg-black/40 group-hover:bg-white/10 dark:group-hover:bg-black/10 transition-colors duration-500" />
      </div>

      {/* Content */}
      <div className="md:w-1/2 p-8 md:p-10 flex flex-col justify-center">
        <h3 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white group-hover:text-neon-purple transition-colors">
          {project.title}
        </h3>
        <p className="text-slate-500 dark:text-silver/70 leading-relaxed mb-6">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-8">
          {project.tags.map((tag, i) => (
            <span
              key={i}
              className="px-3 py-1 rounded-full text-xs font-semibold text-slate-600 dark:text-silver bg-indigo-50 dark:bg-white/5 border border-indigo-100 dark:border-white/10"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-4 mt-auto">
          <motion.a
            href={project.liveLink}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex-1 py-3 px-4 bg-slate-900 text-white dark:bg-white dark:text-black font-semibold rounded-xl text-center transition-all duration-300 hover:shadow-soft-lg dark:hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] text-sm"
          >
            {dict.view_project}
          </motion.a>
          <motion.a
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex-1 py-3 px-4 glass border border-slate-300 dark:border-white/20 text-slate-800 dark:text-white font-semibold rounded-xl text-center transition-all duration-300 hover:border-slate-400 dark:hover:border-white/40 text-sm"
          >
            {dict.view_github}
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
}

export function Projects({ dict }: ProjectsProps) {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const [activeCategory, setActiveCategory] = useState('all');
  const projects = projectDetails.map((project, index) => ({
    ...project,
    ...dict.items[index],
  }));

  const filteredProjects =
    activeCategory === 'all'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <section id="projects" className="relative py-32 px-6 overflow-hidden">
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="max-w-7xl mx-auto"
      >
        <motion.div variants={itemVariants} className="flex flex-col items-center text-center mb-20">
          <span className="text-neon-purple text-sm font-semibold uppercase tracking-widest mb-4">
            {dict.subtitle}
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white">
            {dict.title}
          </h2>
        </motion.div>

        {/* Filters */}
        <div className="flex justify-center gap-4 mb-12">
          {dict.categories.map((category: { id: string; label: string }) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-4 py-2 rounded-full font-semibold transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-neonPurple text-white'
                  : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-12">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} dict={dict} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
