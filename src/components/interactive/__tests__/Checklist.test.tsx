import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { Checklist, ChecklistItem } from '../Checklist';

// Mock timer
jest.useFakeTimers();

describe('Checklist Component', () => {
  const mockOnUpdate = jest.fn();
  
  const sampleItems: ChecklistItem[] = [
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
    },
    {
      id: 'item3',
      label: 'Check circulation',
      description: 'Assess pulse, capillary refill, and perfusion',
      critical: true
    },
    {
      id: 'item4',
      label: 'Document findings',
      description: 'Record all observations and interventions',
      critical: false
    }
  ];

  beforeEach(() => {
    mockOnUpdate.mockClear();
  });

  afterEach(() => {
    jest.clearAllTimers();
  });

  it('renders checklist with title and items', async () => {
    render(
      <Checklist
        title="Emergency Assessment Checklist"
        items={sampleItems}
        onUpdate={mockOnUpdate}
      />
    );

    // Fast-forward through loading state
    await waitFor(() => {
      jest.advanceTimersByTime(300);
    });
    
    await waitFor(() => {
      expect(screen.getByText('Emergency Assessment Checklist')).toBeInTheDocument();
      expect(screen.getByText('Check vital signs')).toBeInTheDocument();
      expect(screen.getByText('Assess airway patency')).toBeInTheDocument();
      expect(screen.getByText('Check circulation')).toBeInTheDocument();
      expect(screen.getByText('Document findings')).toBeInTheDocument();
    });
  });

  it('displays item descriptions', async () => {
    render(
      <Checklist
        title="Test Checklist"
        items={sampleItems}
        onUpdate={mockOnUpdate}
      />
    );

    // Fast-forward through loading state
    await waitFor(() => {
      jest.advanceTimersByTime(300);
    });
    
    await waitFor(() => {
      expect(screen.getByText('Monitor temperature, heart rate, and blood pressure')).toBeInTheDocument();
      expect(screen.getByText('Ensure clear airway and adequate breathing')).toBeInTheDocument();
      expect(screen.getByText('Assess pulse, capillary refill, and perfusion')).toBeInTheDocument();
      expect(screen.getByText('Record all observations and interventions')).toBeInTheDocument();
    });
  });

  it('shows critical item indicators', async () => {
    render(
      <Checklist
        title="Test Checklist"
        items={sampleItems}
        onUpdate={mockOnUpdate}
      />
    );

    // Fast-forward through loading state
    await waitFor(() => {
      jest.advanceTimersByTime(300);
    });
    
    await waitFor(() => {
      // Should show critical items legend
      expect(screen.getByText('Critical items')).toBeInTheDocument();
      
      // Should show critical badges
      const criticalBadges = screen.getAllByText('Critical');
      expect(criticalBadges).toHaveLength(2); // Two critical items
    });
  });

  it('applies custom className', async () => {
    const { container } = render(
      <Checklist
        title="Test Checklist"
        items={sampleItems}
        onUpdate={mockOnUpdate}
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