// Vehicle types are configuration, not code. Adding "Van", "Lorry" or "Heavy
// machinery" = adding a row here (stored in DB, edited in Admin → Vehicle types).
// Forms, filters, listing specs and inspection checklists are generated from it.

export type FieldType = "text" | "number" | "select" | "boolean";
export type TypeField = { key: string; label: string; type: FieldType; options?: string[]; required?: boolean; filterable?: boolean };

export type VehicleTypeDef = {
  id: string;
  name: string;
  status: "Live" | "Draft";
  checklistItems: number;
  listings: number;
  fields: TypeField[];
};

const common: TypeField[] = [
  { key: "make", label: "Make", type: "text", required: true, filterable: true },
  { key: "model", label: "Model", type: "text", required: true, filterable: true },
  { key: "year", label: "Year of manufacture", type: "number", required: true, filterable: true },
  { key: "mileage", label: "Mileage (km)", type: "number", required: true, filterable: true },
  { key: "fuel", label: "Fuel", type: "select", options: ["Petrol", "Diesel", "Hybrid", "Electric"], required: true, filterable: true },
];

export const vehicleTypes: VehicleTypeDef[] = [
  {
    id: "bike", name: "Motorbike", status: "Live", checklistItems: 82, listings: 6,
    fields: [
      ...common,
      { key: "bikeType", label: "Type", type: "select", options: ["Scooter", "Commuter", "Street", "Sport", "Off-road"], filterable: true },
      { key: "brakes", label: "Brakes", type: "select", options: ["Drum / Drum", "Disc / Drum", "Disc / Disc", "Disc / Disc, ABS"] },
      { key: "starter", label: "Starter", type: "select", options: ["Kick", "Self", "Self + kick"] },
    ],
  },
  {
    id: "three-wheeler", name: "Three-wheeler", status: "Live", checklistItems: 96, listings: 4,
    fields: [
      ...common,
      { key: "twType", label: "Body", type: "select", options: ["Passenger", "Goods"], required: true, filterable: true },
      { key: "stroke", label: "Engine", type: "select", options: ["2-stroke", "4-stroke"], filterable: true },
      { key: "meter", label: "Taxi meter fitted", type: "boolean" },
      { key: "payload", label: "Payload (kg) — goods only", type: "number" },
    ],
  },
  {
    id: "car", name: "Car", status: "Live", checklistItems: 150, listings: 6,
    fields: [
      ...common,
      { key: "body", label: "Body", type: "select", options: ["Hatchback", "Sedan", "Wagon", "Crossover", "SUV", "Kei"], required: true, filterable: true },
      { key: "transmission", label: "Transmission", type: "select", options: ["Auto", "Manual"], required: true, filterable: true },
      { key: "seats", label: "Seats", type: "number" },
      { key: "battery", label: "Hybrid/EV battery health (%)", type: "number" },
    ],
  },
  {
    id: "van", name: "Van", status: "Draft", checklistItems: 140, listings: 0,
    fields: [
      ...common,
      { key: "roof", label: "Roof", type: "select", options: ["Standard", "High roof"], filterable: true },
      { key: "seats", label: "Seats", type: "number" },
      { key: "dualAc", label: "Dual A/C", type: "boolean" },
    ],
  },
];
