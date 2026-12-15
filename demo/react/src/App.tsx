import { useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import Combobox, { type ComboOption } from "@marthvon/gibbing-headless-ui/combobox";
import Breadcrumbs from "@marthvon/gibbing-headless-ui/breadcrumbs";
import CardA from "@marthvon/gibbing-headless-ui/card.a";
import CardB from "@marthvon/gibbing-headless-ui/card.b";
import DatePicker from "@marthvon/gibbing-headless-ui/date_picker";
import DatePickerInput from "@marthvon/gibbing-headless-ui/date_picker_input";
import Digitbox from "@marthvon/gibbing-headless-ui/digitbox";
import Disclosure from "@marthvon/gibbing-headless-ui/disclosure";
import Dropdown from "@marthvon/gibbing-headless-ui/dropdown";
import DropdownB from "@marthvon/gibbing-headless-ui/dropdown.b";
import DualSlider from "@marthvon/gibbing-headless-ui/dual_slider";
import FieldGuide from "@marthvon/gibbing-headless-ui/field_guide";
import FileViewer from "@marthvon/gibbing-headless-ui/file_viewer";
import FilterRow from "@marthvon/gibbing-headless-ui/extensions/filter_row";
import GridView from "@marthvon/gibbing-headless-ui/grid_view";
import ImageCarousel from "@marthvon/gibbing-headless-ui/image_carousel";
import Modal from "@marthvon/gibbing-headless-ui/modal";
import Panel from "@marthvon/gibbing-headless-ui/panel";
import OffsetPaginationA from "@marthvon/gibbing-headless-ui/extensions/offset_pagination.a";
import OffsetPaginationB from "@marthvon/gibbing-headless-ui/extensions/offset_pagination.b";
import CursorPagination from "@marthvon/gibbing-headless-ui/extensions/cursor_pagination";
import RevealAction from "@marthvon/gibbing-headless-ui/extensions/reveal_action";
import ClearAction from "@marthvon/gibbing-headless-ui/extensions/clear_action";
import PasswordField from "@marthvon/gibbing-headless-ui/password_field";
import PhoneField from "@marthvon/gibbing-headless-ui/phone_field";
import QrCode from "@marthvon/gibbing-headless-ui/qr_code";
import RadioGroup, { type RadioOption } from "@marthvon/gibbing-headless-ui/radio_group";
import Rating from "@marthvon/gibbing-headless-ui/rating";
import RatingStar from "@marthvon/gibbing-headless-ui/extensions/rating_star";
import ResourceTable from "@marthvon/gibbing-headless-ui/resource_table";
import SearchField from "@marthvon/gibbing-headless-ui/search_field";
import Select from "@marthvon/gibbing-headless-ui/select";
import SelectA from "@marthvon/gibbing-headless-ui/select.a";
import SelectB from "@marthvon/gibbing-headless-ui/select.b";
import SelectC from "@marthvon/gibbing-headless-ui/select.c";
import Slider from "@marthvon/gibbing-headless-ui/slider";
import SmartGridView from "@marthvon/gibbing-headless-ui/smart_grid_view";
import SortHeading from "@marthvon/gibbing-headless-ui/extensions/sort_heading";
import Spinner from "@marthvon/gibbing-headless-ui/spinner";
import SplitTabs from "@marthvon/gibbing-headless-ui/split_tabs";
import StepperA, { type Step } from "@marthvon/gibbing-headless-ui/stepper.a";
import StepperB from "@marthvon/gibbing-headless-ui/stepper.b";
import StepperZ from "@marthvon/gibbing-headless-ui/stepper.z";
import StepperHeader from "@marthvon/gibbing-headless-ui/extensions/stepper_header";
import TabA, { type Tab } from "@marthvon/gibbing-headless-ui/tab.a";
import TabB from "@marthvon/gibbing-headless-ui/tab.b";
import TextEditor from "@marthvon/gibbing-headless-ui/text_editor";
import TextboxA from "@marthvon/gibbing-headless-ui/textbox.a";
import TextboxB from "@marthvon/gibbing-headless-ui/textbox.b";
import TextboxC from "@marthvon/gibbing-headless-ui/textbox.c";
import TimePickerA from "@marthvon/gibbing-headless-ui/time_picker.a";
import TimePickerB from "@marthvon/gibbing-headless-ui/time_picker.b";
import Toggle from "@marthvon/gibbing-headless-ui/toggle";
import ToggleField from "@marthvon/gibbing-headless-ui/toggle_field";
import Toast, { ToastQueue, type ToastControl, type ToastOptions } from "@marthvon/gibbing-headless-ui/toast";
import Tooltip from "@marthvon/gibbing-headless-ui/tooltip";
import { Z } from "@marthvon/gibbing-headless-ui/utils";
import UploadPanel from "@marthvon/gibbing-headless-ui/upload_panel";
import {
  CardPreset, DisclosurePreset, DropdownBPreset, DropdownPreset, Interact, LoaderPreset, ModalPreset, PanelPreset, RadioFrame, RadioLayout, RadioPreset, SpinnerPreset,
  TabPreset, ToastPreset, TooltipPreset
} from "@marthvon/gibbing-headless-ui/presets.client";
import { FILTER_SIZE, WIDE_SIZE } from "@marthvon/gibbing-headless-ui/filters";
import { headerSort, type Sort } from "@marthvon/gibbing-headless-ui/sorts";
import Feed from "./Feed";

type Person = { id: string; name: string; role: string; joined: string; active: boolean };
type Option = { value: string; label: string };

const PEOPLE: Person[] = [
  { id: "1", name: "Ada Lovelace", role: "Engineer", joined: "2024-02-11", active: true },
  { id: "2", name: "Alan Turing", role: "Researcher", joined: "2023-07-30", active: true },
  { id: "3", name: "Grace Hopper", role: "Admiral", joined: "2022-12-09", active: false },
  { id: "4", name: "Katherine Johnson", role: "Mathematician", joined: "2024-05-21", active: true },
  { id: "5", name: "Edsger Dijkstra", role: "Professor", joined: "2021-03-14", active: false },
  { id: "6", name: "Barbara Liskov", role: "Professor", joined: "2023-01-02", active: true },
  { id: "7", name: "Donald Knuth", role: "Author", joined: "2020-10-10", active: true }
];
const COLUMNS = [{ key: "name", label: "Name" }, { key: "role", label: "Role" }, { key: "joined", label: "Joined", date: true }];
const SORTABLE = new Set(["name", "role", "joined"]);
const FRUITS: Option[] = [{ value: "apple", label: "Apple" }, { value: "banana", label: "Banana" }, { value: "cherry", label: "Cherry" }];
const ROLES: Option[] = [...new Set(PEOPLE.map((person) => person.role))].map((role) => ({ value: role, label: role }));
const STANDINGS: Option[] = [{ value: "active", label: "Active" }, { value: "away", label: "Away" }];
const YEARS: Option[] = [...new Set(PEOPLE.map((person) => person.joined.slice(0, 4)))].sort().map((year) => ({ value: year, label: year }));
const FOLDERS: Option[] = [{ value: "invoices", label: "Invoices" }, { value: "contracts", label: "Contracts" }, { value: "photos", label: "Photos" }];
const DOTS: Record<string, string> = { apple: "bg-red-500", banana: "bg-yellow-400", cherry: "bg-rose-700" };
const SWATCHES = ["bg-indigo-200", "bg-rose-200", "bg-amber-200", "bg-emerald-200", "bg-sky-200", "bg-fuchsia-200"];
const HEIGHTS = ["h-16", "h-24", "h-32"];
const LONG_GUIDE = "We send a confirmation link to this address, and it expires after 24 hours. If it doesn't arrive, check your spam folder or ask for a new one from the sign-in page.\n\nPersonal addresses work too, but a work address lets your team find and invite you. You can change it later in your account settings, and we will confirm the new address the same way.";
const REPO = "https://github.com/marthvon/gibbing-headless-ui";
const COMPONENTS = [
  "Breadcrumbs", "CardA", "CardB", "Combobox", "DatePicker", "DatePickerInput", "Digitbox", "Disclosure", "DualSlider", "FieldGuide",
  "FileViewer", "FilterRow", "GridView", "ImageCarousel", "Modal", "Pagination", "Panel", "PasswordField", "PhoneField", "QrCode", "RadioGroup", "Rating", "ResourceTable", "SearchField",
  "Select & Dropdown", "Slider", "SmartGridView", "SortHeading", "Spinner", "SplitTabs", "StepperA", "StepperB", "StepperZ", "TabA", "TabB", "TextEditor", "TextboxA", "TextboxB", "TextboxC", "TimePickerA", "TimePickerB",
  "Toast", "Toggle", "ToggleField", "Tooltip", "UploadPanel"
];
const CARD_A: [Interact, string][] = [[Interact.HOVER, "Flips on hover"], [Interact.CLICK, "Flips on click"], [Interact.HOVER_N_CLICK, "Hover or click"]];
const CARD_B: [CardPreset, string, string][] = [
  [CardPreset.TO_RIGHT, "TO_RIGHT", "from-indigo-900"], [CardPreset.TO_TOP, "TO_TOP", "from-rose-900"],
  [CardPreset.TO_LEFT_AT_HALF, "TO_LEFT_AT_HALF", "from-amber-900"], [CardPreset.TO_BOTTOM_AT_HALF, "TO_BOTTOM_AT_HALF", "from-emerald-900"]
];
const PANELS: [PanelPreset, string][] = [[PanelPreset.BOTTOM, "BOTTOM"], [PanelPreset.TOP, "TOP"], [PanelPreset.LEFT, "LEFT"], [PanelPreset.RIGHT, "RIGHT"]];

type Mount = "always" | "lazy" | "shown";

const MODAL_POSITIONS: [ModalPreset, string][] = [
  [ModalPreset.CENTER, "CENTER"], [ModalPreset.TOP_LEFT, "TOP_LEFT"], [ModalPreset.TOP_MIDDLE, "TOP_MIDDLE"], [ModalPreset.TOP_RIGHT, "TOP_RIGHT"],
  [ModalPreset.CENTER_LEFT, "CENTER_LEFT"], [ModalPreset.CENTER_RIGHT, "CENTER_RIGHT"],
  [ModalPreset.BOTTOM_LEFT, "BOTTOM_LEFT"], [ModalPreset.BOTTOM_MIDDLE, "BOTTOM_MIDDLE"], [ModalPreset.BOTTOM_RIGHT, "BOTTOM_RIGHT"]
];
const MODAL_OPTIONS: Option[] = MODAL_POSITIONS.map(([value, label]) => ({ value, label }));
const RADIO_PRESETS: [RadioPreset, string][] = [
  [RadioPreset.DOT, "DOT"], [RadioPreset.FILL, "FILL"], [RadioPreset.CIRCLE_CHECK, "CIRCLE_CHECK"],
  [RadioPreset.CIRCLE_X, "CIRCLE_X"], [RadioPreset.SQUARE_CHECK, "SQUARE_CHECK"], [RadioPreset.SQUARE_X, "SQUARE_X"]
];
const RADIO_LAYOUTS: Option[] = [
  { value: RadioLayout.COLUMN, label: "COLUMN" }, { value: RadioLayout.ROW, label: "ROW" },
  { value: RadioLayout.TWO_COLUMNS, label: "TWO_COLUMNS" }, { value: RadioLayout.TWO_ROWS, label: "TWO_ROWS" }
];
const PLANS: RadioOption[] = [{ value: "monthly", label: "Monthly" }, { value: "yearly", label: "Yearly, two months free" }, { value: "lifetime", label: "Lifetime (sold out)", disabled: true }];
const SIZES: RadioOption[] = [{ value: "s", label: "S" }, { value: "m", label: "M" }, { value: "l", label: "L" }];
const SHIRTS: RadioOption[] = ["XS", "S", "M", "L", "XL", "XXL"].map((size) => ({ value: size.toLowerCase(), label: size }));
const PLANETS: RadioOption[] = [
  { value: "venus", mark: "A", label: "Venus" }, { value: "mars", mark: "B", label: "Mars" },
  { value: "jupiter", mark: "C", label: "Jupiter" }, { value: "saturn", mark: "D", label: "Saturn" }
];
const BUBBLES: RadioOption[] = ["A", "B", "C", "D"].map((letter) => ({ value: letter, mark: letter }));
const QUESTIONS = Array.from({ length: 12 }, (_, at) => at + 1);
const TIERS: RadioOption[] = [{ value: "solo", label: "Solo" }, { value: "team", label: "Team" }, { value: "company", label: "Company" }];
const TIER_INFO: Record<string, { price: string; detail: string }> = {
  solo: { price: "$0", detail: "One project and community support." },
  team: { price: "$12", detail: "Unlimited projects, shared folders and roles." },
  company: { price: "$40", detail: "Single sign-on, an audit log and a support line." }
};
const ACCENTS: RadioOption[] = [
  { value: "indigo", label: "Indigo" }, { value: "rose", label: "Rose" }, { value: "amber", label: "Amber" }, { value: "emerald", label: "Emerald" }, { value: "sky", label: "Sky" }
];
const ACCENT_TONES: Record<string, string> = { indigo: "bg-indigo-500", rose: "bg-rose-500", amber: "bg-amber-400", emerald: "bg-emerald-500", sky: "bg-sky-500" };
const TOAST_POSITIONS: [ToastPreset, string][] = [
  [ToastPreset.TOP_LEFT, "Top left"], [ToastPreset.TOP_MIDDLE, "Top middle"], [ToastPreset.TOP_RIGHT, "Top right"],
  [ToastPreset.CENTER_LEFT, "Center left"], [ToastPreset.CENTER_RIGHT, "Center right"],
  [ToastPreset.BOTTOM_LEFT, "Bottom left"], [ToastPreset.BOTTOM_MIDDLE, "Bottom middle"], [ToastPreset.BOTTOM_RIGHT, "Bottom right"]
];
const MOUNT_OPTIONS: Option[] = ["always", "lazy", "shown"].map((value) => ({ value, label: value }));
const FAQ = [
  { key: "shipping", question: "How long does shipping take?", answer: "Orders ship within two working days and usually arrive three to five days later." },
  { key: "returns", question: "Can I return an item?", answer: "Yes, within 30 days of delivery, as long as it is unused and in its original box." },
  { key: "warranty", question: "Is there a warranty?", answer: "Every product carries a two-year warranty against manufacturing faults. Send us the order number and a photo of the fault, and we repair or replace the item at no cost." }
];

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
let toastCount = 0;
const toasts = new ToastQueue({ timeout: 4000 });
const TOAST_KINDS: [string, ToastOptions<string>][] = [
  ["Stack", {}],
  ["Stack, stays", { timeout: null }],
  ["Stack, not stackable", { stackable: false }],
  ["Overlay, not stackable", { mode: "overlay", stackable: false, timeout: 3000 }],
  ["Overlay, stackable", { mode: "overlay" }]
];
const TOAST_OPTIONS = TOAST_POSITIONS.map(([value, label]) => ({ value: value as string, label }));

function toastMessage(toast: ToastControl<string>) {
  return (
    <>
      <p>{toast.data}</p>
      <button type="button" className="toast-close" aria-label="Dismiss" onClick={toast.dismiss}><span aria-hidden="true">✕</span></button>
    </>
  );
}

function pushToast(name: string, options: ToastOptions<string>) {
  toasts.push(toastMessage, { ...options, data: `${name} #${++toastCount}` });
}

function pushSignalled() {
  const controller = new AbortController();
  toasts.push(toastMessage, { timeout: null, signal: controller.signal, data: `Uploading #${++toastCount}, aborted after 2s` });
  setTimeout(() => controller.abort(), 2000);
}

const CITIES: ComboOption[] = ["Amsterdam", "Athens", "Auckland", "Bangkok", "Berlin", "Bogotá", "Cairo", "Cape Town", "Chicago", "Dublin", "Helsinki", "Lagos", "Lima", "Lisbon", "London", "Madrid", "Manila", "Melbourne", "Mexico City", "Montreal", "Mumbai", "Nairobi", "Oslo", "Paris", "Prague", "Rome", "Seoul", "Singapore", "Stockholm", "Sydney", "Tokyo", "Toronto", "Vienna", "Warsaw"].map((city) => ({ value: city.toLowerCase(), label: city }));

function findPeople(fail: boolean) {
  return (query: string, signal: AbortSignal) => new Promise<ComboOption[]>((resolve, reject) => {
    const timer = setTimeout(() => {
      if (fail) reject(new Error("The people service is unavailable."));
      else resolve(PEOPLE.filter((person) => person.name.toLowerCase().includes(query.trim().toLowerCase())).map((person) => ({ value: person.id, label: person.name })));
    }, 700);
    signal.addEventListener("abort", () => {
      clearTimeout(timer);
      reject(signal.reason);
    });
  });
}

let responses = 0;

function fetchStamp(signal: AbortSignal, attempt: number, fail = false) {
  return new Promise<string>((resolve, reject) => {
    const timer = setTimeout(() => {
      if (fail) reject(new Error(`Attempt ${attempt} failed on purpose.`));
      else resolve(`Response #${++responses} at ${new Date().toLocaleTimeString()}`);
    }, 800);
    signal.addEventListener("abort", () => {
      clearTimeout(timer);
      reject(signal.reason);
    });
  });
}

const fetchFlaky = (signal: AbortSignal, attempt: number) => fetchStamp(signal, attempt, attempt % 2 === 1);

const STEP_KEYS = ["account", "plan", "billing", "review"];

function wizardSteps(reached: number, billing: string): Step[] {
  const steps: Step[] = [
    { key: "account", label: "Account", summary: "Name and email", panel: <p className="text-sm text-zinc-600">Your name and email go here. Next opens the following step; steps you have not reached stay disabled.</p> },
    { key: "plan", label: "Plan", summary: "Pick a tier", panel: <p className="text-sm text-zinc-600">Pick a plan. Completed steps show a check and stay clickable.</p> },
    { key: "billing", label: "Billing", summary: billing, panel: <Feed load={fetchStamp} /> },
    { key: "review", label: "Review", summary: "Confirm and submit", panel: <p className="text-sm text-zinc-600">Review everything, then submit.</p> }
  ];
  return steps.map((step, at) => ({ ...step, disabled: at > reached }));
}

function scrollSteps(unlocked: boolean, documents: string): Step[] {
  return [
    {
      key: "intro", label: "Introduction", summary: "What this form covers",
      panel: (
        <div className="flex flex-col gap-3"><h3 className="font-semibold">Introduction</h3>
          <p className="text-sm text-zinc-600">Scroll this box: the section crossing the top quarter lights up in the header. Click a step to scroll to it.</p>
          <div className="h-40 rounded-lg bg-indigo-100"></div></div>
      )
    },
    { key: "details", label: "Details", summary: "About the project", panel: <div className="flex flex-col gap-3"><h3 className="font-semibold">Details</h3><div className="h-56 rounded-lg bg-rose-100"></div></div> },
    {
      key: "documents", label: "Documents", summary: documents,
      panel: (
        <div className="flex flex-col gap-3"><h3 className="font-semibold">Documents</h3>
          <Feed load={fetchStamp} />
          <div className="h-48 rounded-lg bg-amber-100"></div></div>
      )
    },
    { key: "terms", label: "Terms", summary: "Read before submitting", panel: <div className="flex flex-col gap-3"><h3 className="font-semibold">Terms</h3><div className="h-40 rounded-lg bg-emerald-100"></div></div> },
    {
      key: "submit", label: "Submit", summary: unlocked ? "Ready to send" : "Locked", disabled: !unlocked,
      panel: <div className="flex flex-col gap-3"><h3 className="font-semibold">Submit</h3><p className="text-sm text-zinc-600">The last step reaches the header even though it is short.</p></div>
    }
  ];
}

const STEPS_H = scrollSteps(true, "Mounted with the page");

function sidebarSwitch(id: string, open: boolean, name: string) {
  return (
    <label htmlFor={id} className="field-box inline-flex w-auto cursor-pointer items-center">
      <span role="button" tabIndex={0} aria-expanded={open} className="outline-none"
        onKeyDown={(event) => {
          if (event.key !== "Enter" && event.key !== " ") return;
          event.preventDefault();
          event.currentTarget.click();
        }}>
        {open ? `Hide ${name}` : `Show ${name}`}
      </span>
    </label>
  );
}

const OVERVIEW = (
  <div className="flex flex-col gap-2 text-sm text-zinc-600">
    <p className="font-medium text-zinc-900">Every mounted panel shares one grid cell, so the box takes the height of the tallest.</p>
    <p>always mounts every panel with the page, lazy mounts a panel the first time it is shown and keeps it, and shown unmounts a panel once its transition out ends.</p>
    <p>Activity fetches its own data when it mounts and shows its own spinner meanwhile.</p>
    <p>Draft keeps what you type unless mount is shown.</p>
    <p>Flaky fails every other attempt and offers its own Retry.</p>
  </div>
);
const DRAFT = (
  <label className="flex flex-col gap-2 text-sm text-zinc-600">
    Type something, switch tabs and come back: the text is gone only when mount is shown.
    <input className="field-box" placeholder="Unsaved text" />
  </label>
);
const DEMO_TABS: Tab[] = [
  { key: "overview", label: "Overview", panel: OVERVIEW },
  {
    key: "activity",
    label: (active) => <span className="inline-flex items-center gap-1.5">Activity{active && <span className="size-1.5 rounded-full bg-emerald-500"></span>}</span>,
    panel: <Feed load={fetchStamp} />
  },
  { key: "draft", label: "Draft", panel: DRAFT },
  { key: "flaky", label: "Flaky", panel: <Feed load={fetchFlaky} /> },
  { key: "disabled", label: "Disabled", disabled: true, panel: <p>Never shown.</p> }
];
const SPLIT_TABS = DEMO_TABS.slice(0, 4);
const status = (person: Person) => (person.active ? { label: "Active", tone: "bg-emerald-100 text-emerald-800" } : { label: "Away", tone: "bg-zinc-100 text-zinc-600" });
const tile = (index: number, swatch: string) => <div className={`${HEIGHTS[index % 3]} rounded-lg ${swatch}`}></div>;
const slide = (swatch: string) => <div className={`h-full w-96 max-w-full rounded-xl ${swatch}`}></div>;
const chevron = <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4 text-zinc-500"><path d="m5 8 5 5 5-5" /></svg>;
const menuItems = ["Profile", "Settings", "Sign out"].map((item) => <span key={item} className="block rounded-md px-3 py-1.5 whitespace-nowrap hover:bg-zinc-100">{item}</span>);

function Demo({ name, title = name, children }: { name: string; title?: string; children: ReactNode }) {
  return (
    <section id={name} data-component={name} className="scroll-mt-4 rounded-2xl border border-zinc-200 bg-white p-5">
      <h2 className="mb-4 text-sm font-semibold tracking-wide text-zinc-500 uppercase">{title}</h2>
      {children}
    </section>
  );
}

function Variants({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,17rem),1fr))] gap-6">{children}</div>;
}

