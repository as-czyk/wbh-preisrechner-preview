import {
  FormState,
  PriceBreakdown,
  formatCurrency,
  ROOM_OPTIONS,
  SEATING_OPTIONS,
  PURPOSE_LABELS,
  getTarifLabel,
  calculateDuration,
} from "@/lib/pricing";

interface Props {
  state: FormState;
  prices: PriceBreakdown;
}

function Row({
  label,
  value,
  price,
  bold,
  muted,
  large,
}: {
  label: string;
  value?: string;
  price?: number;
  bold?: boolean;
  muted?: boolean;
  large?: boolean;
}) {
  return (
    <div
      className={`flex justify-between gap-4 ${bold ? "font-semibold" : ""} ${
        muted ? "text-foreground/50" : ""
      } ${large ? "text-base" : ""}`}
    >
      <span>{label}</span>
      <span className="shrink-0 text-right">
        {value ?? (price !== undefined ? formatCurrency(price) : "")}
      </span>
    </div>
  );
}

export default function Step10Summary({ state, prices }: Props) {
  const duration = calculateDuration(state.timeFrom, state.timeTo);

  const seatingLabel =
    state.seatingOption === "custom"
      ? `Individuell (${state.customChairs} Stühle, ${state.customTables} Tische)`
      : SEATING_OPTIONS.find((o) => o.id === state.seatingOption)?.label ?? "–";

  const techItems: string[] = [];
  if (state.techSound) techItems.push("Tonanlage");
  if (state.techBeamer) techItems.push("Beamer");
  if (state.techLighting) techItems.push("Lichtanlage (Preis vor Ort)");

  const staffItems: string[] = [];
  if (state.staffToilet)
    staffItems.push(`Toilettenkraft (${state.staffToiletHours} h)`);
  if (state.staffService)
    staffItems.push(`Servicekraft (${state.staffServiceHours} h)`);
  if (state.staffWardrobe)
    staffItems.push(`Garderobenkraft (${state.staffWardrobeHours} h)`);

  const generateMailto = () => {
    const lines = [
      `Veranstaltungszweck: ${state.purpose ? PURPOSE_LABELS[state.purpose] : "–"}`,
      `Tarif: ${getTarifLabel(state.purpose)}`,
      `Räume: ${state.roomOption ? ROOM_OPTIONS[state.roomOption].label : "–"}`,
      `Zeitraum: ${state.timeFrom || "–"} bis ${state.timeTo || "–"} (${duration} Stunden)`,
      `Bestuhlung: ${seatingLabel}`,
      "",
      "--- Kostenübersicht (netto) ---",
      `Raummiete: ${formatCurrency(prices.roomCost)}`,
      `Hausmeister: ${formatCurrency(prices.caretakerCost)}`,
      `Bestuhlung: ${formatCurrency(prices.seatingCost)}`,
    ];
    if (prices.bistroCost > 0)
      lines.push(
        `Bistrotische: ${state.bistroTables}× – ${formatCurrency(prices.bistroCost)}`
      );
    if (techItems.length > 0)
      lines.push(`Technik: ${techItems.join(", ")} – ${formatCurrency(prices.techCost)}`);
    if (staffItems.length > 0)
      lines.push(`Personal: ${staffItems.join(", ")} – ${formatCurrency(prices.staffCost)}`);
    if (prices.coolRoomCost > 0)
      lines.push(`Kühlhaus: ${formatCurrency(prices.coolRoomCost)}`);
    if (prices.wasteCost > 0)
      lines.push(`Müllentsorgung: ${formatCurrency(prices.wasteCost)}`);
    if (prices.heatingCost > 0)
      lines.push(`Heizkosten: ${formatCurrency(prices.heatingCost)}`);

    lines.push(
      "",
      `Netto: ${formatCurrency(prices.subtotalNet)}`,
      `zzgl. 19 % MwSt: ${formatCurrency(prices.vat)}`,
      `Gesamt brutto: ${formatCurrency(prices.totalGross)}`
    );

    return `mailto:info@stadt-muehlheim.de?subject=${encodeURIComponent(
      "Unverbindliche Anfrage – Willy-Brandt-Halle"
    )}&body=${encodeURIComponent(lines.join("\n"))}`;
  };

  return (
    <div>
      <h2 className="text-xl font-semibold">Zusammenfassung</h2>
      <p className="mt-1 text-sm text-foreground/50">
        Überprüfe deine Auswahl und sende eine unverbindliche Anfrage.
      </p>

      {/* Selections */}
      <div className="mt-6 space-y-2 text-sm">
        <Row
          label="Veranstaltungszweck"
          value={state.purpose ? PURPOSE_LABELS[state.purpose] : "–"}
        />
        <Row
          label="Räume"
          value={
            state.roomOption ? ROOM_OPTIONS[state.roomOption].label : "–"
          }
        />
        <Row
          label="Zeitraum"
          value={`${state.timeFrom || "–"} – ${state.timeTo || "–"} (${duration} h)`}
        />
        <Row label="Bestuhlung" value={seatingLabel} />
        {state.bistroTables > 0 && (
          <Row label="Bistrotische" value={`${state.bistroTables}×`} />
        )}
        {techItems.length > 0 && (
          <Row label="Technik" value={techItems.join(", ")} />
        )}
        {staffItems.length > 0 && (
          <Row label="Personal" value={staffItems.join(", ")} />
        )}
        <Row
          label="Kühlhaus"
          value={state.coolRoom ? "Ja" : "Nein"}
        />
        <Row
          label="Müllentsorgung"
          value={state.wasteDisposal ? "Bitte entsorgen" : "Selbst"}
        />
        <Row
          label="Heizperiode"
          value={state.heatingPeriod ? "Ja" : "Nein"}
        />
      </div>

      {/* Price breakdown */}
      <div className="mt-6 space-y-2 border-t border-gray-200 pt-6 text-sm">
        {prices.roomCost > 0 && <Row label="Raummiete" price={prices.roomCost} />}
        {prices.caretakerCost > 0 && (
          <Row label="Hausmeister" price={prices.caretakerCost} />
        )}
        {prices.seatingCost > 0 && (
          <Row label="Bestuhlung" price={prices.seatingCost} />
        )}
        {prices.bistroCost > 0 && (
          <Row label="Bistrotische" price={prices.bistroCost} />
        )}
        {prices.techCost > 0 && <Row label="Technik" price={prices.techCost} />}
        {prices.staffCost > 0 && (
          <Row label="Personal" price={prices.staffCost} />
        )}
        {prices.coolRoomCost > 0 && (
          <Row label="Kühlhaus" price={prices.coolRoomCost} />
        )}
        {prices.wasteCost > 0 && (
          <Row label="Müllentsorgung" price={prices.wasteCost} />
        )}
        {prices.heatingCost > 0 && (
          <Row label="Heizkosten" price={prices.heatingCost} />
        )}
      </div>

      <div className="mt-4 space-y-1 border-t border-gray-200 pt-4 text-sm">
        <Row label="Netto" price={prices.subtotalNet} bold />
        <Row label="zzgl. 19 % MwSt" price={prices.vat} muted />
      </div>
      <div className="mt-3 border-t-2 border-foreground pt-3 text-sm">
        <Row label="Gesamt brutto" price={prices.totalGross} bold large />
      </div>

      <a
        href={generateMailto()}
        className="mt-8 block w-full rounded-lg bg-primary py-3.5 text-center text-sm font-semibold text-white transition-colors hover:bg-primary/90"
      >
        Unverbindliche Anfrage senden
      </a>
    </div>
  );
}
