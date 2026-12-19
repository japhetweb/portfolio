import React from 'react';
import { projects } from '../constants/projects';
import ProjectCard from './ProjectCard';
import SectionHeading from './SectionHeading';

const Projects: React.FC = () => (
  <section id="projects" className="scroll-mt-20 py-24">
    <div className="container-content">
      <SectionHeading
        eyebrow="Selected work"
        title="Projects I've built"
        description="Backend systems powering live products — APIs, data models and the infrastructure around them."
      />
      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} {...project} index={index} />
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
