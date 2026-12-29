'use client';

interface TechIconProps {
  name: string;
  className?: string;
}

export function TechIcon({ name, className = 'w-5 h-5' }: TechIconProps) {
  const key = name.toLowerCase();

  if (key.includes('react')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="10" ry="4" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
      </svg>
    );
  }
  if (key.includes('next')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9.5" />
        <path d="M9 15.5V8.5l7.5 9.5" />
        <path d="M15 8.5v4" />
      </svg>
    );
  }
  if (key.includes('typescript')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" stroke="currentColor" strokeWidth="1.6" />
        <text x="12" y="16" textAnchor="middle" fill="currentColor" fontSize="9.5" fontWeight="700" fontFamily="monospace">
          TS
        </text>
      </svg>
    );
  }
  if (key.includes('javascript')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" stroke="currentColor" strokeWidth="1.6" />
        <text x="12" y="16" textAnchor="middle" fill="currentColor" fontSize="9.5" fontWeight="700" fontFamily="monospace">
          JS
        </text>
      </svg>
    );
  }
  if (key.includes('vite')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
        <path d="M13 2L4 14h6l-1 8 11-12h-6l-1-8z" />
      </svg>
    );
  }
  if (key.includes('tailwind')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3.9 1 2 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C15.7 7.2 14.6 6 12 6zm-5 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3.9 1 2 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3-.9-1-2-2.2-4.6-2.2z" />
      </svg>
    );
  }
  if (key.includes('html')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 3l1.6 15.5L12 21l6.4-2.5L20 3H4z" />
        <path d="M8.5 8h7l-.4 3.5H9.2l.3 3.2 2.5.8 2.5-.8.2-1.7" />
      </svg>
    );
  }
  if (key.includes('css')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 3l1.6 15.5L12 21l6.4-2.5L20 3H4z" />
        <path d="M8 8h8l-.6 7L12 16.5 8.6 15" />
      </svg>
    );
  }
  if (key.includes('framer') || key.includes('motion')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
        <path d="M6 3h12v6h-6L6 3z" />
        <path d="M6 9h6l6 6H6V9z" />
        <path d="M6 15h6v6l-6-6z" />
      </svg>
    );
  }
  if (key.includes('node')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
        <path d="M12 2.5l8.5 4.9v9.2L12 21.5l-8.5-4.9V7.4L12 2.5z" />
        <path d="M9.5 14.5v-5l5 5v-5" strokeLinecap="round" />
      </svg>
    );
  }
  if (key.includes('express')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
        <path d="M3 16l5-8m0 8L3 8" />
        <path d="M12 12h9M12 7h7M12 17h5" />
      </svg>
    );
  }
  if (key.includes('python')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3c-3.5 0-4 1.5-4 3.5V9h8V7.5c0-2-1-4.5-4-4.5z" />
        <path d="M8 9H5.5C4 9 3 10.2 3 12s1 3 2.5 3H8" />
        <path d="M12 21c3.5 0 4-1.5 4-3.5V15H8v1.5c0 2 1 4.5 4 4.5z" />
        <path d="M16 15h2.5c1.5 0 2.5-1.2 2.5-3s-1-3-2.5-3H16" />
        <circle cx="10" cy="6" r="0.8" fill="currentColor" stroke="none" />
        <circle cx="14" cy="18" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (key.includes('django')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" stroke="currentColor" strokeWidth="1.6" />
        <text x="12" y="16" textAnchor="middle" fill="currentColor" fontSize="9.5" fontWeight="700" fontFamily="monospace">
          dj
        </text>
      </svg>
    );
  }
  if (key.includes('postgres')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5.5" rx="7.5" ry="3" />
        <path d="M4.5 5.5v6.5c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V5.5" />
        <path d="M4.5 12v6.5c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V12" />
      </svg>
    );
  }
  if (key.includes('prisma')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
        <path d="M12.5 2.5L4.5 17.5l6.8 4 8.2-3.5L12.5 2.5z" />
        <path d="M12.5 2.5L11.3 21.5" />
      </svg>
    );
  }
  if (key.includes('mongo')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2.5c3.5 3.5 5.5 7 5.5 10.5 0 3.7-2.4 6.5-5.5 8-3.1-1.5-5.5-4.3-5.5-8 0-3.5 2-7 5.5-10.5z" />
        <path d="M12 8v13.5" />
      </svg>
    );
  }
  if (key.includes('sqlite')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="4" y="4" width="16" height="16" rx="3" />
        <path d="M4 9.5h16M4 14.5h16M9.5 4v16" />
      </svg>
    );
  }
  if (key.includes('telegram')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M21.9 4.6c.3-1.2-.8-2.2-1.9-1.7L2.8 9.6c-1.2.5-1.1 2.2.1 2.6l4.4 1.4 1.7 5.3c.3 1 1.6 1.2 2.3.4l2.4-2.6 4.7 3.5c.9.6 2.1.1 2.3-.9L21.9 4.6zM9.2 13.1l8.6-5.4-6.9 6.6-.4 3.1-1.3-4.3z" />
      </svg>
    );
  }
  if (key.includes('instagram')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (key.includes('github')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        />
      </svg>
    );
  }
  if (key.includes('git')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="6" cy="6" r="2.2" />
        <circle cx="18" cy="6" r="2.2" />
        <circle cx="6" cy="18" r="2.2" />
        <path d="M6 8.2v7.6M18 8.2c0 4-3 5-6 5H8.2" />
      </svg>
    );
  }
  if (key.includes('vercel')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 3.5l9.5 16.5H2.5L12 3.5z" />
      </svg>
    );
  }
  if (key.includes('netlify')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
        <path d="M12 2.5L21.5 12 12 21.5 2.5 12 12 2.5z" />
        <path d="M8 12h8M12 8v8" strokeLinecap="round" />
      </svg>
    );
  }
  if (key.includes('figma')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M9 3h3v6H9a3 3 0 010-6zM12 3h3a3 3 0 010 6h-3V3z" />
        <path d="M9 9h3v6H9a3 3 0 010-6z" />
        <circle cx="15" cy="12" r="3" />
        <path d="M9 15h3v3a3 3 0 11-3-3z" />
      </svg>
    );
  }
  if (key.includes('render')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 12a8 8 0 0114-5.3L14 11H4v1z" />
        <circle cx="12" cy="12" r="8.5" />
      </svg>
    );
  }
  if (key.includes('eslint')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
        <path d="M12 2.5l8 4.6v9.8L12 21.5l-8-4.6V7.1L12 2.5z" />
        <path d="M12 7.5l4.2 2.4v4.2L12 16.5l-4.2-2.4V9.9L12 7.5z" />
      </svg>
    );
  }
  if (key.includes('npm')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
        <rect x="3" y="6" width="18" height="12" rx="1.5" />
        <path d="M8 10v4M12 10v4M16 10v4M12 10h4" strokeLinecap="round" />
      </svg>
    );
  }
  if (key.includes('jwt') || key.includes('auth')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l7 3v5.5c0 4.5-3 8.2-7 9.5-4-1.3-7-5-7-9.5V6l7-3z" />
        <path d="M9.5 12l1.8 1.8 3.7-3.8" />
      </svg>
    );
  }
  if (key.includes('api')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 9l-3 3 3 3M16 9l3 3-3 3M13.5 7l-3 10" />
      </svg>
    );
  }
  if (key.includes('responsive')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4.5" width="14" height="10" rx="1.8" />
        <rect x="15.5" y="10" width="5.5" height="9.5" rx="1.2" fill="#13161e" />
        <path d="M6.5 18.5h6" />
      </svg>
    );
  }
  if (key.includes('system')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
        <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
        <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
        <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
      </svg>
    );
  }
  if (key.includes('accessib')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="5.5" r="2" />
        <path d="M5 10h14M12 10v5m0 0l-3.5 5M12 15l3.5 5" />
      </svg>
    );
  }

  // Fallback terminal/code dot icon
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="M8 10l2.5 2L8 14M12.5 14H16" />
    </svg>
  );
}
