import { FormState } from "@/lib/pricing";

interface Props {
  state: FormState;
  onChange: (u: Partial<FormState>) => void;
}

export default function Step9Heating({ state, onChange }: Props) {
  return (
    <div>
      <h2 className="text-xl font-semibold">
        Soll dein Event zwischen 1. Oktober und 30. April stattfinden?
      </h2>
      <p className="mt-2 text-sm text-foreground/50">
        In der Heizperiode (Oktober – April) fallen zusätzliche Heizkosten an.
      </p>

      <div className="mt-6 flex gap-3">
        <label
          className={`flex-1 cursor-pointer rounded-lg border p-4 text-center text-sm font-medium transition-colors ${
            state.heatingPeriod
              ? "border-primary bg-primary/5"
              : "border-gray-200 hover:border-gray-300"
          }`}
        >
          <input
            type="radio"
            name="heating"
            checked={state.heatingPeriod}
            onChange={() => onChange({ heatingPeriod: true })}
            className="sr-only"
          />
          Ja
        </label>
        <label
          className={`flex-1 cursor-pointer rounded-lg border p-4 text-center text-sm font-medium transition-colors ${
            !state.heatingPeriod
              ? "border-primary bg-primary/5"
              : "border-gray-200 hover:border-gray-300"
          }`}
        >
          <input
            type="radio"
            name="heating"
            checked={!state.heatingPeriod}
            onChange={() => onChange({ heatingPeriod: false })}
            className="sr-only"
          />
          Nein
        </label>
      </div>
    </div>
  );
}
