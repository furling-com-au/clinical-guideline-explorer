'use client';

import React, { useState, useCallback, useEffect } from 'react';
import { withErrorBoundary } from '@/components/ui/ErrorBoundary';
import { CalculatorSkeleton } from '@/components/ui/Skeleton';

export interface CalculatorField {
  name: string;
  label: string;
  type: 'number' | 'select';
  options?: { value: number; label: string }[];
  min?: number;
  max?: number;
  required?: boolean;
}

export interface CalculatorResult {
  value: number;
  interpretation?: string;
  category?: string;
  recommendations?: string[];
}

export interface CalculatorProps {
  title: string;
  fields: CalculatorField[];
  onCalculate?: (values: Record<string, number>) => CalculatorResult;
  calculationLogic?: string;
  className?: string;
}

interface ValidationError {
  field: string;
  message: string;
}

function CalculatorComponent({
  title,
  fields,
  onCalculate,
  calculationLogic,
  className = ''
}: CalculatorProps): React.ReactElement {
  const [values, setValues] = useState<Record<string, number>>({});
  const [result, setResult] = useState<CalculatorResult | null>(null);
  const [errors, setErrors] = useState<ValidationError[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading state for better UX
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 300);
    
    return () => clearTimeout(timer);
  }, []);

  const validateField = useCallback((
    field: CalculatorField,
    value: number | undefined
  ): string | null => {
    if (field.required && (value === undefined || isNaN(value as number))) {
      return `${field.label} is required`;
    }
    
    if (value !== undefined && !isNaN(value)) {
      if (field.min !== undefined && value < field.min) {
        return `${field.label} must be at least ${field.min}`;
      }
      if (field.max !== undefined && value > field.max) {
        return `${field.label} must be at most ${field.max}`;
      }
    }
    
    return null;
  }, []);

  const handleInputChange = useCallback(
    (fieldName: string, value: number | string): void => {
      const numValue = typeof value === 'string' ? parseFloat(value) : value;
      setValues(prev => ({
        ...prev,
        [fieldName]: numValue
      }));
      const field = fields.find(f => f.name === fieldName);
      if (!field) return;
      
      const error = validateField(field, numValue);
      if (error) {
        setErrors(prev => {
          const filtered = prev.filter(e => e.field !== fieldName);
          return [...filtered, { field: fieldName, message: error }];
        });
      } else {
        setErrors(prev => prev.filter(e => e.field !== fieldName));
      }
    }, [fields, validateField]
  );

  const validateAllFields = useCallback((): ValidationError[] => {
    const newErrors: ValidationError[] = [];
    
    fields.forEach(field => {
      const error = validateField(field, values[field.name]);
      if (error) {
        newErrors.push({ field: field.name, message: error });
      }
    });
    
    return newErrors;
  }, [fields, values, validateField]);

  const handleSelectChange = useCallback((
    fieldName: string,
    value: string
  ): void => {
    const numValue = parseFloat(value);
    if (isNaN(numValue)) return;
    setValues(prev => ({
      ...prev,
      [fieldName]: numValue
    }));

    // Clear errors for this field
    setErrors(prev => prev.filter(error => error.field !== fieldName));
  }, []);

  const calculatePediatricFeverRisk = useCallback((values: Record<string, number>): CalculatorResult => {
    let score = 0;
    
    // Age score
    score += values.age || 0;
    
    // Appearance score
    score += values.appearance || 0;
    
    // Temperature score
    if (values.temperature >= 40) {
      score += 2;
    } else if (values.temperature >= 39) {
      score += 1;
    }
    
    // Duration score
    if (values.duration >= 5) {
      score += 1;
    }
    
    // Comorbidities score
    score += values.comorbidities || 0;
    
    // Determine risk category and recommendations
    let category = "";
    let interpretation = "";
    let recommendations: string[] = [];
    
    if (score >= 7) {
      category = "High Risk";
      interpretation = "High risk of serious bacterial infection";
      recommendations = [
        "Full septic workup recommended",
        "Consider empirical antibiotics",
        "Hospital admission advised",
        "Close monitoring required"
      ];
    } else if (score >= 4) {
      category = "Moderate Risk";
      interpretation = "Moderate risk of serious bacterial infection";
      recommendations = [
        "Targeted investigations based on clinical assessment",
        "Consider observation period",
        "Low threshold for admission",
        "Close follow-up if discharged"
      ];
    } else {
      category = "Low Risk";
      interpretation = "Low risk of serious bacterial infection";
      recommendations = [
        "Clinical assessment may be sufficient",
        "Consider targeted investigations if indicated",
        "Outpatient management appropriate with safety net advice",
        "Follow-up as needed"
      ];
    }
    
    return {
      value: score,
      category,
      interpretation,
      recommendations
    };
  }, []);

  const getCalculationFunction = useCallback((logicType: string | undefined) => {
    if (logicType === 'age-based-risk') {
      return calculatePediatricFeverRisk;
    }
    return onCalculate;
  }, [onCalculate, calculatePediatricFeverRisk]);

  const handleCalculate = useCallback(() => {
    const validationErrors = validateAllFields();
    
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      setResult(null);
      return;
    }

    try {
      const calculationFn = getCalculationFunction(calculationLogic);
      
      if (!calculationFn) {
        throw new Error('No calculation function available');
      }
      
      const calculationResult = calculationFn(values);
      setResult(calculationResult);
      setErrors([]);
    } catch (error) {
      console.error('Calculation error:', error);
      setErrors([{ 
        field: 'calculation', 
        message: error instanceof Error 
          ? `Error: ${error.message}` 
          : 'Error performing calculation' 
      }]);
      setResult(null);
    }
  }, [values, validateAllFields, getCalculationFunction, calculationLogic]);

  const getFieldError = useCallback((
    fieldName: string
  ): string | undefined => {
    return errors.find(error => error.field === fieldName)?.message;
  }, [errors]);

  const hasRequiredFields = fields.some(field => field.required);
  const canCalculate = hasRequiredFields 
    ? fields.filter(field => field.required).every(field => !isNaN(values[field.name]))
    : Object.keys(values).some(key => !isNaN(values[key]));

  if (isLoading) {
    return <CalculatorSkeleton className={className} />;
  }

  return (
    <div className={`bg-primary-50/30 border border-primary-200 border-dashed rounded-lg p-6 shadow-card ${className}`}>
      <h3 className="text-lg font-semibold text-surface-900 mb-4">{title}</h3>
      
      <div className="space-y-4">
        {fields.map((field) => {
          const fieldError = getFieldError(field.name);
          
          return (
            <div key={field.name} className="space-y-1">
              <label 
                htmlFor={field.name}
                className="block text-sm font-medium text-surface-700"
              >
                {field.label}
                {field.required && <span className="text-red-500 ml-1">*</span>}
              </label>
              
              {field.type === 'number' ? (
                <input
                  id={field.name}
                  type="number"
                  min={field.min}
                  max={field.max}
                  value={isNaN(values[field.name]) ? '' : values[field.name]}
                  onChange={(e) => handleInputChange(field.name, e.target.value)}
                  className={`w-full px-4 py-3 min-h-touch border rounded-md shadow-sm text-base focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${
                    fieldError ? 'border-red-300' : 'border-surface-300'
                  }`}
                  placeholder={`Enter ${field.label.toLowerCase()}`}
                />
              ) : (
                <select
                  id={field.name}
                  value={isNaN(values[field.name]) ? '' : values[field.name]}
                  onChange={(e) => handleSelectChange(field.name, e.target.value)}
                  className={`w-full px-4 py-3 min-h-touch border rounded-md shadow-sm text-base focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${
                    fieldError ? 'border-red-300' : 'border-surface-300'
                  }`}
                >
                  <option value="">Select {field.label.toLowerCase()}</option>
                  {field.options?.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              )}
              
              {fieldError && (
                <p className="text-sm text-red-600">{fieldError}</p>
              )}
            </div>
          );
        })}
        
        <button
          onClick={handleCalculate}
          disabled={!canCalculate}
          className="w-full bg-primary-600 text-white py-3 px-4 min-h-touch rounded-md text-base font-medium hover:bg-primary-700 active:bg-primary-800 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:bg-surface-300 disabled:cursor-not-allowed transition-colors"
        >
          Calculate
        </button>
        
        {errors.find(error => error.field === 'calculation') && (
          <div className="bg-red-50 border border-red-200 rounded-md p-3">
            <p className="text-sm text-red-600">
              {errors.find(error => error.field === 'calculation')?.message}
            </p>
          </div>
        )}
        
        {result && (() => {
          const isHigh = result.category?.toLowerCase().includes('high');
          const isMod = result.category?.toLowerCase().includes('moderate');
          const severityBg = isHigh ? 'bg-rose-50' : isMod ? 'bg-amber-50' : 'bg-emerald-50';
          const severityBorder = isHigh ? 'border-rose-200' : isMod ? 'border-amber-200' : 'border-emerald-200';
          const severityTitle = isHigh ? 'text-rose-900' : isMod ? 'text-amber-900' : 'text-emerald-900';
          const severityText = isHigh ? 'text-rose-800' : isMod ? 'text-amber-800' : 'text-emerald-800';
          const severityMuted = isHigh ? 'text-rose-700' : isMod ? 'text-amber-700' : 'text-emerald-700';

          return (
            <div className={`${severityBg} border ${severityBorder} rounded-md p-4 mt-4 animate-scale-in`}>
              <h4 className={`font-semibold ${severityTitle} mb-2`}>Result</h4>
              <p className={`text-lg font-bold ${severityText} mb-2`}>
                Score: {result.value}
              </p>

              {result.category && (
                <p className={`text-sm ${severityMuted} mb-2`}>
                  <span className="font-medium">Category:</span> {result.category}
                </p>
              )}

              {result.interpretation && (
                <p className={`text-sm ${severityMuted} mb-2`}>
                  <span className="font-medium">Interpretation:</span> {result.interpretation}
                </p>
              )}

              {result.recommendations && result.recommendations.length > 0 && (
                <div className="mt-3">
                  <p className={`text-sm font-medium ${severityMuted} mb-1`}>Recommendations:</p>
                  <ul className={`text-sm ${severityMuted} space-y-1`}>
                    {result.recommendations.map((rec, index) => (
                      <li key={index} className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })()}
      </div>
    </div>
  );
}

// Export the component wrapped with error boundary
export const Calculator = withErrorBoundary(CalculatorComponent, {
  componentName: 'Calculator',
  fallback: (error, reset) => (
    <div className="bg-white border border-rose-200 rounded-lg p-6 shadow-card">
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0 w-9 h-9 rounded-md bg-rose-100 flex items-center justify-center">
          <svg className="h-5 w-5 text-rose-500" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
        </div>
        <div>
          <h3 className="text-lg font-medium text-rose-800">Calculator Error</h3>
          <p className="mt-2 text-sm text-rose-700">
            {error.message || 'An error occurred while rendering the calculator.'}
          </p>
          <button
            onClick={reset}
            className="mt-3 px-4 py-2 bg-rose-100 text-rose-700 text-sm font-medium rounded-md hover:bg-rose-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-500"
          >
            Try Again
          </button>
        </div>
      </div>
    </div>
  ),
});
