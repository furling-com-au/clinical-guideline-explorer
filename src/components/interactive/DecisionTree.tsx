'use client';

import React, { useState, useCallback, useEffect } from 'react';
import { withErrorBoundary } from '@/components/ui/ErrorBoundary';
import { DecisionTreeSkeleton } from '@/components/ui/Skeleton';

export interface DecisionOption {
  id: string;
  label: string;
  nextNodeId?: string;
  result?: string;
}

export interface DecisionNode {
  id: string;
  question: string;
  options: DecisionOption[];
  result?: string;
}

export interface DecisionTreeProps {
  nodes: DecisionNode[];
  startNode: string;
  onComplete?: (pathway: string[], result: string) => void;
  className?: string;
}

interface PathwayStep {
  nodeId: string;
  question: string;
  selectedOption: DecisionOption;
}

function DecisionTreeComponent({
  nodes,
  startNode,
  onComplete,
  className = ''
}: DecisionTreeProps): React.ReactElement {
  const [currentNodeId, setCurrentNodeId] = useState<string>(startNode);
  const [pathway, setPathway] = useState<PathwayStep[]>([]);
  const [isComplete, setIsComplete] = useState<boolean>(false);
  const [finalResult, setFinalResult] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 300);

    if (!Array.isArray(nodes) || nodes.length === 0) {
      setError('Invalid decision tree: No nodes provided');
    } else if (!startNode) {
      setError('Invalid decision tree: No start node specified');
    } else if (!nodes.some(node => node.id === startNode)) {
      setError(`Invalid decision tree: Start node "${startNode}" not found`);
    } else {
      const invalidNodes = nodes.filter(node => !Array.isArray(node.options) || node.options.length === 0);
      if (invalidNodes.length > 0) {
        setError(`Invalid decision tree: Node "${invalidNodes[0].id}" has no options`);
      }
    }

    return () => clearTimeout(timer);
  }, [nodes, startNode]);

  useEffect(() => {
    if (error) return;

    const startNodeObj = nodes.find(node => node.id === startNode);
    if (startNodeObj?.result) {
      setFinalResult(startNodeObj.result);
      setIsComplete(true);
      if (onComplete) {
        try {
          onComplete([], startNodeObj.result);
        } catch (err) {
          console.error('Error in onComplete callback:', err);
        }
      }
    }
  }, [nodes, startNode, onComplete, error]);

  const getCurrentNode = useCallback((): DecisionNode | undefined => {
    return nodes.find(node => node.id === currentNodeId);
  }, [nodes, currentNodeId]);

  const handleOptionSelect = useCallback((option: DecisionOption) => {
    const currentNode = getCurrentNode();
    if (!currentNode) return;

    const newStep: PathwayStep = {
      nodeId: currentNode.id,
      question: currentNode.question,
      selectedOption: option
    };

    const newPathway = [...pathway, newStep];
    setPathway(newPathway);

    if (option.result) {
      setFinalResult(option.result);
      setIsComplete(true);
      if (onComplete) {
        try {
          const pathwayLabels = newPathway.map(step =>
            `${step.question} → ${step.selectedOption.label}`
          );
          onComplete(pathwayLabels, option.result);
        } catch (err) {
          console.error('Error in onComplete callback:', err);
        }
      }
      return;
    }

    if (option.nextNodeId) {
      const nextNode = nodes.find(node => node.id === option.nextNodeId);
      if (nextNode) {
        setCurrentNodeId(option.nextNodeId);

        if (nextNode.result) {
          setFinalResult(nextNode.result);
          setIsComplete(true);
          if (onComplete) {
            try {
              const pathwayLabels = newPathway.map(step =>
                `${step.question} → ${step.selectedOption.label}`
              );
              onComplete(pathwayLabels, nextNode.result);
            } catch (err) {
              console.error('Error in onComplete callback:', err);
            }
          }
        }
      } else {
        setError(`Decision tree error: Node "${option.nextNodeId}" not found`);
      }
    }
  }, [getCurrentNode, pathway, nodes, onComplete]);

  const handleRestart = useCallback(() => {
    setCurrentNodeId(startNode);
    setPathway([]);
    setIsComplete(false);
    setFinalResult(null);
    setError(null);
  }, [startNode]);

  const handleGoBack = useCallback(() => {
    if (pathway.length === 0) return;

    const newPathway = pathway.slice(0, -1);
    setPathway(newPathway);
    setIsComplete(false);
    setFinalResult(null);
    setError(null);

    if (newPathway.length === 0) {
      setCurrentNodeId(startNode);
    } else {
      const lastStep = newPathway[newPathway.length - 1];
      const lastOption = lastStep.selectedOption;

      if (lastOption.nextNodeId) {
        setCurrentNodeId(lastOption.nextNodeId);
      } else {
        setCurrentNodeId(startNode);
      }
    }
  }, [pathway, startNode]);

  const currentNode = getCurrentNode();

  if (isLoading) {
    return <DecisionTreeSkeleton className={className} />;
  }

  if (error) {
    return (
      <div className={`bg-white border border-rose-200 rounded-lg p-6 shadow-card ${className}`}>
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0 w-9 h-9 rounded-md bg-rose-100 flex items-center justify-center">
            <svg className="h-5 w-5 text-rose-500" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-medium text-rose-800">Decision Tree Error</h3>
            <p className="mt-2 text-sm text-rose-700">{error}</p>
            <button
              onClick={handleRestart}
              className="mt-3 px-4 py-2 bg-rose-100 text-rose-700 text-sm font-medium rounded-md hover:bg-rose-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-500"
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!currentNode && !isComplete) {
    return (
      <div className={`bg-white border border-surface-200 rounded-lg p-6 shadow-card ${className}`}>
        <div className="text-center text-rose-600">
          <p className="font-medium">Error: Invalid decision tree configuration</p>
          <p className="text-sm mt-1">Starting node &quot;{startNode}&quot; not found</p>
          <button
            onClick={handleRestart}
            className="mt-3 px-4 py-2 bg-rose-100 text-rose-700 text-sm font-medium rounded-md hover:bg-rose-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-500"
          >
            Reset
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-violet-50/30 border border-violet-200 border-dashed rounded-lg p-6 shadow-card ${className}`}>
      {/* Pathway breadcrumb */}
      {pathway.length > 0 && (
        <div className="mb-6 p-4 bg-white/60 rounded-lg border border-surface-200">
          <h4 className="text-sm font-medium text-surface-600 mb-2">Decision Pathway:</h4>
          <div className="space-y-2">
            {pathway.map((step, index) => (
              <div key={index} className="flex items-center text-sm">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-primary-100 text-primary-700 text-xs flex items-center justify-center font-medium">
                  {index + 1}
                </span>
                <span className="ml-2 text-surface-700">{step.question}</span>
                <span className="mx-2 text-surface-300">&rarr;</span>
                <span className="font-medium text-primary-700">{step.selectedOption.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Current question or final result */}
      {isComplete && finalResult ? (
        <div className="text-center animate-scale-in">
          <div className="mb-6 p-6 bg-emerald-50 border border-emerald-200 rounded-lg">
            <h3 className="text-lg font-semibold text-emerald-900 mb-2">Decision Complete</h3>
            <div className="text-emerald-800">
              <p className="font-medium mb-2">Result:</p>
              <p className="text-lg">{finalResult}</p>
            </div>
          </div>

          <div className="flex justify-center space-x-4">
            <button
              onClick={handleRestart}
              className="px-4 py-3 min-h-touch min-w-touch bg-primary-600 text-white rounded-md hover:bg-primary-700 active:bg-primary-800 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-colors"
            >
              Start Over
            </button>

            {pathway.length > 0 && (
              <button
                onClick={handleGoBack}
                className="px-4 py-3 min-h-touch min-w-touch bg-surface-600 text-white rounded-md hover:bg-surface-700 active:bg-surface-800 focus:outline-none focus:ring-2 focus:ring-surface-500 focus:ring-offset-2 transition-colors"
              >
                Go Back
              </button>
            )}
          </div>
        </div>
      ) : currentNode ? (
        <div>
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-surface-900 mb-4">
              {currentNode.question}
            </h3>

            <div className="space-y-3">
              {currentNode.options.map((option, index) => (
                <button
                  key={option.id}
                  onClick={() => handleOptionSelect(option)}
                  className="w-full text-left p-4 min-h-touch border border-surface-200 rounded-lg bg-white hover:bg-primary-50 hover:border-primary-300 active:bg-primary-100 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-all group"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-surface-100 group-hover:bg-primary-100 text-surface-500 group-hover:text-primary-600 text-xs flex items-center justify-center font-medium transition-colors">
                      {String.fromCharCode(65 + index)}
                    </span>
                    <div>
                      <span className="font-medium text-surface-900">{option.label}</span>
                      {option.result && (
                        <div className="mt-1.5 text-sm text-emerald-600">
                          &rarr; {option.result}
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Navigation buttons */}
          <div className="flex justify-between items-center pt-4 border-t border-surface-200">
            <div>
              {pathway.length > 0 && (
                <button
                  onClick={handleGoBack}
                  className="px-4 py-3 min-h-touch min-w-touch text-surface-500 hover:text-surface-700 active:bg-surface-100 rounded focus:outline-none focus:ring-2 focus:ring-surface-400 focus:ring-offset-2 transition-colors"
                >
                  &larr; Go Back
                </button>
              )}
            </div>

            <div className="text-sm text-surface-400 font-medium">
              Step {pathway.length + 1}
            </div>

            <div>
              <button
                onClick={handleRestart}
                className="px-4 py-3 min-h-touch min-w-touch text-surface-500 hover:text-surface-700 active:bg-surface-100 rounded focus:outline-none focus:ring-2 focus:ring-surface-400 focus:ring-offset-2 transition-colors"
              >
                Restart
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export const DecisionTree = withErrorBoundary(DecisionTreeComponent, {
  componentName: 'DecisionTree',
  fallback: (error, reset) => (
    <div className="bg-white border border-rose-200 rounded-lg p-6 shadow-card">
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0 w-9 h-9 rounded-md bg-rose-100 flex items-center justify-center">
          <svg className="h-5 w-5 text-rose-500" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
        </div>
        <div>
          <h3 className="text-lg font-medium text-rose-800">Decision Tree Error</h3>
          <p className="mt-2 text-sm text-rose-700">
            {error.message || 'An error occurred while rendering the decision tree.'}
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
