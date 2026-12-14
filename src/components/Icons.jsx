export function GitHubIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function LinkedInIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

const SKILL_ICON_RENDERERS = {
  js: () => (
    <svg className="w-4 h-4 shrink-0 text-primary" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3 3h18v18H3V3zm10.5 13.7c0 1.3-.8 2-2 2-.9 0-1.6-.4-2-1.1l1.2-.7c.2.4.4.6.8.6.4 0 .6-.2.6-.8v-4.2h1.4v4.2zm4.8.2c0 1.2-.9 1.9-2.3 1.9-1.1 0-2-.5-2.4-1.3l1.2-.7c.3.5.7.8 1.2.8.5 0 .9-.2.9-.6 0-.4-.3-.6-1-.9l-.4-.2c-1.1-.5-1.7-1.1-1.7-2.2 0-1.1.9-1.9 2.1-1.9.9 0 1.6.3 2 1l-1.1.7c-.2-.4-.5-.6-.9-.6-.4 0-.7.2-.7.6 0 .4.2.5.9.8l.4.2c1.2.5 1.8 1.1 1.8 2.4z" />
    </svg>
  ),
  ts: () => (
    <svg className="w-4 h-4 shrink-0 text-primary" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3 3h18v18H3V3zm7.5 6.5H6.8V11h1.5v6h1.7v-6h1.5V9.5h-1zm5.7 5.1c0-1.1-.7-1.7-2-2.2l-.4-.2c-.6-.3-.8-.4-.8-.7 0-.3.3-.5.7-.5.4 0 .7.2.9.6l1.1-.7c-.4-.7-1.1-1-2-1-1.2 0-2.1.8-2.1 1.9 0 1 .6 1.6 1.7 2.1l.4.2c.7.3.9.5.9.9 0 .4-.4.6-.9.6-.5 0-.9-.3-1.2-.8l-1.2.7c.4.8 1.3 1.3 2.4 1.3 1.4 0 2.3-.7 2.3-1.9z" />
    </svg>
  ),
  python: () => (
    <svg className="w-4 h-4 shrink-0 text-primary" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M11.9 2C7.5 2 7.8 3.9 7.8 3.9v2h4.2v.6H6.1S3 6.2 3 10.6c0 4.4 2.7 4.2 2.7 4.2h1.6v-2s-.1-2.7 2.6-2.7h4.2s2.4 0 2.4-2.3V4.3S16.9 2 11.9 2zM9.6 3.5c.4 0 .8.4.8.8s-.4.8-.8.8-.8-.4-.8-.8.4-.8.8-.8zm2.5 18.5c4.4 0 4.1-1.9 4.1-1.9v-2h-4.2v-.6h5.9s3.1.3 3.1-4.1c0-4.4-2.7-4.2-2.7-4.2h-1.6v2s.1 2.7-2.6 2.7H9.9s-2.4 0-2.4 2.3v3.5S7.1 22 12.1 22zm2.3-1.5c-.4 0-.8-.4-.8-.8s.4-.8.8-.8.8.4.8.8-.4.8-.8.8z" />
    </svg>
  ),
  html5: () => (
    <svg className="w-4 h-4 shrink-0 text-primary" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3 2l1.6 18L12 22l7.4-2L21 2H3zm14.3 5.8H8.8l.2 2.3h8.1l-.6 6.8-4.5 1.3-4.5-1.3-.3-3.4h2.2l.2 1.7 2.4.7 2.4-.7.3-2.9H7.1L6.5 5.5h11l-.2 2.3z" />
    </svg>
  ),
  css3: () => (
    <svg className="w-4 h-4 shrink-0 text-primary" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3 2l1.6 18L12 22l7.4-2L21 2H3zm14.1 5.6l-.3 2.3h-7.9l.2 2.2h7.5l-.6 6.7-4 1.1-4-1.1-.3-3.1h2.2l.2 1.5 1.9.5 1.9-.5.3-2.8H7.2l-.6-6.8h10.5z" />
    </svg>
  ),
  react: () => (
    <svg className="w-4 h-4 shrink-0 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
    </svg>
  ),
  router: () => (
    <svg className="w-4 h-4 shrink-0 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="6" r="2.5" />
      <circle cx="18" cy="18" r="2.5" />
      <path d="M8.3 10.8l7.4-3.6" />
      <path d="M8.3 13.2l7.4 3.6" />
    </svg>
  ),
  node: () => (
    <svg className="w-4 h-4 shrink-0 text-primary" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2L3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2zm0 2.3l6.5 3.7v7.5L12 19.3l-6.5-3.8V8L12 4.3z" />
    </svg>
  ),
  express: () => (
    <svg className="w-4 h-4 shrink-0 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="6" rx="1.5" />
      <rect x="3" y="14" width="18" height="6" rx="1.5" />
      <circle cx="7" cy="7" r="1" fill="currentColor" stroke="none" />
      <circle cx="7" cy="17" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  angular: () => (
    <svg className="w-4 h-4 shrink-0 text-primary" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2L3 5.2l1.4 12L12 22l7.6-4.8L21 5.2 12 2zm0 3.1l4.7 10.6h-1.8l-.9-2.3h-4l-.9 2.3H7.3L12 5.1zm-1.2 6.6h2.4L12 8.7l-1.2 3z" />
    </svg>
  ),
  tailwind: () => (
    <svg className="w-4 h-4 shrink-0 text-primary" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.85 14.5 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.5 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.85 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.5 12 7 12z" />
    </svg>
  ),
  vite: () => (
    <svg className="w-4 h-4 shrink-0 text-primary" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.2 2L4.5 13.4h6.1L9.8 22l9.7-12h-6.2L13.2 2z" />
    </svg>
  ),
  mongodb: () => (
    <svg className="w-4 h-4 shrink-0 text-primary" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.2c-.3.5-5.5 6.4-5.5 11.4 0 3.7 2.5 6.4 5 7.4v1.8h1V21c2.5-1 5-3.7 5-7.4 0-5-5.2-10.9-5.5-11.4zm0 16.5c-.3-.2-.5-.4-.5-.8V9.5c0-.3.2-.5.5-.5s.5.2.5.5v8.4c0 .4-.2.6-.5.8z" />
    </svg>
  ),
  mongoose: () => (
    <svg className="w-4 h-4 shrink-0 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
      <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
    </svg>
  ),
  mysql: () => (
    <svg className="w-4 h-4 shrink-0 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 10h18" />
      <path d="M9 10v10" />
    </svg>
  ),
  cloudinary: () => (
    <svg className="w-4 h-4 shrink-0 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17.5 19H7a4 4 0 01-.5-7.97A5.5 5.5 0 0117 9.5a3.5 3.5 0 01.5 9.5z" />
    </svg>
  ),
  aiven: () => (
    <svg className="w-4 h-4 shrink-0 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2L4 7v10l8 5 8-5V7l-8-5z" />
      <path d="M12 22V12" />
      <path d="M20 7l-8 5-8-5" />
    </svg>
  ),
  oop: () => (
    <svg className="w-4 h-4 shrink-0 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="8.5" y="14" width="7" height="7" rx="1" />
      <path d="M6.5 10v2h11v-2" />
      <path d="M12 12v2" />
    </svg>
  ),
  api: () => (
    <svg className="w-4 h-4 shrink-0 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 7l-5 5 5 5" />
      <path d="M16 7l5 5-5 5" />
      <path d="M14 4l-4 16" />
    </svg>
  ),
  jwt: () => (
    <svg className="w-4 h-4 shrink-0 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="7.5" cy="15.5" r="4.5" />
      <path d="M10.7 12.3L19 4" />
      <path d="M16 7l3 3" />
    </svg>
  ),
  bcrypt: () => (
    <svg className="w-4 h-4 shrink-0 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0110 0v4" />
    </svg>
  ),
  git: () => (
    <svg className="w-4 h-4 shrink-0 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="12" r="3" />
      <path d="M8.6 7.5l6.8 3" />
      <path d="M8.6 16.5l6.8-3" />
    </svg>
  ),
  github: () => <GitHubIcon className="w-4 h-4 shrink-0 text-primary" />,
  excel: () => (
    <svg className="w-4 h-4 shrink-0 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18" />
      <path d="M9 9v12" />
    </svg>
  ),
};

export function SkillIcon({ icon }) {
  const Renderer = SKILL_ICON_RENDERERS[icon];
  return Renderer ? <Renderer /> : null;
}

export function SkillWatermark({ type }) {
  const baseClass = 'absolute -bottom-3 -right-3 w-28 h-28 md:w-32 md:h-32 opacity-10 pointer-events-none';
  if (type === 'code') {
    return (
      <svg className={`${baseClass} text-primary`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
        <path d="M8 7l-5 5 5 5" />
        <path d="M16 7l5 5-5 5" />
        <path d="M14 4l-4 16" />
      </svg>
    );
  }
  if (type === 'react') {
    return (
      <svg className={`${baseClass} text-primary`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
        <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
      </svg>
    );
  }
  if (type === 'database') {
    return (
      <svg className={`${baseClass} text-status-open-text`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
        <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
      </svg>
    );
  }
  return (
    <svg className={`${baseClass} text-primary`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
    </svg>
  );
}
