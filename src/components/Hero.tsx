import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
// Imported rather than hotlinked: Vite fingerprints and serves it from your own
// domain, so the picture can't break when an external CDN rotates its URLs.
import profileImage from '../assets/img/profile.jpg';

const socials = [
  { href: 'https://github.com/japhetweb', icon: Github, label: 'GitHub' },
  {
    href: 'https://linkedin.com/in/japhetonyeagucha',
    icon: Linkedin,
    label: 'LinkedIn',
  },
  {
    href: 'mailto:japhetonyeagucha@gmail.com',
    icon: Mail,
    label: 'Email',
  },
];

const stats = [
  { value: '2+', label: 'Years building backends' },
  { value: '10+', label: 'APIs shipped' },
  { value: '4', label: 'Production platforms' },
];

const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-[92vh] items-center overflow-hidden pt-24 pb-16"
    >
      {/* Layered backdrop: soft colour wash + dot grid, faded at the edges. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_75%)] opacity-60" />
        <div className="absolute -top-40 left-1/2 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-accent-500/20 blur-[120px] dark:bg-accent-500/25" />
        <div className="absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-violet-500/15 blur-[110px] dark:bg-violet-600/20" />
      </div>

      <div className="container-content">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 lg:order-1"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Available for work
            </span>

            <h1 className="heading-display mt-6 text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">
              Japhet
              <br />
              Onyeagucha
            </h1>

            <p className="mt-4 font-display text-xl font-semibold sm:text-2xl">
              <span className="text-gradient">Backend Developer</span>
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-600 dark:text-ink-400 sm:text-lg">
              I build robust, scalable backends with Django, FastAPI and Express.js —
              designing APIs and data models that stay fast as products grow.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn-primary">
                View my work
                <ArrowDown size={16} />
              </a>
              <a href="#contact" className="btn-ghost">
                Get in touch
              </a>
            </div>

            <div className="mt-8 flex items-center gap-2">
              {socials.map(({ href, icon: Icon, label }) => (
                <motion.a
                  key={href}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  href={href}
                  aria-label={label}
                  {...(href.startsWith('mailto:')
                    ? {}
                    : { target: '_blank', rel: 'noopener noreferrer' })}
                  className="grid h-10 w-10 place-items-center rounded-xl border border-ink-200 bg-white/70 text-ink-600 transition-colors hover:border-accent-400 hover:text-accent-600 dark:border-ink-700 dark:bg-ink-900/60 dark:text-ink-400 dark:hover:border-accent-500 dark:hover:text-accent-400"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>

            <dl className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-ink-200 pt-6 dark:border-ink-800">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="font-display text-2xl font-bold text-ink-950 dark:text-white">
                    {stat.value}
                  </dt>
                  <dd className="mt-1 text-xs leading-snug text-ink-500 dark:text-ink-500">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 flex justify-center lg:order-2"
          >
            <div className="relative w-full max-w-[16rem] sm:max-w-[20rem] lg:max-w-[22rem]">
              {/* Glow sits behind the frame and follows its rounded shape. */}
              <div
                aria-hidden="true"
                className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-tr from-accent-500/25 to-violet-500/25 blur-3xl"
              />
              <div className="relative animate-float">
                <div className="rounded-3xl bg-gradient-to-tr from-accent-500 via-violet-500 to-accent-400 p-[2px] shadow-2xl">
                  {/*
                    The source is 4:5, and the frame is 4:5, so object-cover
                    scales without cropping — the full-length shot stays intact.
                    object-top keeps the face safe if the ratio ever drifts.
                  */}
                  <img
                    src={profileImage}
                    alt="Japhet Onyeagucha"
                    width={1000}
                    height={1250}
                    loading="eager"
                    fetchPriority="high"
                    className="aspect-[4/5] w-full rounded-[1.4rem] object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
