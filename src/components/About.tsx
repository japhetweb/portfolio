import React from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, Code2 } from 'lucide-react';
import SectionHeading from './SectionHeading';

const pillars = [
  {
    icon: Code2,
    title: 'Backend Specialist',
    body: 'Scalable services and RESTful APIs, designed around the data rather than bolted onto it.',
  },
  {
    icon: BookOpen,
    title: 'Continuous Learner',
    body: 'Tracking the tooling and practices that actually hold up in production.',
  },
  {
    icon: Award,
    title: 'Problem Solver',
    body: 'Comfortable in the messy middle — performance, migrations and integration work.',
  },
];

const About: React.FC = () => (
  <section
    id="about"
    className="scroll-mt-20 border-y border-ink-200/70 bg-ink-50/50 py-24 dark:border-ink-800/70 dark:bg-ink-900/30"
  >
    <div className="container-content">
      <SectionHeading eyebrow="About" title="A bit about me" />

      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
        {pillars.map((pillar, index) => (
          <motion.div
            key={pillar.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{
              duration: 0.5,
              delay: index * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="surface p-6"
          >
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-accent-500/10 text-accent-600 dark:text-accent-400">
              <pillar.icon size={20} />
            </div>
            <h3 className="mt-4 font-display text-base font-bold text-ink-950 dark:text-white">
              {pillar.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-600 dark:text-ink-400">
              {pillar.body}
            </p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="mx-auto mt-14 max-w-3xl border-l-2 border-accent-500/50 pl-6"
      >
        <p className="text-lg leading-relaxed text-ink-700 dark:text-ink-300">
          With two years in backend development, I've worked on everything from
          RESTful APIs to microservice architectures. My core is Python — Django
          and Flask — alongside Node.js with Express. I care about clean,
          maintainable code and backends that keep performing as the product
          scales.
        </p>
      </motion.div>
    </div>
  </section>
);

export default About;
