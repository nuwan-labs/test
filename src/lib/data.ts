// Mock data for the UI prototype. In production this comes from the API
// (PostgreSQL via the inventory / CRM / sales services). Shapes here are the
// starting point for the domain model — refine them together with the UI.

export type CategoryId = "bike" | "three-wheeler" | "car" | "van";

export type VehicleStatus =
  | "Draft"
  | "Inspection"
  | "Reconditioning"
  | "Listed"
  | "Reserved"
  | "Sold";

export type Vehicle = {
  id: string;
  stockNo: string;
  category: CategoryId;
  make: string;
  model: string;
  variant: string;
  year: number;
  price: number; // LKR
  cost: number; // LKR, back-office only
  mileage: number; // km
  fuel: "Petrol" | "Diesel" | "Hybrid" | "Electric";
  transmission: "Manual" | "Auto";
  engineCc: number;
  color: string;
  colorHex: string;
  location: string;
  owners: number;
  regNo: string;
  status: VehicleStatus;
  daysInStock: number;
  inspectionScore: number; // out of 100
  featured?: boolean;
  badges: string[];
  attributes: Record<string, string>;
};

export const categories: {
  id: CategoryId;
  label: string;
  plural: string;
  blurb: string;
  enabled: boolean;
}[] = [
  { id: "bike", label: "Motorbike", plural: "Bikes", blurb: "Scooters, commuters & sport", enabled: true },
  { id: "three-wheeler", label: "Three-wheeler", plural: "Three-wheelers", blurb: "Passenger & goods carriers", enabled: true },
  { id: "car", label: "Car", plural: "Cars", blurb: "Hatchbacks, sedans & SUVs", enabled: true },
  { id: "van", label: "Van", plural: "Vans", blurb: "Coming soon — configured, not live", enabled: false },
];

export const branches = ["Colombo 05", "Kandy", "Galle", "Kurunegala", "Negombo"];

