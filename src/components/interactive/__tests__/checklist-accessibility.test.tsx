import React from 'react';
import { render } from '@testing-library/react';
import { axe } from 'jest-axe';
import { Checklist } from '../Checklist';

// Increase timeout for all tests in this file
jest.setTimeout(30000);

describe('Checklist Component Accessibility', () => {
  const sampleItems = [
    {
      id: 'item1',
      label: 'Check vital signs',
      description: 'Monitor temperature, heart rate, and blood pressure',
      critical: false
    },
    {
      id: 'item2',
      label: 'Assess airway patency',
      description: 'Ensure clear airway and adequate breathing',
      critical: true
    }
  ];

  it('should have no accessibility violations', async () => {
    const { container } = render(
      <Checklist
        title="Emergency Assessment Checklist"
        items={sampleItems}
        onUpdate={jest.fn()}
      />
    );
    
    // Wait for loading to complete
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});