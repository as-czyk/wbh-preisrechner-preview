// ── Types ──────────────────────────────────────────────────────────────────────

export type Purpose = "nonprofit" | "private" | "commercial" | "corporate";
export type RoomOption =
  | "a" | "b" | "c" | "d" | "e" | "f"
  | "g" | "h" | "i" | "j" | "k";

export interface FormState {
  purpose: Purpose | null;
  roomOption: RoomOption | null;
  timeFrom: string;
  timeTo: string;
  seatingOption: string;
  customChairs: number;
  customTables: number;
  bistroTables: number;
  techSound: boolean;
  techBeamer: boolean;
  techLighting: boolean;
  staffToilet: boolean;
  staffToiletHours: number;
  staffService: boolean;
  staffServiceHours: number;
  staffWardrobe: boolean;
  staffWardrobeHours: number;
  coolRoom: boolean;
  wasteDisposal: boolean;
  heatingPeriod: boolean;
}

export const initialFormState: FormState = {
  purpose: null,
  roomOption: null,
  timeFrom: "",
  timeTo: "",
  seatingOption: "",
  customChairs: 0,
  customTables: 0,
  bistroTables: 0,
  techSound: false,
  techBeamer: false,
  techLighting: false,
  staffToilet: false,
  staffToiletHours: 0,
  staffService: false,
  staffServiceHours: 0,
  staffWardrobe: false,
  staffWardrobeHours: 0,
  coolRoom: false,
  wasteDisposal: false,
  heatingPeriod: false,
};

// ── Purpose / Tariff ───────────────────────────────────────────────────────────

export function getTarifFactor(purpose: Purpose | null): number {
  switch (purpose) {
    case "nonprofit":  return 0.5;
    case "private":    return 0.75;
    case "commercial":
    case "corporate":  return 1.0;
    default:           return 1.0;
  }
}

export function getTarifLabel(purpose: Purpose | null): string {
  switch (purpose) {
    case "nonprofit":  return "Nichtgewerblich (50 %)";
    case "private":    return "Privatfeier (75 %)";
    case "commercial": return "Gewerblich (100 %)";
    case "corporate":  return "Firmenevent (100 %)";
    default:           return "–";
  }
}

export const PURPOSE_LABELS: Record<Purpose, string> = {
  nonprofit: "Nichtgewerbliche Vereinsveranstaltung",
  private: "Privatfeier",
  commercial: "Gewerbliche öffentliche Veranstaltung",
  corporate: "Firmenevent (öffentlich wie nicht öffentlich)",
};

// ── Room definitions ───────────────────────────────────────────────────────────

export interface RoomDef {
  label: string;
  base5h: number;
  hourlyExtra: number;
  heat5h: number;
  heatHourly: number;
  hasFoyer: boolean;
  hasLargeHall: boolean;
  hasBothHalls: boolean;
  isKollegOnly: boolean;
}