export const vehicles: Vehicle[] = [
  {
    id: "v-1001", stockNo: "CMB-1001", category: "car", make: "Toyota", model: "Aqua", variant: "S Grade",
    year: 2017, price: 7_450_000, cost: 6_780_000, mileage: 68_200, fuel: "Hybrid", transmission: "Auto",
    engineCc: 1500, color: "Pearl White", colorHex: "#e8e6df", location: "Colombo 05", owners: 1,
    regNo: "CAx-••21", status: "Listed", daysInStock: 12, inspectionScore: 94, featured: true,
    badges: ["Certified", "1 owner"], attributes: { Body: "Hatchback", Seats: "5", Airbags: "6", "Hybrid battery": "88% health" },
  },
  {
    id: "v-1002", stockNo: "KDY-1002", category: "car", make: "Suzuki", model: "Wagon R", variant: "FZ Stingray",
    year: 2018, price: 5_650_000, cost: 5_120_000, mileage: 54_900, fuel: "Hybrid", transmission: "Auto",
    engineCc: 660, color: "Silky Silver", colorHex: "#b9bec6", location: "Kandy", owners: 1,
    regNo: "CBx-••08", status: "Listed", daysInStock: 33, inspectionScore: 90, featured: true,
    badges: ["Certified", "Finance ready"], attributes: { Body: "Kei wagon", Seats: "4", Airbags: "2", "Hybrid battery": "92% health" },
  },
  {
    id: "v-1003", stockNo: "CMB-1003", category: "car", make: "Honda", model: "Vezel", variant: "e:HEV Z",
    year: 2021, price: 9_900_000, cost: 9_150_000, mileage: 81_500, fuel: "Hybrid", transmission: "Auto",
    engineCc: 1500, color: "Sand Khaki Pearl", colorHex: "#a29f8c", location: "Colombo 05", owners: 2,
    regNo: "CAx-••77", status: "Reserved", daysInStock: 21, inspectionScore: 88,
    badges: ["Reserved"], attributes: { Body: "Crossover", Seats: "5", Airbags: "6", "Hybrid battery": "84% health" },
  },
  {
    id: "v-1004", stockNo: "GLL-1004", category: "car", make: "Nissan", model: "Leaf", variant: "X 40kWh",
    year: 2019, price: 8_200_000, cost: 7_600_000, mileage: 39_800, fuel: "Electric", transmission: "Auto",
    engineCc: 0, color: "Pearl White", colorHex: "#ecebe6", location: "Galle", owners: 1,
    regNo: "CBx-••45", status: "Listed", daysInStock: 58, inspectionScore: 92, featured: true,
    badges: ["EV", "Certified"], attributes: { Body: "Hatchback", Seats: "5", "Battery SoH": "11/12 bars", Range: "~240 km" },
  },
  {
    id: "v-1005", stockNo: "KUR-1005", category: "car", make: "Perodua", model: "Axia", variant: "GXtra",
    year: 2015, price: 3_950_000, cost: 3_520_000, mileage: 98_000, fuel: "Petrol", transmission: "Auto",
    engineCc: 1000, color: "Glittering Silver", colorHex: "#b9bdc2", location: "Kurunegala", owners: 2,
    regNo: "CAx-••13", status: "Listed", daysInStock: 74, inspectionScore: 81,
    badges: ["Price drop"], attributes: { Body: "Hatchback", Seats: "5", Airbags: "2" },
  },
  {
    id: "v-1006", stockNo: "NEG-1006", category: "car", make: "Toyota", model: "Premio", variant: "G Superior",
    year: 2016, price: 11_500_000, cost: 10_700_000, mileage: 112_400, fuel: "Petrol", transmission: "Auto",
    engineCc: 1500, color: "Black Mica", colorHex: "#1f2328", location: "Negombo", owners: 2,
    regNo: "CAx-••90", status: "Reconditioning", daysInStock: 6, inspectionScore: 0,
    badges: [], attributes: { Body: "Sedan", Seats: "5", Airbags: "4" },
  },
  {
    id: "v-2001", stockNo: "CMB-2001", category: "three-wheeler", make: "Bajaj", model: "RE", variant: "4-stroke Petrol",
    year: 2020, price: 1_525_000, cost: 1_340_000, mileage: 41_300, fuel: "Petrol", transmission: "Manual",
    engineCc: 236, color: "Flame Red", colorHex: "#b3262e", location: "Colombo 05", owners: 1,
    regNo: "QAx-••55", status: "Listed", daysInStock: 9, inspectionScore: 89, featured: true,
    badges: ["Certified", "1 owner"], attributes: { Type: "Passenger", Seats: "3+1", "Meter fitted": "Yes", "Hood": "New canvas" },
  },
  {
    id: "v-2002", stockNo: "KDY-2002", category: "three-wheeler", make: "TVS", model: "King", variant: "Deluxe",
    year: 2019, price: 1_290_000, cost: 1_120_000, mileage: 56_700, fuel: "Petrol", transmission: "Manual",
    engineCc: 200, color: "Cream Yellow", colorHex: "#e8d47a", location: "Kandy", owners: 2,
    regNo: "QBx-••32", status: "Listed", daysInStock: 27, inspectionScore: 84,
    badges: ["Finance ready"], attributes: { Type: "Passenger", Seats: "3+1", "Meter fitted": "No", Hood: "Good" },
  },
  {
    id: "v-2003", stockNo: "GLL-2003", category: "three-wheeler", make: "Bajaj", model: "Maxima", variant: "Cargo",
    year: 2021, price: 1_780_000, cost: 1_590_000, mileage: 28_100, fuel: "Diesel", transmission: "Manual",
    engineCc: 470, color: "Leaf Green", colorHex: "#2e8b4a", location: "Galle", owners: 1,
    regNo: "QCx-••19", status: "Listed", daysInStock: 44, inspectionScore: 91,
    badges: ["Goods carrier"], attributes: { Type: "Goods", Payload: "500 kg", "Deck": "Steel, 1.7 m" },
  },
  {
    id: "v-2004", stockNo: "NEG-2004", category: "three-wheeler", make: "Bajaj", model: "RE", variant: "2-stroke",
    year: 2012, price: 845_000, cost: 720_000, mileage: 142_000, fuel: "Petrol", transmission: "Manual",
    engineCc: 145, color: "Racing Green", colorHex: "#1f6b46", location: "Negombo", owners: 3,
    regNo: "QAx-••02", status: "Inspection", daysInStock: 3, inspectionScore: 0,
    badges: [], attributes: { Type: "Passenger", Seats: "3+1", "Meter fitted": "No" },
  },
  {
    id: "v-3001", stockNo: "CMB-3001", category: "bike", make: "Honda", model: "Dio", variant: "DLX",
    year: 2021, price: 585_000, cost: 505_000, mileage: 14_600, fuel: "Petrol", transmission: "Auto",
    engineCc: 110, color: "Pearl White", colorHex: "#ecebe6", location: "Colombo 05", owners: 1,
    regNo: "BJx-••84", status: "Listed", daysInStock: 5, inspectionScore: 95, featured: true,
    badges: ["Certified", "Low km"], attributes: { Type: "Scooter", Brakes: "Drum / CBS", Starter: "Self + kick" },
  },
  {
    id: "v-3002", stockNo: "KUR-3002", category: "bike", make: "Bajaj", model: "Pulsar", variant: "150 Twin Disc",
    year: 2020, price: 640_000, cost: 560_000, mileage: 27_300, fuel: "Petrol", transmission: "Manual",
    engineCc: 150, color: "Flame Red", colorHex: "#b3262e", location: "Kurunegala", owners: 1,
    regNo: "BHx-••61", status: "Listed", daysInStock: 18, inspectionScore: 87,
    badges: ["Finance ready"], attributes: { Type: "Street", Brakes: "Disc / Disc", Starter: "Self" },
  },
  {
    id: "v-3003", stockNo: "KDY-3003", category: "bike", make: "Yamaha", model: "FZ", variant: "V3 FI",
    year: 2022, price: 895_000, cost: 790_000, mileage: 9_800, fuel: "Petrol", transmission: "Manual",
    engineCc: 149, color: "Matte Black", colorHex: "#2b2b2b", location: "Kandy", owners: 1,
    regNo: "BKx-••27", status: "Listed", daysInStock: 11, inspectionScore: 96, featured: true,
    badges: ["Certified", "Low km"], attributes: { Type: "Street", Brakes: "Disc / Disc, ABS", Starter: "Self" },
  },
  {
    id: "v-3004", stockNo: "GLL-3004", category: "bike", make: "TVS", model: "Apache", variant: "RTR 160 4V",
    year: 2019, price: 610_000, cost: 548_000, mileage: 33_900, fuel: "Petrol", transmission: "Manual",
    engineCc: 160, color: "Racing Red", colorHex: "#c0262e", location: "Galle", owners: 2,
    regNo: "BGx-••50", status: "Listed", daysInStock: 63, inspectionScore: 82,
    badges: ["Price drop"], attributes: { Type: "Street", Brakes: "Disc / Drum", Starter: "Self" },
  },
  {
    id: "v-3005", stockNo: "CMB-3005", category: "bike", make: "Hero", model: "Pleasure", variant: "Plus",
    year: 2022, price: 455_000, cost: 398_000, mileage: 6_200, fuel: "Petrol", transmission: "Auto",
    engineCc: 110, color: "White & Red", colorHex: "#ecebe6", location: "Colombo 05", owners: 1,
    regNo: "BLx-••09", status: "Sold", daysInStock: 14, inspectionScore: 93,
    badges: ["Sold"], attributes: { Type: "Scooter", Brakes: "Drum / CBS", Starter: "Self + kick" },
  },
  {
    id: "v-3006", stockNo: "NEG-3006", category: "bike", make: "Honda", model: "CB Shine", variant: "SP",
    year: 2018, price: 0, cost: 0, mileage: 47_000, fuel: "Petrol", transmission: "Manual",
    engineCc: 125, color: "Black", colorHex: "#222", location: "Negombo", owners: 2,
    regNo: "BFx-••73", status: "Draft", daysInStock: 1, inspectionScore: 0,
    badges: [], attributes: { Type: "Commuter", Brakes: "Drum / Drum", Starter: "Self + kick" },
  },
];

