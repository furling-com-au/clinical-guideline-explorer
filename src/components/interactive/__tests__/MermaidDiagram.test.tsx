import React from 'react';
import { render } from '@testing-library/react';
import mermaid from 'mermaid';
import { MermaidDiagram } from '../MermaidDiagram';

// Mock mermaid
jest.mock('mermaid', () => ({
  initialize: jest.fn(),
  render: jest.fn().mockResolvedValue({
    svg: '<svg><g><text>Test Diagram</text></g></svg>',
  }),
}));
const mockMermaid = mermaid as jest.Mocked<typeof mermaid>;

describe('MermaidDiagram', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders without throwing an error', () => {
    expect(() => {
      render(<MermaidDiagram chart="graph TD; A-->B" />);
    }).not.toThrow();
  });

  it('initializes mermaid when component mounts', () => {
    render(<MermaidDiagram chart="graph TD; A-->B" />);
    
    expect(mockMermaid.initialize).toHaveBeenCalled();
  });

  it('applies custom className when provided', () => {
    const customClass = 'custom-test-class';
    const { container } = render(<MermaidDiagram chart="graph TD; A-->B" className={customClass} />);
    
    expect(container.querySelector('.custom-test-class')).toBeTruthy();
  });

  it('does not call render for empty charts', () => {
    render(<MermaidDiagram chart="" />);
    
    // Should not attempt to render empty charts
    expect(mockMermaid.render).not.toHaveBeenCalled();
  });

  it('accepts custom id prop', () => {
    const customId = 'test-diagram-id';
    render(<MermaidDiagram chart="graph TD; A-->B" id={customId} />);
    
    // Component should accept the id prop without error
    expect(mockMermaid.initialize).toHaveBeenCalled();
  });
});