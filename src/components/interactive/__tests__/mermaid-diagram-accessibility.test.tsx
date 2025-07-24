import React from 'react';
import { render } from '@testing-library/react';
import { axe } from 'jest-axe';
import { MermaidDiagram } from '../MermaidDiagram';

// Mock mermaid
jest.mock('mermaid', () => ({
  initialize: jest.fn(),
  render: jest.fn().mockResolvedValue({
    svg: '<svg><g><text>Test Diagram</text></g></svg>',
  }),
}));

// Increase timeout for all tests in this file
jest.setTimeout(30000);

describe('MermaidDiagram Component Accessibility', () => {
  it('should have no accessibility violations', async () => {
    const { container } = render(
      <MermaidDiagram chart="graph TD; A-->B" />
    );
    
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});