export const publicVehicles = vehicles.filter((v) =>
  ["Listed", "Reserved"].includes(v.status),
);

export function getVehicle(id: string) {
  return vehicles.find((v) => v.id === id);
}

export function vehicleTitle(v: Pick<Vehicle, "year" | "make" | "model">) {
  return `${v.year} ${v.make} ${v.model}`;
}

export function formatLKR(n: number, compact = false) {
  if (compact) {
    if (n >= 1_000_000) return `Rs ${(n / 1_000_000).toFixed(n >= 10_000_000 ? 1 : 2)}M`;
    if (n >= 1_000) return `Rs ${Math.round(n / 1_000)}k`;
  }
  return "Rs " + n.toLocaleString("en-US");
}

export function formatKm(n: number) {
  return n.toLocaleString("en-US") + " km";
}

// ---------- CRM ----------
export type LeadStage = "New" | "Contacted" | "Test drive" | "Negotiation" | "Won" | "Lost";
export type Lead = {
  id: string;
  name: string;
  phone: string; // masked in UI by default (PII)
  vehicleId: string;
  source: "Website" | "PWA" | "Walk-in" | "Facebook" | "WhatsApp" | "Phone";
  stage: LeadStage;
  owner: string;
  ageHours: number;
  value: number;
  financing: boolean;
};

