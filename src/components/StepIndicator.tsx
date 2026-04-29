import React from 'react';

interface Step {
  id: number;
  label: string;
}

interface StepIndicatorProps {
  steps: Step[];
  currentStep: number;
  totalSteps: number;
}

const StepIndicator: React.FC<StepIndicatorProps> = ({ steps, currentStep, totalSteps }) => {
  return (
    <div className="bg-white border-b border-gray-200 py-5 px-6" dir="rtl">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between relative">
          {steps.map((step, index) => {
            const isCompleted = step.id < currentStep;
            const isActive = step.id === currentStep;
            return (
              <React.Fragment key={step.id}>
                {/* Step Node */}
                <div className="flex flex-col items-center z-10 relative">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all duration-300 ${
                      isCompleted
                        ? 'bg-green-700 border-green-700 text-white'
                        : isActive
                        ? 'bg-green-700 border-green-700 text-white shadow-md shadow-green-200'
                        : 'bg-white border-gray-300 text-gray-400'
                    }`}
                  >
                    {isCompleted ? (
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      step.id
                    )}
                  </div>
                  <span
                    className={`mt-2 text-xs font-medium whitespace-nowrap ${
                      isActive ? 'text-green-700 font-bold' : isCompleted ? 'text-green-600' : 'text-gray-400'
                    }`}
                  >
                    {step.label}
                  </span>
                </div>

                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="flex-1 h-0.5 mx-1 relative -mt-5">
                    <div className="w-full h-full bg-gray-200 rounded-full">
                      <div
                        className="h-full bg-green-700 rounded-full transition-all duration-500"
                        style={{ width: step.id < currentStep ? '100%' : '0%' }}
                      />
                    </div>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
        <div className="flex justify-center mt-3">
          <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
            {totalSteps} / {currentStep}
          </span>
        </div>
      </div>
    </div>
  );
};

export default StepIndicator;
