import React from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Server, Wrench } from 'lucide-react';
import { skills } from '../constants/skills';
import SectionHeading from './SectionHeading';

const categories = [
  { title: 'Languages', icon: Code, items: skills.languages },
  { title: 'Frameworks', icon: Server, items: skills.frameworks },
  { title: 'Databases', icon: Database, items: skills.databases },
  { title: 'Tools', icon: Wrench, items: skills.tools },
];

const Skills: React.FC = () => (
  <section id="skills" className="scroll-mt-20 py-24">
    <div className="container-content">
      <SectionHeading
        eyebrow="Toolkit"
        title="Technical skills"
        description="The stack I reach for when building and running backend services."
      />

      <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category, index) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{
              duration: 0.5,
              delay: index * 0.07,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="surface p-6"
          >
            <div className="flex items-center gap-2.5">
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-accent-500/10 text-accent-600 dark:text-accent-400">
                <category.icon size={17} />
              </div>
              <h3 className="font-display text-base font-bold text-ink-950 dark:text-white">
                {category.title}
              </h3>
            </div>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {category.items.map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