export const leads: Lead[] = [
  { id: "L-5521", name: "Kasun Perera", phone: "+94 77 ••• 4412", vehicleId: "v-1001", source: "PWA", stage: "New", owner: "Unassigned", ageHours: 1, value: 7_450_000, financing: true },
  { id: "L-5520", name: "Dilani Fernando", phone: "+94 71 ••• 0938", vehicleId: "v-3003", source: "Website", stage: "New", owner: "Unassigned", ageHours: 3, value: 895_000, financing: false },
  { id: "L-5517", name: "Mohamed Rizwan", phone: "+94 76 ••• 2201", vehicleId: "v-2001", source: "WhatsApp", stage: "Contacted", owner: "Sahan", ageHours: 9, value: 1_525_000, financing: true },
  { id: "L-5512", name: "Tharindu Silva", phone: "+94 70 ••• 7754", vehicleId: "v-1004", source: "Facebook", stage: "Contacted", owner: "Nimali", ageHours: 22, value: 8_200_000, financing: true },
  { id: "L-5508", name: "Ayesha Jayawardena", phone: "+94 77 ••• 1180", vehicleId: "v-1002", source: "Website", stage: "Test drive", owner: "Sahan", ageHours: 30, value: 5_650_000, financing: false },
  { id: "L-5503", name: "Ruwan Bandara", phone: "+94 72 ••• 6619", vehicleId: "v-3002", source: "Walk-in", stage: "Test drive", owner: "Kavindu", ageHours: 46, value: 640_000, financing: true },
  { id: "L-5499", name: "Shehan Wickrama", phone: "+94 71 ••• 3307", vehicleId: "v-1003", source: "Phone", stage: "Negotiation", owner: "Nimali", ageHours: 70, value: 9_900_000, financing: true },
  { id: "L-5490", name: "Priyanka Rathnayake", phone: "+94 75 ••• 8890", vehicleId: "v-2003", source: "PWA", stage: "Negotiation", owner: "Kavindu", ageHours: 96, value: 1_780_000, financing: false },
  { id: "L-5482", name: "Nuwan Gunasekara", phone: "+94 77 ••• 5023", vehicleId: "v-3005", source: "Website", stage: "Won", owner: "Sahan", ageHours: 160, value: 455_000, financing: false },
  { id: "L-5477", name: "Chathura Dias", phone: "+94 76 ••• 4471", vehicleId: "v-1005", source: "Facebook", stage: "Lost", owner: "Nimali", ageHours: 210, value: 3_950_000, financing: true },
];

// ---------- Procurement (buying from public / trade-ins) ----------
export type Submission = {
  id: string;
  seller: string;
  vehicle: string;
  category: CategoryId;
  asking: number;
  estimate: [number, number];
  stage: "Submitted" | "Valuation" | "Inspection booked" | "Offer sent" | "Purchased" | "Rejected";
  tradeIn: boolean;
  branch: string;
};

export const submissions: Submission[] = [
  { id: "S-881", seller: "Lahiru M.", vehicle: "2017 Toyota Vitz", category: "car", asking: 6_200_000, estimate: [5_650_000, 5_900_000], stage: "Submitted", tradeIn: false, branch: "Colombo 05" },
  { id: "S-880", seller: "Fathima N.", vehicle: "2019 Honda Grazia", category: "bike", asking: 520_000, estimate: [455_000, 490_000], stage: "Valuation", tradeIn: true, branch: "Kandy" },
  { id: "S-878", seller: "Sunil K.", vehicle: "2016 Bajaj RE 4S", category: "three-wheeler", asking: 1_150_000, estimate: [1_020_000, 1_090_000], stage: "Inspection booked", tradeIn: false, branch: "Galle" },
  { id: "S-874", seller: "Ishara P.", vehicle: "2015 Suzuki Alto", category: "car", asking: 3_400_000, estimate: [3_050_000, 3_250_000], stage: "Offer sent", tradeIn: true, branch: "Kurunegala" },
  { id: "S-869", seller: "Roshan A.", vehicle: "2020 Yamaha Ray ZR", category: "bike", asking: 480_000, estimate: [430_000, 460_000], stage: "Purchased", tradeIn: false, branch: "Negombo" },
  { id: "S-866", seller: "Gayan T.", vehicle: "2008 Toyota Corolla", category: "car", asking: 5_900_000, estimate: [4_100_000, 4_400_000], stage: "Rejected", tradeIn: false, branch: "Colombo 05" },
];

