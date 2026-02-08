import { FormState, getAvailableSeating, formatCurrency } from "@/lib/pricing";

interface Props {
  state: FormState;
  onChange: (u: Partial<FormState>) => void;
}

export default function Step4Seating({ state, onChange }: Props) {
  const options = getAvailableSeating(state.roomOption);
  const isCustom = state.seatingOption === "custom";

  return (
    <div>
      <h2 className="text-xl font-semibold">Welche Bestuhlung benötigst du?</h2>

      <div className="mt-6 space-y-2.5">
        {options.map((opt) => {
          const id = opt.isCustom ? "custom" : opt.id;
          const selected = state.seatingOption === id;
          return (
            <label
              key={id}
              className={`flex cursor-pointer items-center justify-between rounded-lg border p-4 transition-colors ${
                selected
                  ? "border-primary bg-primary/5"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <div className="flex items-center gap-3">
                <input
                  type="radio"
                  name="seating"
                  checked={selected}
                  onChange={() =>
                    onChange({
                      seatingOption: id,
                      ...(id !== "custom"
                        ? { customChairs: 0, customTables: 0 }
                        : {}),
                    })
                  }
                  className="accent-[#DD0B3B]"
                />
                <div>
                  <span className="text-sm font-medium">{opt.label}</span>
                  {opt.seats != null && (
                    <span className="ml-1.5 text-xs text-foreground/40">
                      ({opt.seats} Plätze)
                    </span>
                  )}
                </div>
              </div>
              <span className="shrink-0 text-sm font-medium text-foreground/60">
                {opt.isCustom
                  ? "variabel"
                  : opt.price > 0
                    ? formatCurrency(opt.price)
                    : "0,00 €"}
              </span>
            </label>
          );
        })}
      </div>

      {isCustom && (
        <div className="mt-4 space-y-5 rounded-lg border border-gray-200 p-5">
          <div>
            <label className="mb-2 flex items-center justify-between text-sm">
              <span>Anzahl Stühle (je 0,50 €)</span>
              <span className="font-semibold">{state.customChairs}</span>
            </label>
            <input
              type="range"
              min={0}
              max={586}
              value={state.customChairs}
              onChange={(e) =>
                onChange({ customChairs: Number(e.target.value) })
              }
              className="w-full accent-[#DD0B3B]"
            />
            <div className="mt-0.5 flex justify-between text-xs text-foreground/30">
              <span>0</span>
              <span>586</span>
            </div>
          </div>
          <div>
            <label className="mb-2 flex items-center justify-between text-sm">
              <span>Anzahl Tische (je 1,00 €)</span>
              <span className="font-semibold">{state.customTables}</span>
            </label>
            <input
              type="range"
              min={0}
              max={100}
              value={state.customTables}
              onChange={(e) =>
                onChange({ customTables: Number(e.target.value) })
              }
              className="w-full accent-[#DD0B3B]"
            />
            <div className="mt-0.5 flex justify-between text-xs text-foreground/30">
              <span>0</span>
              <span>100</span>
            </div>
          </div>
          <div className="text-sm font-medium text-foreground/60">
            Summe:{" "}
            {formatCurrency(
              state.customChairs * 0.5 + state.customTables * 1.0
            )}
          </div>
        </div>
      )}
    </div>
  );
}
