import { FormState, RoomOption, ROOM_OPTIONS, ROOM_KEYS, formatCurrency } from "@/lib/pricing";

interface Props {
  state: FormState;
  onChange: (u: Partial<FormState>) => void;
}

export default function Step2Room({ state, onChange }: Props) {
  return (
    <div>
      <h2 className="text-xl font-semibold">Welche Räume benötigst du?</h2>
      <select
        value={state.roomOption ?? ""}
        onChange={(e) =>
          onChange({
            roomOption: (e.target.value || null) as RoomOption | null,
          })
        }
        className="mt-6 w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
      >
        <option value="">Bitte auswählen…</option>
        {ROOM_KEYS.map((key) => (
          <option key={key} value={key}>
            {ROOM_OPTIONS[key].label}
          </option>
        ))}
      </select>

      {state.roomOption && (
        <div className="mt-4 rounded-lg bg-muted/40 px-4 py-3 text-sm text-foreground/70">
          Grundpreis (bis 5 h):{" "}
          <strong>{formatCurrency(ROOM_OPTIONS[state.roomOption].base5h)}</strong>
          {" · "}Folgestunde:{" "}
          <strong>{formatCurrency(ROOM_OPTIONS[state.roomOption].hourlyExtra)}</strong>
          <br />
          <span className="text-xs text-foreground/40">
            Preise netto, gewerblicher Basistarif – dein Tarif-Faktor wird automatisch angewendet.
          </span>
        </div>
      )}
    </div>
  );
}
