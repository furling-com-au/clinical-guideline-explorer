import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Calculator } from '../Calculator';

// Mock the loading state timer
jest.useFakeTimers();

describe('Calculator Component', () => {
  it('renders calculator skeleton initially', () => {
    render(
      <Calculator
        title="Risk Assessment Calculator"
        fields={[]}
        onCalculate={() => ({ value: 0 })}
      />
    );

    // Initially shows loading skeleton
    expect(screen.getByTestId('calculator-skeleton')).toBeInTheDocument();
  });
});