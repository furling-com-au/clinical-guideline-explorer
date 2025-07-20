import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { Calculator, CalculatorField, CalculatorResult } from '../Calculator';

describe('Calculator Component', () => {
  const mockCalculateFunction = jest.fn();
  
  const sampleFields: CalculatorField[] = [
    {
      name: 'age',
      label: 'Age (months)',
      type: 'number',
      min: 0,
      max: 240,
      required: true
    },
    {
      name: 'temperature',
      label: 'Temperature (°C)',
      type: 'number',
      min: 35,
      max: 45,
      required: true
    },
    {
      name: 'severity',
      label: 'Severity Level',
      type: 'select',
      options: [
        { value: 1, label: 'Mild' },
        { value: 2, label: 'Moderate' },
        { value: 3, label: 'Severe' }
      ],
      required: false
    }
  ];

  const sampleResult: CalculatorResult = {
    value: 85,
    interpretation: 'High risk',
    category: 'Urgent',
    recommendations: ['Immediate medical attention', 'Monitor closely']
  };

  beforeEach(() => {
    mockCalculateFunction.mockClear();
    mockCalculateFunction.mockReturnValue(sampleResult);
  });

  it('renders calculator with title and fields', () => {
    render(
      <Calculator
        title="Risk Assessment Calculator"
        fields={sampleFields}
        onCalculate={mockCalculateFunction}
      />
    );

    expect(screen.getByText('Risk Assessment Calculator')).toBeInTheDocument();
    expect(screen.getByLabelText(/Age \(months\)/)).toBeInTheDocument();
    expect(screen.getByLabelText(/Temperature \(°C\)/)).toBeInTheDocument();
    expect(screen.getByLabelText(/Severity Level/)).toBeInTheDocument();
  });

  it('shows required field indicators', () => {
    render(
      <Calculator
        title="Test Calculator"
        fields={sampleFields}
        onCalculate={mockCalculateFunction}
      />
    );

    // Required fields should have asterisk
    expect(screen.getByText('Age (months)')).toBeInTheDocument();
    expect(screen.getAllByText('*')).toHaveLength(2); // Two required fields
    
    // Non-required field should not have asterisk
    const severityLabel = screen.getByText('Severity Level');
    expect(severityLabel.parentElement).not.toHaveTextContent('*');
  });

  it('handles number input changes', async () => {
    const user = userEvent.setup();
    
    render(
      <Calculator
        title="Test Calculator"
        fields={sampleFields}
        onCalculate={mockCalculateFunction}
      />
    );

    const ageInput = screen.getByLabelText(/Age \(months\)/);
    await user.type(ageInput, '24');

    expect(ageInput).toHaveValue(24);
  });

  it('handles select input changes', async () => {
    const user = userEvent.setup();
    
    render(
      <Calculator
        title="Test Calculator"
        fields={sampleFields}
        onCalculate={mockCalculateFunction}
      />
    );

    const severitySelect = screen.getByLabelText(/Severity Level/);
    await user.selectOptions(severitySelect, '2');

    expect(severitySelect).toHaveValue('2');
  });

  it('validates required fields', () => {
    render(
      <Calculator
        title="Test Calculator"
        fields={sampleFields}
        onCalculate={mockCalculateFunction}
      />
    );

    const calculateButton = screen.getByText('Calculate');
    // Button should be disabled when required fields are empty
    expect(calculateButton).toBeDisabled();
  });

  it('validates field ranges', async () => {
    const user = userEvent.setup();
    
    render(
      <Calculator
        title="Test Calculator"
        fields={sampleFields}
        onCalculate={mockCalculateFunction}
      />
    );

    const ageInput = screen.getByLabelText(/Age \(months\)/);
    const temperatureInput = screen.getByLabelText(/Temperature \(°C\)/);

    // Test minimum validation - fill with invalid values
    await user.type(ageInput, '-5');
    await user.type(temperatureInput, '30');

    const calculateButton = screen.getByText('Calculate');
    await user.click(calculateButton);

    await waitFor(() => {
      expect(screen.getByText('Age (months) must be at least 0')).toBeInTheDocument();
      expect(screen.getByText('Temperature (°C) must be at least 35')).toBeInTheDocument();
    });
  });

  it('validates maximum ranges', async () => {
    const user = userEvent.setup();
    
    render(
      <Calculator
        title="Test Calculator"
        fields={sampleFields}
        onCalculate={mockCalculateFunction}
      />
    );

    const ageInput = screen.getByLabelText(/Age \(months\)/);
    const temperatureInput = screen.getByLabelText(/Temperature \(°C\)/);

    // Test maximum validation
    await user.type(ageInput, '300');
    await user.type(temperatureInput, '50');

    const calculateButton = screen.getByText('Calculate');
    await user.click(calculateButton);

    await waitFor(() => {
      expect(screen.getByText('Age (months) must be at most 240')).toBeInTheDocument();
      expect(screen.getByText('Temperature (°C) must be at most 45')).toBeInTheDocument();
    });
  });

  it('performs calculation with valid inputs', async () => {
    const user = userEvent.setup();
    
    render(
      <Calculator
        title="Test Calculator"
        fields={sampleFields}
        onCalculate={mockCalculateFunction}
      />
    );

    const ageInput = screen.getByLabelText(/Age \(months\)/);
    const temperatureInput = screen.getByLabelText(/Temperature \(°C\)/);
    const severitySelect = screen.getByLabelText(/Severity Level/);

    await user.type(ageInput, '24');
    await user.type(temperatureInput, '39.5');
    await user.selectOptions(severitySelect, '2');

    const calculateButton = screen.getByText('Calculate');
    await user.click(calculateButton);

    expect(mockCalculateFunction).toHaveBeenCalledWith({
      age: 24,
      temperature: 39.5,
      severity: 2
    });
  });

  it('displays calculation results', async () => {
    const user = userEvent.setup();
    
    render(
      <Calculator
        title="Test Calculator"
        fields={sampleFields}
        onCalculate={mockCalculateFunction}
      />
    );

    const ageInput = screen.getByLabelText(/Age \(months\)/);
    const temperatureInput = screen.getByLabelText(/Temperature \(°C\)/);

    await user.type(ageInput, '24');
    await user.type(temperatureInput, '39.5');

    const calculateButton = screen.getByText('Calculate');
    await user.click(calculateButton);

    await waitFor(() => {
      expect(screen.getByText('Result')).toBeInTheDocument();
      expect(screen.getByText((content, element) => {
        return element?.textContent === 'Score: 85';
      })).toBeInTheDocument();
      expect(screen.getByText('Urgent')).toBeInTheDocument();
      expect(screen.getByText('High risk')).toBeInTheDocument();
      expect(screen.getByText('Immediate medical attention')).toBeInTheDocument();
      expect(screen.getByText('Monitor closely')).toBeInTheDocument();
    });
  });

  it('handles calculation errors gracefully', async () => {
    const user = userEvent.setup();
    mockCalculateFunction.mockImplementation(() => {
      throw new Error('Calculation failed');
    });
    
    render(
      <Calculator
        title="Test Calculator"
        fields={sampleFields}
        onCalculate={mockCalculateFunction}
      />
    );

    const ageInput = screen.getByLabelText(/Age \(months\)/);
    const temperatureInput = screen.getByLabelText(/Temperature \(°C\)/);

    await user.type(ageInput, '24');
    await user.type(temperatureInput, '39.5');

    const calculateButton = screen.getByText('Calculate');
    await user.click(calculateButton);

    expect(screen.getByText('Error performing calculation')).toBeInTheDocument();
    expect(screen.queryByText('Result')).not.toBeInTheDocument();
  });

  it('disables calculate button when required fields are empty', () => {
    render(
      <Calculator
        title="Test Calculator"
        fields={sampleFields}
        onCalculate={mockCalculateFunction}
      />
    );

    const calculateButton = screen.getByText('Calculate');
    expect(calculateButton).toBeDisabled();
  });

  it('enables calculate button when required fields are filled', async () => {
    const user = userEvent.setup();
    
    render(
      <Calculator
        title="Test Calculator"
        fields={sampleFields}
        onCalculate={mockCalculateFunction}
      />
    );

    const ageInput = screen.getByLabelText(/Age \(months\)/);
    const temperatureInput = screen.getByLabelText(/Temperature \(°C\)/);

    await user.type(ageInput, '24');
    await user.type(temperatureInput, '39.5');

    const calculateButton = screen.getByText('Calculate');
    expect(calculateButton).toBeEnabled();
  });

  it('enables calculate button when required fields are filled', async () => {
    const user = userEvent.setup();
    
    render(
      <Calculator
        title="Test Calculator"
        fields={sampleFields}
        onCalculate={mockCalculateFunction}
      />
    );

    const calculateButton = screen.getByText('Calculate');
    expect(calculateButton).toBeDisabled();

    // Fill required fields
    const ageInput = screen.getByLabelText(/Age \(months\)/);
    const temperatureInput = screen.getByLabelText(/Temperature \(°C\)/);

    await user.type(ageInput, '24');
    await user.type(temperatureInput, '39.5');

    expect(calculateButton).toBeEnabled();
  });

  it('handles empty string inputs correctly', async () => {
    const user = userEvent.setup();
    
    render(
      <Calculator
        title="Test Calculator"
        fields={sampleFields}
        onCalculate={mockCalculateFunction}
      />
    );

    const ageInput = screen.getByLabelText(/Age \(months\)/);
    
    // Type and then clear
    await user.type(ageInput, '24');
    await user.clear(ageInput);

    expect(ageInput).toHaveValue(null);
  });

  it('applies custom className', () => {
    const { container } = render(
      <Calculator
        title="Test Calculator"
        fields={sampleFields}
        onCalculate={mockCalculateFunction}
        className="custom-class"
      />
    );

    expect(container.firstChild).toHaveClass('custom-class');
  });

  it('works with calculators that have no required fields', async () => {
    const user = userEvent.setup();
    const optionalFields: CalculatorField[] = [
      {
        name: 'optional1',
        label: 'Optional Field 1',
        type: 'number',
        required: false
      },
      {
        name: 'optional2',
        label: 'Optional Field 2',
        type: 'number',
        required: false
      }
    ];
    
    render(
      <Calculator
        title="Test Calculator"
        fields={optionalFields}
        onCalculate={mockCalculateFunction}
      />
    );

    const calculateButton = screen.getByText('Calculate');
    expect(calculateButton).toBeDisabled(); // Should be disabled when no values entered

    const input1 = screen.getByLabelText(/Optional Field 1/);
    await user.type(input1, '10');

    expect(calculateButton).toBeEnabled(); // Should be enabled when at least one value entered
  });
});