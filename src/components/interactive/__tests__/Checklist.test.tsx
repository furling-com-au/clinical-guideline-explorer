import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { Checklist, ChecklistItem } from '../Checklist';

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

  it('renders checklist with title and items', () => {
    render(
      <Checklist
        title="Emergency Assessment Checklist"
        items={sampleItems}
        onUpdate={mockOnUpdate}
      />
    );

    expect(screen.getByText('Emergency Assessment Checklist')).toBeInTheDocument();
    expect(screen.getByText('Check vital signs')).toBeInTheDocument();
    expect(screen.getByText('Assess airway patency')).toBeInTheDocument();
    expect(screen.getByText('Check circulation')).toBeInTheDocument();
    expect(screen.getByText('Document findings')).toBeInTheDocument();
  });

  it('displays item descriptions', () => {
    render(
      <Checklist
        title="Test Checklist"
        items={sampleItems}
        onUpdate={mockOnUpdate}
      />
    );

    expect(screen.getByText('Monitor temperature, heart rate, and blood pressure')).toBeInTheDocument();
    expect(screen.getByText('Ensure clear airway and adequate breathing')).toBeInTheDocument();
    expect(screen.getByText('Assess pulse, capillary refill, and perfusion')).toBeInTheDocument();
    expect(screen.getByText('Record all observations and interventions')).toBeInTheDocument();
  });

  it('shows critical item indicators', () => {
    render(
      <Checklist
        title="Test Checklist"
        items={sampleItems}
        onUpdate={mockOnUpdate}
      />
    );

    // Should show critical items legend
    expect(screen.getByText('Critical items')).toBeInTheDocument();
    
    // Should show critical badges
    const criticalBadges = screen.getAllByText('Critical');
    expect(criticalBadges).toHaveLength(2); // Two critical items
  });

  it('handles item checking and unchecking', async () => {
    const user = userEvent.setup();
    
    render(
      <Checklist
        title="Test Checklist"
        items={sampleItems}
        onUpdate={mockOnUpdate}
      />
    );

    const firstCheckbox = screen.getByLabelText(/Check vital signs/);
    
    // Initially unchecked
    expect(firstCheckbox).not.toBeChecked();

    // Check the item
    await user.click(firstCheckbox);
    expect(firstCheckbox).toBeChecked();
    expect(mockOnUpdate).toHaveBeenCalledWith(['item1']);

    // Uncheck the item
    await user.click(firstCheckbox);
    expect(firstCheckbox).not.toBeChecked();
    expect(mockOnUpdate).toHaveBeenCalledWith([]);
  });

  it('handles multiple item selections', async () => {
    const user = userEvent.setup();
    
    render(
      <Checklist
        title="Test Checklist"
        items={sampleItems}
        onUpdate={mockOnUpdate}
      />
    );

    const firstCheckbox = screen.getByLabelText(/Check vital signs/);
    const secondCheckbox = screen.getByLabelText(/Assess airway patency/);

    // Check first item
    await user.click(firstCheckbox);
    expect(mockOnUpdate).toHaveBeenCalledWith(['item1']);

    // Check second item
    await user.click(secondCheckbox);
    expect(mockOnUpdate).toHaveBeenCalledWith(['item1', 'item2']);

    // Both should be checked
    expect(firstCheckbox).toBeChecked();
    expect(secondCheckbox).toBeChecked();
  });

  it('displays progress counter', async () => {
    const user = userEvent.setup();
    
    render(
      <Checklist
        title="Test Checklist"
        items={sampleItems}
        onUpdate={mockOnUpdate}
      />
    );

    // Initially 0 of 4 checked
    expect(screen.getByText('0 of 4 items checked')).toBeInTheDocument();

    // Check one item
    const firstCheckbox = screen.getByLabelText(/Check vital signs/);
    await user.click(firstCheckbox);

    expect(screen.getByText('1 of 4 items checked')).toBeInTheDocument();

    // Check another item
    const secondCheckbox = screen.getByLabelText(/Assess airway patency/);
    await user.click(secondCheckbox);

    expect(screen.getByText('2 of 4 items checked')).toBeInTheDocument();
  });

  it('shows critical items warning when critical items are checked', async () => {
    const user = userEvent.setup();
    
    render(
      <Checklist
        title="Test Checklist"
        items={sampleItems}
        onUpdate={mockOnUpdate}
      />
    );

    // Check a critical item
    const criticalCheckbox = screen.getByLabelText(/Assess airway patency/);
    await user.click(criticalCheckbox);

    expect(screen.getByText('1 critical item checked')).toBeInTheDocument();
    expect(screen.getByText('⚠️ Critical items require attention')).toBeInTheDocument();

    // Check another critical item
    const anotherCriticalCheckbox = screen.getByLabelText(/Check circulation/);
    await user.click(anotherCriticalCheckbox);

    expect(screen.getByText('2 critical items checked')).toBeInTheDocument();
  });

  it('shows completion message when all items are checked', async () => {
    const user = userEvent.setup();
    
    render(
      <Checklist
        title="Test Checklist"
        items={sampleItems}
        onUpdate={mockOnUpdate}
      />
    );

    // Check all items
    for (const item of sampleItems) {
      const checkbox = screen.getByLabelText(new RegExp(item.label));
      await user.click(checkbox);
    }

    expect(screen.getByText('✓ All items completed')).toBeInTheDocument();
    expect(screen.getByText('4 of 4 items checked')).toBeInTheDocument();
  });

  it('applies different styling for critical items', async () => {
    const user = userEvent.setup();
    
    render(
      <Checklist
        title="Test Checklist"
        items={sampleItems}
        onUpdate={mockOnUpdate}
      />
    );

    // Check a critical item
    const criticalCheckbox = screen.getByLabelText(/Assess airway patency/);
    await user.click(criticalCheckbox);

    // The parent container should have red styling for critical items
    const criticalContainer = criticalCheckbox.closest('.bg-red-50');
    expect(criticalContainer).toBeInTheDocument();

    // Check a non-critical item
    const normalCheckbox = screen.getByLabelText(/Check vital signs/);
    await user.click(normalCheckbox);

    // The parent container should have blue styling for normal items
    const normalContainer = normalCheckbox.closest('.bg-blue-50');
    expect(normalContainer).toBeInTheDocument();
  });

  it('works without onUpdate callback', async () => {
    const user = userEvent.setup();
    
    render(
      <Checklist
        title="Test Checklist"
        items={sampleItems}
      />
    );

    const firstCheckbox = screen.getByLabelText(/Check vital signs/);
    
    // Should not throw error when clicking without callback
    await user.click(firstCheckbox);
    expect(firstCheckbox).toBeChecked();
  });

  it('handles empty items list', () => {
    render(
      <Checklist
        title="Empty Checklist"
        items={[]}
        onUpdate={mockOnUpdate}
      />
    );

    expect(screen.getByText('Empty Checklist')).toBeInTheDocument();
    expect(screen.queryByText('Critical items')).not.toBeInTheDocument();
    expect(screen.queryByText('0 of 0 items checked')).not.toBeInTheDocument();
  });

  it('handles items without descriptions', () => {
    const itemsWithoutDescriptions: ChecklistItem[] = [
      { id: 'simple1', label: 'Simple item 1', critical: false },
      { id: 'simple2', label: 'Simple item 2', critical: true }
    ];

    render(
      <Checklist
        title="Simple Checklist"
        items={itemsWithoutDescriptions}
        onUpdate={mockOnUpdate}
      />
    );

    expect(screen.getByText('Simple item 1')).toBeInTheDocument();
    expect(screen.getByText('Simple item 2')).toBeInTheDocument();
    expect(screen.getByText('Critical')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    const { container } = render(
      <Checklist
        title="Test Checklist"
        items={sampleItems}
        onUpdate={mockOnUpdate}
        className="custom-class"
      />
    );

    expect(container.firstChild).toHaveClass('custom-class');
  });

  it('maintains checkbox state independently', async () => {
    const user = userEvent.setup();
    
    render(
      <Checklist
        title="Test Checklist"
        items={sampleItems}
        onUpdate={mockOnUpdate}
      />
    );

    const firstCheckbox = screen.getByLabelText(/Check vital signs/);
    const secondCheckbox = screen.getByLabelText(/Assess airway patency/);

    // Check first item
    await user.click(firstCheckbox);
    expect(firstCheckbox).toBeChecked();
    expect(secondCheckbox).not.toBeChecked();

    // Uncheck first item
    await user.click(firstCheckbox);
    expect(firstCheckbox).not.toBeChecked();
    expect(secondCheckbox).not.toBeChecked();

    // Check second item
    await user.click(secondCheckbox);
    expect(firstCheckbox).not.toBeChecked();
    expect(secondCheckbox).toBeChecked();
  });

  it('calls onUpdate with correct item IDs in order', async () => {
    const user = userEvent.setup();
    
    render(
      <Checklist
        title="Test Checklist"
        items={sampleItems}
        onUpdate={mockOnUpdate}
      />
    );

    // Check items in different order
    await user.click(screen.getByLabelText(/Document findings/)); // item4
    expect(mockOnUpdate).toHaveBeenLastCalledWith(['item4']);

    await user.click(screen.getByLabelText(/Check vital signs/)); // item1
    expect(mockOnUpdate).toHaveBeenLastCalledWith(['item4', 'item1']);

    await user.click(screen.getByLabelText(/Assess airway patency/)); // item2
    expect(mockOnUpdate).toHaveBeenLastCalledWith(['item4', 'item1', 'item2']);
  });
});