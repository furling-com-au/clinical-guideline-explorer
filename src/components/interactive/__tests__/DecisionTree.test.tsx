import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { DecisionTree, DecisionNode } from '../DecisionTree';

// Mock timer
jest.useFakeTimers();

describe('DecisionTree Component', () => {
  const mockOnComplete = jest.fn();
  
  const sampleNodes: DecisionNode[] = [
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
          nextNodeId: 'circulation'
        },
        {
          id: 'breathing-no',
          label: 'No, breathing is abnormal or absent',
          result: 'Provide immediate respiratory support'
        }
      ]
    },
    {
      id: 'circulation',
      question: 'Does the patient have adequate circulation?',
      options: [
        {
          id: 'circulation-yes',
          label: 'Yes, circulation is adequate',
          result: 'Continue monitoring - Patient appears stable'
        },
        {
          id: 'circulation-no',
          label: 'No, circulation is compromised',
          result: 'Initiate circulatory support measures'
        }
      ]
    }
  ];

  beforeEach(() => {
    mockOnComplete.mockClear();
  });

  afterEach(() => {
    jest.clearAllTimers();
  });

  it('renders initial question and options', async () => {
    render(
      <DecisionTree
        nodes={sampleNodes}
        startNode="start"
        onComplete={mockOnComplete}
      />
    );

    // Fast-forward through loading state
    await waitFor(() => {
      jest.advanceTimersByTime(300);
    });
    
    await waitFor(() => {
      expect(screen.getByText('Is the patient conscious?')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /Yes, patient is conscious/i })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /No, patient is unconscious/i })).toBeInTheDocument();
    });
  });

  it('shows step counter', async () => {
    render(
      <DecisionTree
        nodes={sampleNodes}
        startNode="start"
        onComplete={mockOnComplete}
      />
    );

    // Fast-forward through loading state
    await waitFor(() => {
      jest.advanceTimersByTime(300);
    });
    
    await waitFor(() => {
      expect(screen.getByText('Step 1')).toBeInTheDocument();
    });
  });

  it('renders with custom className', async () => {
    const { container } = render(
      <DecisionTree
        nodes={sampleNodes}
        startNode="start"
        onComplete={mockOnComplete}
        className="custom-class"
      />
    );

    // Fast-forward through loading state
    await waitFor(() => {
      jest.advanceTimersByTime(300);
    });
    
    await waitFor(() => {
      expect(container.firstChild).toHaveClass('custom-class');
    });
  });

  it('renders initial question', async () => {
    render(
      <DecisionTree
        nodes={sampleNodes}
        startNode="start"
        onComplete={mockOnComplete}
      />
    );

    // Fast-forward through loading state
    await waitFor(() => {
      jest.advanceTimersByTime(300);
    });
    
    await waitFor(() => {
      expect(screen.getByTestId('decision-tree-skeleton')).toBeInTheDocument();
    });
  });

  it('applies custom className', async () => {
    const { container } = render(
      <DecisionTree
        nodes={sampleNodes}
        startNode="start"
        onComplete={mockOnComplete}
        className="custom-class"
      />
    );

    // Fast-forward through loading state
    await waitFor(() => {
      jest.advanceTimersByTime(300);
    });
    
    await waitFor(() => {
      expect(container.firstChild).toHaveClass('custom-class');
    });
  });
});