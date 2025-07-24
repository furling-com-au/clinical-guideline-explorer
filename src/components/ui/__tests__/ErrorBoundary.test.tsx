import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ErrorBoundary, withErrorBoundary } from '../ErrorBoundary';

// Mock console.error to avoid test output pollution
const originalConsoleError = console.error;
beforeEach(() => {
  console.error = jest.fn();
});

afterEach(() => {
  console.error = originalConsoleError;
});

// Component that throws an error
const BuggyComponent = ({ shouldThrow = true }: { shouldThrow?: boolean }) => {
  if (shouldThrow) {
    throw new Error('Test error');
  }
  return <div>Working Component</div>;
};

describe('ErrorBoundary', () => {
  test('renders children when no error occurs', () => {
    render(
      <ErrorBoundary>
        <div>Test Content</div>
      </ErrorBoundary>
    );
    
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  test('renders fallback UI when an error occurs', () => {
    // Suppress React's error boundary warning in test
    jest.spyOn(console, 'error').mockImplementation(() => {});
    
    render(
      <ErrorBoundary>
        <BuggyComponent />
      </ErrorBoundary>
    );
    
    expect(screen.getByText(/Component Error/)).toBeInTheDocument();
    expect(screen.getByText(/Test error/)).toBeInTheDocument();
  });

  test('renders custom fallback when provided', () => {
    // Suppress React's error boundary warning in test
    jest.spyOn(console, 'error').mockImplementation(() => {});
    
    render(
      <ErrorBoundary fallback={<div>Custom Fallback</div>}>
        <BuggyComponent />
      </ErrorBoundary>
    );
    
    expect(screen.getByText('Custom Fallback')).toBeInTheDocument();
  });

  test('renders function fallback when provided', () => {
    // Suppress React's error boundary warning in test
    jest.spyOn(console, 'error').mockImplementation(() => {});
    
    render(
      <ErrorBoundary 
        fallback={(error, reset) => (
          <div>
            <p>Custom Error: {error.message}</p>
            <button onClick={reset}>Reset</button>
          </div>
        )}
      >
        <BuggyComponent />
      </ErrorBoundary>
    );
    
    expect(screen.getByText('Custom Error: Test error')).toBeInTheDocument();
  });

  test('calls onError when an error occurs', () => {
    // Suppress React's error boundary warning in test
    jest.spyOn(console, 'error').mockImplementation(() => {});
    
    const handleError = jest.fn();
    
    render(
      <ErrorBoundary onError={handleError}>
        <BuggyComponent />
      </ErrorBoundary>
    );
    
    expect(handleError).toHaveBeenCalled();
  });

  test('renders the default "Try Again" button', () => {
    // Suppress React's error boundary warning in test
    jest.spyOn(console, 'error').mockImplementation(() => {});
    
    render(
      <ErrorBoundary>
        <BuggyComponent />
      </ErrorBoundary>
    );
    
    expect(screen.getByText('Try Again')).toBeInTheDocument();
  });
});

describe('withErrorBoundary HOC', () => {
  test('wraps component with error boundary', () => {
    // Suppress React's error boundary warning in test
    jest.spyOn(console, 'error').mockImplementation(() => {});
    
    const TestComponent = () => <div>Test Content</div>;
    const WrappedComponent = withErrorBoundary(TestComponent);
    
    render(<WrappedComponent />);
    
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  test('shows error UI when wrapped component throws', () => {
    // Suppress React's error boundary warning in test
    jest.spyOn(console, 'error').mockImplementation(() => {});
    
    const WrappedBuggyComponent = withErrorBoundary(BuggyComponent);
    
    render(<WrappedBuggyComponent />);
    
    expect(screen.getByText(/Component Error/)).toBeInTheDocument();
  });

  test('uses component name in error message', () => {
    // Suppress React's error boundary warning in test
    jest.spyOn(console, 'error').mockImplementation(() => {});
    
    const NamedComponent = () => {
      throw new Error('Named component error');
    };
    NamedComponent.displayName = 'CustomNamedComponent';
    
    const WrappedNamedComponent = withErrorBoundary(NamedComponent);
    
    render(<WrappedNamedComponent />);
    
    expect(screen.getByText(/CustomNamedComponent Error/)).toBeInTheDocument();
  });
});