export const ROOM_OPTIONS: Record<RoomOption, RoomDef> = {
  a: { label: "Großer und kleiner Saal mit Bühne und Foyer",                    base5h: 925.00,  hourlyExtra: 92.50,  heat5h: 594.00, heatHourly: 59.40, hasFoyer: true,  hasLargeHall: true,  hasBothHalls: true,  isKollegOnly: false },
  b: { label: "Großer und kleiner Saal",                                         base5h: 616.50,  hourlyExtra: 61.65,  heat5h: 369.00, heatHourly: 36.90, hasFoyer: false, hasLargeHall: true,  hasBothHalls: true,  isKollegOnly: false },
  c: { label: "Großer Saal mit Bühne und Foyer",                                 base5h: 789.00,  hourlyExtra: 78.90,  heat5h: 510.00, heatHourly: 51.00, hasFoyer: true,  hasLargeHall: true,  hasBothHalls: false, isKollegOnly: false },
  d: { label: "Großer Saal",                                                     base5h: 480.50,  hourlyExtra: 48.05,  heat5h: 284.00, heatHourly: 28.40, hasFoyer: false, hasLargeHall: true,  hasBothHalls: false, isKollegOnly: false },
  e: { label: "Foyer",                                                           base5h: 232.00,  hourlyExtra: 23.20,  heat5h: 134.00, heatHourly: 13.40, hasFoyer: true,  hasLargeHall: false, hasBothHalls: false, isKollegOnly: false },
  f: { label: "Kollegräume",                                                     base5h: 187.50,  hourlyExtra: 18.75,  heat5h: 0,      heatHourly: 0,     hasFoyer: false, hasLargeHall: false, hasBothHalls: false, isKollegOnly: true  }, // TODO: Heizkosten für Kollegräume klären
  g: { label: "Großer und kleiner Saal mit Bühne und Foyer mit Kollegräumen",    base5h: 1112.50, hourlyExtra: 111.25, heat5h: 594.00, heatHourly: 59.40, hasFoyer: true,  hasLargeHall: true,  hasBothHalls: true,  isKollegOnly: false },
  h: { label: "Großer und kleiner Saal mit Kollegräumen",                        base5h: 804.00,  hourlyExtra: 80.40,  heat5h: 369.00, heatHourly: 36.90, hasFoyer: false, hasLargeHall: true,  hasBothHalls: true,  isKollegOnly: false },
  i: { label: "Großer Saal mit Bühne und Foyer mit Kollegräumen",                base5h: 976.50,  hourlyExtra: 97.65,  heat5h: 510.00, heatHourly: 51.00, hasFoyer: true,  hasLargeHall: true,  hasBothHalls: false, isKollegOnly: false },
  j: { label: "Großer Saal mit Kollegräumen",                                    base5h: 668.00,  hourlyExtra: 66.80,  heat5h: 284.00, heatHourly: 28.40, hasFoyer: false, hasLargeHall: true,  hasBothHalls: false, isKollegOnly: false },
  k: { label: "Foyer mit Kollegräumen",                                          base5h: 419.50,  hourlyExtra: 41.95,  heat5h: 134.00, heatHourly: 13.40, hasFoyer: true,  hasLargeHall: false, hasBothHalls: false, isKollegOnly: false },
};

export const ROOM_KEYS: RoomOption[] = ["a","b","c","d","e","f","g","h","i","j","k"];

// ── Seating definitions ────────────────────────────────────────────────────────

export interface SeatingDef {
  id: string;
  label: string;
  seats?: number;
  price: number;
  requiresBothHalls?: boolean;
  requiresLargeHall?: boolean;
  alwaysAvailable?: boolean;
  isCustom?: boolean;
}

export const SEATING_OPTIONS: SeatingDef[] = [
  // Both halls required (options a, b, g, h)
  { id: "full_bankett",     label: "Volle Bankettbestuhlung",                              seats: 468, price: 330.00,  requiresBothHalls: true },
  { id: "full_reihe",       label: "Volle Reihenbestuhlung",                               seats: 586, price: 293.00,  requiresBothHalls: true },
  { id: "full_parlament",   label: "Parlamentarische Bestuhlung",                          seats: 335, price: 296.50,  requiresBothHalls: true },
  { id: "full_gala",        label: "Galabestuhlung (runde Tische + Tischdecke)",            seats: 350, price: 1540.00, requiresBothHalls: true },
  // Large hall required (options a–d, g–j)
  { id: "small_bankett",    label: "Kleine Bankettbestuhlung",                             seats: 290, price: 204.00,  requiresLargeHall: true },
  { id: "small_reihe",      label: "Reihenbestuhlung klein",                               seats: 386, price: 193.00,  requiresLargeHall: true },
  { id: "small_parlament",  label: "Kleine Parlamentarische Bestuhlung",                   seats: 234, price: 206.00,  requiresLargeHall: true },
  { id: "small_gala",       label: "Kleine Galabestuhlung (runde Tische + Tischdecken)",   seats: 240, price: 1056.00, requiresLargeHall: true },
  // Always available
  { id: "empty",   label: "Leerer Saal",                                                            price: 0, alwaysAvailable: true },
  { id: "custom",  label: "Individuelle Bestuhlung (unter Vorbehalt der Fluchtwege)",                price: 0, alwaysAvailable: true, isCustom: true },
];

export function getAvailableSeating(roomOption: RoomOption | null): SeatingDef[] {
  if (!roomOption) return SEATING_OPTIONS.filter((o) => o.alwaysAvailable);
  const room = ROOM_OPTIONS[roomOption];
  return SEATING_OPTIONS.filter((o) => {
    if (o.alwaysAvailable) return true;
    if (o.requiresBothHalls) return room.hasBothHalls;
    if (o.requiresLargeHall) return room.hasLargeHall;
    return false;
  });
}

