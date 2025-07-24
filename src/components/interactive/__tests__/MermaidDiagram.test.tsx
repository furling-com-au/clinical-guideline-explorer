import React from 'react';
import { render, screen } from '@testing-library/react';
import { MermaidDiagram } from '../MermaidDiagram';

describe('MermaidDiagram', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders without throwing an error', () => {
    expect(() => {
      render(<MermaidDiagram chart="graph TD; A-->B" />);
    }).not.toThrow();
  });

  it('renders diagram content when chart is provided', () => {
    render(<MermaidDiagram chart="graph TD; A-->B" />);
    
    // Should render the mermaid pre element with the chart content
    expect(screen.getByText('graph TD; A-->B')).toBeInTheDocument();
    expect(screen.getByText('Swipe horizontally to view full diagram')).toBeInTheDocument();
  });

  it('applies custom className when provided', () => {
    const customClass = 'custom-test-class';
    const { container } = render(<MermaidDiagram chart="graph TD; A-->B" className={customClass} />);
    
    expect(container.querySelector('.custom-test-class')).toBeTruthy();
  });

  it('renders empty state for empty charts', () => {
    render(<MermaidDiagram chart="" />);
    
    expect(screen.getByText('No diagram content provided')).toBeInTheDocument();
  });

  it('accepts custom id prop without error', () => {
    const customId = 'test-diagram-id';
    expect(() => {
      render(<MermaidDiagram chart="graph TD; A-->B" id={customId} />);
    }).not.toThrow();
  });

  it('renders chart content in pre element', () => {
    const chartContent = 'graph TD; A-->B';
    render(<MermaidDiagram chart={chartContent} />);
    
    // Should find the chart content in the pre element
    expect(screen.getByText(chartContent)).toBeInTheDocument();
    
    // Should have the mermaid class
    const preElement = screen.getByText(chartContent);
    expect(preElement).toHaveClass('mermaid');
  });
});