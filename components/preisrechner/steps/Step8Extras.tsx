import { FormState } from "@/lib/pricing";

interface Props {
  state: FormState;
  onChange: (u: Partial<FormState>) => void;
}

function YesNo({
  name,
  value,
  onSelect,
  yesLabel,
  noLabel,
}: {
  name: string;
  value: boolean;
  onSelect: (v: boolean) => void;
  yesLabel: string;
  noLabel: string;
}) {
  return (
    <div className="flex gap-3">
      <label
        className={`flex-1 cursor-pointer rounded-lg border p-4 text-center text-sm font-medium transition-colors ${
          value
            ? "border-primary bg-primary/5"
            : "border-gray-200 hover:border-gray-300"
        }`}
      >
        <input
          type="radio"
          name={name}
          checked={value}
          onChange={() => onSelect(true)}
          className="sr-only"
        />
        {yesLabel}
      </label>
      <label
        className={`flex-1 cursor-pointer rounded-lg border p-4 text-center text-sm font-medium transition-colors ${
          !value
            ? "border-primary bg-primary/5"
            : "border-gray-200 hover:border-gray-300"
        }`}
      >
        <input
          type="radio"
          name={name}
          checked={!value}
          onChange={() => onSelect(false)}
          className="sr-only"
        />
        {noLabel}
      </label>
    </div>
  );
}

export default function Step8Extras({ state, onChange }: Props) {
  return (
    <div>
      <h2 className="text-xl font-semibold">Kühlhaus &amp; Müllentsorgung</h2>

      <div className="mt-6">
        <p className="mb-3 text-sm font-medium">
          Benötigst du das Kühlhaus und die Kühlschränke?
        </p>
        <YesNo
          name="coolRoom"
          value={state.coolRoom}
          onSelect={(v) => onChange({ coolRoom: v })}
          yesLabel="Ja – 100,00 €"
          noLabel="Nein"
        />
      </div>

      <div className="mt-8">
        <p className="mb-3 text-sm font-medium">
          Nimmst du deinen Müll mit oder sollen wir den für dich entsorgen?
        </p>
        <YesNo
          name="waste"
          value={state.wasteDisposal}
          onSelect={(v) => onChange({ wasteDisposal: v })}
          yesLabel="Bitte entsorgen – 168,00 €"
          noLabel="Ich entsorge selbst"
        />
      </div>
    </div>
  );
}
