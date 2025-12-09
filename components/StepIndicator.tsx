import React from 'react';
import { AppState } from '../types';
import { UploadCloud, FileText, Mic, CheckCircle } from 'lucide-react';

interface StepIndicatorProps {
  currentState: AppState;
}

const StepIndicator: React.FC<StepIndicatorProps> = ({ currentState }) => {
  const steps = [
    { 
      id: 'upload', 
      label: 'رفع الملف', 
      icon: UploadCloud, 
      activeStates: [AppState.IDLE, AppState.TRANSCRIBING] 
    },
    { 
      id: 'review', 
      label: 'مراجعة النص', 
      icon: FileText, 
      activeStates: [AppState.REVIEW, AppState.GENERATING_AUDIO] 
    },
    { 
      id: 'result', 
      label: 'إنتاج الصوت', 
      icon: Mic, 
      activeStates: [AppState.COMPLETED] 
    },
  ];

  const getStepStatus = (stepIndex: number) => {
    // Simplified logic for linear progress
    // Order: IDLE (0) -> TRANSCRIBING (0) -> REVIEW (1) -> GENERATING (1) -> COMPLETED (2)
    let currentStepIndex = 0;
    
    if (currentState === AppState.REVIEW || currentState === AppState.GENERATING_AUDIO) {
        currentStepIndex = 1;
    } else if (currentState === AppState.COMPLETED) {
        currentStepIndex = 2;
    }

    if (currentStepIndex > stepIndex) return 'completed';
    if (currentStepIndex === stepIndex) {
        // If we are in a loading state for this step, pulsate
        if (currentState === AppState.TRANSCRIBING && stepIndex === 0) return 'processing';
        if (currentState === AppState.GENERATING_AUDIO && stepIndex === 1) return 'processing';
        return 'current';
    }
    return 'waiting';
  };

  return (
    <div className="w-full mb-8">
      <div className="flex justify-between items-center relative max-w-2xl mx-auto">
        <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -z-10 rounded"></div>
        
        {steps.map((step, idx) => {
            const status = getStepStatus(idx);
            let circleClass = "bg-gray-100 text-gray-400 border-2 border-gray-200";
            if (status === 'completed') circleClass = "bg-green-500 text-white border-green-500";
            if (status === 'current') circleClass = "bg-academic-600 text-white border-academic-600 ring-4 ring-academic-100";
            if (status === 'processing') circleClass = "bg-academic-600 text-white border-academic-600 animate-pulse";

            return (
                <div key={step.id} className="flex flex-col items-center bg-gray-50 px-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${circleClass} z-10`}>
                        {status === 'completed' ? <CheckCircle size={24} /> : <step.icon size={24} />}
                    </div>
                    <span className={`mt-2 text-sm font-bold ${status === 'waiting' ? 'text-gray-400' : 'text-gray-800'}`}>
                        {step.label}
                    </span>
                </div>
            )
        })}
      </div>
    </div>
  );
};

export default StepIndicator;