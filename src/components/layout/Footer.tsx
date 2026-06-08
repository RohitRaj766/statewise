import Link from 'next/link';
import { MapPin, GitFork, AtSign, Briefcase, Mail, Phone } from 'lucide-react';
import { APP_NAME, ROUTES } from '@/constants';

const footerLinks = {
  Product: [
    { label: 'Features', href: '#features' },
    { label: 'About', href: '#about' },
    { label: 'Dashboard', href: ROUTES.DASHBOARD },
  ],
  Resources: [
    { label: 'Documentation', href: '#' },
    { label: 'API Reference', href: '#' },
    { label: 'Changelog', href: '#' },
  ],
  Company: [
    { label: 'About Us', href: '#about' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
  ],
};

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com', Icon: GitFork },
  { label: 'Twitter', href: 'https://twitter.com', Icon: AtSign },
  { label: 'LinkedIn', href: 'https://linkedin.com', Icon: Briefcase },
];

export function Footer() {
  return (
    <footer
      className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950"
      role="contentinfo"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Section */}
        <div className="py-12 grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-2">
            <Link
              href={ROUTES.HOME}
              className="flex items-center gap-2 font-bold text-gray-900 dark:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg w-fit"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-violet-600">
                <MapPin className="h-4 w-4 text-white" aria-hidden="true" />
              </div>
              <span className="text-xl tracking-tight">{APP_NAME}</span>
            </Link>

            <p className="mt-3 max-w-xs text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              Comprehensive analytics platform for Indian states and districts data. Built for
              researchers, analysts, and curious minds.
            </p>

            {/* Contact */}
            <div className="mt-4 space-y-2">
              <a
                href="mailto:hello@statewise.in"
                className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors w-fit"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                hello@statewise.in
              </a>
              <a
                href="tel:+911234567890"
                className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors w-fit"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                +91 12345 67890
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-4 flex items-center gap-2">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} (opens in new tab)`}
                  className="rounded-lg p-2 text-gray-500 dark:text-gray-400 transition-colors hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white">{category}</h3>
              <ul className="mt-3 space-y-2" role="list">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors focus:outline-none focus-visible:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 dark:border-gray-800 py-6 flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            © {new Date().getFullYear()} {APP_NAME}. All rights reserved.
          </p>
          <p className="text-xs text-gray-400 dark:text-gray-500">
            Crafted with ♥ by{' '}
            <span className="font-semibold text-gray-600 dark:text-gray-300">Rohit Raj</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
