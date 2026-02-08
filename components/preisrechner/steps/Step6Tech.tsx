import { FormState } from "@/lib/pricing";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleInfo } from "@fortawesome/free-solid-svg-icons";

interface Props {
  state: FormState;
  onChange: (u: Partial<FormState>) => void;
}

export default function Step6Tech({ state, onChange }: Props) {
  return (
    <div>
      <h2 className="text-xl font-semibold">
        Welche technischen Geräte benötigst du?
      </h2>
      <p className="mt-2 text-sm text-foreground/50">
        Es wird kein technisches Personal dazugebucht. Die technische Planung
        und die damit verbundenen Kosten müssen vor Ort besprochen werden.
      </p>

      <div className="mt-6 space-y-3">
        {/* Tonanlage */}
        <label
          className={`flex cursor-pointer items-center justify-between rounded-lg border p-4 transition-colors ${
            state.techSound ? "border-primary bg-primary/5" : "border-gray-200 hover:border-gray-300"
          }`}
        >
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={state.techSound}
              onChange={(e) => onChange({ techSound: e.target.checked })}
              className="accent-[#DD0B3B]"
            />
            <span className="text-sm font-medium">Tonanlage</span>
          </div>
          <span className="text-sm text-foreground/60">350,00 € (Pauschale)</span>
        </label>

        {/* Beamer */}
        <label
          className={`flex cursor-pointer items-center justify-between rounded-lg border p-4 transition-colors ${
            state.techBeamer ? "border-primary bg-primary/5" : "border-gray-200 hover:border-gray-300"
          }`}
        >
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={state.techBeamer}
              onChange={(e) => onChange({ techBeamer: e.target.checked })}
              className="accent-[#DD0B3B]"
            />
            <span className="text-sm font-medium">
              Beamer (2× inkl. Leinwand)
            </span>
          </div>
          <span className="text-sm text-foreground/60">350,00 € (Pauschale)</span>
        </label>

        {/* Lichtanlage */}
        <label
          className={`flex cursor-pointer items-center justify-between rounded-lg border p-4 transition-colors ${
            state.techLighting ? "border-primary bg-primary/5" : "border-gray-200 hover:border-gray-300"
          }`}
        >
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={state.techLighting}
              onChange={(e) => onChange({ techLighting: e.target.checked })}
              className="accent-[#DD0B3B]"
            />
            <span className="text-sm font-medium">Lichtanlage</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-foreground/40">
            <FontAwesomeIcon icon={faCircleInfo} className="w-3" />
            <span>Preis wird vor Ort besprochen</span>
          </div>
        </label>
      </div>
    </div>
  );
}
