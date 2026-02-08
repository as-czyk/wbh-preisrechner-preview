"use client";

import { useState, useCallback, useMemo } from "react";
import {
  FormState,
  initialFormState,
  calculatePrices,
  roomHasFoyer,
  getAvailableSeating,
} from "@/lib/pricing";
import StepIndicator from "./StepIndicator";
import PriceSidebar from "./PriceSidebar";
import Step1Purpose from "./steps/Step1Purpose";
import Step2Room from "./steps/Step2Room";
import Step3Duration from "./steps/Step3Duration";
import Step4Seating from "./steps/Step4Seating";
import Step5Bistro from "./steps/Step5Bistro";
import Step6Tech from "./steps/Step6Tech";
import Step7Staff from "./steps/Step7Staff";
import Step8Extras from "./steps/Step8Extras";
import Step9Heating from "./steps/Step9Heating";
import Step10Summary from "./steps/Step10Summary";

const ALL_STEPS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export default function Preisrechner() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formState, setFormState] = useState<FormState>(initialFormState);
  const [direction, setDirection] = useState<"forward" | "backward">("forward");

  // Step 5 (Bistrotische) is skipped if room has no Foyer
  const visibleSteps = useMemo(
    () =>
      ALL_STEPS.filter((s) => {
        if (s === 5 && !roomHasFoyer(formState.roomOption)) return false;
        return true;
      }),
    [formState.roomOption]
  );

  const prices = useMemo(() => calculatePrices(formState), [formState]);

  const updateForm = useCallback((updates: Partial<FormState>) => {
    setFormState((prev) => {
      const next = { ...prev, ...updates };

      // Reset dependent fields when room changes
      if (
        updates.roomOption !== undefined &&
        updates.roomOption !== prev.roomOption
      ) {
        // Reset bistro tables if new room has no Foyer
        if (!roomHasFoyer(updates.roomOption)) {
          next.bistroTables = 0;
        }
        // Reset seating if no longer available for the new room
        const available = getAvailableSeating(updates.roomOption);
        if (
          next.seatingOption &&
          !available.find((o) => o.id === next.seatingOption)
        ) {
          next.seatingOption = "";
          next.customChairs = 0;
          next.customTables = 0;
        }
      }

      return next;
    });
  }, []);

  const goNext = useCallback(() => {
    const idx = visibleSteps.indexOf(currentStep);
    if (idx < visibleSteps.length - 1) {
      setDirection("forward");
      setCurrentStep(visibleSteps[idx + 1]);
    }
  }, [visibleSteps, currentStep]);

  const goBack = useCallback(() => {
    const idx = visibleSteps.indexOf(currentStep);
    if (idx > 0) {
      setDirection("backward");
      setCurrentStep(visibleSteps[idx - 1]);
    }
  }, [visibleSteps, currentStep]);

  const goToStep = useCallback(
    (step: number) => {
      const currentIdx = visibleSteps.indexOf(currentStep);
      const targetIdx = visibleSteps.indexOf(step);
      if (targetIdx >= 0 && targetIdx < currentIdx) {
        setDirection("backward");
        setCurrentStep(step);
      }
    },
    [visibleSteps, currentStep]
  );

  const isStepValid = useMemo((): boolean => {
    switch (currentStep) {
      case 1:
        return !!formState.purpose;
      case 2:
        return !!formState.roomOption;
      case 3:
        return !!formState.timeFrom && !!formState.timeTo;
      case 4:
        return !!formState.seatingOption;
      default:
        return true;
    }
  }, [currentStep, formState.purpose, formState.roomOption, formState.timeFrom, formState.timeTo, formState.seatingOption]);

  const renderStep = () => {
    const props = { state: formState, onChange: updateForm };
    switch (currentStep) {
      case 1:  return <Step1Purpose {...props} />;
      case 2:  return <Step2Room {...props} />;
      case 3:  return <Step3Duration {...props} />;
      case 4:  return <Step4Seating {...props} />;
      case 5:  return <Step5Bistro {...props} />;
      case 6:  return <Step6Tech {...props} />;
      case 7:  return <Step7Staff {...props} />;
      case 8:  return <Step8Extras {...props} />;
      case 9:  return <Step9Heating {...props} />;
      case 10: return <Step10Summary state={formState} prices={prices} />;
      default: return null;
    }
  };

  const isFirstStep = currentStep === visibleSteps[0];
  const isLastStep = currentStep === visibleSteps[visibleSteps.length - 1];

  return (
    <div>
      {/* Hero header */}
      <div className="relative mb-10 overflow-hidden rounded-2xl mx-4 lg:mx-auto max-w-7xl">
        {/* Image grid */}
        <div className="grid grid-cols-4 h-48 md:h-64 lg:h-72">
          <div className="relative overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/wbh-gala.jpeg" alt="Gala-Bestuhlung" className="h-full w-full object-cover" />
          </div>
          <div className="relative overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/wbh-buehne.jpeg" alt="Bühne" className="h-full w-full object-cover" />
          </div>
          <div className="relative overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/wbh-saal.jpeg" alt="Großer Saal" className="h-full w-full object-cover" />
          </div>
          <div className="relative overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/wbh-bankett.jpeg" alt="Bankett" className="h-full w-full object-cover" />
          </div>
        </div>
        {/* Dark overlay + text */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20 flex flex-col items-center justify-end pb-8 px-4">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white text-center drop-shadow-lg">
            Preisrechner
          </h1>
          <p className="mt-2 text-sm md:text-base text-white/80 text-center">
            Willy-Brandt-Halle · Mühlheim am Main
          </p>
        </div>
        {/* Accent stripe bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary" />
      </div>

      <div className="mx-auto max-w-7xl px-4">
      <StepIndicator
        steps={visibleSteps}
        currentStep={currentStep}
        onStepClick={goToStep}
      />

      <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-start">
        {/* Form area – fixed min-height so content doesn't jump between steps */}
        <div className="min-w-0 flex-1">
          <div className="min-h-[520px] md:min-h-[560px]">
            <div
              key={currentStep}
              className={
                direction === "forward"
                  ? "animate-slide-right"
                  : "animate-slide-left"
              }
            >
              <div className="relative flex min-h-[520px] flex-col justify-center rounded-xl border border-gray-200 bg-white p-6 shadow-sm md:min-h-[560px] md:p-10">
                {/* Navigation arrows – top left / right */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between md:top-5 md:left-6 md:right-6">
                  {!isFirstStep ? (
                    <button
                      onClick={goBack}
                      className="flex cursor-pointer items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-primary/85"
                    >
                      <span>←</span> Zurück
                    </button>
                  ) : (
                    <div />
                  )}
                  {!isLastStep ? (
                    <button
                      onClick={goNext}
                      disabled={!isStepValid}
                      className="flex cursor-pointer items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-primary/85 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Weiter <span>→</span>
                    </button>
                  ) : (
                    <div />
                  )}
                </div>

                <div className="w-full max-w-lg mx-auto pt-8">
                  {renderStep()}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Price sidebar – desktop, right-aligned */}
        <div className="hidden w-80 shrink-0 lg:block">
          <div className="sticky top-8">
            <PriceSidebar prices={prices} state={formState} />
          </div>
        </div>
      </div>

      {/* Price bar – mobile (sticky bottom) */}
      <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden">
        <PriceSidebar prices={prices} state={formState} mobile />
      </div>
      </div>
    </div>
  );
}
