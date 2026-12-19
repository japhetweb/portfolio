import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { experiences } from '../constants/experience';
import SectionHeading from './SectionHeading';

const Experience: React.FC = () => (
  <section
    id="experience"
    className="scroll-mt-20 border-y border-ink-200/70 bg-ink-50/50 py-24 dark:border-ink-800/70 dark:bg-ink-900/30"
  >
    <div className="container-content">
      <SectionHeading eyebrow="Career" title="Professional experience" />

      <div className="relative mx-auto mt-14 max-w-3xl">
        {/* Timeline spine, hidden on mobile where the offset would waste width. */}
        <div
          aria-hidden="true"
          className="absolute left-[19px] top-2 hidden h-[calc(100%-1rem)] w-px bg-gradient-to-b from-accent-500/60 via-ink-200 to-transparent sm:block dark:via-ink-800"
        />

        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <motion.article
              key={`${exp.company}-${exp.period}`}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative sm:pl-14"
            >
              <div
                aria-hidden="true"
                className="absolute left-0 top-1 hidden h-10 w-10 place-items-center rounded-full border border-ink-200 bg-white text-accent-600 sm:grid dark:border-ink-800 dark:bg-ink-900 dark:text-accent-400"
              >
                <Briefcase size={16} />
              </div>

              <div className="surface p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-ink-950 dark:text-white">
                    {exp.position}
                  </h3>
                  <span className="chip">{exp.period}</span>
                </div>
                <p className="mt-1 text-sm font-semibold text-accent-600 dark:text-accent-400">
                  {exp.company}
                </p>
                <ul className="mt-4 space-y-2">
                  {exp.description.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-sm leading-relaxed text-ink-600 dark:text-ink-400"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500/70"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Experience;
