import React from 'react';
import { render } from '@testing-library/react';
import { axe } from 'jest-axe';
import { Navigation } from '../Navigation';
import { TableOfContents } from '../TableOfContents';
import { TOCItem } from '@/lib/types';

// Increase timeout for all tests in this file
jest.setTimeout(30000);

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

// Mock IntersectionObserver
const mockIntersectionObserver = jest.fn();
mockIntersectionObserver.mockReturnValue({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
});
window.IntersectionObserver = mockIntersectionObserver;

describe('Layout Components Accessibility', () => {
  describe('Navigation Component', () => {
    it('should have no accessibility violations', async () => {
      const { container } = render(
        <Navigation />
      );
      
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });
  });

  describe('TableOfContents Component', () => {
    const mockTOCItems: TOCItem[] = [
      {
        id: 'introduction',
        title: 'Introduction',
        level: 1,
      },
      {
        id: 'assessment',
        title: 'Assessment',
        level: 1,
        children: [
          {
            id: 'red-flags',
            title: 'Red Flags',
            level: 2,
          },
          {
            id: 'risk-factors',
            title: 'Risk Factors',
            level: 2,
          }
        ]
      },
      {
        id: 'management',
        title: 'Management',
        level: 1,
      }
    ];

    it('should have no accessibility violations', async () => {
      const { container } = render(
        <TableOfContents items={mockTOCItems} />
      );
      
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    it('should have no accessibility violations in mobile mode', async () => {
      const { container } = render(
        <TableOfContents items={mockTOCItems} mobile />
      );
      
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });
  });
});