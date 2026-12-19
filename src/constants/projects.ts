export interface Project {
  title: string;
  /** Short qualifier shown under the title, e.g. the client or product type. */
  context?: string;
  description: string;
  technologies: string[];
  /** Omitted when the source is closed — the card hides the Code link. */
  github?: string;
  live?: string;
  /** Renders a "Private source" badge. */
  isPrivate?: boolean;
  /** Pulls the card to the front of the grid and gives it accent styling. */
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: 'Berugo',
    context: 'Menswear clothing brand',
    description:
      'Backend for a modern menswear label — product catalogue, inventory and order processing, built to handle a growing storefront.',
    technologies: ['Django', 'Django REST Framework', 'Python'],
    live: 'https://berugo.com/',
    isPrivate: true,
    featured: true,
  },
  {
    title: 'Maalu',
    context: 'E-commerce platform',
    description:
      'Backend for the Maalu e-commerce platform, built with Django REST Framework — authentication, product management and order processing, designed to scale with the catalogue.',
    technologies: ['Django', 'Django REST', 'PostgreSQL', 'Redis', 'Docker'],
    // github: 'https://github.com/japhetweb/maalu_backend',
    //   ^ Returns 404 from the GitHub API — the repo is private, renamed or
    //   deleted, so this rendered a dead "Code" link. Restore the line (and
    //   drop isPrivate below) once the repo is public again, or update the URL
    //   if it was renamed.
    // Live URL was maalu.org, which no longer resolves (DNS NXDOMAIN).
    live: 'https://maalu.ng/',
    isPrivate: true,
  },
  {
    title: 'Telegram Clone',
    context: 'Xelegram',
    description:
      'Messaging platform backend on Express.js with real-time updates over Socket.io and team collaboration features.',
    technologies: ['Express.js', 'MongoDB', 'Socket.io', 'JWT', 'grammY'],
    github: 'https://github.com/Myles181/Xelegram',
    live: 'https://telegram-clone-wine.vercel.app/',
  },
  {
    title: 'Business Website',
    context: 'Yellowpages',
    description:
      'Full-stack business directory with user authentication, an admin management area and real-time notifications.',
    technologies: ['Django', 'PostgreSQL', 'Supabase', 'JavaScript'],
    live: 'https://yellowpages-1.onrender.com',
    isPrivate: true,
  },
];
