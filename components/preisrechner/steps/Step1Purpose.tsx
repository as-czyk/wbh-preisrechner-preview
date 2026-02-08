import { FormState, Purpose } from "@/lib/pricing";

interface Props {
  state: FormState;
  onChange: (u: Partial<FormState>) => void;
}

const OPTIONS: { value: Purpose; label: string; hint?: string }[] = [
  {
    value: "nonprofit",
    label: "Nichtgewerbliche Vereinsveranstaltung",
    hint: "Gilt nur für Vereine, die keinerlei kommerzielle Zwecke verfolgen. Kommerziell arbeitende Vereine wie z.\u00A0B. Fußballvereine sind ausgenommen.",
  },
  { value: "private", label: "Privatfeier" },
  { value: "commercial", label: "Gewerbliche öffentliche Veranstaltung" },
  { value: "corporate", label: "Firmenevent (öffentlich wie nicht öffentlich)" },
];

export default function Step1Purpose({ state, onChange }: Props) {
  return (
    <div>
      <h2 className="text-xl font-semibold">
        Wähle deinen Veranstaltungszweck aus
      </h2>
      <div className="mt-6 space-y-3">
        {OPTIONS.map((opt) => (
          <label
            key={opt.value}
            className={`flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors ${
              state.purpose === opt.value
                ? "border-primary bg-primary/5"
                : "border-gray-200 hover:border-gray-300"
            }`}
          >
            <input
              type="radio"
              name="purpose"
              checked={state.purpose === opt.value}
              onChange={() => onChange({ purpose: opt.value })}
              className="mt-0.5 accent-[#DD0B3B]"
            />
            <div>
              <span className="text-sm font-medium">{opt.label}</span>
              {opt.hint && (
                <p className="mt-1 text-xs leading-relaxed text-foreground/50">
                  {opt.hint}
                </p>
              )}
            </div>
          </label>
        ))}
      </div>
    </div>
  );
}
