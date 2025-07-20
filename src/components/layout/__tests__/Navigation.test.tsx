import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Navigation from '../Navigation';

// Mock Next.js Link component
jest.mock('next/link', () => {
  return function MockLink({ children, href, className, onClick }: { 
    children: React.ReactNode; 
    href: string; 
    className?: string;
    onClick?: () => void;
  }) {
    return <a href={href} className={className} onClick={onClick}>{children}</a>;
  };
});

describe('Navigation', () => {
  it('renders brand logo and navigation links', () => {
    render(<Navigation />);
    
    expect(screen.getByText('Clinical Guidelines')).toBeInTheDocument();
    expect(screen.getAllByText('Home')).toHaveLength(2); // Desktop and mobile
    expect(screen.getAllByText('Guidelines')).toHaveLength(2); // Desktop and mobile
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
    
    const mobileButton = screen.getByRole('button');
    const mobileButtonContainer = mobileButton.parentElement;
    expect(mobileButtonContainer).toHaveClass('md:hidden');
    expect(mobileButton).toHaveAttribute('aria-expanded', 'false');
  });

  it('toggles mobile menu when hamburger button is clicked', () => {
    render(<Navigation />);
    
    const mobileButton = screen.getByRole('button');
    // Get the mobile menu by finding the div that contains the mobile navigation links
    const mobileMenu = screen.getByRole('navigation').lastElementChild;
    
    // Initially closed
    expect(mobileMenu).toHaveClass('hidden', 'md:hidden');
    
    // Click to open
    fireEvent.click(mobileButton);
    expect(mobileMenu).toHaveClass('block', 'md:hidden');
    
    // Click to close
    fireEvent.click(mobileButton);
    expect(mobileMenu).toHaveClass('hidden', 'md:hidden');
  });

  it('shows correct icons based on menu state', () => {
    render(<Navigation />);
    
    const mobileButton = screen.getByRole('button');
    
    // Initially shows hamburger icon
    const hamburgerIcon = mobileButton.querySelector('svg:first-of-type');
    const closeIcon = mobileButton.querySelector('svg:last-of-type');
    
    expect(hamburgerIcon).toHaveClass('block');
    expect(closeIcon).toHaveClass('hidden');
    
    // Click to open menu
    fireEvent.click(mobileButton);
    
    expect(hamburgerIcon).toHaveClass('hidden');
    expect(closeIcon).toHaveClass('block');
  });

  it('closes mobile menu when navigation link is clicked', () => {
    render(<Navigation />);
    
    const mobileButton = screen.getByRole('button');
    
    // Open mobile menu
    fireEvent.click(mobileButton);
    
    const mobileMenu = screen.getByRole('navigation').lastElementChild;
    expect(mobileMenu).toHaveClass('block', 'md:hidden');
    
    // Click on mobile navigation link
    const mobileHomeLink = screen.getAllByText('Home')[1]; // Second one is mobile
    fireEvent.click(mobileHomeLink);
    
    expect(mobileMenu).toHaveClass('hidden', 'md:hidden');
  });

  it('has proper link hrefs', () => {
    render(<Navigation />);
    
    const brandLink = screen.getByText('Clinical Guidelines');
    const homeLinks = screen.getAllByText('Home');
    const guidelineLinks = screen.getAllByText('Guidelines');
    
    expect(brandLink).toHaveAttribute('href', '/');
    homeLinks.forEach(link => {
      expect(link).toHaveAttribute('href', '/');
    });
    guidelineLinks.forEach(link => {
      expect(link).toHaveAttribute('href', '/guidelines');
    });
  });

  it('has mobile-friendly touch targets', () => {
    render(<Navigation />);
    
    const mobileButton = screen.getByRole('button');
    expect(mobileButton).toHaveClass('p-2'); // Adequate padding for touch
    
    const mobileLinks = screen.getAllByText('Home');
    const mobileHomeLink = mobileLinks[1]; // Mobile version
    expect(mobileHomeLink).toHaveClass('px-3', 'py-2'); // Mobile-friendly padding
  });

  it('has proper accessibility attributes', () => {
    render(<Navigation />);
    
    const mobileButton = screen.getByRole('button');
    expect(mobileButton).toHaveAttribute('aria-expanded');
    
    const srText = screen.getByText('Open main menu');
    expect(srText).toHaveClass('sr-only');
  });

  it('has hover and focus states', () => {
    render(<Navigation />);
    
    const brandLink = screen.getByText('Clinical Guidelines');
    expect(brandLink).toHaveClass('hover:text-blue-700');
    
    const homeLink = screen.getAllByText('Home')[0]; // Desktop version
    expect(homeLink).toHaveClass('hover:text-blue-600', 'transition-colors');
    
    const mobileButton = screen.getByRole('button');
    expect(mobileButton).toHaveClass('focus:ring-2', 'focus:ring-blue-500');
  });

  it('has responsive design classes', () => {
    render(<Navigation />);
    
    const nav = screen.getByRole('navigation');
    expect(nav).toHaveClass('bg-white', 'shadow-sm', 'border-b');
    
    const container = nav.querySelector('.max-w-7xl');
    expect(container).toHaveClass('mx-auto', 'px-4', 'sm:px-6', 'lg:px-8');
  });
});