// ---------- Sales ----------
export type Deal = {
  id: string;
  customer: string;
  vehicleId: string;
  price: number;
  payment: "Cash" | "Bank transfer" | "Leasing" | "Card";
  financier?: string;
  stage: "Reservation" | "Documentation" | "Finance approval" | "Delivery" | "Completed";
  transfer: "Not started" | "Submitted to RMV" | "Completed";
  salesperson: string;
};

export const deals: Deal[] = [
  { id: "D-2207", customer: "Shehan Wickrama", vehicleId: "v-1003", price: 9_750_000, payment: "Leasing", financier: "LB Finance", stage: "Finance approval", transfer: "Not started", salesperson: "Nimali" },
  { id: "D-2206", customer: "Nuwan Gunasekara", vehicleId: "v-3005", price: 455_000, payment: "Cash", stage: "Completed", transfer: "Submitted to RMV", salesperson: "Sahan" },
  { id: "D-2204", customer: "Hasini de Silva", vehicleId: "v-2001", price: 1_500_000, payment: "Bank transfer", stage: "Documentation", transfer: "Not started", salesperson: "Kavindu" },
  { id: "D-2199", customer: "Amila Senanayake", vehicleId: "v-1002", price: 5_600_000, payment: "Leasing", financier: "Central Finance", stage: "Delivery", transfer: "Not started", salesperson: "Sahan" },
  { id: "D-2190", customer: "Ravi Kumar", vehicleId: "v-3002", price: 630_000, payment: "Card", stage: "Completed", transfer: "Completed", salesperson: "Kavindu" },
];

// ---------- Monthly metrics (12 months) ----------
export const monthly = [
  { m: "Jan", bike: 38, tw: 21, car: 14 },
  { m: "Feb", bike: 41, tw: 19, car: 12 },
  { m: "Mar", bike: 45, tw: 24, car: 17 },
  { m: "Apr", bike: 33, tw: 18, car: 11 },
  { m: "May", bike: 47, tw: 26, car: 18 },
  { m: "Jun", bike: 52, tw: 25, car: 16 },
  { m: "Jul", bike: 49, tw: 28, car: 20 },
  { m: "Aug", bike: 55, tw: 27, car: 19 },
  { m: "Sep", bike: 51, tw: 30, car: 22 },
  { m: "Oct", bike: 58, tw: 29, car: 21 },
  { m: "Nov", bike: 62, tw: 31, car: 24 },
  { m: "Dec", bike: 44, tw: 22, car: 15 },
];

// ---------- IAM ----------
export const roles = [
  "Super Admin",
  "Branch Manager",
  "Sales Executive",
  "Procurement Officer",
  "Inspector / Workshop",
  "Finance & Accounts",
  "Auditor (read-only)",
] as const;

