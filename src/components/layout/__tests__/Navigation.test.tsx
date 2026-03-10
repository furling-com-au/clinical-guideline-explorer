import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Navigation } from '../Navigation';

// Mock Next.js Link component
jest.mock('next/link', () => {
  return function MockLink({ children, href, className, onClick, ...rest }: {
    children: React.ReactNode;
    href: string;
    className?: string;
    onClick?: () => void;
    [key: string]: unknown;
  }) {
    return <a href={href} className={className} onClick={onClick} {...rest}>{children}</a>;
  };
});

describe('Navigation', () => {
  it('renders brand logo and navigation links', () => {
    render(<Navigation />);

    // There are two "Clinical Guidelines" spans: one in nav header (hidden xs:inline) and one in mobile menu
    const brandSpans = screen.getAllByText('Clinical Guidelines');
    expect(brandSpans.length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText('Home')).toHaveLength(2); // Desktop and mobile
    expect(screen.getAllByText('Guidelines')).toHaveLength(2); // Desktop and mobile
  });

  it('renders accent bar before navigation', () => {
    const { container } = render(<Navigation />);

    const accentBar = container.querySelector('.accent-bar');
    expect(accentBar).toBeInTheDocument();
  });

  it('renders PulseIcon SVG in brand area', () => {
    render(<Navigation />);

    const nav = screen.getByRole('navigation');
    const pulseSvgs = nav.querySelectorAll('svg[viewBox="0 0 28 20"]');
    expect(pulseSvgs.length).toBeGreaterThanOrEqual(1);
  });

  it('has sticky header functionality', () => {
    render(<Navigation />);

    const nav = screen.getByRole('navigation');
    expect(nav).toHaveClass('sticky', 'top-0', 'z-50');
  });

  it('shows desktop navigation on larger screens', () => {
    render(<Navigation />);

    const desktopNav = screen.getAllByText('Home')[0].closest('div')?.parentElement;
    expect(desktopNav).toHaveClass('hidden', 'md:block');
  });

  it('shows mobile menu button on smaller screens', () => {
    render(<Navigation />);

    const mobileButton = screen.getByLabelText('Toggle navigation menu');
    const mobileButtonContainer = mobileButton.parentElement;
    expect(mobileButtonContainer).toHaveClass('md:hidden');
    expect(mobileButton).toHaveAttribute('aria-expanded', 'false');
  });

  it('toggles mobile menu when hamburger button is clicked', () => {
    render(<Navigation />);

    const mobileButton = screen.getByLabelText('Toggle navigation menu');
    // Get the mobile menu by finding the div that contains the mobile navigation links
    const mobileMenu = screen.getByRole('navigation').querySelector('[class*="transform"]');

    // Initially closed
    expect(mobileMenu).toHaveClass('translate-x-full');

    // Click to open
    fireEvent.click(mobileButton);
    expect(mobileMenu).toHaveClass('translate-x-0');

    // Click to close
    fireEvent.click(mobileButton);
    expect(mobileMenu).toHaveClass('translate-x-full');
  });

  it('shows correct icons based on menu state', () => {
    render(<Navigation />);

    const mobileButton = screen.getByLabelText('Toggle navigation menu');

    // Initially shows hamburger icon (Bars3Icon)
    const hamburgerIcon = mobileButton.querySelector('svg');
    expect(hamburgerIcon).toBeInTheDocument();

    // Click to open menu
    fireEvent.click(mobileButton);

    // Now the close button should be visible
    const closeButton = screen.getByLabelText('Close menu');
    expect(closeButton).toBeInTheDocument();
  });

  it('closes mobile menu when navigation link is clicked', () => {
    render(<Navigation />);

    const mobileButton = screen.getByLabelText('Toggle navigation menu');

    // Open mobile menu
    fireEvent.click(mobileButton);

    const mobileMenu = screen.getByRole('navigation').querySelector('[class*="transform"]');
    expect(mobileMenu).toHaveClass('translate-x-0');

    // Click on mobile navigation link
    const mobileLinks = screen.getAllByText('Home');
    // Find the one in the mobile menu
    const mobileHomeLink = Array.from(mobileLinks).find(link =>
      link.closest('[class*="translate-x"]')
    );
    fireEvent.click(mobileHomeLink);

    expect(mobileMenu).toHaveClass('translate-x-full');
  });

  it('has proper link hrefs', () => {
    render(<Navigation />);

    // Brand link has aria-label "Clinical Guidelines Home"
    const brandLinkElement = screen.getByLabelText('Clinical Guidelines Home');
    const homeLinks = screen.getAllByText('Home');
    const guidelineLinks = screen.getAllByText('Guidelines');

    expect(brandLinkElement).toHaveAttribute('href', '/');
    homeLinks.forEach(link => {
      expect(link.closest('a')).toHaveAttribute('href', '/');
    });
    guidelineLinks.forEach(link => {
      expect(link.closest('a')).toHaveAttribute('href', '/guidelines');
    });
  });

  it('has mobile-friendly touch targets', () => {
    render(<Navigation />);

    const mobileButton = screen.getByLabelText('Toggle navigation menu');
    expect(mobileButton).toHaveClass('min-h-touch', 'min-w-touch'); // Adequate size for touch

    const mobileLinks = screen.getAllByText('Home');
    // Find the desktop version which should have min-h-touch
    const desktopHomeLink = mobileLinks.find(link =>
      !link.closest('[class*="translate-x"]') && link.closest('.hidden.md\\:block')
    );
    expect(desktopHomeLink).toHaveClass('min-h-touch'); // Mobile-friendly size
  });

  it('has proper accessibility attributes', () => {
    render(<Navigation />);

    const mobileButton = screen.getByLabelText('Toggle navigation menu');
    expect(mobileButton).toHaveAttribute('aria-expanded');
    expect(mobileButton).toHaveAttribute('aria-label');

    const srText = screen.getByText('Open main menu');
    expect(srText).toHaveClass('sr-only');
  });

  it('has hover and focus states with primary color scheme', () => {
    render(<Navigation />);

    // Brand link uses group hover
    const brandLinkElement = screen.getByLabelText('Clinical Guidelines Home');
    expect(brandLinkElement).toHaveClass('group');

    const homeLinks = screen.getAllByText('Home');
    // Find the desktop version
    const desktopHomeLink = homeLinks.find(link =>
      !link.closest('[class*="translate-x"]') && link.closest('.hidden.md\\:block')
    );
    expect(desktopHomeLink).toHaveClass('hover:text-primary-600', 'transition-colors');

    const mobileButton = screen.getByLabelText('Toggle navigation menu');
    expect(mobileButton).toHaveClass('focus:ring-2', 'focus:ring-primary-500');
  });

  it('has responsive design classes', () => {
    render(<Navigation />);

    const nav = screen.getByRole('navigation');
    expect(nav).toHaveClass('bg-white', 'border-b');
    expect(nav).toHaveClass('transition-all', 'duration-200');

    const container = nav.querySelector('.max-w-7xl');
    expect(container).toHaveClass('mx-auto', 'px-4', 'sm:px-6', 'lg:px-8');
  });

  it('uses primary and surface color tokens instead of blue and gray', () => {
    render(<Navigation />);

    const mobileButton = screen.getByLabelText('Toggle navigation menu');
    expect(mobileButton).toHaveClass('text-surface-600', 'hover:text-primary-600');
  });
});
