'use client';

import React, { useState, useCallback } from 'react';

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

export const DecisionTree: React.FC<DecisionTreeProps> = ({
  nodes,
  startNode,
  onComplete,
  className = ''
}) => {
  const [currentNodeId, setCurrentNodeId] = useState<string>(startNode);
  const [pathway, setPathway] = useState<PathwayStep[]>([]);
  const [isComplete, setIsComplete] = useState<boolean>(false);
  const [finalResult, setFinalResult] = useState<string | null>(null);

  // Check if start node has direct result on mount
  React.useEffect(() => {
    const startNodeObj = nodes.find(node => node.id === startNode);
    if (startNodeObj?.result) {
      setFinalResult(startNodeObj.result);
      setIsComplete(true);
      if (onComplete) {
        onComplete([], startNodeObj.result);
      }
    }
  }, [nodes, startNode, onComplete]);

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

    // Check if this option leads to a result
    if (option.result) {
      setFinalResult(option.result);
      setIsComplete(true);
      if (onComplete) {
        const pathwayLabels = newPathway.map(step => 
          `${step.question} → ${step.selectedOption.label}`
        );
        onComplete(pathwayLabels, option.result);
      }
      return;
    }

    // Check if this option leads to another node
    if (option.nextNodeId) {
      const nextNode = nodes.find(node => node.id === option.nextNodeId);
      if (nextNode) {
        setCurrentNodeId(option.nextNodeId);
        
        // Check if the next node has a direct result
        if (nextNode.result) {
          setFinalResult(nextNode.result);
          setIsComplete(true);
          if (onComplete) {
            const pathwayLabels = newPathway.map(step => 
              `${step.question} → ${step.selectedOption.label}`
            );
            onComplete(pathwayLabels, nextNode.result);
          }
        }
      }
    }
  }, [getCurrentNode, pathway, nodes, onComplete]);

  const handleRestart = useCallback(() => {
    setCurrentNodeId(startNode);
    setPathway([]);
    setIsComplete(false);
    setFinalResult(null);
  }, [startNode]);

  const handleGoBack = useCallback(() => {
    if (pathway.length === 0) return;

    const newPathway = pathway.slice(0, -1);
    setPathway(newPathway);
    setIsComplete(false);
    setFinalResult(null);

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

  if (!currentNode && !isComplete) {
    return (
      <div className={`bg-white border border-gray-200 rounded-lg p-6 shadow-sm ${className}`}>
        <div className="text-center text-red-600">
          <p className="font-medium">Error: Invalid decision tree configuration</p>
          <p className="text-sm mt-1">Starting node &quot;{startNode}&quot; not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white border border-gray-200 rounded-lg p-6 shadow-sm ${className}`}>
      {/* Pathway breadcrumb */}
      {pathway.length > 0 && (
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <h4 className="text-sm font-medium text-gray-700 mb-2">Decision Pathway:</h4>
          <div className="space-y-2">
            {pathway.map((step, index) => (
              <div key={index} className="flex items-center text-sm">
                <span className="text-gray-600">{index + 1}.</span>
                <span className="ml-2 text-gray-800">{step.question}</span>
                <span className="mx-2 text-gray-400">→</span>
                <span className="font-medium text-blue-600">{step.selectedOption.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Current question or final result */}
      {isComplete && finalResult ? (
        <div className="text-center">
          <div className="mb-6 p-6 bg-green-50 border border-green-200 rounded-lg">
            <h3 className="text-lg font-semibold text-green-900 mb-2">Decision Complete</h3>
            <div className="text-green-800">
              <p className="font-medium mb-2">Result:</p>
              <p className="text-lg">{finalResult}</p>
            </div>
          </div>
          
          <div className="flex justify-center space-x-4">
            <button
              onClick={handleRestart}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
            >
              Start Over
            </button>
            
            {pathway.length > 0 && (
              <button
                onClick={handleGoBack}
                className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
              >
                Go Back
              </button>
            )}
          </div>
        </div>
      ) : currentNode ? (
        <div>
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              {currentNode.question}
            </h3>
            
            <div className="space-y-3">
              {currentNode.options.map((option) => (
                <button
                  key={option.id}
                  onClick={() => handleOptionSelect(option)}
                  className="w-full text-left p-4 border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
                >
                  <span className="font-medium text-gray-900">{option.label}</span>
                  {option.result && (
                    <div className="mt-2 text-sm text-green-600">
                      → {option.result}
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Navigation buttons */}
          <div className="flex justify-between items-center pt-4 border-t border-gray-200">
            <div>
              {pathway.length > 0 && (
                <button
                  onClick={handleGoBack}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
                >
                  ← Go Back
                </button>
              )}
            </div>
            
            <div className="text-sm text-gray-500">
              Step {pathway.length + 1}
            </div>
            
            <div>
              <button
                onClick={handleRestart}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
              >
                Restart
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

