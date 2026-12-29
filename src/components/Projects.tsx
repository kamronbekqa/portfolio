'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProjectPreview } from './ProjectPreview';
import { TechIcon } from './TechIcon';

interface ProjectMeta {
  id: string;
  categories: string[];
  tags: string[];
  githubLink: string;
  liveLink?: string;
  featured?: boolean;
}

const PROJECTS_META: ProjectMeta[] = [
  {
    id: 'voltmaxhub',
    categories: ['fullstack'],
    tags: ['React 19', 'Vite', 'Node.js', 'Prisma ORM', 'PostgreSQL', 'i18next'],
    githubLink: 'https://github.com/kamronbekqa/powerbank',
    featured: true,
  },
  {
    id: 'pitsamaster',
    categories: ['fullstack', 'django'],
    tags: ['React', 'Vite', 'React Router', 'Django REST', 'Swiper'],
    githubLink: 'https://github.com/kamronbekqa/pitsa_pro',
  },
  {
    id: 'coastal-dacha',
    categories: ['fullstack', 'django'],
    tags: ['React', 'Framer Motion', 'React Three Fiber', 'Django REST', 'MongoDB'],
    githubLink: 'https://github.com/kamronbekqa/hotel',
  },
  {
    id: 'online-course',
    categories: ['fullstack', 'django'],
    tags: ['Python', 'Django', 'PostgreSQL', 'HTMX', 'Tailwind CSS'],
    githubLink: 'https://github.com/kamronbekqa/online_curse',
  },
  {
    id: 'portfolio',
    categories: ['frontend'],
    tags: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    githubLink: 'https://github.com/kamronbekqa/portfolio',
    liveLink: 'https://portfoliobekdev.netlify.app',
  },
  {
    id: 'music-player',
    categories: ['frontend'],
    tags: ['JavaScript', 'HTML5', 'CSS3'],
    githubLink: 'https://github.com/kamronbekqa/music',
  },
];

interface ProjectText {
  id: string;
  title: string;
  subtitle: string;
  description: string;
}

interface ProjectsProps {
  dict: {
    eyebrow: string;
    title: string;
    subtitle: string;
    featured_badge: string;
    preview_label: string;
    view_demo: string;
    view_github: string;
    categories: { id: string; label: string }[];
    items: ProjectText[];
  };
}

export function Projects({ dict }: ProjectsProps) {
  const [activeCategory, setActiveCategory] = useState('all');

  const mergedProjects = PROJECTS_META.map((meta) => {
    const text = dict.items.find((item) => item.id === meta.id) ?? {
      id: meta.id,
      title: meta.id,
      subtitle: '',
      description: '',
    };
    return { ...meta, ...text };
  });

  const filteredProjects =
    activeCategory === 'all'
      ? mergedProjects
      : mergedProjects.filter((project) => project.categories.includes(activeCategory));

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-28 lg:py-32 px-5 sm:px-6 lg:px-8 bg-bg-secondary border-y border-border-subtle overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[900px] h-[380px] rounded-full bg-accent/[0.06] blur-[150px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header + Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12"
        >
          <div className="max-w-2xl">
            <span className="section-eyebrow block mb-3">{dict.eyebrow}</span>
            <h2 className="section-heading text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              {dict.title}
            </h2>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              {dict.subtitle}
            </p>
          </div>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label={dict.title}
            className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-bg-primary/70 border border-border-subtle w-fit"
          >
            {dict.categories.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`relative px-4 py-2 rounded-xl text-xs font-medium transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-accent/20 border border-accent/40"
                    />
                  )}
                  <span className="relative z-10">{category.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Asymmetric Project Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isFeatured = project.featured && activeCategory === 'all';
              const spanClass = isFeatured
                ? 'md:col-span-12'
                : project.id === 'online-course' && activeCategory === 'all'
                ? 'md:col-span-7'
                : project.id === 'portfolio' && activeCategory === 'all'
                ? 'md:col-span-5'
                : 'md:col-span-6';

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.42, delay: Math.min(index * 0.05, 0.2), ease: [0.22, 1, 0.36, 1] }}
                  className={`${spanClass} group surface-card surface-card-interactive rounded-2xl overflow-hidden flex flex-col ${
                    isFeatured ? 'lg:grid lg:grid-cols-12' : ''
                  }`}
                >
                  {/* Visual Preview */}
                  <div className={isFeatured ? 'lg:col-span-7' : ''}>
                    <ProjectPreview
                      id={project.id}
                      label={dict.preview_label}
                      featured={isFeatured}
                    />
                  </div>

                  {/* Content */}
                  <div
                    className={`${
                      isFeatured ? 'lg:col-span-5 p-7 sm:p-9 lg:p-10' : 'p-6 sm:p-7'
                    } flex flex-col justify-between flex-1`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-accent-bright">
                          {project.subtitle}
                        </span>
                        {isFeatured && (
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-accent/15 text-accent-bright border border-accent/30">
                            {dict.featured_badge}
                          </span>
                        )}
                      </div>

                      <h3
                        className={`font-display font-bold tracking-tight text-text-primary group-hover:text-white transition-colors mb-3 ${
                          isFeatured ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
                        }`}
                      >
                        {project.title}
                      </h3>

                      <p className="text-sm text-text-secondary leading-relaxed mb-6">
                        {project.description}
                      </p>

                      {/* Stack Badges */}
                      <div className="flex flex-wrap gap-1.5 mb-7">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-md text-[11px] font-mono text-text-secondary bg-white/[0.03] border border-border-subtle"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Links (Only Verified Real URLs) */}
                    <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border-subtle mt-auto">
                      {project.liveLink && (
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary px-4 py-2.5 rounded-xl text-xs"
                        >
                          <span>{dict.view_demo}</span>
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M9 7h8v8" />
                          </svg>
                        </a>
                      )}
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${
                          project.liveLink ? 'btn-secondary' : 'btn-primary'
                        } px-4 py-2.5 rounded-xl text-xs`}
                      >
                        <TechIcon name="GitHub" className="w-3.5 h-3.5" />
                        <span>{dict.view_github}</span>
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
