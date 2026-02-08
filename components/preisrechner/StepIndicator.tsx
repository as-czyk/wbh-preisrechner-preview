interface Props {
  steps: number[];
  currentStep: number;
  onStepClick: (step: number) => void;
}

export default function StepIndicator({ steps, currentStep, onStepClick }: Props) {
  const currentIndex = steps.indexOf(currentStep);

  return (
    <>
      {/* Desktop */}
      <nav className="hidden items-center justify-center gap-0 md:flex" aria-label="Fortschritt">
        {steps.map((step, i) => {
          const isActive = step === currentStep;
          const isCompleted = i < currentIndex;
          return (
            <div key={step} className="flex items-center">
              <button
                onClick={() => isCompleted && onStepClick(step)}
                disabled={!isCompleted}
                aria-current={isActive ? "step" : undefined}
                className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-semibold transition-colors ${
                  isActive
                    ? "bg-primary text-white shadow-sm"
                    : isCompleted
                      ? "cursor-pointer bg-primary/15 text-primary hover:bg-primary/25"
                      : "bg-gray-100 text-foreground/30"
                }`}
              >
                {isCompleted ? "✓" : step}
              </button>
              {i < steps.length - 1 && (
                <div
                  className={`h-0.5 w-10 ${
                    i < currentIndex ? "bg-primary/25" : "bg-gray-200"
                  }`}
                />
              )}
            </div>
          );
        })}
      </nav>

      {/* Mobile */}
      <div className="flex items-center justify-between px-1 md:hidden">
        <span className="text-sm font-medium text-foreground/60">
          Schritt {currentIndex + 1} von {steps.length}
        </span>
        <div className="flex gap-1">
          {steps.map((step, i) => (
            <div
              key={step}
              className={`h-1.5 rounded-full transition-all ${
                i <= currentIndex ? "w-7 bg-primary" : "w-4 bg-gray-200"
              }`}
            />
          ))}
        </div>
      </div>
    </>
  );
}
