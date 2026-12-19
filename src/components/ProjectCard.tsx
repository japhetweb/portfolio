import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Lock, Sparkles } from 'lucide-react';
import type { Project } from '../constants/projects';

interface ProjectCardProps extends Project {
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  context,
  description,
  technologies,
  github,
  live,
  isPrivate,
  featured,
  index,
}) => (
  <motion.article
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{
      duration: 0.5,
      delay: Math.min(index * 0.08, 0.32),
      ease: [0.22, 1, 0.36, 1],
    }}
    whileHover={{ y: -4 }}
    className={`surface group relative flex flex-col p-6 transition-shadow duration-300 hover:shadow-glow ${
      featured ? 'ring-1 ring-accent-500/30' : ''
    }`}
  >
    {featured && (
      <span className="absolute -top-3 left-6 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-accent-600 to-violet-500 px-3 py-1 text-[11px] font-semibold text-white shadow-sm">
        <Sparkles size={12} />
        Latest
      </span>
    )}

    <div className="flex items-start justify-between gap-3">
      <div>
        <h3 className="font-display text-lg font-bold text-ink-950 dark:text-white">
          {title}
        </h3>
        {context && (
          <p className="mt-0.5 text-xs font-medium uppercase tracking-wider text-ink-400 dark:text-ink-500">
            {context}
          </p>
        )}
      </div>
      {isPrivate && (
        <span
          className="chip shrink-0 gap-1"
          title="Source code is not public"
        >
          <Lock size={11} />
          Private
        </span>
      )}
    </div>

    <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-600 dark:text-ink-400">
      {description}
    </p>

    <ul className="mt-5 flex flex-wrap gap-1.5">
      {technologies.map((tech) => (
        <li key={tech} className="chip">
          {tech}
        </li>
      ))}
    </ul>

    {/* Only render links that exist — a closed-source project has no repo. */}
    {(github || live) && (
      <div className="mt-6 flex items-center gap-4 border-t border-ink-200/80 pt-4 dark:border-ink-800">
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-600 transition-colors hover:text-accent-600 dark:text-ink-400 dark:hover:text-accent-400"
          >
            <Github size={15} />
            Code
          </a>
        )}
        {live && (
          <a
            href={live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-600 transition-colors hover:text-accent-600 dark:text-ink-400 dark:hover:text-accent-400"
          >
            <ExternalLink size={15} />
            Live site
          </a>
        )}
      </div>
    )}
  </motion.article>
);

export default ProjectCard;
