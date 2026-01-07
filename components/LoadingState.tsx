import React, { useEffect, useState } from 'react';
import { BookOpen, Brain, Network, PenTool } from 'lucide-react';

const steps = [
  { text: "Scanning Knowledge Base...", icon: <BookOpen className="w-6 h-6" /> },
  { text: "Deconstructing Textual Logic...", icon: <Brain className="w-6 h-6" /> },
  { text: "Synthesizing Cross-Domain Links...", icon: <Network className="w-6 h-6" /> },
  { text: "Drafting Elite Report...", icon: <PenTool className="w-6 h-6" /> },
];

export const LoadingState: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 4000); // Change step every 4 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-20 space-y-8 animate-fade-in">
      <div className="relative">
        <div className="absolute inset-0 bg-indigo-500 blur-xl opacity-20 rounded-full animate-pulse"></div>
        <div className="relative w-24 h-24 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
      </div>
      
      <div className="space-y-4 max-w-md w-full px-6">
        {steps.map((step, index) => (
          <div 
            key={index}
            className={`flex items-center space-x-4 transition-all duration-500 ${
              index === currentStep 
                ? 'opacity-100 transform scale-105 text-indigo-400' 
                : index < currentStep 
                  ? 'opacity-40 text-slate-500' 
                  : 'opacity-20 text-slate-700'
            }`}
          >
            <div className={`p-2 rounded-lg ${index === currentStep ? 'bg-indigo-500/10' : ''}`}>
              {step.icon}
            </div>
            <span className="text-lg font-medium">{step.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
