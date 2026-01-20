import { Check, Circle, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface Step {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  current: boolean;
}

interface StepIndicatorProps {
  steps: Step[];
  onStepClick?: (stepId: string) => void;
  orientation?: 'horizontal' | 'vertical';
}

export const StepIndicator = ({ steps, onStepClick, orientation = 'horizontal' }: StepIndicatorProps) => {
  const isHorizontal = orientation === 'horizontal';

  return (
    <nav aria-label="Progress" className={cn(isHorizontal ? "w-full" : "")}>
      <ol className={cn(
        "flex",
        isHorizontal ? "items-center justify-between" : "flex-col space-y-4"
      )}>
        {steps.map((step, index) => (
          <li
            key={step.id}
            className={cn(
              "relative",
              isHorizontal && index !== steps.length - 1 && "flex-1"
            )}
          >
            <div
              className={cn(
                "flex items-center",
                isHorizontal ? "flex-col" : "gap-4",
                onStepClick && (step.completed || step.current) && "cursor-pointer"
              )}
              onClick={() => onStepClick && (step.completed || step.current) && onStepClick(step.id)}
            >
              {/* Step Circle */}
              <div className={cn(
                "relative flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300",
                step.completed 
                  ? "bg-success border-success text-success-foreground shadow-md" 
                  : step.current 
                    ? "bg-primary border-primary text-primary-foreground shadow-glow animate-pulse-soft" 
                    : "bg-background border-muted-foreground/30 text-muted-foreground"
              )}>
                {step.completed ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <span className="text-sm font-semibold">{index + 1}</span>
                )}
              </div>

              {/* Step Content */}
              <div className={cn(
                "transition-all duration-200",
                isHorizontal ? "mt-2 text-center" : "",
                step.current && "scale-105"
              )}>
                <p className={cn(
                  "text-sm font-medium transition-colors",
                  step.completed || step.current ? "text-foreground" : "text-muted-foreground"
                )}>
                  {step.title}
                </p>
                {step.description && !isHorizontal && (
                  <p className="text-xs text-muted-foreground mt-0.5">{step.description}</p>
                )}
              </div>
            </div>

            {/* Connector Line */}
            {index !== steps.length - 1 && (
              isHorizontal ? (
                <div className="absolute top-5 left-[calc(50%+1.5rem)] w-[calc(100%-3rem)] h-0.5">
                  <div className={cn(
                    "h-full transition-all duration-500",
                    step.completed ? "bg-success" : "bg-border"
                  )} />
                </div>
              ) : (
                <div className="absolute left-5 top-12 bottom-0 w-0.5 -translate-x-1/2">
                  <div className={cn(
                    "w-full h-4 transition-all duration-500",
                    step.completed ? "bg-success" : "bg-border"
                  )} />
                </div>
              )
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export const MobileStepIndicator = ({ steps }: { steps: Step[] }) => {
  const currentStepIndex = steps.findIndex(s => s.current);
  const completedCount = steps.filter(s => s.completed).length;
  const currentStep = steps[currentStepIndex];
  const progress = ((completedCount) / steps.length) * 100;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full gradient-hero flex items-center justify-center text-primary-foreground text-sm font-semibold">
            {currentStepIndex + 1}
          </div>
          <div>
            <p className="font-medium text-sm">{currentStep?.title}</p>
            <p className="text-xs text-muted-foreground">Step {currentStepIndex + 1} of {steps.length}</p>
          </div>
        </div>
        <span className="text-sm font-medium text-primary">{Math.round(progress)}%</span>
      </div>
      
      <div className="relative h-2 bg-secondary rounded-full overflow-hidden">
        <div 
          className="absolute inset-y-0 left-0 gradient-gold rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};

export default StepIndicator;
