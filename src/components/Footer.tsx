import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { NovaLogo } from './NovaLogo';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

const FOOTER_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Our Work' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'contact', label: 'Contact' },
];

const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com' },
  { label: 'Instagram', href: 'https://www.instagram.com' },
  { label: 'X', href: 'https://x.com' },
  { label: 'Behance', href: 'https://www.behance.net' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-gradient-to-br from-[#172554] via-[#1B2559] to-[#2B1760] text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              aria-label="Nova Digital — Return to top"
              className="inline-flex items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <NovaLogo variant="dark" />
            </a>

            <p className="mt-3.5 font-display text-sm font-medium text-[#C4B5FD]">
              Turning Ideas Into Digital Growth.
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-300">
              A modern digital marketing agency concept focused on search visibility, editorial
              content, performance media, and cohesive brand strategy.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-wide text-slate-300">Navigation</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="inline-flex min-h-[36px] items-center text-slate-200 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Column */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-wide text-slate-300">Social Channels</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit Nova Digital on ${social.label} (opens in a new tab)`}
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-slate-200 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded-sm"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#C4B5FD]" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/15 pt-6 text-xs text-slate-300 sm:flex-row sm:items-center">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
            <p>© {new Date().getFullYear()} Nova Digital. All rights reserved.</p>
            <span className="hidden sm:inline text-white/30" aria-hidden="true">
              ·
            </span>
            <p>Portfolio showcase · Demo projects and illustrative INR pricing.</p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex min-h-[36px] items-center gap-1.5 self-start font-medium text-[#C4B5FD] transition-colors hover:text-white sm:self-auto cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded-sm"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
