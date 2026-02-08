import { FormState, formatCurrency } from "@/lib/pricing";

interface Props {
  state: FormState;
  onChange: (u: Partial<FormState>) => void;
}

export default function Step5Bistro({ state, onChange }: Props) {
  return (
    <div>
      <h2 className="text-xl font-semibold">
        Magst du Bistrotische im Foyer dazu?
      </h2>
      <p className="mt-2 text-sm text-foreground/50">
        Preis pro Tisch: 18,00 € netto
      </p>

      <div className="mt-6">
        <label className="mb-2 flex items-center justify-between text-sm">
          <span>Anzahl Bistrotische</span>
          <span className="font-semibold">{state.bistroTables}</span>
        </label>
        <input
          type="range"
          min={0}
          max={20}
          value={state.bistroTables}
          onChange={(e) => onChange({ bistroTables: Number(e.target.value) })}
          className="w-full accent-[#DD0B3B]"
        />
        <div className="mt-0.5 flex justify-between text-xs text-foreground/30">
          <span>0</span>
          <span>20</span>
        </div>
      </div>

      {state.bistroTables > 0 && (
        <div className="mt-4 rounded-lg bg-muted/40 px-4 py-3 text-sm">
          {state.bistroTables} × 18,00 € ={" "}
          <strong>{formatCurrency(state.bistroTables * 18)}</strong>
        </div>
      )}
    </div>
  );
}
