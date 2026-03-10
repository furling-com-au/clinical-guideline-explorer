import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import '@testing-library/jest-dom';
import { TableOfContents } from '../TableOfContents';
import { TOCItem } from '@/lib/types';

// Mock IntersectionObserver
const mockIntersectionObserver = jest.fn();
mockIntersectionObserver.mockReturnValue({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
});
window.IntersectionObserver = mockIntersectionObserver;

// Mock window.scrollTo
const mockScrollTo = jest.fn();
Object.defineProperty(window, 'scrollTo', {
  value: mockScrollTo,
  writable: true
});

// Mock getElementById
const mockGetElementById = jest.fn();
document.getElementById = mockGetElementById;

// Mock history.replaceState
const mockReplaceState = jest.fn();
Object.defineProperty(window, 'history', {
  value: { replaceState: mockReplaceState },
  writable: true
});

describe('TableOfContents', () => {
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

  beforeEach(() => {
    jest.clearAllMocks();
    mockGetElementById.mockReturnValue(document.createElement('div'));
  });

  describe('Desktop Version', () => {
    it('renders table of contents with all items', () => {
      render(<TableOfContents items={mockTOCItems} />);

      expect(screen.getByText('Contents')).toBeInTheDocument();
      expect(screen.getByText('Introduction')).toBeInTheDocument();
      expect(screen.getByText('Assessment')).toBeInTheDocument();
      expect(screen.getByText('Red Flags')).toBeInTheDocument();
      expect(screen.getByText('Risk Factors')).toBeInTheDocument();
      expect(screen.getByText('Management')).toBeInTheDocument();
    });

    it('renders Contents heading with correct styling', () => {
      render(<TableOfContents items={mockTOCItems} />);

      const heading = screen.getByText('Contents');
      expect(heading).toHaveClass('uppercase', 'tracking-wider', 'text-xs', 'font-semibold', 'text-surface-500');
    });

    it('handles smooth scrolling when item is clicked', () => {
      render(<TableOfContents items={mockTOCItems} />);

      const introductionButton = screen.getByText('Introduction');
      fireEvent.click(introductionButton);

      // We're now using window.scrollTo instead of element.scrollIntoView
      expect(mockReplaceState).toHaveBeenCalledWith(null, '', '#introduction');
    });

    it('sets up intersection observer for active section highlighting', () => {
      render(<TableOfContents items={mockTOCItems} />);

      expect(mockIntersectionObserver).toHaveBeenCalledWith(
        expect.any(Function),
        {
          rootMargin: '-20% 0% -35% 0%',
          threshold: 0
        }
      );
    });

    it('applies correct styling for nested items', () => {
      render(<TableOfContents items={mockTOCItems} />);

      const redFlagsButton = screen.getByText('Red Flags');
      expect(redFlagsButton).toHaveClass('text-xs');
    });
  });

  describe('Mobile Version', () => {
    it('renders collapsible mobile version', () => {
      render(<TableOfContents items={mockTOCItems} mobile />);

      expect(screen.getByText('Table of Contents')).toBeInTheDocument();

      // Check that the content is hidden by checking the parent container
      const tocContent = screen.getByText('Introduction').closest('.toc-content');
      expect(tocContent).toHaveClass('hidden');
    });

    it('toggles visibility when header is clicked', () => {
      render(<TableOfContents items={mockTOCItems} mobile />);

      const toggleButton = screen.getByRole('button', { name: /table of contents/i });

      // Initially collapsed
      let tocContent = screen.getByText('Introduction').closest('.toc-content');
      expect(tocContent).toHaveClass('hidden');

      // Click to expand
      fireEvent.click(toggleButton);
      tocContent = screen.getByText('Introduction').closest('.toc-content');
      expect(tocContent).not.toHaveClass('hidden');

      // Click to collapse
      fireEvent.click(toggleButton);
      tocContent = screen.getByText('Introduction').closest('.toc-content');
      expect(tocContent).toHaveClass('hidden');
    });

    it('collapses after item selection on mobile', () => {
      render(<TableOfContents items={mockTOCItems} mobile />);

      const toggleButton = screen.getByRole('button', { name: /table of contents/i });
      fireEvent.click(toggleButton); // Expand

      const introductionButton = screen.getByText('Introduction');
      fireEvent.click(introductionButton);

      const tocContent = screen.getByText('Introduction').closest('.toc-content');
      expect(tocContent).toHaveClass('hidden');
    });

    it('shows correct aria-expanded state', () => {
      render(<TableOfContents items={mockTOCItems} mobile />);

      const toggleButton = screen.getByRole('button', { name: /table of contents/i });

      expect(toggleButton).toHaveAttribute('aria-expanded', 'false');

      fireEvent.click(toggleButton);
      expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
    });
  });

  describe('Active Section Highlighting', () => {
    it('highlights active section', async () => {
      render(<TableOfContents items={mockTOCItems} />);

      // Simulate intersection observer callback
      const observerCallback = mockIntersectionObserver.mock.calls[0][0];

      await act(async () => {
        observerCallback([
          { target: { id: 'assessment' }, isIntersecting: true }
        ]);
      });

      const assessmentButton = screen.getByText('Assessment');
      expect(assessmentButton).toHaveClass('text-primary-700', 'bg-primary-50', 'font-medium');
    });
  });

  describe('Accessibility', () => {
    it('provides proper focus management', () => {
      render(<TableOfContents items={mockTOCItems} />);

      const introductionButton = screen.getByText('Introduction');
      expect(introductionButton).toHaveClass('focus:outline-none', 'focus:ring-2', 'focus:ring-primary-500');
    });

    it('uses semantic navigation structure', () => {
      render(<TableOfContents items={mockTOCItems} />);

      const nav = screen.getByRole('navigation');
      expect(nav).toBeInTheDocument();

      const lists = screen.getAllByRole('list');
      expect(lists.length).toBeGreaterThan(0);
    });
  });

  describe('Edge Cases', () => {
    it('renders nothing when no items provided', () => {
      const { container } = render(<TableOfContents items={[]} />);
      expect(container.firstChild).toBeNull();
    });

    it('handles missing DOM elements gracefully', () => {
      mockGetElementById.mockReturnValue(null);

      render(<TableOfContents items={mockTOCItems} />);

      const introductionButton = screen.getByText('Introduction');
      fireEvent.click(introductionButton);

      // Should not throw error
      expect(mockScrollTo).not.toHaveBeenCalled();
    });

    it('handles deeply nested items', () => {
      const deeplyNestedItems: TOCItem[] = [
        {
          id: 'level1',
          title: 'Level 1',
          level: 1,
          children: [
            {
              id: 'level2',
              title: 'Level 2',
              level: 2,
              children: [
                {
                  id: 'level3',
                  title: 'Level 3',
                  level: 3,
                }
              ]
            }
          ]
        }
      ];

      render(<TableOfContents items={deeplyNestedItems} />);

      expect(screen.getByText('Level 1')).toBeInTheDocument();
      expect(screen.getByText('Level 2')).toBeInTheDocument();
      expect(screen.getByText('Level 3')).toBeInTheDocument();

      const level3Button = screen.getByText('Level 3');
      expect(level3Button).toHaveClass('text-xs', 'text-surface-400');
    });
  });

  describe('Custom Styling', () => {
    it('applies custom className', () => {
      const { container } = render(
        <TableOfContents items={mockTOCItems} className="custom-toc" />
      );

      expect(container.firstChild).toHaveClass('custom-toc');
    });
  });
});