function Variant({ caption, className, children }: { caption: string; className?: string; children: ReactNode }) {
  return (
    <figure className={className ? `flex min-w-0 flex-col gap-2 ${className}` : "flex min-w-0 flex-col gap-2"}>
      <figcaption className="text-xs text-zinc-500">{caption}</figcaption>
      {children}
    </figure>
  );
}

function compare(a: Person, b: Person, sorts: readonly Sort[]) {
  for (const sort of sorts) {
    const key = sort.key as keyof Person;
    const order = String(a[key]).localeCompare(String(b[key]));
    if (order) return sort.direction === "asc" ? order : -order;
  }
  return 0;
}

export default function App() {
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("");
  const [standing, setStanding] = useState("");
  const [joinedIn, setJoinedIn] = useState("");
  const [sorts, setSorts] = useState<Sort[]>([]);
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(5);
  const [pageA, setPageA] = useState(0);
  const [sizeA, setSizeA] = useState(10);
  const [pageB, setPageB] = useState(41);
  const [cursorAt, setCursorAt] = useState(0);
  const [jumpPage, setJumpPage] = useState(0);
  const [cursorPage, setCursorPage] = useState(0);
  const [cursorSize, setCursorSize] = useState(3);
  const [stars, setStars] = useState(3);
  const [hearts, setHearts] = useState(7);
  const [plan, setPlan] = useState("monthly");
  const [planet, setPlanet] = useState("");
  const [planetError, setPlanetError] = useState<string | null>(null);
  const [planetVerdict, setPlanetVerdict] = useState("");
  const [radioLayout, setRadioLayout] = useState<RadioLayout>(RadioLayout.TWO_COLUMNS);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [tier, setTier] = useState("team");
  const [swatch, setSwatch] = useState("indigo");
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());
  const [fruit, setFruit] = useState("apple");
  const [fruits, setFruits] = useState<string[]>(["banana"]);
  const [clearableFruit, setClearableFruit] = useState("");
  const [date, setDate] = useState("");
  const [clockTime, setClockTime] = useState("09:30");
  const [clockLong, setClockLong] = useState("");
  const [wheelTime, setWheelTime] = useState("14:45");
  const [wheelLong, setWheelLong] = useState("");
  const [clockSlot, setClockSlot] = useState("10:15");
  const [wheelSlot, setWheelSlot] = useState("10:30");
  const [folder, setFolder] = useState("invoices");
  const [lastAction, setLastAction] = useState("");
  const [searched, setSearched] = useState("");
  const [pickA, setPickA] = useState("");
  const [city, setCity] = useState("");
  const [person, setPerson] = useState("");
  const [picked, setPicked] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [pickB, setPickB] = useState("");
  const [pickC, setPickC] = useState("");
  const [modalAt, setModalAt] = useState<ModalPreset>(ModalPreset.TOP_RIGHT);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalRole, setModalRole] = useState("Engineer");
  const [tabMount, setTabMount] = useState<Mount>("always");
  const [splitActive, setSplitActive] = useState("overview");
  const [stepA, setStepA] = useState("account");
  const [reachedA, setReachedA] = useState(0);
  const [stepB, setStepB] = useState("account");
  const [reachedB, setReachedB] = useState(0);
  const [stepZ, setStepZ] = useState("intro");
  const [unlockedZ, setUnlockedZ] = useState(false);
  const [stepH, setStepH] = useState("intro");
  const [toastAt, setToastAt] = useState<ToastPreset>(ToastPreset.BOTTOM_RIGHT);
  const toastsWaiting = useSyncExternalStore(toasts.subscribe, () => toasts.waiting, () => 0);
  const [wifi, setWifi] = useState(true);
  const folderRef = useRef(folder);
  folderRef.current = folder;
  const folders = useRef(new WeakMap<File, string>());

  const sorted = useMemo(
    () => PEOPLE
      .filter((person) => person.name.toLowerCase().includes(query.toLowerCase()) && (!role || person.role === role) && (!standing || (standing === "active") === person.active) && (!joinedIn || person.joined.startsWith(joinedIn)))
      .sort((a, b) => compare(a, b, sorts)),
    [query, role, standing, joinedIn, sorts]
  );
  const pages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const from = Math.min(page, pages - 1) * pageSize;
  const rows = sorted.slice(from, from + pageSize);
  const sortBy = (key: string, direction: "asc" | "desc") => setSorts((current) => headerSort(current, key, direction));
  const toggle = (id: string) => setSelected((current) => {
    const next = new Set(current);
    if (!next.delete(id)) next.add(id);
    return next;
  });
  const toggleFruit = (value: string) => setFruits((current) => current.includes(value) ? current.filter((item) => item !== value) : [...current, value]);

  const stepsA = useMemo(() => wizardSteps(reachedA, "Fetches when first shown"), [reachedA]);
  const stepsB = useMemo(() => wizardSteps(reachedB, "Fetches each time it is shown"), [reachedB]);
  const stepsZ = useMemo(() => scrollSteps(unlockedZ, "Mounts when scrolled into view"), [unlockedZ]);
  const stepBy = (which: "a" | "b", delta: number) => {
    const at = STEP_KEYS.indexOf(which === "a" ? stepA : stepB) + delta;
    if (at < 0 || at >= STEP_KEYS.length) return;
    if (which === "a") {
      setReachedA((reached) => Math.max(reached, at));
      setStepA(STEP_KEYS[at]);
    } else {
      setReachedB((reached) => Math.max(reached, at));
      setStepB(STEP_KEYS[at]);
    }
  };

  async function upload(_file: File, progress: (sent: number, total: number) => void) {
    for (let step = 1; step <= 5; step++) {
      await wait(250);
      progress(step, 5);
    }
  }

  async function uploadToFolder(file: File, progress: (sent: number, total: number) => void) {
    folders.current.set(file, folderRef.current);
    await upload(file, progress);
  }

  async function failingUpload() {
    await wait(600);
    throw new Error("The server refused this file");
  }

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6 p-6">
      <header className="flex flex-col gap-3">
        <h1 className="text-2xl font-bold">gibbing-headless-ui · React</h1>
        <nav className="flex flex-wrap gap-2 text-sm">
          {COMPONENTS.map((name) => <a key={name} href={`#${name.split(" ")[0]}`} className="rounded-full border border-zinc-200 bg-white px-3 py-1 hover:bg-zinc-100">{name}</a>)}
        </nav>
      </header>

      <Demo name="Breadcrumbs">
        <Variants>
          <Variant caption="Default">
            <Breadcrumbs crumbs={[{ label: "Home", href: "#", home: true }, { label: "Clients", href: "#" }, { label: "Ada Lovelace" }]} />
          </Variant>
          <Variant caption="Text separator and home icon">
            <Breadcrumbs separator="/" homeIcon="⌂" crumbs={[{ label: "Home", href: "#", home: true }, { label: "Settings", href: "#" }, { label: "Billing", href: "#" }, { label: "Invoices" }]} />
          </Variant>
        </Variants>
      </Demo>

      <Demo name="CardA">
        <Variants>
          {CARD_A.map(([interact, caption]) => (
            <Variant key={caption} caption={caption}>
              <div className="h-40">
                <CardA interact={interact} className="h-full" cardClass="rounded-xl" image={<div className="h-full w-full rounded-xl bg-indigo-300"></div>}>
                  <div className="flex h-full items-center justify-center rounded-xl bg-indigo-900 p-4 text-white">Back of the card</div>
                </CardA>
              </div>
            </Variant>
          ))}
        </Variants>
      </Demo>

      <Demo name="CardB">
        <Variants>
          {CARD_B.map(([preset, caption, color]) => (
            <Variant key={caption} caption={caption}>
              <div className="h-40">
                <CardB from_color={color} preset={preset} className="h-full rounded-xl" image={<div className="h-full w-full bg-zinc-300"></div>}>
                  <p className="p-4 text-white">Revealed on hover</p>
                </CardB>
              </div>
            </Variant>
          ))}
        </Variants>
      </Demo>

      <Demo name="Combobox">
        <Variants>
          <Variant caption={`Fixed options filtered as you type, field = TextboxB${city ? ` · picked ${city}` : ""}`}>
            <Combobox label="City" formId="demo-combo-city" options={CITIES} value={city} onChange={setCity} field={(input) => <TextboxB {...input} />} />
          </Variant>
          <Variant caption={`Async lookup with the default loading row, field = SearchField${person ? ` · picked ${person}` : ""}`}>
            <Combobox label="Person" formId="demo-combo-person" options={findPeople(false)} value={person} onChange={(_, choice) => setPerson(choice.label)}
              field={(input) => <SearchField {...input} action={(control) => <ClearAction {...control} />} field={(box) => <TextboxA {...box} />} />} />
          </Variant>
          <Variant caption="Custom loading row, minLength = 2, field = TextboxC">
            <Combobox label="Teammate" formId="demo-combo-mate" options={findPeople(false)} minLength={2} field={(input) => <TextboxC {...input} placeholder="Type two letters" />}
              loading={<p className="combobox-status animate-pulse">Searching the directory…</p>}
              option={(choice, active) => <span className="flex w-full justify-between">{choice.label}{active ? <kbd className="text-xs text-zinc-400">Enter</kbd> : null}</span>} />
          </Variant>
          <Variant caption="Failing lookup with your own Retry">
            <Combobox label="Reviewer" formId="demo-combo-fail" options={findPeople(true)} field={(input) => <TextboxB {...input} />}
              failure={(error, retry) => (
                <p className="combobox-status combobox-failure">{error instanceof Error ? error.message : "Failed."}
                  <button type="button" className="ml-auto underline" onClick={retry}>Retry</button></p>
              )} />
          </Variant>
        </Variants>
      </Demo>

      <Demo name="DatePicker">
        <Variants>
          <Variant caption="Default"><DatePicker label="Due date" formId="demo-picker" value={date} onChange={setDate} /></Variant>
          <Variant caption="French locale"><DatePicker label="Échéance" formId="demo-picker-fr" locale="fr-FR" value={date} onChange={setDate} /></Variant>
          <Variant caption="Narrow: compact day labels"><DatePicker label="Narrow" formId="demo-picker-mini" value={date} onChange={setDate} className="max-w-52" /></Variant>
        </Variants>
      </Demo>

      <Demo name="DatePickerInput">
        <Variants>
          <Variant caption="field = TextboxA, opens below"><DatePickerInput label="Start date" formId="demo-picker-input" value={date} onChange={setDate} field={(input) => <TextboxA {...input} />} /></Variant>
          <Variant caption="field = TextboxB"><DatePickerInput label="Due date" formId="demo-picker-input-b" value={date} onChange={setDate} field={(input) => <TextboxB {...input} />} /></Variant>
          <Variant caption="field = TextboxC, format MM/DD/YYYY, opens above"><DatePickerInput label="End date" formId="demo-picker-input-c" format="MM/DD/YYYY" preset={DropdownBPreset.TOP} value={date} onChange={setDate} field={(input) => <TextboxC {...input} placeholder="MM/DD/YYYY" />} /></Variant>
        </Variants>
      </Demo>

      <Demo name="Digitbox">
        <Variants>
          <Variant caption="6 digits, numbers only"><Digitbox label="Code" formId="demo-digits" digits={6} /></Variant>
          <Variant caption="4 characters in a form"><form><Digitbox label="Invite" formId="demo-digits-text" name="code" digits={4} isNumeric={false} /></form></Variant>
          <Variant caption="Disabled"><Digitbox label="Locked" formId="demo-digits-off" digits={4} disabled /></Variant>
        </Variants>
      </Demo>

      <Demo name="Disclosure">
        <div className="flex flex-col gap-6">
          <Variants>
            <Variant caption="Accordion: each section opens on its own">
              <div className="divide-y divide-zinc-200 border-y border-zinc-200">
                {FAQ.map((item) => (
                  <Disclosure key={item.key} summary={item.question}><p className="pb-3 text-sm text-zinc-600">{item.answer}</p></Disclosure>
                ))}
              </div>
            </Variant>
            <Variant caption={'One open at a time (name="faq-radio")'}>
              <div className="divide-y divide-zinc-200 border-y border-zinc-200">
                {FAQ.map((item) => (
                  <Disclosure key={item.key} summary={item.question} name="faq-radio">
                    <p className="pb-3 text-sm text-zinc-600">{item.answer}</p>
                  </Disclosure>
                ))}
              </div>
            </Variant>
            <Variant caption="TOP: opens above its summary">
              <div className="border-y border-zinc-200">
                <Disclosure preset={DisclosurePreset.TOP} summary="Earlier messages">
                  <ul className="flex flex-col gap-1 pt-3 text-sm text-zinc-600"><li>Ada: Shipped the fix.</li><li>Alan: Verifying now.</li><li>Grace: Looks good here.</li></ul>
                </Disclosure>
              </div>
            </Variant>
          </Variants>
          <Variants>
            <Variant caption="mount = lazy: the content fetches when first opened and stays mounted">
              <div className="border-y border-zinc-200">
                <Disclosure summary="Quarterly report" mount="lazy"><div className="pb-3"><Feed load={fetchStamp} /></div></Disclosure>
              </div>
            </Variant>
            <Variant caption="mount = shown: unmounted once it has closed, so it fetches on every open">
              <div className="border-y border-zinc-200">
                <Disclosure summary="Team roster" mount="shown"><div className="pb-3"><Feed load={fetchStamp} /></div></Disclosure>
              </div>
            </Variant>
            <Variant caption="children(open): stays mounted and fetches again each time it opens">
              <div className="border-y border-zinc-200">
                <Disclosure summary="Billing history" mount="lazy">
                  {(open) => <div className="pb-3"><Feed load={fetchStamp} active={open} /></div>}
                </Disclosure>
              </div>
            </Variant>
          </Variants>
          <Variant caption="LEFT and RIGHT: sidebars that resize to zero width (the page is the summary)">
            <div className="flex h-56 overflow-hidden rounded-xl border border-zinc-200">
              <Disclosure preset={DisclosurePreset.LEFT} open className="h-full flex-1" summary={(left, leftOpen) => (
                <Disclosure preset={DisclosurePreset.RIGHT} className="h-full" summary={(right, rightOpen) => (
                  <div className="flex h-full flex-col gap-3 p-4 text-sm text-zinc-600">
                    <div className="flex flex-wrap gap-2">{sidebarSwitch(left, leftOpen, "filters")}{sidebarSwitch(right, rightOpen, "details")}</div>
                    <p>The page reflows while each sidebar resizes, instead of the sidebar sliding over it.</p>
                  </div>
                )}>
                  <aside className="h-full w-48 border-l border-zinc-200 bg-zinc-50 p-3 text-sm text-zinc-600">Details for the selected row.</aside>
                </Disclosure>
              )}>
                <nav className="flex h-full w-44 flex-col gap-1 border-r border-zinc-200 bg-zinc-50 p-3 text-sm">
                  {["Inbox", "Starred", "Sent", "Archive"].map((item) => <a key={item} href="#Disclosure" className="rounded-md px-2 py-1 hover:bg-zinc-200">{item}</a>)}
                </nav>
              </Disclosure>
            </div>
          </Variant>
        </div>
      </Demo>

      <Demo name="DualSlider">
        <Variants>
          <Variant caption="Labels outside"><DualSlider label="Price" formId="demo-dual" max={100} labelPos="o" /></Variant>
          <Variant caption="Step 0.5 with a formatter"><DualSlider label="Rating" formId="demo-dual-step" min={0} max={10} step={0.5} labelPos="o" labelParse={(n) => `${n.toFixed(1)}★`} /></Variant>
          <Variant caption="Labels inside the thumbs"><DualSlider label="Age" formId="demo-dual-in" min={18} max={99} labelPos="i" thumbClass="w-8" /></Variant>
          <Variant caption="No labels, custom colours"><DualSlider label="Range" formId="demo-dual-bare" max={1000} step={50} trackClass="bg-indigo-600" thumbClass="bg-indigo-600" /></Variant>
        </Variants>
      </Demo>

      <Demo name="FieldGuide">
        <Variants>
          <Variant caption="Short: no toggle"><FieldGuide text="Use a work email you can reach." /></Variant>
          <Variant caption="Long: default 3rem limit"><FieldGuide text={LONG_GUIDE} /></Variant>
          <Variant caption="limit={1.5} with custom toggles"><FieldGuide text={LONG_GUIDE} limit={1.5} expand="Read more ↓" collapse="Show less ↑" /></Variant>
        </Variants>
      </Demo>

      <Demo name="FileViewer">
        <Variants>
          <Variant caption="Image"><div className="h-56"><FileViewer src="/sample.svg" name="sample.svg" /></div></Variant>
          <Variant caption="Text from content"><div className="h-56"><FileViewer src="" name="notes.txt" content={"Meeting notes\n\n- Ship the demo\n- Review the z-index scale\n- Publish 1.2.0"} /></div></Variant>
          <Variant caption="Unsupported type: fallback"><div className="h-56"><FileViewer src="/sample.svg" name="archive.zip" kind="other" fallback="No preview for this file type." /></div></Variant>
        </Variants>
      </Demo>

      <Demo name="FilterRow">
        <div className="flex flex-col gap-6">
          <Variant caption="Search only">
            <FilterRow id="demo-filter" query={query} onInput={setQuery} clearable={!!query} onClear={() => setQuery("")} placeholder="Filter people" />
          </Variant>
          <Variant caption="With a filter control and refresh (filters the table below)">
            <FilterRow
              id="demo-filter-role"
              query={query}
              onInput={setQuery}
              sizes={[FILTER_SIZE]}
              applied={!!role}
              clearable={!!query || !!role}
              onClear={() => { setQuery(""); setRole(""); }}
              onRefresh={() => {}}
              placeholder="Filter people"
              controls={(slot) => (
                <Select label="Role" className="filter-slot" style={slot(0)} options={ROLES} value={role} placeholder="Any role" clearable onChange={setRole} />
              )}
            />
          </Variant>
          <Variant caption="Three filters: the More filters toggle appears only when they wrap">
            <FilterRow
              id="demo-filter-many"
              query={query}
              onInput={setQuery}
              sizes={[FILTER_SIZE, FILTER_SIZE, WIDE_SIZE]}
              applied={!!role || !!standing || !!joinedIn}
              clearable={!!query || !!role || !!standing || !!joinedIn}
              onClear={() => { setQuery(""); setRole(""); setStanding(""); setJoinedIn(""); }}
              placeholder="Filter people"
              controls={(slot) => (
                <>
                  <Select label="Role" className="filter-slot" style={slot(0)} options={ROLES} value={role} placeholder="Any role" clearable onChange={setRole} />
                  <Select label="Status" className="filter-slot" style={slot(1)} options={STANDINGS} value={standing} placeholder="Any status" clearable onChange={setStanding} />
                  <Select label="Joined in" className="filter-slot" style={slot(2)} options={YEARS} value={joinedIn} placeholder="Any year" clearable onChange={setJoinedIn} />
                </>
              )}
            />
          </Variant>
        </div>
      </Demo>

      <Demo name="GridView">
        <div className="flex flex-col gap-6">
          <Variant caption="Columns follow the container width">
            <GridView className="h-56" cardClass="rounded-lg" childrens={Object.fromEntries([...SWATCHES, "bg-lime-200", "bg-orange-200"].map((swatch, index) => [swatch, tile(index, swatch)]))} />
          </Variant>
          <Variant caption="columns={2}">
            <GridView className="h-56" columns={2} cardClass="rounded-lg" childrens={Object.fromEntries(SWATCHES.slice(0, 4).map((swatch, index) => [swatch, tile(index + 2, swatch)]))} />
          </Variant>
        </div>
      </Demo>

      <Demo name="ImageCarousel">
        <div className="flex flex-col gap-8">
          <Variant caption="Autoplay with indicators">
            <div className="h-56">
              <ImageCarousel timeout={4} className="h-full" cursor_color="text-zinc-700" indicators={{ indicated_color: "bg-indigo-600", dormant_color: "bg-zinc-300" }}
                images={SWATCHES.slice(0, 4).map((swatch) => [swatch, slide(swatch)])} />
            </div>
          </Variant>
          <Variant caption="Autoplay with a progress loader">
            <div className="h-56">
              <ImageCarousel timeout={5} className="h-full" cursor_color="text-zinc-700"
                loader={{ preset: LoaderPreset.LINEAR, fill_color: "bg-indigo-600", empty_color: "bg-zinc-200", onBottom: true }}
                images={SWATCHES.slice(2, 5).map((swatch) => [swatch, slide(swatch)])} />
            </div>
          </Variant>
          <Variant caption="Manual only">
            <div className="h-56">
              <ImageCarousel className="h-full" cursor_color="text-zinc-700" images={SWATCHES.slice(0, 2).map((swatch) => [swatch, slide(swatch)])} />
            </div>
          </Variant>
        </div>
      </Demo>

      <Demo name="Modal">
        <Variants>
          <Variant caption="Centered (default); Cancel is a label for its id">
            <Modal id="demo-modal-delete" trigger="Delete file" label="Delete file">
              <h3 className="text-lg font-semibold">Delete this file?</h3>
              <p className="mt-2 max-w-sm text-sm text-zinc-600">It moves to the trash, where it stays for 30 days.</p>
              <div className="mt-6 flex justify-end gap-2">
                <label htmlFor="demo-modal-delete" className="field-box inline-flex cursor-pointer items-center justify-center">Cancel</label>
                <label htmlFor="demo-modal-delete" className="field-box inline-flex cursor-pointer items-center justify-center bg-red-600 text-white">Delete</label>
              </div>
            </Modal>
          </Variant>
          <Variant caption="Positions (ModalPreset)">
            <Select label="Position" options={MODAL_OPTIONS} value={modalAt} onChange={(value) => setModalAt(value as ModalPreset)} />
            <Modal trigger="Open at this position" label="Positioned dialog" preset={modalAt}>
              <p className="max-w-xs text-sm text-zinc-600">This dialog sits at {MODAL_POSITIONS.find(([preset]) => preset === modalAt)?.[1]}.</p>
            </Modal>
          </Variant>
          <Variant caption="Opened from code (open + onToggle)">
            <div className="flex items-center gap-3">
              <button type="button" className="field-box" onClick={() => setModalOpen(true)}>Open from code</button>
              <span className="text-xs whitespace-nowrap text-zinc-500">open: {String(modalOpen)}</span>
            </div>
            <Modal open={modalOpen} onToggle={setModalOpen} label="Opened from code">
              <p className="max-w-xs text-sm text-zinc-600">This dialog has no trigger of its own; a button outside opened it.</p>
              <div className="mt-6 flex justify-end"><button type="button" className="field-box" onClick={() => setModalOpen(false)}>Done</button></div>
            </Modal>
          </Variant>
          <Variant caption="A Select inside, and a dialog opened from a dialog">
            <Modal trigger="Edit profile" label="Edit profile">
              <div className="flex w-80 max-w-full flex-col gap-4">
                <h3 className="text-lg font-semibold">Edit profile</h3>
                <Select label="Role" options={ROLES} value={modalRole} onChange={setModalRole} />
                <Modal trigger="Open a nested dialog" label="Nested dialog" zIndex={Z.modal + 1}>
                  <p className="max-w-xs text-sm text-zinc-600">Escape closes only this dialog; the one below stays open.</p>
                </Modal>
              </div>
            </Modal>
          </Variant>
          <Variant caption="mount = shown: the content fetches its report each time the dialog opens">
            <Modal trigger="Open report" label="Report" mount="shown">
              <div className="flex w-80 max-w-full flex-col gap-3">
                <h3 className="text-lg font-semibold">Report</h3>
                <Feed load={fetchStamp} />
              </div>
            </Modal>
          </Variant>
          <Variant caption="mount = lazy: fetched on first open and kept; it fails every other attempt and retries itself">
            <Modal trigger="Open billing" label="Billing" mount="lazy">
              <div className="flex w-80 max-w-full flex-col gap-3">
                <h3 className="text-lg font-semibold">Billing</h3>
                <Feed load={fetchFlaky} />
              </div>
            </Modal>
          </Variant>
        </Variants>
      </Demo>

      <Demo name="Pagination">
        <div className="flex flex-col gap-6">
          <Variant caption={`OffsetPaginationA with a page size select · page ${pageA + 1}, ${sizeA} per page`}>
            <OffsetPaginationA page={pageA} pages={12} onPage={setPageA} pageSize={sizeA} pageSizes={[10, 25, 50]}
              onPageSize={(size) => {
                setSizeA(size);
                setPageA(0);
              }} />
          </Variant>
          <Variant caption={`OffsetPaginationB: type a page and press Enter, or step with the arrow keys · page ${pageB + 1}`}>
            <OffsetPaginationB page={pageB} pages={240} onPage={setPageB} />
          </Variant>
          <Variant caption={`CursorPagination: no page count, Next until the API runs out · page ${cursorAt + 1}`}>
            <CursorPagination page={cursorAt} hasNext={cursorAt < 3} onPage={setCursorAt} />
          </Variant>
        </div>
      </Demo>

      <Demo name="Panel">
        <Variants>
          {PANELS.map(([preset, caption]) => (
            <Variant key={caption} caption={caption}>
              <div className="relative h-56 overflow-hidden rounded-xl border border-zinc-200">
                <Panel preset={preset} default_ratio="40%" modalClass="bg-white" modal={<p className="p-4">Drag the handle.</p>}>
                  <div className="h-full w-full bg-zinc-100 p-4">Main content</div>
                </Panel>
              </div>
            </Variant>
          ))}
          <Variant caption="Snaps to 25% or 75%">
            <div className="relative h-56 overflow-hidden rounded-xl border border-zinc-200">
              <Panel preset={PanelPreset.BOTTOM} ratio={[0, "<=", 0.25, "<", 0.5, "<=", 0.75, "<=", 1]} default_ratio={0} modalClass="bg-white" modal={<p className="p-4">Let go and it snaps.</p>}>
                <div className="h-full w-full bg-zinc-100 p-4">Main content</div>
              </Panel>
            </div>
          </Variant>
        </Variants>
      </Demo>

      <Demo name="PasswordField">
        <Variants>
          <Variant caption="field = TextboxA, action = RevealAction"><PasswordField label="Password" formId="demo-password" action={(control) => <RevealAction {...control} />} field={(input) => <TextboxA {...input} />} /></Variant>
          <Variant caption="field = TextboxB, new password with an error">
            <PasswordField label="New password" formId="demo-password-new" autoComplete="new-password" defaultValue="abc" error="Use at least 12 characters"
              action={(control) => <RevealAction {...control} />} field={(input) => <TextboxB {...input} />} />
          </Variant>
          <Variant caption="field = TextboxC, custom text action">
            <PasswordField label="PIN" formId="demo-password-text" maxLength={8} className="[--textbox-action-space:4rem]"
              action={({ target, revealed, reveal }) => (
                <button type="button" className="textbox-action" aria-controls={target} aria-pressed={revealed} onMouseDown={(event) => event.preventDefault()} onClick={reveal}>{revealed ? "Hide" : "Show"}</button>
              )}
              field={(input) => <TextboxC {...input} placeholder="8 characters" />} />
          </Variant>
        </Variants>
      </Demo>

      <Demo name="PhoneField">
        <Variants>
          <Variant caption="Default input (menu opens above)"><PhoneField label="Phone" formId="demo-phone" /></Variant>
          <Variant caption="field = TextboxB, menu below"><PhoneField label="Mobile" formId="demo-phone-b" preset={DropdownBPreset.BOTTOM} field={(input) => <TextboxB {...input} />} /></Variant>
          <Variant caption="field = TextboxC, with an error"><PhoneField label="Phone" formId="demo-phone-c" value="12" error="That number is too short" preset={DropdownBPreset.BOTTOM} field={(input) => <TextboxC {...input} placeholder="412 345 678" />} /></Variant>
          <Variant caption="field = TextboxA"><PhoneField label="Work phone" formId="demo-phone-a" preset={DropdownBPreset.BOTTOM} field={(input) => <TextboxA {...input} />} /></Variant>
        </Variants>
      </Demo>

      <Demo name="QrCode">
        <Variants>
          <Variant caption="Level M (default)"><QrCode value={REPO} label="Repository link" className="w-40" /></Variant>
          <Variant caption="Level H, no quiet zone"><QrCode value={REPO} label="Repository link" level="H" quiet={0} className="w-40" /></Variant>
          <Variant caption="Level L, small"><QrCode value="gibbing" label="Short text" level="L" className="w-24" /></Variant>
        </Variants>
      </Demo>

      <Demo name="RadioGroup">
        <Variants>
          <Variant caption={`DOT, COLUMN, PLAIN (the defaults), one option disabled · ${plan}`}>
            <RadioGroup label="Billing period" options={PLANS} name="plan" value={plan} onChange={setPlan} />
          </Variant>
          <Variant caption="RadioPreset: the six indicators (ROW)" className="sm:col-span-2">
            <div className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
              {RADIO_PRESETS.map(([look, title]) => (
                <RadioGroup key={title} label={title} options={SIZES} defaultValue="m" preset={look} layout={RadioLayout.ROW} groupClass="gap-x-4" />
              ))}
            </div>
          </Variant>
          <Variant caption={`RadioLayout on BORDERED options, SQUARE_CHECK · ${RADIO_LAYOUTS.find((entry) => entry.value === radioLayout)?.label}`} className="sm:col-span-2">
            <Select label="Layout" options={RADIO_LAYOUTS} value={radioLayout} onChange={(next) => setRadioLayout(next as RadioLayout)} className="max-w-48" />
            <RadioGroup label="T-shirt size" options={SHIRTS} defaultValue="m" layout={radioLayout} frame={RadioFrame.BORDERED} preset={RadioPreset.SQUARE_CHECK} />
          </Variant>
          <Variant caption={`A quiz question: marks A–D, CIRCLE_CHECK, BORDERED, TWO_COLUMNS, a caption render function and an error · ${planet || "none"}`} className="sm:col-span-2">
            <form className="flex flex-col items-start gap-3" noValidate onSubmit={(event) => {
              event.preventDefault();
              setPlanetError(!planet ? "Pick an answer first." : planet === "mars" ? null : "Not quite: it is the one covered in rusty dust.");
              setPlanetVerdict(planet === "mars" ? "Correct." : "");
            }}>
              <RadioGroup label="1. Which planet is known as the Red Planet?" options={PLANETS} name="planet" value={planet} required error={planetError}
                preset={RadioPreset.CIRCLE_CHECK} frame={RadioFrame.BORDERED} layout={RadioLayout.TWO_COLUMNS} className="w-full" groupClass="w-full"
                onChange={(next) => {
                  setPlanet(next);
                  setPlanetError(null);
                  setPlanetVerdict("");
                }}
                caption={(title, id) => <p id={id} className="text-sm font-medium text-zinc-900">{title}</p>} />
              <div className="flex items-center gap-3">
                <button type="submit" className="field-button">Check answer</button>
                {planetVerdict ? <span className="text-xs text-emerald-700">{planetVerdict}</span> : null}
              </div>
            </form>
          </Variant>
          <Variant caption={`An answer sheet: FILL, ROW, marks only, the question number as the caption · ${Object.keys(answers).length} of ${QUESTIONS.length} answered`} className="col-span-full">
            <div className="grid grid-cols-[repeat(auto-fill,minmax(12rem,1fr))] gap-x-10 gap-y-3 [--radio-size:1.75rem]">
              {QUESTIONS.map((question) => (
                <RadioGroup key={question} label={`Question ${question}`} options={BUBBLES} value={answers[question] ?? ""} preset={RadioPreset.FILL} layout={RadioLayout.ROW}
                  className="flex-row items-center gap-3" groupClass="gap-x-2" onChange={(answer) => setAnswers((all) => ({ ...all, [question]: answer }))}
                  caption={(_, id) => <span id={id} className="w-6 text-right text-sm font-semibold text-zinc-700 tabular-nums"><span className="sr-only">Question</span> {question}</span>} />
              ))}
            </div>
          </Variant>
          <Variant caption={`A text render function with rich content, CIRCLE_CHECK in indigo via --radio-accent; COLUMN, and a row once the container is @2xl · ${tier}`} className="col-span-full @container">
            <RadioGroup label="Plan" options={TIERS} value={tier} onChange={setTier} preset={RadioPreset.CIRCLE_CHECK} frame={RadioFrame.BORDERED}
              className="[--radio-accent:var(--color-indigo-600)]" groupClass="w-full @2xl:radio-row" optionClass="items-start"
              text={(option) => (
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="flex items-baseline justify-between gap-3 font-medium">{option.label}<span className="text-zinc-500">{TIER_INFO[option.value].price} / month</span></span>
                  <span className="text-xs text-zinc-500">{TIER_INFO[option.value].detail}</span>
                </span>
              )} />
          </Variant>
          <Variant caption={`An indicator render function of your own and no text: colour swatches · ${swatch}`}>
            <RadioGroup label="Accent colour" options={ACCENTS} value={swatch} onChange={setSwatch} layout={RadioLayout.ROW} groupClass="gap-x-3"
              optionClass="rounded-full has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-zinc-900"
              indicator={(option, checked) => (
                <span aria-hidden="true" className={`${ACCENT_TONES[option.value]} size-8 rounded-full ring-zinc-900 ring-offset-2 transition-shadow ${checked ? "ring-2" : "ring-0"}`} />
              )}
              text={() => null} />
          </Variant>
        </Variants>
      </Demo>

      <Demo name="Rating">
        <Variants>
          <Variant caption={`Stars (default icon) · ${stars} of 5`}>
            <Rating label="Your rating" value={stars} onChange={setStars} />
          </Variant>
          <Variant caption="Read-only, fractional 3.6">
            <Rating label="Average" value={3.6} readOnly className="h-6" />
          </Variant>
          <Variant caption={`Custom icon, 10 hearts · ${hearts}`}>
            <Rating label="Love" max={10} value={hearts} onChange={setHearts} className="h-6 gap-0.5"
              icon={({ filled }) => (
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className={filled ? "size-full text-rose-500" : "size-full text-zinc-300"}>
                  <path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 8 3.4 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.6 0 5.6 3.5 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2z" />
                </svg>
              )} />
          </Variant>
          <Variant caption="RatingStar passed explicitly, recoloured, h-12">
            <Rating label="Big" defaultValue={4} className="h-12" icon={(star) => <RatingStar {...star} className={star.filled ? "text-indigo-500" : undefined} />} />
          </Variant>
          <Variant caption="Disabled">
            <Rating label="Locked" value={2} disabled />
          </Variant>
        </Variants>
      </Demo>

      <Demo name="ResourceTable">
        <div className="flex flex-col gap-6">
          <Variant caption={`Table: sorting, selection, paging, row actions${lastAction ? ` · last action: ${lastAction}` : ""}`}>
            <ResourceTable
              stackAt={40}
              columns={COLUMNS}
              rows={rows}
              status={status}
              menu
              actions={(person) => [
                { id: "edit", label: "Edit", run: () => setLastAction(`Edit ${person.name}`) },
                { id: "archive", label: "Archive", tone: "caution", run: () => setLastAction(`Archive ${person.name}`) },
                { id: "delete", label: "Delete", tone: "danger", run: () => setLastAction(`Delete ${person.name}`) }
              ]}
              sorts={sorts}
              sortable={SORTABLE}
              sortHeading={(key, label) => <SortHeading sortKey={key} label={label} sorts={sorts} onSort={sortBy} />}
              selectable
              selected={selected}
              onSelect={toggle}
              onSelectPage={(on) => setSelected(on ? new Set(rows.map((row) => row.id)) : new Set())}
              page={Math.min(page, pages - 1)}
              pages={pages}
              from={from}
              to={from + rows.length}
              total={sorted.length}
              pageSize={pageSize}
              pageSizes={[5, 10, 20]}
              onPage={setPage}
              onPageSize={(size) => {
                setPageSize(size);
                setPage(0);
              }}
            />
          </Variant>
          <Variant caption="Stacked cards (default stackAt) with an inline action">
            <ResourceTable columns={COLUMNS} rows={PEOPLE.slice(0, 3)} status={status} actions={(person) => [{ id: "open", label: "Open", run: () => setLastAction(`Open ${person.name}`) }]} />
          </Variant>
          <Variant caption="Row menus in a scrolling table inside a dialog">
            <Modal trigger="Open team table" label="Team">
              <div className="flex h-72 w-[36rem] max-w-full flex-col pt-6">
                <ResourceTable fill stackAt={32} columns={COLUMNS} rows={PEOPLE} status={status} menu
                  actions={(person) => [
                    { id: "edit", label: "Edit", run: () => setLastAction(`Edit ${person.name}`) },
                    { id: "delete", label: "Delete", tone: "danger", run: () => setLastAction(`Delete ${person.name}`) }
                  ]} />
              </div>
            </Modal>
          </Variant>
          <Variants>
            <Variant caption="pager = OffsetPaginationB, 2 per page">
              <ResourceTable stackAt={24} columns={COLUMNS} rows={PEOPLE.slice(jumpPage * 2, jumpPage * 2 + 2)} page={jumpPage} pages={Math.ceil(PEOPLE.length / 2)}
                from={jumpPage * 2} to={Math.min(PEOPLE.length, jumpPage * 2 + 2)} total={PEOPLE.length} onPage={setJumpPage}
                pager={(paging) => <OffsetPaginationB {...paging} />} />
            </Variant>
            <Variant caption="cursor: CursorPagination by default">
              <ResourceTable stackAt={24} columns={COLUMNS} rows={PEOPLE.slice(cursorPage * cursorSize, (cursorPage + 1) * cursorSize)} cursor
                hasNext={(cursorPage + 1) * cursorSize < PEOPLE.length} page={cursorPage} pageSize={cursorSize} pageSizes={[2, 3, 5]} onPage={setCursorPage}
                onPageSize={(size) => {
                  setCursorSize(size);
                  setCursorPage(0);
                }} />
            </Variant>
          </Variants>
          <Variants>
            <Variant caption="Loading"><ResourceTable stackAt={24} columns={COLUMNS} rows={[]} busy /></Variant>
            <Variant caption="Empty, custom message"><ResourceTable stackAt={24} columns={COLUMNS} rows={[]} empty="No people match these filters." /></Variant>
          </Variants>
        </div>
      </Demo>

      <Demo name="SearchField">
        <Variants>
          <Variant caption="field = TextboxA, action = ClearAction, Enter searches">
            <SearchField label="Search" formId="demo-search" onSearch={setSearched} action={(control) => <ClearAction {...control} />} field={(input) => <TextboxA {...input} />} />
            <p className="text-sm text-zinc-600">Searched: {searched || "nothing yet"}</p>
          </Variant>
          <Variant caption="field = TextboxB, action = ClearAction">
            <SearchField label="Find a person" formId="demo-search-b" action={(control) => <ClearAction {...control} />} field={(input) => <TextboxB {...input} />} />
          </Variant>
          <Variant caption="No action: no clear button">
            <SearchField label="Filter" formId="demo-search-plain" field={(input) => <TextboxA {...input} />} />
          </Variant>
        </Variants>
      </Demo>

      <Demo name="Select" title="Select & Dropdown">
        <Variants>
          <Variant caption="Single"><Select label="Fruit" options={FRUITS} value={fruit} onChange={setFruit} /></Variant>
          <Variant caption="Multiple"><Select label="Fruits" options={FRUITS} multiple values={fruits} summary={fruits.length ? `${fruits.length} selected` : ""} onToggle={toggleFruit} /></Variant>
          <Variant caption="Clearable with a placeholder"><Select label="Fruit" options={FRUITS} value={clearableFruit} placeholder="Pick one" clearable onChange={setClearableFruit} /></Variant>
          <Variant caption="Custom option and error">
            <Select label="Fruit" options={FRUITS} value={fruit} error="Apples are out of season" onChange={setFruit}
              option={(option) => <span className="flex items-center gap-2"><span className={`size-2.5 rounded-full ${DOTS[option.value]}`}></span>{option.label}</span>} />
          </Variant>
          <Variant caption="Opens above"><Select label="Fruit" options={FRUITS} value={fruit} preset={DropdownBPreset.TOP} onChange={setFruit} /></Variant>
        </Variants>
        <div id="SelectABC" data-component="SelectA" className="mt-6">
          <h3 className="mb-3 text-[0.8125rem] font-semibold text-zinc-700">SelectA, SelectB, SelectC (TextboxA, B and C looks)</h3>
          <Variants>
            <Variant caption="SelectA, clearable (empty: label sits inside)"><SelectA label="Fruit" options={FRUITS} value={pickA} clearable onChange={setPickA} /></Variant>
            <Variant caption="SelectA with an error"><SelectA label="Fruit" options={FRUITS} value="apple" error="Apples are out of season" /></Variant>
            <Variant caption="SelectB, clearable (label floats onto the border)"><SelectB label="Fruit" options={FRUITS} value={pickB} clearable onChange={setPickB} /></Variant>
            <Variant caption="SelectB, multiple"><SelectB label="Fruits" options={FRUITS} multiple values={fruits} summary={fruits.length ? `${fruits.length} selected` : ""} onToggle={toggleFruit} /></Variant>
            <Variant caption="SelectC with a placeholder"><SelectC label="Fruit" options={FRUITS} value={pickC} placeholder="Pick one" clearable onChange={setPickC} /></Variant>
            <Variant caption="SelectC with an error"><SelectC label="Fruit" options={FRUITS} value="banana" error="Bananas are sold out" /></Variant>
          </Variants>
        </div>
        <div id="Dropdown" data-component="Dropdown" className="mt-6">
          <h3 className="mb-3 text-[0.8125rem] font-semibold text-zinc-700">Dropdown</h3>
          <Variants>
            <Variant caption="Click, below">
              <Dropdown preset={DropdownPreset.BOTTOM} interact={Interact.CLICK} clickOut className="w-full" innerModalClass="border border-zinc-200 p-1" menu={menuItems}>
                <span className="field-box flex items-center justify-between">Open menu {chevron}</span>
              </Dropdown>
            </Variant>
            <Variant caption="Hover, below">
              <Dropdown preset={DropdownPreset.BOTTOM} interact={Interact.HOVER} className="w-full" innerModalClass="border border-zinc-200 p-1" menu={menuItems}>
                <span className="field-box flex items-center justify-between">Hover me {chevron}</span>
              </Dropdown>
            </Variant>
            <Variant caption="Click, opens to the right">
              <Dropdown preset={DropdownPreset.RIGHT} interact={Interact.CLICK} clickOut innerModalClass="border border-zinc-200 p-1" menu={menuItems}>
                <span className="field-box flex items-center gap-2">Open →</span>
              </Dropdown>
            </Variant>
            <Variant caption="Select inside a Dropdown">
              <Dropdown preset={DropdownPreset.BOTTOM} interact={Interact.CLICK} clickOut innerModalClass="w-64 border border-zinc-200 p-3"
                menu={[<Select key="fruit" label="Fruit" options={FRUITS} value={fruit} onChange={setFruit} />]}>
                <span className="field-box flex items-center justify-between">Open settings {chevron}</span>
              </Dropdown>
            </Variant>
          </Variants>
        </div>
        <div id="DropdownB" data-component="DropdownB" className="mt-6">
          <h3 className="mb-3 text-[0.8125rem] font-semibold text-zinc-700">DropdownB (popover: never clipped, follows its trigger){picked ? ` · picked ${picked}` : ""}</h3>
          <Variants>
            <Variant caption="BOTTOM">
              <DropdownB triggerClass="field-box justify-between gap-2" menuClass="w-48" menu={(close) => ["Rename", "Duplicate", "Archive"].map((item) => (
                  <button key={item} type="button" className="select-option rounded-md" onClick={() => { setPicked(item); close(); }}>{item}</button>
                ))}>
                {(open) => <>Actions <span className={open ? "rotate-180" : ""}>{chevron}</span></>}
              </DropdownB>
            </Variant>
            <Variant caption="BOTTOM_END, icon trigger with a label">
              <div className="flex justify-end">
                <DropdownB preset={DropdownBPreset.BOTTOM_END} label="More actions" triggerClass="field-icon-button" menuClass="w-48" menu={(close) => ["Rename", "Duplicate", "Archive"].map((item) => (
                  <button key={item} type="button" className="select-option rounded-md" onClick={() => { setPicked(item); close(); }}>{item}</button>
                ))}>
                  {() => <span aria-hidden="true">⋯</span>}
                </DropdownB>
              </div>
            </Variant>
            <Variant caption="Inside a small scrolling box (not clipped)">
              <div className="h-24 overflow-auto rounded-md border border-zinc-200 p-2">
                <p className="mb-8 text-xs text-zinc-500">Scroll me while the menu is open.</p>
                <DropdownB triggerClass="field-box" menuClass="w-48" menu={(close) => ["Rename", "Duplicate", "Archive"].map((item) => (
                  <button key={item} type="button" className="select-option rounded-md" onClick={() => { setPicked(item); close(); }}>{item}</button>
                ))}>{() => "Open inside the box"}</DropdownB>
                <p className="mt-16 text-xs text-zinc-500">End of the box.</p>
              </div>
            </Variant>
            <Variant caption={`Opened from code (open + onToggle) · ${menuOpen ? "open" : "closed"}`}>
              <div className="flex items-center gap-2">
                <DropdownB open={menuOpen} onToggle={setMenuOpen} preset={DropdownBPreset.RIGHT} triggerClass="field-box" menuClass="w-48" menu={(close) => ["Rename", "Duplicate", "Archive"].map((item) => (
                  <button key={item} type="button" className="select-option rounded-md" onClick={() => { setPicked(item); close(); }}>{item}</button>
                ))}>{() => "Menu"}</DropdownB>
                <button type="button" className="field-button" onClick={() => setMenuOpen(!menuOpen)}>Toggle from code</button>
              </div>
            </Variant>
          </Variants>
        </div>
      </Demo>

      <Demo name="Slider">
        <Variants>
          <Variant caption="Label on the right"><Slider label="Volume" formId="demo-slider" max={100} defaultValue={40} labelPos="r" /></Variant>
          <Variant caption="Label on the left, step 0.25"><Slider label="Zoom" formId="demo-slider-left" min={0.5} max={3} step={0.25} defaultValue={1} labelPos="l" labelParse={(n) => `${n.toFixed(2)}×`} /></Variant>
          <Variant caption="Label inside the thumb"><Slider label="Level" formId="demo-slider-in" max={10} defaultValue={3} labelPos="i" thumbClass="w-8" /></Variant>
          <Variant caption="No label, custom colours"><Slider label="Bare" formId="demo-slider-bare" max={100} defaultValue={70} trackClass="bg-emerald-600" thumbClass="bg-emerald-600" /></Variant>
        </Variants>
      </Demo>

      <Demo name="SmartGridView">
        <Variants>
          <Variant caption="3 columns">
            <SmartGridView className="h-56" columns={3} images={Object.fromEntries(SWATCHES.map((swatch, index) => [swatch, [1 + (index % 3) * 0.5, tile(index, swatch)]]))} />
          </Variant>
          <Variant caption="2 columns">
            <SmartGridView className="h-56" columns={2} images={Object.fromEntries(SWATCHES.slice(0, 4).map((swatch, index) => [swatch, [2 - (index % 2), tile(index + 1, swatch)]]))} />
          </Variant>
        </Variants>
      </Demo>

      <Demo name="SortHeading">
        <p className="mb-3 text-sm text-zinc-500">Shares its sort state with the table above: {sorts.length ? sorts.map((sort) => `${sort.key} ${sort.direction}`).join(", ") : "unsorted"}</p>
        <table><thead><tr>
          <th className="pr-8"><SortHeading sortKey="name" label="Name" sorts={sorts} onSort={sortBy} /></th>
          <th className="pr-8"><SortHeading sortKey="role" label="Role" sorts={sorts} onSort={sortBy} /></th>
          <th><SortHeading sortKey="joined" label="Joined" sorts={sorts} onSort={sortBy} ascLabel="Oldest" descLabel="Newest" /></th>
        </tr></thead></table>
      </Demo>

      <Demo name="Spinner">
        <Variants>
          <Variant caption="CHASE (default): head and tail meet somewhere new each lap"><Spinner /></Variant>
          <Variant caption="RING: a fixed arc with a gap"><Spinner preset={SpinnerPreset.RING} /></Variant>
          <Variant caption="Sizes and colours">
            <span className="flex items-center gap-4"><Spinner className="size-4 text-zinc-400" /><Spinner className="size-6 text-indigo-600" /><Spinner preset={SpinnerPreset.RING} className="size-12 text-emerald-600" /></span>
          </Variant>
          <Variant caption="Thin stroke (--spinner-stroke: 2)"><Spinner className="size-10 [--spinner-stroke:2]" /></Variant>
          <Variant caption="Inside a button">
            <button type="button" className="field-box inline-flex items-center gap-2 self-start" disabled><Spinner className="size-4" />Saving…</button>
          </Variant>
        </Variants>
      </Demo>

      <Demo name="SplitTabs">
        <Variant caption={`columnWidth 16 (rem), TabA passed as the group: drag the box's corner, and leading tabs leave the tab list as columns while there is room · active ${splitActive}`}>
          <div className="split-demo w-full min-w-64 max-w-full resize-x overflow-auto rounded-xl border border-zinc-200 p-4">
            <SplitTabs tabs={SPLIT_TABS} columnWidth={16} active={splitActive} onChange={setSplitActive}
              group={(props, pinned) => <TabA {...props} label={pinned ? undefined : "Project"} mount={tabMount} />} />
          </div>
        </Variant>
      </Demo>

      <Demo name="StepperA">
        <Variant caption={`StepperHeader passed as the header; summaries sit under the badges and panels slide sideways; mount = lazy · step ${stepA}`}>
          <div className="flex flex-col gap-4">
            <StepperA label="Sign up" steps={stepsA} active={stepA} onChange={setStepA} mount="lazy" panelsClass="rounded-xl border border-zinc-200 p-4"
              header={(props) => <StepperHeader {...props} />} />
            <div className="flex gap-2">
              <button type="button" className="field-box" onClick={() => stepBy("a", -1)}>Back</button>
              <button type="button" className="field-box" onClick={() => stepBy("a", 1)}>Next</button>
            </div>
          </div>
        </Variant>
      </Demo>

      <Demo name="StepperB">
        <Variant caption={`vertical: the header stands beside the panels, which cross-fade; mount = shown · step ${stepB}`}>
          <div className="flex flex-col gap-4">
            <StepperB label="Sign up" vertical steps={stepsB} active={stepB} onChange={setStepB} mount="shown" panelsClass="rounded-xl border border-zinc-200 p-4"
              header={(props) => <StepperHeader {...props} />} />
            <div className="flex gap-2">
              <button type="button" className="field-box" onClick={() => stepBy("b", -1)}>Back</button>
              <button type="button" className="field-box" onClick={() => stepBy("b", 1)}>Next</button>
            </div>
          </div>
        </Variant>
      </Demo>

      <Demo name="StepperZ">
        <div className="flex flex-col gap-6">
          <Variant caption={`vertical: scroll the box and the header follows; click a step to scroll to it. mount = lazy: each section mounts when it comes into view · step ${stepZ}`}>
            <div className="flex flex-col gap-3">
              <StepperZ label="Application" vertical steps={stepsZ} active={stepZ} onChange={setStepZ} mount="lazy" bodyClass="h-80 max-h-none rounded-xl border border-zinc-200 p-4"
                header={(props) => <StepperHeader {...props} />} />
              <button type="button" className="field-box self-start" onClick={() => setUnlockedZ((unlocked) => !unlocked)}>{unlockedZ ? "Lock" : "Unlock"} Submit</button>
            </div>
          </Variant>
          <Variant caption={`horizontal, with letter badges through StepperHeader's badge · step ${stepH}`}>
            <StepperZ label="Checklist" steps={STEPS_H} active={stepH} onChange={setStepH} bodyClass="h-64 max-h-none rounded-xl border border-zinc-200 p-4"
              header={(props) => <StepperHeader {...props} badge={({ at, state }) => (state === "complete" ? "✓" : String.fromCharCode(65 + at))} />} />
          </Variant>
        </div>
      </Demo>

      <Demo name="TabA">
        <div className="flex flex-col gap-6">
          <Select label="mount (TabA, TabB and SplitTabs demos)" options={MOUNT_OPTIONS} value={tabMount} onChange={(value) => setTabMount(value as Mount)} className="max-w-xs" />
          <Variant caption="SLIDE_Y (default): panels slide up and down">
            <TabA label="Project" tabs={DEMO_TABS} mount={tabMount} panelsClass="rounded-xl border border-zinc-200 p-4" />
          </Variant>
          <Variant caption="SLIDE_X: panels slide sideways">
            <TabA label="Project" preset={TabPreset.SLIDE_X} tabs={DEMO_TABS} mount={tabMount} panelsClass="rounded-xl border border-zinc-200 p-4" />
          </Variant>
        </div>
      </Demo>

      <Demo name="TabB">
        <Variant caption="Panels cross-fade in place (uses the mount picked under TabA)">
          <TabB label="Project" tabs={DEMO_TABS} mount={tabMount} panelsClass="rounded-xl border border-zinc-200 p-4" />
        </Variant>
        <div className="mt-6">
          <Variant caption="vertical: the default TabHeader stacks beside the panels; Up and Down arrows move between tabs">
            <TabB label="Settings" vertical tabs={DEMO_TABS} mount={tabMount} panelsClass="rounded-xl border border-zinc-200 p-4" />
          </Variant>
        </div>
      </Demo>

      <Demo name="TextEditor">
        <div className="flex flex-col gap-6">
          <Variant caption="Full toolbar with insertable snippets">
            <TextEditor label="Message" formId="demo-editor" maxLength={500} snippets={[{ label: "First name", text: "{{first_name}}" }, { label: "Company", text: "{{company}}" }]} />
          </Variant>
          <Variants>
            <Variant caption="Short, with an error"><TextEditor label="Bio" formId="demo-editor-error" rows={4} value="Hi" error="Write at least 20 characters" /></Variant>
            <Variant caption="Read-only"><TextEditor label="Terms" formId="demo-editor-ro" rows={4} readOnly value={"**These terms** are read-only.\n\n- You can select text\n- You cannot edit it"} /></Variant>
          </Variants>
        </div>
      </Demo>

      <Demo name="TextboxA">
        <Variants>
          <Variant caption="Default"><TextboxA label="Full name" formId="demo-a" /></Variant>
          <Variant caption="With an error"><TextboxA label="Username" formId="demo-a-error" error="That name is taken" /></Variant>
          <Variant caption="Digits only (guard)"><TextboxA label="Postcode" formId="demo-a-guard" mode="numeric" guard={/^\d{0,5}$/} maxLength={5} /></Variant>
          <Variant caption="Textarea (height 6)"><TextboxA label="Notes" formId="demo-a-area" height={6} wrap /></Variant>
        </Variants>
      </Demo>

      <Demo name="TextboxB">
        <Variants>
          <Variant caption="Default"><TextboxB label="Email" formId="demo-b" mode="email" /></Variant>
          <Variant caption="With an error"><TextboxB label="Email" formId="demo-b-error" defaultValue="ada@" error="Enter a valid email" /></Variant>
          <Variant caption="Textarea (height 6)"><TextboxB label="Message" formId="demo-b-area" height={6} wrap /></Variant>
          <Variant caption="On a tinted background"><TextboxB label="Search" formId="demo-b-tint" mode="search" className="rounded-xl bg-indigo-50 px-3" /></Variant>
        </Variants>
      </Demo>

      <Demo name="TextboxC">
        <Variants>
          <Variant caption="Default with a placeholder"><TextboxC label="Label" formId="demo-c" placeholder="Input text" /></Variant>
          <Variant caption="With an error"><TextboxC label="Amount" formId="demo-c-error" mode="decimal" defaultValue="-5" error="Must be positive" /></Variant>
          <Variant caption="Textarea (height 6)"><TextboxC label="Address" formId="demo-c-area" height={6} wrap placeholder="Street, city, postcode" /></Variant>
        </Variants>
      </Demo>

      <Demo name="TimePickerA">
        <Variants>
          <Variant caption={`HH:mm: 24-hour, inner ring for 13–00 · ${clockTime || "none"}`}><TimePickerA label="Start" value={clockTime} onChange={setClockTime} /></Variant>
          <Variant caption={`hh:mm:ss A: 12-hour with seconds · ${clockLong || "none"}`}><TimePickerA label="Alarm" format="hh:mm:ss A" value={clockLong} onChange={setClockLong} /></Variant>
          <Variant caption="mm:ss: minutes and seconds only"><TimePickerA label="Timer" format="mm:ss" /></Variant>
          <Variant caption={`minuteStep = 15: the hand snaps to quarter hours · ${clockSlot || "none"}`}>
            <TimePickerA label="Slot" minuteStep={15} value={clockSlot} onChange={setClockSlot} />
          </Variant>
          <Variant caption="mm:ss, minuteStep = 5, secondStep = 2: dots mark the steps between numbers">
            <TimePickerA label="Interval" format="mm:ss" minuteStep={5} secondStep={2} />
          </Variant>
        </Variants>
      </Demo>

      <Demo name="TimePickerB">
        <Variants>
          <Variant caption={`field = TextboxB, HH:mm · ${wheelTime || "none"}`}>
            <TimePickerB label="Meeting" formId="demo-time-b" value={wheelTime} onChange={setWheelTime} field={(input) => <TextboxB {...input} />} />
          </Variant>
          <Variant caption={`field = TextboxA, hh:mm:ss A · ${wheelLong || "none"}`}>
            <TimePickerB label="Reminder" formId="demo-time-a" format="hh:mm:ss A" value={wheelLong} onChange={setWheelLong} field={(input) => <TextboxA {...input} />} />
          </Variant>
          <Variant caption="field = TextboxC, mm:ss, opens above">
            <TimePickerB label="Lap" formId="demo-time-c" format="mm:ss" preset={DropdownBPreset.TOP} field={(input) => <TextboxC {...input} placeholder="mm:ss" />} />
          </Variant>
          <Variant caption={`minuteStep = 15: quarter-hour wheel, other minutes can't be typed · ${wheelSlot || "none"}`}>
            <TimePickerB label="Appointment" formId="demo-time-d" minuteStep={15} value={wheelSlot} onChange={setWheelSlot} field={(input) => <TextboxB {...input} />} />
          </Variant>
          <Variant caption="HH:mm:ss, minuteStep = 5, secondStep = 10">
            <TimePickerB label="Countdown" formId="demo-time-e" format="HH:mm:ss" minuteStep={5} secondStep={10} field={(input) => <TextboxA {...input} />} />
          </Variant>
        </Variants>
      </Demo>

      <Demo name="Toast">
        <div className="flex max-w-2xl flex-col gap-4">
          <p className="text-sm text-zinc-600">A ToastQueue holds every toast and its timer; Toast renders what the queue lets through. Stack toasts join the ones on screen while the newest is stackable; overlays wait for the screen to clear. Hovering or focusing a toast pauses its timer. Waiting: {toastsWaiting}</p>
          <div className="grid grid-cols-3 gap-2">
            {TOAST_KINDS.map(([name, options]) => (
              <button key={name} type="button" className="field-box" onClick={() => pushToast(name, options)}>{name}</button>
            ))}
            <button type="button" className="field-box" onClick={pushSignalled}>Dismissed by a signal</button>
            <button type="button" className="field-box" onClick={() => toasts.pop()}>Pop oldest</button>
            <button type="button" className="field-box" onClick={() => toasts.clear()}>Clear all</button>
          </div>
          <Select label="Position" className="max-w-xs" options={TOAST_OPTIONS} value={toastAt} onChange={(value) => setToastAt(value as ToastPreset)} />
        </div>
        <Toast queue={toasts} preset={toastAt} />
      </Demo>

      <Demo name="Toggle">
        <Variants>
          <Variant caption="Default"><Toggle label="Notifications" formId="demo-toggle" /></Variant>
          <Variant caption="Custom colours"><Toggle label="Dark mode" formId="demo-toggle-color" trackClass="peer-checked:bg-indigo-600" /></Variant>
        </Variants>
      </Demo>

      <Demo name="ToggleField">
        <Variants>
          <Variant caption="Text on the right"><ToggleField right="Email notifications" /></Variant>
          <Variant caption="Text on both sides"><ToggleField left="Monthly" right="Yearly" /></Variant>
          <Variant caption="Sides that change with the value">
            <ToggleField
              left={(on, id) => <label htmlFor={id} className={on ? "cursor-pointer text-zinc-400" : "cursor-pointer font-medium text-zinc-900"}>Light</label>}
              right={(on, id) => <label htmlFor={id} className={on ? "cursor-pointer font-medium text-zinc-900" : "cursor-pointer text-zinc-400"}>Dark</label>}>
              {(control) => <Toggle {...control} label="Dark theme" trackClass="peer-checked:bg-indigo-600" />}
            </ToggleField>
          </Variant>
          <Variant caption="The toggle inside a Tooltip">
            <ToggleField right="Auto-save">
              {(control) => (
                <Tooltip content={control.checked ? "Saves every 30 seconds" : "Turn on to save every 30 seconds"}>
                  {(describe) => <Toggle {...control} {...describe} />}
                </Tooltip>
              )}
            </ToggleField>
          </Variant>
          <Variant caption="Controlled from outside (checked + onChange)">
            <ToggleField checked={wifi} onChange={setWifi} left="Wi-Fi" right={(on) => <span className="text-xs text-zinc-500">{on ? "Connected" : "Off"}</span>} />
            <button type="button" className="field-box self-start" onClick={() => setWifi((on) => !on)}>Flip from code</button>
          </Variant>
        </Variants>
      </Demo>

      <Demo name="Tooltip">
        <Variants>
          <Variant caption="String content, above (default)">
            <Tooltip content="Saves a draft without publishing"><button className="field-box">Save draft</button></Tooltip>
          </Variant>
          <Variant caption="Render prop content, below">
            <Tooltip preset={TooltipPreset.BOTTOM} content={() => <span className="flex flex-col"><b>Ctrl + K</b><span>Opens the command menu</span></span>}>
              <button className="field-box">Shortcuts</button>
            </Tooltip>
          </Variant>
          <Variant caption="Left and right">
            <span className="flex gap-16 px-12">
              <Tooltip preset={TooltipPreset.LEFT} content="Previous"><button className="field-box" aria-label="Previous">←</button></Tooltip>
              <Tooltip preset={TooltipPreset.RIGHT} content="Next"><button className="field-box" aria-label="Next">→</button></Tooltip>
            </span>
          </Variant>
          <Variant caption="Inline, trigger gets aria-describedby">
            <p className="text-sm text-zinc-600">Billed as{" "}
              <Tooltip content="Annual percentage rate">{(trigger) => <button type="button" {...trigger} className="cursor-help underline decoration-dotted">APR</button>}</Tooltip>
              {" "}each month.</p>
          </Variant>
          <Variant caption="Interactive, light theme">
            <Tooltip interactive innerModalClass="bg-white text-zinc-700 border border-zinc-200" content={() => <span>Read the <a className="text-indigo-600 underline" href="#Tooltip">docs</a></span>}>
              <button className="field-box">Hover, then click the link</button>
            </Tooltip>
          </Variant>
          <Variant caption="Always open">
            <span className="pt-10"><Tooltip open content="Pinned with open"><span className="field-box">Anchor</span></Tooltip></span>
          </Variant>
        </Variants>
      </Demo>

      <Demo name="UploadPanel">
        <div className="flex flex-col gap-6">
          <Variant caption="Default"><UploadPanel upload={upload} /></Variant>
          <Variant caption="Extra content and a per-file tag (folder chosen before upload)">
            <UploadPanel
              upload={uploadToFolder}
              tag={(item) => <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-xs text-indigo-700">{FOLDERS.find((entry) => entry.value === folders.current.get(item.file))?.label ?? "—"}</span>}
            >
              <Select label="Upload into" options={FOLDERS} value={folder} onChange={setFolder} className="max-w-xs" />
            </UploadPanel>
          </Variant>
          <Variant caption="Images only, one at a time, always fails, with a clear button">
            <UploadPanel upload={failingUpload} accept="image/*" multiple={false}
              clear={(run) => <button type="button" className="upload-clear" onClick={run}>Clear finished</button>} />
          </Variant>
        </div>
      </Demo>
    </div>
  );
}
