const noise = (at: number) => {
  const value = Math.sin(at * 12.9898 + 78.233) * 43758.5453;
  return value - Math.floor(value);
};
const round = (value: number, places = 0) => Number(value.toFixed(places));
export const money = (value: unknown) => `${Number(value) < 0 ? "-" : ""}$${Math.abs(Number(value))}k`;
export const percent = (share: number | undefined) => `${Math.round((share ?? 0) * 100)}%`;
const from = (start: string, days: number) => new Date(new Date(`${start}T00:00`).getTime() + days * 864e5);

const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const MONTHS = MONTH_NAMES.map((month, at) => ({
  month,
  sales: [32, 41, 38, 52, 61, 58, 72, 69, 80, 76, 91, 104][at],
  costs: [28, 30, 33, 35, 41, 44, 47, 52, 50, 57, 61, 66][at],
  fees: [9, 12, 8, 14, 11, 16, 13, 18, 15, 17, 21, 19][at],
  profit: [4, 11, -5, 17, 20, -14, 25, 17, 30, 19, -8, 38][at],
  visits: [1840, 2010, 1960, 2380, 2650, 2590, 3120, 2980, 3340, 3270, 3810, 4260][at]
}));
export const HALF = MONTHS.slice(0, 6);

export const DAYS = Array.from({ length: 120 }, (_, at) => ({
  day: from("2026-01-01", at),
  visits: round(420 + 170 * Math.sin(at / 9) + at * 4 + 90 * noise(at))
}));

export const DEVICES = [
  { device: "Phone", share: 54 }, { device: "Laptop", share: 27 }, { device: "Tablet", share: 10 }, { device: "TV", share: 6 }, { device: "Watch", share: 3 }
];
export const PHONES = [
  { system: "iPhone", device: "Phone", share: 31 }, { system: "Android", device: "Phone", share: 23 }, { system: "Mac", device: "Laptop", share: 11 },
  { system: "Windows", device: "Laptop", share: 16 }, { system: "iPad", device: "Tablet", share: 10 }, { system: "Smart TV", device: "TV", share: 6 }, { system: "Watch", device: "Watch", share: 3 }
];
export const REASONS = [
  { reason: "Delivery took too long", count: 184 }, { reason: "Wrong size", count: 142 }, { reason: "Changed their mind", count: 97 }, { reason: "Arrived damaged", count: 61 }, { reason: "Other", count: 38 }
];
export const STAGES = [{ stage: "Visited", people: 5200 }, { stage: "Signed up", people: 2900 }, { stage: "Tried it", people: 1700 }, { stage: "Paid", people: 640 }];
export const TASKS = [
  { task: "Research", start: "2026-03-02", end: "2026-03-13", who: "Ada" }, { task: "Design", start: "2026-03-09", end: "2026-03-27", who: "Grace" },
  { task: "Build", start: "2026-03-23", end: "2026-04-24", who: "Alan" }, { task: "Test", start: "2026-04-13", end: "2026-05-01", who: "Ada" }, { task: "Launch", start: "2026-05-01", end: "2026-05-08", who: "Grace" }
];
export const GOALS = [
  { goal: "Revenue", actual: 78, target: 85, poor: 45, fair: 70, good: 100 }, { goal: "Orders", actual: 64, target: 55, poor: 50, fair: 75, good: 100 }, { goal: "Reviews", actual: 32, target: 40, poor: 35, fair: 60, good: 100 }
];
export const AGES = [[0, 10, 12], [10, 20, 28], [20, 30, 54], [30, 40, 47], [40, 50, 33], [50, 60, 19], [60, 70, 8]].map(([from, to, people]) => ({ from, to, people }));
export const PRICES = Array.from({ length: 22 }, (_, at) => {
  const middle = 100 + 12 * Math.sin(at / 4) + at * 0.6;
  const [open, close] = [middle + noise(at) * 6 - 3, middle + noise(at + 50) * 6 - 3];
  return { day: from("2026-02-02", at), open: round(open, 2), close: round(close, 2), low: round(Math.min(open, close) - noise(at + 90) * 4, 2), high: round(Math.max(open, close) + noise(at + 130) * 4, 2) };
});
export const WEATHER = [["Mon", 9, 17], ["Tue", 11, 19], ["Wed", 12, 24], ["Thu", 14, 23], ["Fri", 10, 18], ["Sat", 8, 15], ["Sun", 9, 21]].map(([day, low, high]) => ({ day: String(day), low: Number(low), high: Number(high) }));
export const RINGS = [{ ring: "Move", done: 0.82 }, { ring: "Exercise", done: 0.55 }, { ring: "Stand", done: 0.92 }];

export const PLANS = ["Storage", "Support", "Security", "Sharing", "Price", "Speed"].map((quality, at) => ({ quality, basic: [40, 35, 70, 50, 95, 55][at], team: [87, 75, 85, 90, 45, 80][at] }));
export const GENRES = [["jazz", "Jazz"], ["rock", "Rock"], ["folk", "Folk"], ["dance", "Dance"]] as const;
export const SPENDING = [["costs", "Costs"], ["sales", "Sales"], ["fees", "Fees"]] as const;
export const LISTENING = MONTH_NAMES.map((month, at) => ({
  month, jazz: round(30 + 14 * Math.sin(at / 1.7)), rock: round(38 + 16 * Math.cos(at / 2.1)), folk: round(22 + 9 * Math.sin(at / 1.3 + 2)), dance: round(26 + 15 * Math.sin(at / 2.6 + 4))
}));
export const SENSOR = Array.from({ length: 24 }, (_, hour) => ({ hour: `${String(hour).padStart(2, "0")}:00`, degrees: [6, 7, 8, 15, 16].includes(hour) ? null : round(18 + 6 * Math.sin((hour - 8) / 4) + noise(hour), 1) }));
export const FORECAST = MONTHS.map(({ month, sales }, at) => ({ month, sold: at < 8 ? sales : null, expected: at < 7 ? null : sales, low: at < 7 ? null : sales - (at - 7) * 6, high: at < 7 ? null : sales + (at - 7) * 6 }));

