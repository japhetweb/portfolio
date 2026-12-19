import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { contactLinks } from '../constants/contact';

const links = [
  { href: contactLinks.github, icon: Github, label: 'GitHub' },
  { href: contactLinks.linkedin, icon: Linkedin, label: 'LinkedIn' },
  { href: `mailto:${contactLinks.email}`, icon: Mail, label: 'Email' },
];

const Footer: React.FC = () => (
  <footer className="border-t border-ink-200/70 py-10 dark:border-ink-800/70">
    <div className="container-content flex flex-col items-center justify-between gap-5 sm:flex-row">
      <p className="text-sm text-ink-500 dark:text-ink-500">
        © {new Date().getFullYear()} Japhet Onyeagucha. Built with React, Vite and
        Tailwind.
      </p>
      <div className="flex items-center gap-1">
        {links.map(({ href, icon: Icon, label }) => (
          <a
            key={href}
            href={href}
            aria-label={label}
            {...(href.startsWith('mailto:')
              ? {}
              : { target: '_blank', rel: 'noopener noreferrer' })}
            className="grid h-9 w-9 place-items-center rounded-lg text-ink-500 transition-colors hover:bg-ink-100 hover:text-ink-900 dark:hover:bg-ink-800 dark:hover:text-white"
          >
            <Icon size={17} />
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