export const permissions: { module: string; actions: Record<(typeof roles)[number], string> }[] = [
  { module: "Inventory", actions: { "Super Admin": "CRUD", "Branch Manager": "CRUD*", "Sales Executive": "R", "Procurement Officer": "CRU", "Inspector / Workshop": "RU", "Finance & Accounts": "R", "Auditor (read-only)": "R" } },
  { module: "Pricing & cost", actions: { "Super Admin": "CRUD", "Branch Manager": "RU*", "Sales Executive": "—", "Procurement Officer": "R", "Inspector / Workshop": "—", "Finance & Accounts": "R", "Auditor (read-only)": "R" } },
  { module: "Leads / CRM", actions: { "Super Admin": "CRUD", "Branch Manager": "CRUD*", "Sales Executive": "CRU (own)", "Procurement Officer": "—", "Inspector / Workshop": "—", "Finance & Accounts": "R", "Auditor (read-only)": "R" } },
  { module: "Sales & invoices", actions: { "Super Admin": "CRUD", "Branch Manager": "CRU*", "Sales Executive": "CR (own)", "Procurement Officer": "—", "Inspector / Workshop": "—", "Finance & Accounts": "CRU", "Auditor (read-only)": "R" } },
  { module: "Discount approval", actions: { "Super Admin": "≤ any", "Branch Manager": "≤ 5%", "Sales Executive": "≤ 1%", "Procurement Officer": "—", "Inspector / Workshop": "—", "Finance & Accounts": "—", "Auditor (read-only)": "—" } },
  { module: "Customer PII", actions: { "Super Admin": "R (unmask, logged)", "Branch Manager": "R (unmask, logged)", "Sales Executive": "R (masked)", "Procurement Officer": "R (masked)", "Inspector / Workshop": "—", "Finance & Accounts": "R (unmask, logged)", "Auditor (read-only)": "R (masked)" } },
  { module: "Users & roles", actions: { "Super Admin": "CRUD", "Branch Manager": "R", "Sales Executive": "—", "Procurement Officer": "—", "Inspector / Workshop": "—", "Finance & Accounts": "—", "Auditor (read-only)": "R" } },
  { module: "Audit log", actions: { "Super Admin": "R", "Branch Manager": "R*", "Sales Executive": "—", "Procurement Officer": "—", "Inspector / Workshop": "—", "Finance & Accounts": "—", "Auditor (read-only)": "R + export" } },
];

export const staff = [
  { name: "Pawan Jayasuriya", email: "pawan@••••.lk", role: "Super Admin", branch: "All", mfa: "Passkey", lastActive: "2 min ago", status: "Active" },
  { name: "Nimali Herath", email: "nimali@••••.lk", role: "Branch Manager", branch: "Colombo 05", mfa: "Authenticator", lastActive: "14 min ago", status: "Active" },
  { name: "Sahan Abeysekara", email: "sahan@••••.lk", role: "Sales Executive", branch: "Kandy", mfa: "Authenticator", lastActive: "1 h ago", status: "Active" },
  { name: "Kavindu Rajapaksha", email: "kavindu@••••.lk", role: "Sales Executive", branch: "Kurunegala", mfa: "SMS OTP", lastActive: "3 h ago", status: "Active" },
  { name: "Ruvini Kumari", email: "ruvini@••••.lk", role: "Finance & Accounts", branch: "All", mfa: "Passkey", lastActive: "Yesterday", status: "Active" },
  { name: "Asanka Mendis", email: "asanka@••••.lk", role: "Inspector / Workshop", branch: "Galle", mfa: "Not enrolled", lastActive: "6 days ago", status: "Locked" },
];

export const auditLog = [
  { at: "14:52:10", actor: "nimali@", action: "price.update", target: "CMB-1001", detail: "7,600,000 → 7,450,000 (−2.0%)", ip: "112.134.x.x", risk: "low" },
  { at: "14:40:02", actor: "sahan@", action: "pii.unmask.denied", target: "L-5508", detail: "Role lacks permission", ip: "175.157.x.x", risk: "medium" },
  { at: "14:31:47", actor: "system", action: "auth.login.blocked", target: "admin@", detail: "7 failed attempts — account throttled", ip: "45.83.x.x (NL)", risk: "high" },
  { at: "14:12:33", actor: "ruvini@", action: "invoice.issue", target: "INV-24-0918", detail: "D-2206 · Rs 455,000", ip: "112.134.x.x", risk: "low" },
  { at: "13:58:05", actor: "pawan@", action: "role.assign", target: "kavindu@", detail: "+ Sales Executive (Kurunegala)", ip: "112.134.x.x", risk: "medium" },
  { at: "13:44:19", actor: "kavindu@", action: "deal.discount.request", target: "D-2204", detail: "1.6% — needs Branch Manager", ip: "123.231.x.x", risk: "low" },
  { at: "13:20:51", actor: "system", action: "backup.verify", target: "pg-primary", detail: "PITR snapshot restored to staging OK", ip: "—", risk: "low" },
  { at: "12:05:12", actor: "nimali@", action: "export.csv", target: "leads (42 rows)", detail: "PII masked, watermark applied", ip: "112.134.x.x", risk: "medium" },
];
