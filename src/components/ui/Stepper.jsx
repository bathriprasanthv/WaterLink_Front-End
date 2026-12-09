import { Check } from 'lucide-react';

export function Stepper({ steps = [], currentStep = 0, className = '' }) {
  return (
    <ol className={`flex items-center w-full gap-2 overflow-x-auto pb-2 ${className}`}>
      {steps.map((step, index) => {
        const done = index < currentStep;
        const active = index === currentStep;
        return (
          <li key={step.id || step.label || index} className="flex items-center flex-1 min-w-[110px]">
            <div className="flex items-center gap-2.5">
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-colors ${
                  done
                    ? 'bg-aqua-500 text-white'
                    : active
                    ? 'bg-navy-900 text-white dark:bg-aqua-400 dark:text-navy-950 ring-4 ring-aqua-500/20'
                    : 'bg-surface-muted text-ink-muted border border-surface-border'
                }`}
              >
                {done ? <Check className="w-4 h-4" /> : index + 1}
              </span>
              <span
                className={`text-xs sm:text-sm font-medium whitespace-nowrap ${
                  active ? 'text-ink font-semibold' : done ? 'text-aqua-700 dark:text-aqua-300' : 'text-ink-muted'
                }`}
              >
                {step.label || step}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`h-0.5 flex-1 mx-3 rounded ${
                  done ? 'bg-aqua-500' : 'bg-surface-border'
                }`}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
