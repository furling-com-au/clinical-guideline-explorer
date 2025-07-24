import React from 'react';
import { render } from '@testing-library/react';
import { axe } from 'jest-axe';
import { DecisionTree } from '../DecisionTree';

// Increase timeout for all tests in this file
jest.setTimeout(30000);

describe('DecisionTree Component Accessibility', () => {
  const sampleNodes = [
    {
      id: 'start',
      question: 'Is the patient conscious?',
      options: [
        {
          id: 'conscious-yes',
          label: 'Yes, patient is conscious',
          nextNodeId: 'breathing'
        },
        {
          id: 'conscious-no',
          label: 'No, patient is unconscious',
          result: 'Immediate emergency response required - Call code blue'
        }
      ]
    },
    {
      id: 'breathing',
      question: 'Is the patient breathing normally?',
      options: [
        {
          id: 'breathing-yes',
          label: 'Yes, breathing is normal',
          result: 'Continue monitoring'
        },
        {
          id: 'breathing-no',
          label: 'No, breathing is abnormal or absent',
          result: 'Provide immediate respiratory support'
        }
      ]
    }
  ];

  it('should have no accessibility violations', async () => {
    const { container } = render(
      <DecisionTree
        nodes={sampleNodes}
        startNode="start"
        onComplete={jest.fn()}
      />
    );
    
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});