export const RUNNERS = Array.from({ length: 110 }, (_, at) => {
  const training = 1 + noise(at) * 9;
  return { training: round(training, 1), pace: round(7.4 - training * 0.24 + (noise(at + 400) - 0.5) * 1.5, 2), club: at % 3 ? "Club runners" : "New runners" };
});
export const COUNTRIES = Array.from({ length: 18 }, (_, at) => ({
  country: `Region ${at + 1}`, income: round(6 + noise(at + 40) * 58), years: round(62 + noise(at + 40) * 17 + noise(at + 80) * 6, 1), people: round(4 + noise(at + 120) * 120)
}));
export const EVENTS = [
  { what: "Kickoff", when: "2026-01-12", note: "Four people, one whiteboard" }, { what: "First beta", when: "2026-03-18", note: "200 testers" }, { what: "Launch", when: "2026-05-27", note: "Open to everyone" },
  { what: "10,000 users", when: "2026-08-04", note: "Two months early" }, { what: "Version 2", when: "2026-10-20", note: "Teams and sharing" }
];
export const SCORES = [["AL", "Ada", 72, 88], ["AT", "Alan", 64, 91], ["GH", "Grace", 85, 79], ["KJ", "Katherine", 93, 95], ["BL", "Barbara", 55, 70], ["EH", "Edith", 78, 62]].map(([initials, name, design, code]) => ({ initials: String(initials), name: String(name), design: Number(design), code: Number(code) }));

export const HOURS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].flatMap((day, row) =>
  Array.from({ length: 12 }, (_, at) => ({ day, hour: String(8 + at), orders: round((Math.sin((at - 2) / 3) + 1.1) * 20 * (row < 5 ? 1.4 : 0.5) + noise(row * 13 + at) * 12) }))
);
export const CHANGES = ["North", "East", "South", "West"].flatMap((region, row) => MONTH_NAMES.slice(0, 6).map((month, at) => ({ region, month, change: round((noise(row * 7 + at * 3 + 2) - 0.45) * 26) })));
export const COMMITS = Array.from({ length: 26 * 7 }, (_, at) => ({ week: `W${Math.floor(at / 7) + 1}`, day: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][at % 7], commits: noise(at + 7) < 0.3 ? 0 : round(noise(at) * (at % 7 > 4 ? 4 : 12)) }));

const GROUPS = ["Design", "Product", "Platform"];
export const STAFF = ["Ana", "Ben", "Cho", "Dee", "Eli", "Fay", "Gus", "Hal", "Ivy", "Jo", "Kai", "Lea", "Max", "Nia", "Oz", "Pia"].map((person, at) => ({ person, group: GROUPS[at % 3], projects: 2 + ((at * 7) % 11) }));
export const PAIRS = [
  ["Ana", "Ben"], ["Ana", "Cho"], ["Ana", "Dee"], ["Dee", "Gus"], ["Gus", "Jo"], ["Jo", "Max"], ["Ben", "Eli"], ["Eli", "Hal"], ["Hal", "Kai"], ["Cho", "Fay"], ["Fay", "Ivy"], ["Ivy", "Lea"],
  ["Ana", "Max"], ["Nia", "Ben"], ["Nia", "Kai"], ["Oz", "Cho"], ["Oz", "Ivy"], ["Pia", "Dee"], ["Pia", "Jo"], ["Pia", "Ana"], ["Eli", "Cho"]
].map(([source, target], at) => ({ source, target, hours: 1 + ((at * 5) % 9) }));
export const SERVICES = [
  { service: "Browser", icon: "◐", ms: 0 }, { service: "Gateway", icon: "⇄", ms: 12 }, { service: "Accounts", icon: "◉", ms: 31 }, { service: "Orders", icon: "▤", ms: 48 }, { service: "Search", icon: "⌕", ms: 22 }, { service: "Database", icon: "▣", ms: 9 }
];
export const CALLS = [["Browser", "Gateway"], ["Gateway", "Accounts"], ["Gateway", "Orders"], ["Gateway", "Search"], ["Accounts", "Database"], ["Orders", "Database"], ["Orders", "Accounts"]].map(([source, target]) => ({ source, target }));
export const FILES = [["Videos", "Media", 86], ["Photos", "Media", 48], ["Music", "Media", 21], ["Designs", "Work", 39], ["Code", "Work", 27], ["Invoices", "Work", 14], ["Reports", "Work", 9], ["Backups", "System", 52], ["Caches", "System", 18], ["Logs", "System", 6]].map(
  ([name, kind, size]) => ({ name: String(name), kind: String(kind), size: Number(size) })
);

export const readings = (step: number) => Array.from({ length: 14 }, (_, at) => ({ second: `${at + step}s`, load: round(25 + 60 * noise(at + step)), memory: round(35 + 20 * Math.sin((at + step) / 5) + 8 * noise(at + step + 60)) }));