// ── Duration helpers ───────────────────────────────────────────────────────────

export function calculateDuration(from: string, to: string): number {
  if (!from || !to) return 0;
  const [fH, fM] = from.split(":").map(Number);
  const [tH, tM] = to.split(":").map(Number);
  let fromMin = fH * 60 + fM;
  let toMin = tH * 60 + tM;
  if (toMin <= fromMin) toMin += 24 * 60; // crosses midnight
  return Math.ceil((toMin - fromMin) / 60);
}

// ── Room helpers ───────────────────────────────────────────────────────────────

export function roomHasFoyer(option: RoomOption | null): boolean {
  return !!option && ROOM_OPTIONS[option].hasFoyer;
}

// ── Price calculation ──────────────────────────────────────────────────────────

export interface PriceBreakdown {
  roomCost: number;
  caretakerCost: number;
  seatingCost: number;
  bistroCost: number;
  techCost: number;
  staffCost: number;
  coolRoomCost: number;
  wasteCost: number;
  heatingCost: number;
  subtotalNet: number;
  vat: number;
  totalGross: number;
}

export function calculatePrices(state: FormState): PriceBreakdown {
  const factor = getTarifFactor(state.purpose);
  const duration = calculateDuration(state.timeFrom, state.timeTo);
  const extraHours = Math.max(0, duration - 5);

  // Room cost
  let roomCost = 0;
  if (state.roomOption) {
    const room = ROOM_OPTIONS[state.roomOption];
    roomCost = (room.base5h + extraHours * room.hourlyExtra) * factor;
  }

  // Caretaker – per hour, not for Kollegräume-only
  let caretakerCost = 0;
  if (state.roomOption && !ROOM_OPTIONS[state.roomOption].isKollegOnly && duration > 0) {
    const rate =
      state.purpose === "nonprofit" || state.purpose === "private" ? 38 : 42;
    caretakerCost = rate * duration;
  }

  // Seating
  let seatingCost = 0;
  if (state.seatingOption === "custom") {
    seatingCost = state.customChairs * 0.5 + state.customTables * 1.0;
  } else if (state.seatingOption) {
    const opt = SEATING_OPTIONS.find((o) => o.id === state.seatingOption);
    if (opt) seatingCost = opt.price;
  }

  // Bistro tables
  const bistroCost = state.bistroTables * 18;

  // Tech
  let techCost = 0;
  if (state.techSound) techCost += 350;
  if (state.techBeamer) techCost += 350;
  // Lichtanlage: 0 € – Preis wird vor Ort besprochen

  // Staff
  let staffCost = 0;
  if (state.staffToilet) staffCost += state.staffToiletHours * 29;
  if (state.staffService) staffCost += state.staffServiceHours * 33;
  // TODO: Garderobenkraft-Stundensatz klären – aktuell 29 €/h als Fallback
  if (state.staffWardrobe) staffCost += state.staffWardrobeHours * 29;

  // Cool room
  const coolRoomCost = state.coolRoom ? 100 : 0;

  // Waste disposal
  const wasteCost = state.wasteDisposal ? 168 : 0;

  // Heating
  let heatingCost = 0;
  if (state.heatingPeriod && state.roomOption) {
    const room = ROOM_OPTIONS[state.roomOption];
    heatingCost = (room.heat5h + extraHours * room.heatHourly) * factor;
  }

  const subtotalNet =
    roomCost +
    caretakerCost +
    seatingCost +
    bistroCost +
    techCost +
    staffCost +
    coolRoomCost +
    wasteCost +
    heatingCost;

  const vat = subtotalNet * 0.19;
  const totalGross = subtotalNet + vat;

  return {
    roomCost,
    caretakerCost,
    seatingCost,
    bistroCost,
    techCost,
    staffCost,
    coolRoomCost,
    wasteCost,
    heatingCost,
    subtotalNet,
    vat,
    totalGross,
  };
}

// ── Formatting ─────────────────────────────────────────────────────────────────

export function formatCurrency(amount: number): string {
  return (
    amount.toLocaleString("de-DE", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }) + " €"
  );
}
