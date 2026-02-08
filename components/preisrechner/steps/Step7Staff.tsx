import { FormState } from "@/lib/pricing";

interface Props {
  state: FormState;
  onChange: (u: Partial<FormState>) => void;
}

const STAFF = [
  {
    label: "Toilettenkraft",
    rate: "29,00 €/h",
    enabledKey: "staffToilet" as const,
    hoursKey: "staffToiletHours" as const,
  },
  {
    label: "Servicekraft",
    rate: "33,00 €/h",
    enabledKey: "staffService" as const,
    hoursKey: "staffServiceHours" as const,
  },
  {
    // TODO: Garderobenkraft-Stundensatz klären – aktuell 29,00 €/h als Fallback
    label: "Garderobenkraft",
    rate: "29,00 €/h *",
    enabledKey: "staffWardrobe" as const,
    hoursKey: "staffWardrobeHours" as const,
  },
];

export default function Step7Staff({ state, onChange }: Props) {
  return (
    <div>
      <h2 className="text-xl font-semibold">
        Möchtest du Personal dazubuchen?
      </h2>

      <div className="mt-6 space-y-3">
        {STAFF.map((s) => {
          const enabled = state[s.enabledKey] as boolean;
          const hours = state[s.hoursKey] as number;
          return (
            <div
              key={s.enabledKey}
              className={`rounded-lg border p-4 transition-colors ${
                enabled ? "border-primary bg-primary/5" : "border-gray-200"
              }`}
            >
              <label className="flex cursor-pointer items-center justify-between">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={enabled}
                    onChange={(e) => {
                      const updates: Partial<FormState> = {
                        [s.enabledKey]: e.target.checked,
                      } as Partial<FormState>;
                      if (!e.target.checked) {
                        (updates as Record<string, unknown>)[s.hoursKey] = 0;
                      }
                      onChange(updates);
                    }}
                    className="accent-[#DD0B3B]"
                  />
                  <span className="text-sm font-medium">{s.label}</span>
                </div>
                <span className="text-sm text-foreground/60">{s.rate}</span>
              </label>

              {enabled && (
                <div className="ml-7 mt-3">
                  <label className="mb-1 block text-xs text-foreground/50">
                    Anzahl Stunden
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={24}
                    value={hours || ""}
                    placeholder="z.\u00A0B. 6"
                    onChange={(e) =>
                      onChange({
                        [s.hoursKey]: Number(e.target.value),
                      } as Partial<FormState>)
                    }
                    className="w-28 rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <p className="mt-4 text-xs text-foreground/40">
        * Stundensatz der Garderobenkraft ist vorläufig (wird noch bestätigt).
      </p>
    </div>
  );
}
