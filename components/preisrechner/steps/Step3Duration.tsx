import { FormState, calculateDuration } from "@/lib/pricing";

interface Props {
  state: FormState;
  onChange: (u: Partial<FormState>) => void;
}

export default function Step3Duration({ state, onChange }: Props) {
  const duration = calculateDuration(state.timeFrom, state.timeTo);

  return (
    <div>
      <h2 className="text-xl font-semibold">
        Wie lange benötigst du deine/n ausgewählte/n Räume/Raum?
      </h2>
      <p className="mt-2 text-sm text-foreground/50">
        Wichtig: Es gilt nicht der Eventzeitraum, sondern der Zeitraum, in dem
        Sie vor Ort sind!
      </p>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium">Von</label>
          <input
            type="time"
            value={state.timeFrom}
            onChange={(e) => onChange({ timeFrom: e.target.value })}
            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium">Bis</label>
          <input
            type="time"
            value={state.timeTo}
            onChange={(e) => onChange({ timeTo: e.target.value })}
            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>

      {duration > 0 && (
        <div className="mt-4 rounded-lg bg-muted/40 px-4 py-3 text-sm">
          Berechnete Dauer:{" "}
          <strong>
            {duration} Stunde{duration !== 1 ? "n" : ""}
          </strong>
          {duration > 5 && (
            <span className="text-foreground/60">
              {" "}
              (5 h Grundzeit + {duration - 5} Folgestunde
              {duration - 5 !== 1 ? "n" : ""})
            </span>
          )}
        </div>
      )}
    </div>
  );
}
