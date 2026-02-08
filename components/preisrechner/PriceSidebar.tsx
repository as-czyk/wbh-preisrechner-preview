"use client";

import { useState } from "react";
import {
  PriceBreakdown,
  FormState,
  formatCurrency,
  ROOM_OPTIONS,
  getTarifLabel,
  calculateDuration,
} from "@/lib/pricing";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronUp, faChevronDown } from "@fortawesome/free-solid-svg-icons";

interface Props {
  prices: PriceBreakdown;
  state: FormState;
  mobile?: boolean;
}

function PriceRows({ prices }: { prices: PriceBreakdown }) {
  const rows: { label: string; value: number }[] = [
    { label: "Raummiete", value: prices.roomCost },
    { label: "Hausmeister", value: prices.caretakerCost },
    { label: "Bestuhlung", value: prices.seatingCost },
    { label: "Bistrotische", value: prices.bistroCost },
    { label: "Technik", value: prices.techCost },
    { label: "Personal", value: prices.staffCost },
    { label: "Kühlhaus", value: prices.coolRoomCost },
    { label: "Müllentsorgung", value: prices.wasteCost },
    { label: "Heizkosten", value: prices.heatingCost },
  ];

  return (
    <div className="space-y-1.5 text-sm">
      {rows
        .filter((r) => r.value > 0)
        .map((r) => (
          <div key={r.label} className="flex justify-between">
            <span className="text-foreground/70">{r.label}</span>
            <span className="font-medium">{formatCurrency(r.value)}</span>
          </div>
        ))}
      {rows.every((r) => r.value === 0) && (
        <p className="text-foreground/30 text-xs">Noch keine Positionen ausgewählt</p>
      )}
    </div>
  );
}

function PriceTotals({ prices }: { prices: PriceBreakdown }) {
  return (
    <>
      <div className="mt-4 space-y-1 border-t border-gray-200 pt-4 text-sm">
        <div className="flex justify-between">
          <span>Netto</span>
          <span className="font-medium">{formatCurrency(prices.subtotalNet)}</span>
        </div>
        <div className="flex justify-between text-foreground/50">
          <span>zzgl. 19 % MwSt</span>
          <span>{formatCurrency(prices.vat)}</span>
        </div>
      </div>
      <div className="mt-3 border-t-2 border-foreground pt-3">
        <div className="flex justify-between text-base font-bold">
          <span>Gesamt brutto</span>
          <span>{formatCurrency(prices.totalGross)}</span>
        </div>
      </div>
    </>
  );
}

function MetaInfo({ state }: { state: FormState }) {
  const duration = calculateDuration(state.timeFrom, state.timeTo);
  return (
    <div className="mt-4 space-y-1 border-t border-gray-100 pt-4 text-xs text-foreground/40">
      {state.purpose && <div>Tarif: {getTarifLabel(state.purpose)}</div>}
      {state.roomOption && (
        <div className="line-clamp-2">Räume: {ROOM_OPTIONS[state.roomOption].label}</div>
      )}
      {duration > 0 && <div>Dauer: {duration} Stunde{duration !== 1 ? "n" : ""}</div>}
    </div>
  );
}

export default function PriceSidebar({ prices, state, mobile }: Props) {
  const [expanded, setExpanded] = useState(false);

  if (mobile) {
    return (
      <div className="border-t border-gray-200 bg-white shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
        <button
          onClick={() => setExpanded((p) => !p)}
          className="flex w-full items-center justify-between px-5 py-3.5"
        >
          <span className="text-sm font-bold">
            Gesamt: {formatCurrency(prices.totalGross)}
          </span>
          <FontAwesomeIcon
            icon={expanded ? faChevronDown : faChevronUp}
            className="w-3 text-foreground/40"
          />
        </button>
        {expanded && (
          <div className="max-h-[60vh] overflow-y-auto px-5 pb-5">
            <PriceRows prices={prices} />
            <PriceTotals prices={prices} />
            <MetaInfo state={state} />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h3 className="mb-4 text-lg font-semibold">Deine Kostenübersicht</h3>
      <PriceRows prices={prices} />
      <PriceTotals prices={prices} />
      <MetaInfo state={state} />
    </div>
  );
}
