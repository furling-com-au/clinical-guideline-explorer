'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';

function PulseIcon({ className = '' }: { className?: string }): React.ReactElement {
  return (
    <svg
      viewBox="0 0 28 20"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M1 10h5l3-8 4 16 3-10 2 5h9"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Navigation(): React.ReactElement {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  const toggleMenu = (): void => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = (): void => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const isActive = (path: string): boolean => pathname === path;

  return (
    <>
      {/* Accent bar */}
      <div className="accent-bar" />

      <nav
        className={`sticky top-0 z-50 transition-all duration-200 border-b ${
          isScrolled
            ? 'bg-white/90 backdrop-blur-md shadow-card-hover border-surface-200'
            : 'bg-white border-surface-200'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link
                href="/"
                className="flex items-center gap-2 group"
                aria-label="Clinical Guidelines Home"
              >
                <PulseIcon className="w-7 h-5 text-primary-500 group-hover:text-primary-600 transition-colors" />
                <span className="hidden xs:inline text-[1.15rem] font-bold tracking-heading text-surface-900 group-hover:text-primary-700 transition-colors">
                  Clinical Guidelines
                </span>
                <span className="xs:hidden text-[1.15rem] font-bold tracking-heading text-surface-900">
                  CG
                </span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline gap-1">
                <Link
                  href="/"
                  className={`min-h-touch flex items-center px-3 py-2 text-sm font-medium transition-colors relative ${
                    isActive('/')
                      ? 'text-primary-700'
                      : 'text-surface-600 hover:text-primary-600'
                  }`}
                  aria-current={isActive('/') ? 'page' : undefined}
                >
                  Home
                  {isActive('/') && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-primary-500 rounded-full" />
                  )}
                </Link>
                <Link
                  href="/guidelines"
                  className={`min-h-touch flex items-center px-3 py-2 text-sm font-medium transition-colors relative ${
                    isActive('/guidelines')
                      ? 'text-primary-700'
                      : 'text-surface-600 hover:text-primary-600'
                  }`}
                  aria-current={isActive('/guidelines') ? 'page' : undefined}
                >
                  Guidelines
                  {isActive('/guidelines') && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-primary-500 rounded-full" />
                  )}
                </Link>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={toggleMenu}
                className="min-h-touch min-w-touch inline-flex items-center justify-center p-2 rounded-md text-surface-600 hover:text-primary-600 hover:bg-surface-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
                aria-expanded={isMenuOpen}
                aria-label="Toggle navigation menu"
              >
                <span className="sr-only">
                  {isMenuOpen ? 'Close main menu' : 'Open main menu'}
                </span>
                {isMenuOpen ? (
                  <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                ) : (
                  <Bars3Icon className="h-6 w-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <div
          className={`fixed inset-0 z-40 bg-white transform transition-transform ease-in-out duration-300 ${
            isMenuOpen ? 'translate-x-0' : 'translate-x-full'
          } md:hidden`}
        >
          <div className="flex items-center justify-between h-16 px-4 border-b border-surface-200">
            <div className="flex items-center gap-2">
              <PulseIcon className="w-7 h-5 text-primary-500" />
              <span className="text-lg font-bold text-surface-900">
                Clinical Guidelines
              </span>
            </div>
            <button
              onClick={toggleMenu}
              className="min-h-touch min-w-touch inline-flex items-center justify-center p-2 rounded-md text-surface-600 hover:text-primary-600 hover:bg-surface-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
              aria-label="Close menu"
            >
              <XMarkIcon className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          <div className="px-4 pt-6 pb-8 space-y-1 overflow-y-auto h-[calc(100%-4rem)]">
            <Link
              href="/"
              className={`flex items-center w-full min-h-touch px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                isActive('/')
                  ? 'bg-primary-50 text-primary-700 border-l-4 border-primary-500'
                  : 'text-surface-700 hover:text-primary-600 hover:bg-surface-100'
              }`}
              onClick={() => setIsMenuOpen(false)}
              aria-current={isActive('/') ? 'page' : undefined}
            >
              Home
            </Link>
            <Link
              href="/guidelines"
              className={`flex items-center w-full min-h-touch px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                isActive('/guidelines')
                  ? 'bg-primary-50 text-primary-700 border-l-4 border-primary-500'
                  : 'text-surface-700 hover:text-primary-600 hover:bg-surface-100'
              }`}
              onClick={() => setIsMenuOpen(false)}
              aria-current={isActive('/guidelines') ? 'page' : undefined}
            >
              Guidelines
            </Link>
          </div>
        </div>

        {/* Overlay */}
        {isMenuOpen && (
          <div
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-30 md:hidden"
            aria-hidden="true"
            onClick={() => setIsMenuOpen(false)}
          />
        )}
      </nav>
    </>
  );
}
