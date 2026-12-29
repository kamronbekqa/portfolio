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
    categories: ['featured', 'fullstack'],
    tags: ['React 19', 'Vite', 'Node.js', 'Prisma ORM', 'PostgreSQL', 'i18next'],
    githubLink: 'https://github.com/kamronbekqa/powerbank',
    liveLink: 'https://voltmaxhub.uz',
    featured: true,
  },
  {
    id: 'pitsamaster',
    categories: ['fullstack', 'django'],
    tags: ['React 19', 'Vite', 'React Router', 'Django REST', 'Swiper'],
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
];

interface ProjectText {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
}

interface ProjectsProps {
  dict: {
    eyebrow: string;
    title: string;
    subtitle: string;
    preview_label: string;
    view_demo: string;
    view_github: string;
    repo_note: string;
    categories: { id: string; label: string }[];
    items: ProjectText[];
  };
}

export function Projects({ dict }: ProjectsProps) {
  const [activeCategory, setActiveCategory] = useState('all');

  const mergedProjects = PROJECTS_META.map((meta) => {
    const text = dict.items.find((item) => item.id === meta.id) ?? {
      id: meta.id,
      badge: '',
      title: meta.id,
      subtitle: '',
      description: '',
    };
    return { ...meta, ...text };
  });

  const filteredProjects =
    activeCategory === 'all'
      ? mergedProjects
      : mergedProjects.filter((p) => p.categories.includes(activeCategory));

  return (
    <section className="relative pt-32 pb-24 px-5 sm:px-6 lg:px-8 bg-bg-primary min-h-[80svh] overflow-hidden">
      {/* Arctic ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full bg-accent/[0.075] blur-[150px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Page Header + Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 pb-8 border-b border-border-subtle"
        >
          <div className="max-w-2xl">
            <span className="section-eyebrow block mb-3">{dict.eyebrow}</span>
            <h1 className="section-heading text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
              {dict.title}
            </h1>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              {dict.subtitle}
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label={dict.title}
            className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-bg-secondary/90 border border-border-subtle w-fit"
          >
            {dict.categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative px-4 py-2 rounded-xl text-xs font-medium transition-colors ${
                    isActive ? 'text-white' : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-page-filter"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-accent/18 border border-accent/40"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Asymmetric 4-Project Showcase */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isWide =
                activeCategory === 'all' &&
                (project.id === 'voltmaxhub' || project.id === 'online-course');
              const isReversed = activeCategory === 'all' && project.id === 'online-course';

              const spanClass =
                activeCategory !== 'all'
                  ? 'md:col-span-6'
                  : project.id === 'voltmaxhub'
                  ? 'md:col-span-12'
                  : project.id === 'pitsamaster'
                  ? 'md:col-span-7'
                  : project.id === 'coastal-dacha'
                  ? 'md:col-span-5'
                  : 'md:col-span-12';

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.42, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className={`${spanClass} group surface-card surface-card-interactive rounded-3xl overflow-hidden flex flex-col ${
                    isWide ? 'lg:grid lg:grid-cols-12' : ''
                  }`}
                >
                  <div
                    className={
                      isWide
                        ? isReversed
                          ? 'lg:col-span-6 lg:order-2'
                          : 'lg:col-span-7'
                        : ''
                    }
                  >
                    <ProjectPreview
                      id={project.id}
                      label={dict.preview_label}
                      featured={isWide}
                    />
                  </div>

                  <div
                    className={`${
                      isWide
                        ? isReversed
                          ? 'lg:col-span-6 lg:order-1 p-7 sm:p-9 lg:p-10'
                          : 'lg:col-span-5 p-7 sm:p-9 lg:p-10'
                        : 'p-6 sm:p-8'
                    } flex flex-col justify-between flex-1`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider border ${
                            project.featured
                              ? 'bg-accent/15 text-accent-bright border-accent/35'
                              : 'bg-white/[0.03] text-text-secondary border-border-subtle'
                          }`}
                        >
                          {project.badge}
                        </span>
                        <span className="font-mono text-[11px] text-text-muted">
                          0{idx + 1}
                        </span>
                      </div>

                      <h2
                        className={`font-display font-bold tracking-tight text-text-primary group-hover:text-white transition-colors mb-1.5 ${
                          isWide ? 'text-2xl sm:text-3xl lg:text-4xl' : 'text-xl sm:text-2xl'
                        }`}
                      >
                        {project.title}
                      </h2>
                      <p className="font-mono text-xs text-accent mb-4">
                        {project.subtitle}
                      </p>

                      <p className="text-sm text-text-secondary leading-relaxed mb-6">
                        {project.description}
                      </p>

                      {/* Stack */}
                      <div className="flex flex-wrap gap-1.5 mb-7">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono text-text-secondary bg-white/[0.03] border border-border-subtle"
                          >
                            <TechIcon name={tag} className="w-3 h-3 text-accent/80" />
                            <span>{tag}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-5 border-t border-border-subtle mt-auto space-y-3">
                      <div className="flex flex-wrap items-center gap-3">
                        {project.liveLink && (
                          <a
                            href={project.liveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary px-5 py-2.5 rounded-xl text-xs"
                          >
                            <span>{dict.view_demo}</span>
                            <span>↗</span>
                          </a>
                        )}
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`${
                            project.liveLink ? 'btn-secondary' : 'btn-primary'
                          } px-5 py-2.5 rounded-xl text-xs`}
                        >
                          <TechIcon name="GitHub" className="w-3.5 h-3.5" />
                          <span>{dict.view_github}</span>
                        </a>
                      </div>
                      {!project.liveLink && (
                        <p className="text-[11px] text-text-muted">{dict.repo_note}</p>
                      )}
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
