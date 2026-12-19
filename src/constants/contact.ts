/**
 * EmailJS identifiers.
 *
 * These are client-side identifiers, not secrets — EmailJS exposes them in
 * browser code by design, and any visitor can read them in the bundle. The
 * control that actually matters is the domain allowlist in your EmailJS
 * dashboard (Account -> Security), which stops other sites using your quota.
 *
 * Values fall back to the current working configuration so the form keeps
 * working if the Netlify environment variables aren't set.
 */
export const emailConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID ?? 'service_ntw03go',
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? 'template_mgjbfoj',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY ?? 'adgh7nNi2FBld1nTa',
};

export const contactLinks = {
  email: 'japhetonyeagucha@gmail.com',
  github: 'https://github.com/japhetweb',
  linkedin: 'https://linkedin.com/in/japhetonyeagucha',
  x: 'https://x.com/JaphetRaymond1',
};
