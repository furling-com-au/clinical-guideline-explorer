import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { DecisionTree, DecisionNode } from '../DecisionTree';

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

  it('renders initial question and options', () => {
    render(
      <DecisionTree
        nodes={sampleNodes}
        startNode="start"
        onComplete={mockOnComplete}
      />
    );

    expect(screen.getByText('Is the patient conscious?')).toBeInTheDocument();
    expect(screen.getByText('Yes, patient is conscious')).toBeInTheDocument();
    expect(screen.getByText('No, patient is unconscious')).toBeInTheDocument();
  });

  it('shows step counter', () => {
    render(
      <DecisionTree
        nodes={sampleNodes}
        startNode="start"
        onComplete={mockOnComplete}
      />
    );

    expect(screen.getByText('Step 1')).toBeInTheDocument();
  });

  it('navigates to next node when option is selected', async () => {
    const user = userEvent.setup();
    
    render(
      <DecisionTree
        nodes={sampleNodes}
        startNode="start"
        onComplete={mockOnComplete}
      />
    );

    // Click "Yes, patient is conscious"
    await user.click(screen.getByText('Yes, patient is conscious'));

    // Should navigate to breathing question
    expect(screen.getByText('Is the patient breathing normally?')).toBeInTheDocument();
    expect(screen.getByText('Yes, breathing is normal')).toBeInTheDocument();
    expect(screen.getByText('No, breathing is abnormal or absent')).toBeInTheDocument();
    
    // Step counter should update
    expect(screen.getByText('Step 2')).toBeInTheDocument();
  });

  it('shows pathway breadcrumb after making selections', async () => {
    const user = userEvent.setup();
    
    render(
      <DecisionTree
        nodes={sampleNodes}
        startNode="start"
        onComplete={mockOnComplete}
      />
    );

    // Make first selection
    await user.click(screen.getByText('Yes, patient is conscious'));

    // Should show pathway
    expect(screen.getByText('Decision Pathway:')).toBeInTheDocument();
    expect(screen.getByText('Is the patient conscious?')).toBeInTheDocument();
    expect(screen.getByText('Yes, patient is conscious')).toBeInTheDocument();
  });

  it('completes decision tree with direct result', async () => {
    const user = userEvent.setup();
    
    render(
      <DecisionTree
        nodes={sampleNodes}
        startNode="start"
        onComplete={mockOnComplete}
      />
    );

    // Click option that leads directly to result
    await user.click(screen.getByText('No, patient is unconscious'));

    // Should show completion screen
    expect(screen.getByText('Decision Complete')).toBeInTheDocument();
    expect(screen.getByText('Immediate emergency response required - Call code blue')).toBeInTheDocument();
    
    // Should call onComplete callback
    expect(mockOnComplete).toHaveBeenCalledWith(
      ['Is the patient conscious? → No, patient is unconscious'],
      'Immediate emergency response required - Call code blue'
    );
  });

  it('completes full decision pathway', async () => {
    const user = userEvent.setup();
    
    render(
      <DecisionTree
        nodes={sampleNodes}
        startNode="start"
        onComplete={mockOnComplete}
      />
    );

    // Navigate through full pathway
    await user.click(screen.getByText('Yes, patient is conscious'));
    await user.click(screen.getByText('Yes, breathing is normal'));
    await user.click(screen.getByText('Yes, circulation is adequate'));

    // Should show completion screen
    expect(screen.getByText('Decision Complete')).toBeInTheDocument();
    expect(screen.getByText('Continue monitoring - Patient appears stable')).toBeInTheDocument();
    
    // Should call onComplete with full pathway
    expect(mockOnComplete).toHaveBeenCalledWith([
      'Is the patient conscious? → Yes, patient is conscious',
      'Is the patient breathing normally? → Yes, breathing is normal',
      'Does the patient have adequate circulation? → Yes, circulation is adequate'
    ], 'Continue monitoring - Patient appears stable');
  });

  it('allows going back to previous step', async () => {
    const user = userEvent.setup();
    
    render(
      <DecisionTree
        nodes={sampleNodes}
        startNode="start"
        onComplete={mockOnComplete}
      />
    );

    // Make first selection
    await user.click(screen.getByText('Yes, patient is conscious'));
    expect(screen.getByText('Is the patient breathing normally?')).toBeInTheDocument();

    // Go back
    await user.click(screen.getByText('← Go Back'));
    
    // Should be back at first question
    expect(screen.getByText('Is the patient conscious?')).toBeInTheDocument();
    expect(screen.getByText('Step 1')).toBeInTheDocument();
    
    // Pathway should be cleared
    expect(screen.queryByText('Decision Pathway:')).not.toBeInTheDocument();
  });

  it('allows restarting from any point', async () => {
    const user = userEvent.setup();
    
    render(
      <DecisionTree
        nodes={sampleNodes}
        startNode="start"
        onComplete={mockOnComplete}
      />
    );

    // Navigate to second question
    await user.click(screen.getByText('Yes, patient is conscious'));
    expect(screen.getByText('Is the patient breathing normally?')).toBeInTheDocument();

    // Restart
    await user.click(screen.getByText('Restart'));
    
    // Should be back at beginning
    expect(screen.getByText('Is the patient conscious?')).toBeInTheDocument();
    expect(screen.getByText('Step 1')).toBeInTheDocument();
    expect(screen.queryByText('Decision Pathway:')).not.toBeInTheDocument();
  });

  it('allows restarting from completion screen', async () => {
    const user = userEvent.setup();
    
    render(
      <DecisionTree
        nodes={sampleNodes}
        startNode="start"
        onComplete={mockOnComplete}
      />
    );

    // Complete decision tree
    await user.click(screen.getByText('No, patient is unconscious'));
    expect(screen.getByText('Decision Complete')).toBeInTheDocument();

    // Restart from completion screen
    await user.click(screen.getByText('Start Over'));
    
    // Should be back at beginning
    expect(screen.getByText('Is the patient conscious?')).toBeInTheDocument();
    expect(screen.queryByText('Decision Complete')).not.toBeInTheDocument();
  });

  it('allows going back from completion screen', async () => {
    const user = userEvent.setup();
    
    render(
      <DecisionTree
        nodes={sampleNodes}
        startNode="start"
        onComplete={mockOnComplete}
      />
    );

    // Navigate through pathway and complete
    await user.click(screen.getByText('Yes, patient is conscious'));
    await user.click(screen.getByText('Yes, breathing is normal'));
    await user.click(screen.getByText('Yes, circulation is adequate'));
    
    expect(screen.getByText('Decision Complete')).toBeInTheDocument();

    // Go back from completion screen
    await user.click(screen.getByText('Go Back'));
    
    // Should be back at last question
    expect(screen.getByText('Does the patient have adequate circulation?')).toBeInTheDocument();
    expect(screen.queryByText('Decision Complete')).not.toBeInTheDocument();
  });

  it('shows preview of result for options that lead to results', () => {
    render(
      <DecisionTree
        nodes={sampleNodes}
        startNode="start"
        onComplete={mockOnComplete}
      />
    );

    // Should show result preview for direct result option
    expect(screen.getByText('→ Immediate emergency response required - Call code blue')).toBeInTheDocument();
  });

  it('handles invalid start node gracefully', () => {
    render(
      <DecisionTree
        nodes={sampleNodes}
        startNode="invalid-node"
        onComplete={mockOnComplete}
      />
    );

    expect(screen.getByText('Error: Invalid decision tree configuration')).toBeInTheDocument();
    expect(screen.getByText('Starting node "invalid-node" not found')).toBeInTheDocument();
  });

  it('works without onComplete callback', async () => {
    const user = userEvent.setup();
    
    render(
      <DecisionTree
        nodes={sampleNodes}
        startNode="start"
      />
    );

    // Should not throw error when completing without callback
    await user.click(screen.getByText('No, patient is unconscious'));
    expect(screen.getByText('Decision Complete')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    const { container } = render(
      <DecisionTree
        nodes={sampleNodes}
        startNode="start"
        onComplete={mockOnComplete}
        className="custom-class"
      />
    );

    expect(container.firstChild).toHaveClass('custom-class');
  });

  it('handles complex pathway with multiple branches', async () => {
    const user = userEvent.setup();
    
    render(
      <DecisionTree
        nodes={sampleNodes}
        startNode="start"
        onComplete={mockOnComplete}
      />
    );

    // Take different path
    await user.click(screen.getByText('Yes, patient is conscious'));
    await user.click(screen.getByText('No, breathing is abnormal or absent'));

    // Should complete with different result
    expect(screen.getByText('Decision Complete')).toBeInTheDocument();
    expect(screen.getByText('Provide immediate respiratory support')).toBeInTheDocument();
    
    expect(mockOnComplete).toHaveBeenCalledWith([
      'Is the patient conscious? → Yes, patient is conscious',
      'Is the patient breathing normally? → No, breathing is abnormal or absent'
    ], 'Provide immediate respiratory support');
  });

  it('maintains pathway history correctly during navigation', async () => {
    const user = userEvent.setup();
    
    render(
      <DecisionTree
        nodes={sampleNodes}
        startNode="start"
        onComplete={mockOnComplete}
      />
    );

    // Navigate forward
    await user.click(screen.getByText('Yes, patient is conscious'));
    await user.click(screen.getByText('Yes, breathing is normal'));

    // Check pathway shows both steps
    const pathwayElements = screen.getAllByText(/Is the patient/);
    expect(pathwayElements.length).toBeGreaterThan(1); // Should show both questions in pathway

    // Go back once
    await user.click(screen.getByText('← Go Back'));
    
    // Should show only first step in pathway
    expect(screen.getByText('Is the patient breathing normally?')).toBeInTheDocument();
    expect(screen.getByText('Decision Pathway:')).toBeInTheDocument();
  });

  it('handles nodes with direct results', () => {
    const nodesWithDirectResult: DecisionNode[] = [
      {
        id: 'start',
        question: 'Emergency assessment',
        result: 'Direct result from node',
        options: []
      }
    ];

    render(
      <DecisionTree
        nodes={nodesWithDirectResult}
        startNode="start"
        onComplete={mockOnComplete}
      />
    );

    // Should immediately show completion
    expect(screen.getByText('Decision Complete')).toBeInTheDocument();
    expect(screen.getByText('Direct result from node')).toBeInTheDocument();
  });
});