<script lang="ts">
  import { onMount } from "svelte";
  import Combobox, { type ComboOption } from "@marthvon/gibbing-headless-ui-svelte/Combobox";
  import ActivityTimeline, { type ActivityData } from "@marthvon/gibbing-headless-ui-svelte/ActivityTimeline";
  import ActivityAvatar from "@marthvon/gibbing-headless-ui-svelte/extensions/ActivityAvatar";
  import ActivityEntry from "@marthvon/gibbing-headless-ui-svelte/extensions/ActivityEntry";
  import ActivityMarker from "@marthvon/gibbing-headless-ui-svelte/extensions/ActivityMarker";
  import ActivitySkeleton from "@marthvon/gibbing-headless-ui-svelte/extensions/ActivitySkeleton";
  import Breadcrumbs from "@marthvon/gibbing-headless-ui-svelte/Breadcrumbs";
  import Calendar, {
    type CalendarDay, type CalendarDayOptions, type CalendarReminderData, type CalendarWeekday, type WeekdayCtx
  } from "@marthvon/gibbing-headless-ui-svelte/Calendar";
  import CardA from "@marthvon/gibbing-headless-ui-svelte/CardA";
  import CardB from "@marthvon/gibbing-headless-ui-svelte/CardB";
  import DatePicker from "@marthvon/gibbing-headless-ui-svelte/DatePicker";
  import DatePickerInput from "@marthvon/gibbing-headless-ui-svelte/DatePickerInput";
  import DateRangePicker, { type DateRange, type DateRangeMark } from "@marthvon/gibbing-headless-ui-svelte/DateRangePicker";
  import DateRangePickerInput from "@marthvon/gibbing-headless-ui-svelte/DateRangePickerInput";
  import Digitbox from "@marthvon/gibbing-headless-ui-svelte/Digitbox";
  import Disclosure from "@marthvon/gibbing-headless-ui-svelte/Disclosure";
  import Dropdown from "@marthvon/gibbing-headless-ui-svelte/Dropdown";
  import DropdownB from "@marthvon/gibbing-headless-ui-svelte/DropdownB";
  import DualSlider from "@marthvon/gibbing-headless-ui-svelte/DualSlider";
  import FieldGuide from "@marthvon/gibbing-headless-ui-svelte/FieldGuide";
  import FileViewer from "@marthvon/gibbing-headless-ui-svelte/FileViewer";
  import FilterRow from "@marthvon/gibbing-headless-ui-svelte/extensions/FilterRow";
  import GridView from "@marthvon/gibbing-headless-ui-svelte/GridView";
  import ImageCarousel from "@marthvon/gibbing-headless-ui-svelte/ImageCarousel";
  import ImageCropper, { type CropArea } from "@marthvon/gibbing-headless-ui-svelte/ImageCropper";
  import { cropImage, cropPixels, cropPreview } from "@marthvon/gibbing-headless-ui-svelte/crop";
  import LongList from "@marthvon/gibbing-headless-ui-svelte/LongList";
  import Modal from "@marthvon/gibbing-headless-ui-svelte/Modal";
  import MultiSelect from "@marthvon/gibbing-headless-ui-svelte/MultiSelect";
  import Panel from "@marthvon/gibbing-headless-ui-svelte/Panel";
  import OffsetPaginationA from "@marthvon/gibbing-headless-ui-svelte/extensions/OffsetPaginationA";
  import OffsetPaginationB from "@marthvon/gibbing-headless-ui-svelte/extensions/OffsetPaginationB";
  import CursorPagination from "@marthvon/gibbing-headless-ui-svelte/extensions/CursorPagination";
  import RevealAction from "@marthvon/gibbing-headless-ui-svelte/extensions/RevealAction";
  import CalendarReminder from "@marthvon/gibbing-headless-ui-svelte/extensions/CalendarReminder";
  import CalendarWheel from "@marthvon/gibbing-headless-ui-svelte/extensions/CalendarWheel";
  import ClearAction from "@marthvon/gibbing-headless-ui-svelte/extensions/ClearAction";
  import ColorPicker from "@marthvon/gibbing-headless-ui-svelte/ColorPicker";
  import PasswordField from "@marthvon/gibbing-headless-ui-svelte/PasswordField";
  import PhoneField from "@marthvon/gibbing-headless-ui-svelte/PhoneField";
  import QrCode from "@marthvon/gibbing-headless-ui-svelte/QrCode";
  import RadioGroup, { type RadioOption } from "@marthvon/gibbing-headless-ui-svelte/RadioGroup";
  import Rating from "@marthvon/gibbing-headless-ui-svelte/Rating";
  import RatingStar from "@marthvon/gibbing-headless-ui-svelte/extensions/RatingStar";
  import ResourceTable from "@marthvon/gibbing-headless-ui-svelte/ResourceTable";
  import SearchField from "@marthvon/gibbing-headless-ui-svelte/SearchField";
  import Select from "@marthvon/gibbing-headless-ui-svelte/Select";
  import SelectA from "@marthvon/gibbing-headless-ui-svelte/SelectA";
  import SelectB from "@marthvon/gibbing-headless-ui-svelte/SelectB";
  import SelectC from "@marthvon/gibbing-headless-ui-svelte/SelectC";
  import SignaturePad, { type SignatureStroke } from "@marthvon/gibbing-headless-ui-svelte/SignaturePad";
  import { signaturePng, signatureSvg } from "@marthvon/gibbing-headless-ui-svelte/signature";
  import Slider from "@marthvon/gibbing-headless-ui-svelte/Slider";
  import SmartGridView from "@marthvon/gibbing-headless-ui-svelte/SmartGridView";
  import SortHeading from "@marthvon/gibbing-headless-ui-svelte/extensions/SortHeading";
  import Sortable, { type SortableMove } from "@marthvon/gibbing-headless-ui-svelte/Sortable";
  import Spinner from "@marthvon/gibbing-headless-ui-svelte/Spinner";
  import SplitTabs from "@marthvon/gibbing-headless-ui-svelte/SplitTabs";
  import StepperA, { type Step } from "@marthvon/gibbing-headless-ui-svelte/StepperA";
  import StepperB from "@marthvon/gibbing-headless-ui-svelte/StepperB";
  import StepperZ from "@marthvon/gibbing-headless-ui-svelte/StepperZ";
  import StepperHeader from "@marthvon/gibbing-headless-ui-svelte/extensions/StepperHeader";
  import TabA, { type Tab } from "@marthvon/gibbing-headless-ui-svelte/TabA";
  import TabB from "@marthvon/gibbing-headless-ui-svelte/TabB";
  import TextEditor from "@marthvon/gibbing-headless-ui-svelte/TextEditor";
  import TextboxA, { type TextboxAction } from "@marthvon/gibbing-headless-ui-svelte/TextboxA";
  import TextboxB from "@marthvon/gibbing-headless-ui-svelte/TextboxB";
  import TextboxC from "@marthvon/gibbing-headless-ui-svelte/TextboxC";
  import TimePickerA from "@marthvon/gibbing-headless-ui-svelte/TimePickerA";
  import TimePickerB from "@marthvon/gibbing-headless-ui-svelte/TimePickerB";
  import Toggle from "@marthvon/gibbing-headless-ui-svelte/Toggle";
  import ToggleField from "@marthvon/gibbing-headless-ui-svelte/ToggleField";
  import Toast, { ToastQueue, type ToastControl, type ToastOptions } from "@marthvon/gibbing-headless-ui-svelte/Toast";
  import Tooltip from "@marthvon/gibbing-headless-ui-svelte/Tooltip";
  import Tree from "@marthvon/gibbing-headless-ui-svelte/Tree";
  import { Z } from "@marthvon/gibbing-headless-ui-svelte/utils";
  import UploadPanel, { type Upload } from "@marthvon/gibbing-headless-ui-svelte/UploadPanel";
  import {
    ActivityPreset, CalendarLayout, CalendarNav, CalendarPreset, CalendarTransition, CardPreset, DisclosurePreset, DropdownBPreset, DropdownPreset, ImageCropperPreset, Interact, LoaderPreset, LongListPreset, ModalPreset, PanelLayout, PanelPreset,
    RadioFrame, RadioLayout, RadioPreset, SortablePreset, SpinnerPreset, TabPreset, ToastPreset, TooltipPreset
  } from "@marthvon/gibbing-headless-ui-svelte/presets.client";
  import { FILTER_SIZE, WIDE_SIZE } from "@marthvon/gibbing-headless-ui-svelte/filters";
  import { headerSort, type Sort, type SortDirection } from "@marthvon/gibbing-headless-ui-svelte/sorts";
  import Charts from "./Charts.svelte";
  import Feed from "./Feed.svelte";

  type Person = { id: string; name: string; role: string; joined: string; active: boolean };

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
  const FRUITS = [{ value: "apple", label: "Apple" }, { value: "banana", label: "Banana" }, { value: "cherry", label: "Cherry" }];
  const ROLES = [...new Set(PEOPLE.map((person) => person.role))].map((role) => ({ value: role, label: role }));
  const STANDINGS = [{ value: "active", label: "Active" }, { value: "away", label: "Away" }];
  const YEARS = [...new Set(PEOPLE.map((person) => person.joined.slice(0, 4)))].sort().map((year) => ({ value: year, label: year }));
  const FOLDERS = [{ value: "invoices", label: "Invoices" }, { value: "contracts", label: "Contracts" }, { value: "photos", label: "Photos" }];
  const NOW = new Date();
  const dayOf = (months: number, day: number) => {
    const at = new Date(NOW.getFullYear(), NOW.getMonth() + months, day);
    return `${at.getFullYear()}-${String(at.getMonth() + 1).padStart(2, "0")}-${String(at.getDate()).padStart(2, "0")}`;
  };
  const AGENDA: Record<string, CalendarDayOptions> = {
    [dayOf(-1, 28)]: { reminders: [{ label: "Month-end close", color: "var(--color-zinc-500)" }] },
    [dayOf(0, 1)]: { reminders: [{ label: "Sprint planning", color: "var(--color-sky-500)" }] },
    [dayOf(0, 6)]: { reminders: [{ label: "Dentist at 9:30", color: "var(--color-rose-500)" }] },
    [dayOf(0, 12)]: { reminders: [{ label: "Release 2.1", color: "var(--color-emerald-500)" }, { label: "Retro", color: "var(--color-amber-500)" }] },
    [dayOf(0, 17)]: { reminders: [{ label: "Royal Hobart Regatta (public holiday in southern Tasmania)" }] },
    [dayOf(0, 20)]: { reminders: [
      { label: "Standup", color: "var(--color-sky-500)" }, { label: "Lunch with Ada", color: "var(--color-amber-500)" },
      { label: "Design review", color: "var(--color-indigo-500)" }, { label: "Gym", color: "var(--color-emerald-500)" }
    ] },
    [dayOf(0, 26)]: { reminders: [{ label: "Board meeting", color: "var(--color-indigo-500)" }] },
    [dayOf(1, 1)]: { reminders: [{ label: "Quarterly report due", color: "var(--color-rose-500)" }] }
  };
  type Task = CalendarReminderData & { time?: string; done?: boolean };
  const TASKS: Record<string, CalendarDayOptions<Task>> = {
    [dayOf(0, 3)]: { reminders: [{ label: "Pay rent", time: "09:00", done: true, color: "var(--color-emerald-500)" }] },
    [dayOf(0, 9)]: { reminders: [{ label: "Flight to Hobart", time: "07:40", color: "var(--color-sky-500)" }, { label: "Hotel check-in", time: "15:00", color: "var(--color-amber-500)" }] },
    [dayOf(0, 14)]: { reminders: [{ label: "Quarterly planning with the whole product team", time: "10:00", color: "var(--color-indigo-500)" }] },
    [dayOf(0, 22)]: { reminders: [
      { label: "Dentist", time: "16:30", color: "var(--color-rose-500)" }, { label: "Call Ada", done: true, color: "var(--color-amber-500)" },
      { label: "Groceries", color: "var(--color-emerald-500)" }, { label: "Gym", time: "18:00", color: "var(--color-sky-500)" }
    ] },
    [dayOf(0, 28)]: { reminders: [{ label: "Invoice due", color: "var(--color-rose-500)" }] },
    [dayOf(1, 2)]: { reminders: [{ label: "Fly home", time: "19:10", color: "var(--color-sky-500)" }] }
  };
  const around = (days: number) => dayOf(0, NOW.getDate() + days);
  const SCHEDULE: Record<string, CalendarDayOptions> = {
    [around(-2)]: { reminders: [{ label: "Team offsite", color: "var(--color-indigo-500)" }, { label: "Flight to Hobart", start: "07:40", end: "09:10", color: "var(--color-sky-500)" }] },
    [around(-1)]: { reminders: [
      { label: "Standup", start: "09:00", end: "09:15", color: "var(--color-sky-500)" }, { label: "Design review", start: "13:00", end: "14:30", color: "var(--color-indigo-500)" },
      { label: "1:1 with Ada", start: "14:00", end: "14:45", color: "var(--color-amber-500)" }
    ] },
    [around(0)]: { reminders: [
      { label: "Ship week", color: "var(--color-emerald-500)" }, { label: "Standup", start: "09:00", end: "09:15", color: "var(--color-sky-500)" },
      { label: "Focus time", start: "10:00", end: "12:00", color: "var(--color-zinc-500)" }, { label: "Lunch with Grace", start: "12:30", end: "13:30", color: "var(--color-amber-500)" },
      { label: "Release 2.1", start: "15:00", end: "16:30", color: "var(--color-emerald-500)" }, { label: "Write the release notes", start: "15:30", end: "16:30", color: "var(--color-rose-500)" }
    ] },
    [around(1)]: { reminders: [{ label: "Dentist", start: "09:30", end: "10:15", color: "var(--color-rose-500)" }, { label: "Retro", start: "16:00", end: "17:00", color: "var(--color-amber-500)" }] },
    [around(2)]: { reminders: [{ label: "Board meeting", start: "11:00", end: "12:30", color: "var(--color-indigo-500)" }, { label: "Gym", start: "18:00", color: "var(--color-emerald-500)" }] },
    [around(4)]: { reminders: [{ label: "Quarterly report due", color: "var(--color-rose-500)" }] }
  };
  const SHORT_DAY = new Intl.DateTimeFormat(undefined, { weekday: "short" });
  const clock24 = (hour: number) => `${String(hour).padStart(2, "0")}:00`;
  const CALENDAR_PRESETS: [CalendarPreset, string][] = [[CalendarPreset.LEFT, "LEFT"], [CalendarPreset.MIDDLE, "MIDDLE"], [CalendarPreset.RIGHT, "RIGHT"]];
  const CALENDAR_LAYOUTS: [CalendarLayout, string][] = [[CalendarLayout.AUTO, "AUTO"], [CalendarLayout.MONTH, "MONTH"], [CalendarLayout.WEEK, "WEEK"], [CalendarLayout.DAY, "DAY"]];
  const CALENDAR_NAVS: [CalendarNav, string][] = [[CalendarNav.AFTER, "AFTER"], [CalendarNav.AROUND, "AROUND"], [CalendarNav.BEFORE, "BEFORE"]];
  const CALENDAR_TRANSITIONS: [CalendarTransition, string][] = [[CalendarTransition.SLIDE, "SLIDE"], [CalendarTransition.FADE, "FADE"], [CalendarTransition.NONE, "NONE"]];
  const TIMELINE: Record<string, CalendarDayOptions> = {
    ...SCHEDULE,
    [around(1)]: { reminders: [
      { label: "Dentist", start: "09:30", end: "10:15", color: "var(--color-rose-500)" },
      { label: "Interview: senior frontend engineer, with design and product", start: "13:00", end: "13:30", color: "var(--color-violet-500)" },
      { label: "Retro", start: "16:00", end: "17:00", color: "var(--color-amber-500)" }
    ] }
  };
  const WEEK_STARTS: [CalendarWeekday | undefined, string][] = [[undefined, "LOCALE"], [0, "SUNDAY"], [1, "MONDAY"]];
  const OUTSIDE_DAYS: [boolean, string][] = [[true, "SHOW"], [false, "HIDE"]];
  const SUN_SAT: Record<number, string> = { 0: "text-red-500", 6: "text-sky-600" };
  type WeekdayLook = {
    dayClass?: (day: CalendarDay) => string | false;
    dayTextClass?: (day: CalendarDay) => string | false | undefined;
    weekdayTextClass?: (weekday: WeekdayCtx) => string | false | undefined;
  };
  const WEEKDAY_LOOKS: [string, WeekdayLook][] = [
    ["PLAIN", {}],
    ["GREY WEEKENDS", {
      dayClass: (day) => day.weekend && "bg-zinc-50",
      dayTextClass: (day) => day.weekend && "text-zinc-400",
      weekdayTextClass: (weekday) => weekday.weekend && "text-zinc-400"
    }],
    ["SUN RED, SAT BLUE", { dayTextClass: (day) => SUN_SAT[day.weekday], weekdayTextClass: (weekday) => SUN_SAT[weekday.weekday] }]
  ];
  const describeDay = (day: CalendarDay) => `${day.iso}: weekday ${day.weekday}${day.weekend ? " (weekend)" : ""}, month ${day.month} of ${day.year}${day.inMonth ? "" : ", adjacent month"}`;
  type ActivityKind = "comment" | "status" | "label" | "commit" | "assign" | "close";
  type Activity = ActivityData & { kind: ActivityKind; actor: string; verb: string; target: string; after?: string; text?: string };
  type Notice = ActivityData & { actor: string; text: string; unread?: boolean; avatar?: string };
  const ACTORS = ["Ada Lovelace", "Alan Turing", "Grace Hopper", "Katherine Johnson", "Edsger Dijkstra", "Barbara Liskov"];
  const ACTIVITY_KINDS: ActivityKind[] = ["comment", "status", "label", "commit", "assign", "close"];
  const ACTIVITY_COLORS: Record<ActivityKind, string | undefined> = {
    comment: undefined, status: "var(--color-indigo-500)", label: "var(--color-amber-500)", commit: "var(--color-zinc-500)", assign: "var(--color-sky-500)", close: "var(--color-emerald-500)"
  };
  const WORK_ITEMS = ["Checkout bug", "#128 Flaky upload test", "Release 2.1", "Dark mode", "Search ranking", "Onboarding emails"];
  const REPLIES = [
    "I can reproduce this in Safari 17 only; Chrome and Firefox are fine.",
    "Pushed a fix behind a flag. Can someone check it on staging?",
    "Looks good to me, let's ship it with the next release.",
    "We should cover the empty state with a test before merging."
  ];
  const ACTIVITY_PRESETS: [ActivityPreset, string][] = [[ActivityPreset.TIMELINE, "TIMELINE"], [ActivityPreset.LIST, "LIST"]];
  const FEED_PAGES = 5;
  const FEED_SIZE = 8;
  const minutesAgo = (minutes: number) => new Date(NOW.getTime() - minutes * 60_000).toISOString();
  const avatarOf = (from: string, to: string) => `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="40" height="40" fill="url(#g)"/><circle cx="20" cy="16" r="7" fill="#fff" fill-opacity=".85"/><path d="M6 40c1.5-8 7.5-12 14-12s12.5 4 14 12z" fill="#fff" fill-opacity=".85"/></svg>`
  )}`;
  const AVATARS: Record<string, string> = {
    "Ada Lovelace": avatarOf("#818cf8", "#4338ca"), "Grace Hopper": avatarOf("#fb7185", "#be123c"), "Barbara Liskov": avatarOf("#34d399", "#047857")
  };
  function activityPage(page: number): Activity[] {
    return Array.from({ length: FEED_SIZE }, (_, at) => {
      const n = page * FEED_SIZE + at;
      const kind = ACTIVITY_KINDS[n % ACTIVITY_KINDS.length];
      const item: Activity = {
        id: `activity-${n}`, at: minutesAgo(9 * n * n + 17 * n + 3), kind, actor: ACTORS[(n * 5) % ACTORS.length], verb: "closed",
        target: WORK_ITEMS[(n * 7) % WORK_ITEMS.length], color: ACTIVITY_COLORS[kind]
      };
      if (kind === "comment") return { ...item, verb: "commented on", text: REPLIES[n % REPLIES.length] };
      if (kind === "status") return { ...item, verb: "moved", after: "to In review" };
      if (kind === "label") return { ...item, verb: "added the bug label to" };
      if (kind === "commit") return { ...item, verb: `pushed ${2 + (n % 4)} commits to` };
      if (kind === "assign") return { ...item, verb: `assigned ${ACTORS[(n * 5 + 2) % ACTORS.length]} to` };
      return item;
    });
  }
  const RECENT: ActivityData[] = [
    { id: "recent-1", at: minutesAgo(2), label: "Nightly backup finished", color: "var(--color-emerald-500)" },
    { id: "recent-2", at: minutesAgo(47), label: "Ada Lovelace signed in from a new device", color: "var(--color-amber-500)" },
    { id: "recent-3", at: minutesAgo(60 * 5), label: "Invoice #1042 was paid", color: "var(--color-sky-500)" },
    { id: "recent-4", at: minutesAgo(60 * 27), label: "The workspace plan changed from Starter to Team" },
    { id: "recent-5", at: minutesAgo(60 * 51), label: "Grace Hopper invited Alan Turing and Katherine Johnson to the workspace", color: "var(--color-indigo-500)" },
    { id: "recent-6", at: minutesAgo(60 * 24 * 12), label: "Workspace created" }
  ];
  const NOTICES: Notice[] = [
    { id: "notice-1", at: minutesAgo(1), actor: "Grace Hopper", text: "mentioned you in the Release 2.1 notes", unread: true, avatar: AVATARS["Grace Hopper"] },
    { id: "notice-2", at: minutesAgo(34), actor: "Alan Turing", text: "replied to your comment on Checkout bug", unread: true },
    { id: "notice-3", at: minutesAgo(190), actor: "Katherine Johnson", text: "approved your expense report", avatar: "data:image/png;base64,broken" },
    { id: "notice-4", at: minutesAgo(60 * 30), actor: "Barbara Liskov", text: "shared the Q3 roadmap with you", avatar: AVATARS["Barbara Liskov"] }
  ];
  const LONG_GUIDE = "We send a confirmation link to this address, and it expires after 24 hours. If it doesn't arrive, check your spam folder or ask for a new one from the sign-in page.\n\nPersonal addresses work too, but a work address lets your team find and invite you. You can change it later in your account settings, and we will confirm the new address the same way.";
  const COMPONENTS = [
    "ActivityTimeline", "Breadcrumbs", "Calendar", "CardA", "CardB", "Chart", "ChartBars", "ChartCells", "ChartDots", "ChartLine", "ChartNetwork", "ChartPie", "ChartTreemap", "ColorPicker", "Combobox", "DatePicker", "DatePickerInput", "DateRangePicker", "DateRangePickerInput", "Digitbox", "Disclosure", "DualSlider", "FieldGuide",
    "FileViewer", "FilterRow", "GridView", "ImageCarousel", "ImageCropper", "LongList", "Modal", "MultiSelect", "Pagination", "Panel", "PasswordField", "PhoneField", "QrCode", "RadioGroup", "Rating", "ResourceTable", "SearchField",
    "Select & Dropdown", "SignaturePad", "Slider", "SmartGridView", "SortHeading", "Sortable", "Spinner", "SplitTabs", "StepperA", "StepperB", "StepperZ", "TabA", "TabB", "TextEditor", "TextboxA", "TextboxB", "TextboxC", "TimePickerA", "TimePickerB",
    "Toast", "Toggle", "ToggleField", "Tooltip", "Tree", "UploadPanel"
  ];
  const status = (person: Person) => (person.active ? { label: "Active", tone: "bg-emerald-100 text-emerald-800" } : { label: "Away", tone: "bg-zinc-100 text-zinc-600" });

  let query = "";
  let role = "";
  let standing = "";
  let joinedIn = "";
  let sorts: Sort[] = [];
  let page = 0;
  let pageSize = 5;
  let pageA = 0;
  let sizeA = 10;
  let pageB = 41;
  let cursorAt = 0;
  let jumpPage = 0;
  let cursorPage = 0;
  let cursorSize = 3;
  let stars = 3;
  let hearts = 7;
  let plan = "monthly";
  let planet = "";
  let planetError: string | null = null;
  let planetVerdict = "";
  let radioLayout = RadioLayout.TWO_COLUMNS as string;
  let answers: Record<number, string> = {};
  let tier = "team";
  let swatch = "indigo";
  let selected: ReadonlySet<string> = new Set();
  let fruit = "apple";
  let searched = "";
  let pickA = "";
  let city = "";
  let person = "";
  let picked = "";
  let menuOpen = false;
  let pickB = "";
  let pickC = "";
  let fruits: string[] = ["banana"];
  let clearableFruit = "";
  let date = "";
  let calendarPreset = CalendarPreset.LEFT;
  let plannerPreset = CalendarPreset.LEFT;
  let plannerNote = "";
  const plannerDays = (day: CalendarDay): CalendarDayOptions<Task> | undefined => day.weekend
    ? { reminders: TASKS[day.iso]?.reminders, onclick: () => (plannerNote = `${day.iso} is a weekend: closed, pick a weekday`) }
    : TASKS[day.iso];
  const pickPlanned = (iso: string) => {
    date = iso;
    plannerNote = `Picked ${iso}`;
  };
  let calendarNote = "click a day";
  let calendarRange = "";
  let overrideNote = "click a day";
  let viewLayout = CalendarLayout.AUTO;
  let viewNav = CalendarNav.AFTER;
  let viewTransition = CalendarTransition.SLIDE;
  let viewNote = "click a day";
  let viewRange = "";
  let birthday = "";
  const SPRINT: DateRange = { from: around(-3), to: around(10) };
  const sprintClass = (day: CalendarDay, part: string) =>
    part === "cell" && day.iso >= SPRINT.from && day.iso <= SPRINT.to && (day.iso === SPRINT.from || day.iso === SPRINT.to ? "bg-sky-200" : "bg-sky-50");
  const roseRange = (_day: CalendarDay, mark: DateRangeMark) =>
    mark.inRange && [mark.preview ? "bg-rose-50" : "bg-rose-100", mark.start && "rounded-s-full", mark.end && "rounded-e-full"].filter(Boolean).join(" ");
  let roseStay: DateRange = { from: "", to: "" };
  let inputStay: DateRange = { from: "", to: "" };
  let inputTrip: DateRange = { from: around(2), to: around(5) };
  let hoverNote = "hover a day";
  const rangeText = (range: DateRange) => (range.from ? `${range.from} → ${range.to || "…"}` : "nothing picked");
  let stay: DateRange = { from: "", to: "" };
  let sprint: DateRange = { from: "", to: "" };
  let compact: DateRange = { from: "", to: "" };
  let trip: DateRange = { from: around(7), to: around(12) };
  let tripNote = "";
  const BOOKED = new Set([around(4), around(5), around(18)]);
  const tripDays = (day: CalendarDay): CalendarDayOptions | undefined => BOOKED.has(day.iso)
    ? { reminders: [{ label: "Booked", color: "var(--color-rose-500)" }], onclick: () => (tripNote = `${day.iso} is booked: start or end on another day`) }
    : undefined;
  const typedTrip = (range: DateRange) => {
    trip = range;
    tripNote = !range.from ? "" : range.to ? `${range.from} to ${range.to}` : `From ${range.from}: pick the last day, or press Escape to cancel`;
  };
  let weekStartPick: CalendarWeekday | undefined = undefined;
  let outsidePick = true;
  let lookName = "PLAIN";
  let timelineNote = "click a reminder";
  let feed: Activity[] = [];
  let feedPage = 0;
  let feedLoading = false;
  let feedCalls = 0;
  let feedError = "";
  let failNext = false;
  let feedPreset: ActivityPreset = ActivityPreset.TIMELINE;
  let feedTimer: ReturnType<typeof setTimeout> | undefined;
  $: feedHasNext = feedPage < FEED_PAGES;

  function loadFeed() {
    feedCalls += 1;
    feedLoading = true;
    feedError = "";
    const page = feedPage;
    const fail = failNext;
    feedTimer = setTimeout(() => {
      feedLoading = false;
      if (fail) {
        failNext = false;
        feedError = "Could not load more activity.";
        return;
      }
      feed = [...feed, ...activityPage(page)];
      feedPage = page + 1;
    }, 700);
  }

  function restartFeed() {
    clearTimeout(feedTimer);
    feed = [];
    feedPage = 0;
    feedLoading = false;
    feedError = "";
    feedCalls = 0;
  }
  $: look = WEEKDAY_LOOKS.find(([name]) => name === lookName)?.[1] ?? {};
  let clockTime = "09:30";
  let clockLong = "";
  let wheelTime = "14:45";
  let wheelLong = "";
  let clockSlot = "10:15";
  let wheelSlot = "10:30";
  let folder = "invoices";
  let lastAction = "";
  const folders = new WeakMap<File, string>();

  const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

  type Mount = "always" | "lazy" | "shown";

  const MODAL_POSITIONS: [ModalPreset, string][] = [
    [ModalPreset.CENTER, "CENTER"], [ModalPreset.TOP_LEFT, "TOP_LEFT"], [ModalPreset.TOP_MIDDLE, "TOP_MIDDLE"], [ModalPreset.TOP_RIGHT, "TOP_RIGHT"],
    [ModalPreset.CENTER_LEFT, "CENTER_LEFT"], [ModalPreset.CENTER_RIGHT, "CENTER_RIGHT"],
    [ModalPreset.BOTTOM_LEFT, "BOTTOM_LEFT"], [ModalPreset.BOTTOM_MIDDLE, "BOTTOM_MIDDLE"], [ModalPreset.BOTTOM_RIGHT, "BOTTOM_RIGHT"]
  ];
  const MODAL_OPTIONS = MODAL_POSITIONS.map(([value, label]) => ({ value: value as string, label }));
  const RADIO_PRESETS: [RadioPreset, string][] = [
    [RadioPreset.DOT, "DOT"], [RadioPreset.FILL, "FILL"], [RadioPreset.CIRCLE_CHECK, "CIRCLE_CHECK"],
    [RadioPreset.CIRCLE_X, "CIRCLE_X"], [RadioPreset.SQUARE_CHECK, "SQUARE_CHECK"], [RadioPreset.SQUARE_X, "SQUARE_X"]
  ];
  const RADIO_LAYOUTS = [
    { value: RadioLayout.COLUMN as string, label: "COLUMN" }, { value: RadioLayout.ROW as string, label: "ROW" },
    { value: RadioLayout.TWO_COLUMNS as string, label: "TWO_COLUMNS" }, { value: RadioLayout.TWO_ROWS as string, label: "TWO_ROWS" }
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
  const MOUNT_OPTIONS = ["always", "lazy", "shown"].map((value) => ({ value, label: value }));
  const FAQ = [
    { key: "shipping", question: "How long does shipping take?", answer: "Orders ship within two working days and usually arrive three to five days later." },
    { key: "returns", question: "Can I return an item?", answer: "Yes, within 30 days of delivery, as long as it is unused and in its original box." },
    { key: "warranty", question: "Is there a warranty?", answer: "Every product carries a two-year warranty against manufacturing faults. Send us the order number and a photo of the fault, and we repair or replace the item at no cost." }
  ];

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

  let cities: readonly ComboOption[] = CITIES.filter((city) => city.value === "lisbon" || city.value === "tokyo");
  let crew: readonly ComboOption[] = [];
  let tags: readonly ComboOption[] = [{ value: "svelte", label: "svelte" }];
  let reviewers: readonly ComboOption[] = [];
  const TEAM: ComboOption[] = PEOPLE.map((person) => ({ value: person.id, label: person.name }));
  const TAGS: ComboOption[] = ["accessibility", "css", "design", "performance", "react", "svelte", "testing"].map((tag) => ({ value: tag, label: tag }));
  const initials = (name: string) => name.split(" ").map((part) => part[0]).join("").slice(0, 2);

  function suggestTags(query: string) {
    const typed = query.trim().toLowerCase();
    const matches = TAGS.filter((tag) => tag.label.includes(typed));
    return typed && !TAGS.some((tag) => tag.value === typed) ? [{ value: typed, label: typed }, ...matches] : matches;
  }

  type Order = { id: number; title: string; total: number };
  const order = (index: number): Order => ({ id: index + 1, title: `Order #${String(index + 1).padStart(5, "0")}`, total: ((index * 7919) % 50000) / 100 });
  const ORDERS: Order[] = Array.from({ length: 10000 }, (_, index) => order(index));

  function fetchOrders(from: number, count: number, total: number, fail = false) {
    return new Promise<Order[]>((resolve, reject) => setTimeout(() => {
      if (fail) reject(new Error("The orders service timed out."));
      else resolve(Array.from({ length: Math.max(0, Math.min(count, total - from)) }, (_, index) => order(from + index)));
    }, 900));
  }

  let flakyCalls = 0;
  const loadOrders = (loaded: readonly Order[]) => ({ skeleton: orderSkeleton, items: fetchOrders(loaded.length, 25, 200) });
  const loadFlaky = (loaded: readonly Order[]) => ({ skeleton: orderSkeleton, items: fetchOrders(loaded.length, 25, 100, ++flakyCalls === 2) });
  const loadStrip = (loaded: readonly Order[]) => (loaded.length >= 60 ? null : { skeleton: stripSkeleton, items: fetchOrders(loaded.length, 12, 1000) });

  type FileNode = { id: string; label: string; children?: readonly FileNode[] };
  const FILES: FileNode[] = [
    { id: "src", label: "src", children: [
      { id: "src/components", label: "components", children: [
        { id: "src/components/Button.tsx", label: "Button.tsx" },
        { id: "src/components/Dialog.tsx", label: "Dialog.tsx" },
        { id: "src/components/Tree.tsx", label: "Tree.tsx" }
      ] },
      { id: "src/hooks", label: "hooks", children: [{ id: "src/hooks/useFocus.ts", label: "useFocus.ts" }] },
      { id: "src/main.ts", label: "main.ts" }
    ] },
    { id: "public", label: "public", children: [{ id: "public/favicon.svg", label: "favicon.svg" }] },
    { id: "package.json", label: "package.json" },
    { id: "README.md", label: "README.md" }
  ];
  const SETTINGS: FileNode[] = [
    { id: "account", label: "Account", children: [{ id: "profile", label: "Profile" }, { id: "security", label: "Security" }, { id: "billing", label: "Billing" }] },
    { id: "workspace", label: "Workspace", children: [
      { id: "members", label: "Members" },
      { id: "integrations", label: "Integrations", children: [{ id: "slack", label: "Slack" }, { id: "github", label: "GitHub" }] }
    ] },
    { id: "about", label: "About" }
  ];
  let filesOpen: readonly string[] = ["src"];
  let fileSelected: string | undefined = "src/main.ts";
  let settingsOpen: readonly string[] = ["account"];
  let iconsOpen: readonly string[] = ["src", "src/components"];
  let remote: FileNode[] = [{ id: "eu", label: "Region EU", children: [] }, { id: "us", label: "Region US", children: [] }];
  let remoteOpen: readonly string[] = [];
  let remoteLoading: readonly string[] = [];

  function attach(nodes: readonly FileNode[], id: string, children: FileNode[]): FileNode[] {
    return nodes.map((node) => (node.id === id ? { ...node, children } : node.children ? { ...node, children: attach(node.children, id, children) } : node));
  }

  function expandRemote(next: string[], node: FileNode, open: boolean) {
    remoteOpen = next;
    if (!open || node.children?.length) return;
    remoteLoading = [...remoteLoading, node.id];
    setTimeout(() => {
      remote = attach(remote, node.id, [{ id: `${node.id}/cluster-a`, label: "cluster-a" }, { id: `${node.id}/cluster-b`, label: "cluster-b", children: [] }]);
      remoteLoading = remoteLoading.filter((id) => id !== node.id);
    }, 800);
  }

  type Chore = { id: string; title: string; when: string };
  type Track = { id: string; title: string; artist: string; length: string };
  type Paint = { id: string; label: string; hue: number };
  type Card = { id: string; title: string; tag: string };
  type Column = { name: string; label: string; cards: Card[] };

  let recipeSteps = [
    { id: "preheat", title: "Preheat the oven to 200°C" },
    { id: "mix", title: "Mix the flour, sugar and butter" },
    { id: "eggs", title: "Beat in the eggs" },
    { id: "bake", title: "Bake for 25 minutes" },
    { id: "cool", title: "Cool on a rack" }
  ];
  let chores: Chore[] = [
    { id: "chore-1", title: "Water the plants", when: "Daily" },
    { id: "chore-2", title: "Take out the recycling", when: "Tuesday" },
    { id: "chore-3", title: "Clean the fridge", when: "Saturday" },
    { id: "chore-4", title: "Vacuum the stairs", when: "Sunday" },
    { id: "chore-5", title: "Pay the rent", when: "1st of the month" }
  ];
  let tracks: Track[] = [
    { id: "track-1", title: "Clair de lune", artist: "Debussy", length: "5:12" },
    { id: "track-2", title: "Gymnopédie No. 1", artist: "Satie", length: "3:05" },
    { id: "track-3", title: "Spiegel im Spiegel", artist: "Pärt", length: "9:46" },
    { id: "track-4", title: "Nocturne Op. 9 No. 2", artist: "Chopin", length: "4:33" },
    { id: "track-5", title: "The Swan", artist: "Saint-Saëns", length: "3:02" }
  ];
  let palette: Paint[] = ["Dune", "Moss", "Tide", "Dusk", "Clay", "Fern", "Rose", "Slate", "Amber", "Iris", "Sage", "Coral"].map((label, index) => ({ id: `paint-${index}`, label, hue: index * 30 }));
  let columns: Column[] = [
    { name: "todo", label: "To do", cards: [
      { id: "card-1", title: "Write the release notes", tag: "Docs" },
      { id: "card-2", title: "Fix the date parser on Safari", tag: "Bug" },
      { id: "card-3", title: "Add a dark theme", tag: "Design" },
      { id: "card-4", title: "Profile the table render", tag: "Performance" },
      { id: "card-5", title: "Translate the settings page", tag: "i18n" },
      { id: "card-6", title: "Review the upload limits", tag: "Backend" },
      { id: "card-7", title: "Record the onboarding video", tag: "Docs" },
      { id: "card-8", title: "Audit colour contrast", tag: "Design" }
    ] },
    { name: "doing", label: "Doing", cards: [
      { id: "card-9", title: "Migrate to the new router", tag: "Frontend" },
      { id: "card-10", title: "Rotate the API keys", tag: "Security" }
    ] },
    { name: "done", label: "Done", cards: [] }
  ];
  let lastMove = "";

  function describeMove(move: SortableMove<Card>) {
    const named = (name: string) => columns.find((column) => column.name === name)?.label ?? name;
    lastMove = `${move.item.title}: ${named(move.from.list)} #${move.from.index + 1} → ${named(move.to.list)} #${move.to.index + 1}`;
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

  let modalAt: ModalPreset = ModalPreset.TOP_RIGHT;
  let modalOpen = false;
  let modalRole = "Engineer";
  const SWATCH_COLOURS = ["#ef4444", "#f97316", "#f59e0b", "#10b981", "#06b6d4", "#3b82f6", "#8b5cf6", "#ec4899", "#71717a", "#00000080"];
  let accent = "#3b82f6";
  let labelColour = "#10b981cc";
  let themeColour = "#f59e0b";
  let submittedBrand = "";
  let signature: SignatureStroke[] = [];
  let pngUrl = "";
  let pngSize = "";

  $: signatureUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(signatureSvg(signature, { width: 600, height: 200 }))}`;

  async function exportPng() {
    const blob = await signaturePng(signature, { width: 600, height: 200, background: "#fff" });
    if (pngUrl) URL.revokeObjectURL(pngUrl);
    pngUrl = URL.createObjectURL(blob);
    pngSize = `PNG ${(blob.size / 1024).toFixed(1)} kB`;
  }
  const ASPECTS: [string, number | undefined][] = [["Free", undefined], ["1:1", 1], ["4:3", 4 / 3], ["16:9", 16 / 9]];
  const SAMPLE_PHOTO = "/crop-sample.svg";
  let photo = { src: SAMPLE_PHOTO, width: 1200, height: 800 };
  let photoCrop: CropArea | undefined;
  let photoAspect: number | undefined;
  let avatarCrop: CropArea | undefined;
  let croppedUrl = "";
  let croppedSize = "";

  $: photoPixels = photoCrop && cropPixels(photoCrop, photo.width, photo.height);
  $: avatarPreview = avatarCrop && cropPreview(avatarCrop);

  async function choosePhoto(event: Event & { currentTarget: HTMLInputElement }) {
    const file = event.currentTarget.files?.[0];
    if (!file) return;
    const image = new Image();
    image.src = URL.createObjectURL(file);
    await image.decode();
    if (photo.src.startsWith("blob:")) URL.revokeObjectURL(photo.src);
    photo = { src: image.src, width: image.naturalWidth, height: image.naturalHeight };
    photoCrop = undefined;
  }

  async function cutPhoto() {
    if (!photoCrop) return;
    const blob = await cropImage(photo.src, photoCrop, { type: "image/jpeg", quality: 0.9 });
    if (croppedUrl) URL.revokeObjectURL(croppedUrl);
    croppedUrl = URL.createObjectURL(blob);
    croppedSize = `JPEG ${(blob.size / 1024).toFixed(1)} kB`;
  }
  type Command = ComboOption & { hint?: string };
  const COMMANDS: Command[] = [
    { value: "new-file", label: "New file", hint: "⌘N" },
    { value: "open-recent", label: "Open recent", hint: "⌘O" },
    { value: "go-to-line", label: "Go to line", hint: "⌃G" },
    { value: "toggle-theme", label: "Toggle dark theme" },
    { value: "share", label: "Share project" },
    { value: "settings", label: "Open settings", hint: "⌘," }
  ];
  let paletteOpen = false;
  let ranCommand = "";

  function paletteShortcut(event: KeyboardEvent) {
    if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return;
    event.preventDefault();
    paletteOpen = !paletteOpen;
  }

  function runCommand(_value: string, command: Command) {
    paletteOpen = false;
    ranCommand = command.label;
  }
  let tabMount: Mount = "always";
  let toastAt: ToastPreset = ToastPreset.BOTTOM_RIGHT;
  let toastsWaiting = 0;
  let toastCount = 0;
  let wifi = true;
  const toasts = new ToastQueue({ timeout: 4000 });
  const TOAST_KINDS: [string, ToastOptions<string>][] = [
    ["Stack", {}],
    ["Stack, stays", { timeout: null }],
    ["Stack, not stackable", { stackable: false }],
    ["Overlay, not stackable", { mode: "overlay", stackable: false, timeout: 3000 }],
    ["Overlay, stackable", { mode: "overlay" }]
  ];
  onMount(() => toasts.subscribe(() => (toastsWaiting = toasts.waiting)));

  const demoTabs: Tab[] = [
    { key: "overview", label: "Overview", panel: overviewPanel },
    { key: "activity", label: activityLabel, panel: activityPanel },
    { key: "draft", label: "Draft", panel: draftPanel },
    { key: "flaky", label: "Flaky", panel: flakyPanel },
    { key: "disabled", label: "Disabled", disabled: true, panel: disabledPanel }
  ];
  const splitTabs = demoTabs.slice(0, 4);
  let splitActive = "overview";
  let stepA = "account";
  let reachedA = 0;
  let stepB = "account";
  let reachedB = 0;
  let stepZ = "intro";
  let unlockedZ = false;
  let stepH = "intro";

  function wizardSteps(reached: number, billing: string): Step[] {
    return [
      { key: "account", label: "Account", summary: "Name and email", panel: stepAccount },
      { key: "plan", label: "Plan", summary: "Pick a tier", panel: stepPlan },
      { key: "billing", label: "Billing", summary: billing, panel: stepBilling },
      { key: "review", label: "Review", summary: "Confirm and submit", panel: stepReview }
    ].map((step, at) => ({ ...step, disabled: at > reached }));
  }

  function scrollSteps(unlocked: boolean, documents: string): Step[] {
    return [
      { key: "intro", label: "Introduction", summary: "What this form covers", panel: zIntro },
      { key: "details", label: "Details", summary: "About the project", panel: zDetails },
      { key: "documents", label: "Documents", summary: documents, panel: zDocuments },
      { key: "terms", label: "Terms", summary: "Read before submitting", panel: zTerms },
      { key: "submit", label: "Submit", summary: unlocked ? "Ready to send" : "Locked", disabled: !unlocked, panel: zSubmit }
    ];
  }

  $: stepsA = wizardSteps(reachedA, "Fetches when first shown");
  $: stepsB = wizardSteps(reachedB, "Fetches each time it is shown");
  $: stepsZ = scrollSteps(unlockedZ, "Mounts when scrolled into view");
  const stepsH = scrollSteps(true, "Mounted with the page");

  function stepBy(which: "a" | "b", delta: number) {
    const at = STEP_KEYS.indexOf(which === "a" ? stepA : stepB) + delta;
    if (at < 0 || at >= STEP_KEYS.length) return;
    if (which === "a") {
      reachedA = Math.max(reachedA, at);
      stepA = STEP_KEYS[at];
    } else {
      reachedB = Math.max(reachedB, at);
      stepB = STEP_KEYS[at];
    }
  }

  function pushToast(name: string, options: ToastOptions<string>) {
    toasts.push(toastMessage, { ...options, data: `${name} #${++toastCount}` });
  }

  function pushSignalled() {
    const controller = new AbortController();
    toasts.push(toastMessage, { timeout: null, signal: controller.signal, data: `Uploading #${++toastCount}, aborted after 2s` });
    setTimeout(() => controller.abort(), 2000);
  }

  function compare(a: Person, b: Person, order: readonly Sort[]) {
    for (const sort of order) {
      const key = sort.key as keyof Person;
      const result = String(a[key]).localeCompare(String(b[key]));
      if (result) return sort.direction === "asc" ? result : -result;
    }
    return 0;
  }

  $: sorted = PEOPLE
    .filter((person) => person.name.toLowerCase().includes(query.toLowerCase()) && (!role || person.role === role) && (!standing || (standing === "active") === person.active) && (!joinedIn || person.joined.startsWith(joinedIn)))
    .sort((a, b) => compare(a, b, sorts));
  $: pages = Math.max(1, Math.ceil(sorted.length / pageSize));
  $: shownPage = Math.min(page, pages - 1);
  $: from = shownPage * pageSize;
  $: rows = sorted.slice(from, from + pageSize);

  function sortBy(key: string, direction: SortDirection) {
    sorts = headerSort(sorts, key, direction);
  }

  function toggleRow(id: string) {
    const next = new Set(selected);
    if (!next.delete(id)) next.add(id);
    selected = next;
  }

  function toggleFruit(value: string) {
    fruits = fruits.includes(value) ? fruits.filter((item) => item !== value) : [...fruits, value];
  }

  async function upload(_file: File, progress: (sent: number, total: number) => void) {
    for (let step = 1; step <= 5; step++) {
      await wait(250);
      progress(step, 5);
    }
  }

  async function uploadToFolder(file: File, progress: (sent: number, total: number) => void) {
    folders.set(file, folder);
    await upload(file, progress);
  }

  function failingUpload(): Promise<void> {
    return wait(600).then(() => Promise.reject(new Error("The server refused this file")));
  }
</script>

{#snippet revealAction(control: TextboxAction)}<RevealAction {...control} />{/snippet}
{#snippet clearAction(control: TextboxAction)}<ClearAction {...control} />{/snippet}
{#snippet pinAction({ target, revealed, reveal }: TextboxAction)}
  <button type="button" class="textbox-action" aria-controls={target} aria-pressed={revealed} onmousedown={(event) => event.preventDefault()} onclick={reveal}>{revealed ? "Hide" : "Show"}</button>
{/snippet}
{#snippet actionItems(close: () => void)}
  {#each ["Rename", "Duplicate", "Archive"] as item (item)}
    <button type="button" class="select-option rounded-md" onclick={() => { picked = item; close(); }}>{item}</button>
  {/each}
{/snippet}
{#snippet activityIcon(kind: ActivityKind)}
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
    {#if kind === "status"}<path d="M3 8h10M9 4l4 4-4 4" />
    {:else if kind === "label"}<path d="M2.5 2.5h5l6 6-5 5-6-6z" /><circle cx="5.5" cy="5.5" r=".75" />
    {:else if kind === "commit"}<circle cx="8" cy="8" r="2.75" /><path d="M1.5 8h3.75M10.75 8h3.75" />
    {:else if kind === "assign"}<circle cx="8" cy="5.5" r="2.75" /><path d="M2.5 14c.6-2.8 2.9-4.5 5.5-4.5s4.9 1.7 5.5 4.5" />
    {:else}<path d="M3 8.5l3 3 7-7" />{/if}
  </svg>
{/snippet}
{#snippet orderSkeleton()}
  <div class="flex flex-col gap-2" role="status" aria-label="Loading orders">
    {#each [0, 1, 2] as row (row)}<div class="h-12 animate-pulse rounded-lg bg-zinc-100"></div>{/each}
  </div>
{/snippet}
{#snippet stripSkeleton()}
  <div class="flex gap-2" role="status" aria-label="Loading orders">
    {#each [0, 1, 2] as card (card)}<div class="h-24 w-40 animate-pulse rounded-lg bg-zinc-100"></div>{/each}
  </div>
{/snippet}
{#snippet orderRow(entry: Order)}
  <div class="flex h-12 items-center justify-between rounded-lg border border-zinc-200 px-3 text-sm"><span>{entry.title}</span><span class="text-zinc-500">${entry.total.toFixed(2)}</span></div>
{/snippet}
{#snippet grip()}
  <svg viewBox="0 0 20 20" fill="currentColor" class="size-4" aria-hidden="true"><circle cx="7" cy="5" r="1.5" /><circle cx="13" cy="5" r="1.5" /><circle cx="7" cy="10" r="1.5" /><circle cx="13" cy="10" r="1.5" /><circle cx="7" cy="15" r="1.5" /><circle cx="13" cy="15" r="1.5" /></svg>
{/snippet}
{#snippet tileShort()}<div class="h-16 rounded-lg bg-indigo-200"></div>{/snippet}
{#snippet tileMedium()}<div class="h-24 rounded-lg bg-rose-200"></div>{/snippet}
{#snippet tileTall()}<div class="h-32 rounded-lg bg-amber-200"></div>{/snippet}
{#snippet tileSky()}<div class="h-24 rounded-lg bg-sky-200"></div>{/snippet}
{#snippet slideIndigo()}<div class="h-full w-96 max-w-full rounded-xl bg-indigo-200"></div>{/snippet}
{#snippet slideRose()}<div class="h-full w-96 max-w-full rounded-xl bg-rose-200"></div>{/snippet}
{#snippet slideAmber()}<div class="h-full w-96 max-w-full rounded-xl bg-amber-200"></div>{/snippet}
{#snippet slideEmerald()}<div class="h-full w-96 max-w-full rounded-xl bg-emerald-200"></div>{/snippet}
{#snippet chevron()}<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="size-4 text-zinc-500"><path d="m5 8 5 5 5-5" /></svg>{/snippet}
{#snippet menuItems()}
  {#each ["Profile", "Settings", "Sign out"] as item (item)}
    <span class="block rounded-md px-3 py-1.5 whitespace-nowrap hover:bg-zinc-100">{item}</span>
  {/each}
{/snippet}
{#snippet fruitOption(option: { value: string; label: string })}
  <span class="flex items-center gap-2"><span class="size-2.5 rounded-full {option.value === 'apple' ? 'bg-red-500' : option.value === 'banana' ? 'bg-yellow-400' : 'bg-rose-700'}"></span>{option.label}</span>
{/snippet}
{#snippet folderTag(item: Upload)}
  <span class="rounded-full bg-indigo-50 px-2 py-0.5 text-xs text-indigo-700">{FOLDERS.find((entry) => entry.value === folders.get(item.file))?.label ?? "—"}</span>
{/snippet}

{#snippet sidebarSwitch(id: string, open: boolean, name: string)}
  <label for={id} class="field-box inline-flex w-auto cursor-pointer items-center">
    <span role="button" tabindex="0" aria-expanded={open} class="outline-none"
      onkeydown={(event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        event.currentTarget.click();
      }}>{open ? `Hide ${name}` : `Show ${name}`}</span>
  </label>
{/snippet}
{#snippet overviewPanel()}
  <div class="flex flex-col gap-2 text-sm text-zinc-600">
    <p class="font-medium text-zinc-900">Every mounted panel shares one grid cell, so the box takes the height of the tallest.</p>
    <p>always mounts every panel with the page, lazy mounts a panel the first time it is shown and keeps it, and shown unmounts a panel once its transition out ends.</p>
    <p>Activity fetches its own data when it mounts and shows its own spinner meanwhile.</p>
    <p>Draft keeps what you type unless mount is shown.</p>
    <p>Flaky fails every other attempt and offers its own Retry.</p>
  </div>
{/snippet}
{#snippet activityLabel(active: boolean)}
  <span class="inline-flex items-center gap-1.5">Activity{#if active}<span class="size-1.5 rounded-full bg-emerald-500"></span>{/if}</span>
{/snippet}
{#snippet activityPanel()}<Feed load={fetchStamp} />{/snippet}
{#snippet draftPanel()}
  <label class="flex flex-col gap-2 text-sm text-zinc-600">
    Type something, switch tabs and come back: the text is gone only when mount is shown.
    <input class="field-box" placeholder="Unsaved text" />
  </label>
{/snippet}
{#snippet stepAccount()}<p class="text-sm text-zinc-600">Your name and email go here. Next opens the following step; steps you have not reached stay disabled.</p>{/snippet}
{#snippet stepPlan()}<p class="text-sm text-zinc-600">Pick a plan. Completed steps show a check and stay clickable.</p>{/snippet}
{#snippet stepBilling()}<Feed load={fetchStamp} />{/snippet}
{#snippet stepReview()}<p class="text-sm text-zinc-600">Review everything, then submit.</p>{/snippet}
{#snippet zIntro()}
  <div class="flex flex-col gap-3"><h3 class="font-semibold">Introduction</h3>
    <p class="text-sm text-zinc-600">Scroll this box: the section crossing the top quarter lights up in the header. Click a step to scroll to it.</p>
    <div class="h-40 rounded-lg bg-indigo-100"></div></div>
{/snippet}
{#snippet zDetails()}<div class="flex flex-col gap-3"><h3 class="font-semibold">Details</h3><div class="h-56 rounded-lg bg-rose-100"></div></div>{/snippet}
{#snippet zDocuments()}
  <div class="flex flex-col gap-3"><h3 class="font-semibold">Documents</h3>
    <Feed load={fetchStamp} />
    <div class="h-48 rounded-lg bg-amber-100"></div></div>
{/snippet}
{#snippet zTerms()}<div class="flex flex-col gap-3"><h3 class="font-semibold">Terms</h3><div class="h-40 rounded-lg bg-emerald-100"></div></div>{/snippet}
{#snippet zSubmit()}<div class="flex flex-col gap-3"><h3 class="font-semibold">Submit</h3><p class="text-sm text-zinc-600">The last step reaches the header even though it is short.</p></div>{/snippet}
{#snippet flakyPanel()}<Feed load={fetchFlaky} />{/snippet}
{#snippet disabledPanel()}<p>Never shown.</p>{/snippet}
{#snippet toastMessage(toast: ToastControl<string>)}
  <p>{toast.data}</p>
  <button type="button" class="toast-close" aria-label="Dismiss" onclick={toast.dismiss}><span aria-hidden="true">✕</span></button>
{/snippet}

<div class="mx-auto flex max-w-5xl flex-col gap-6 p-6">
  <header class="flex flex-col gap-3">
    <h1 class="text-2xl font-bold">gibbing-headless-ui · Svelte</h1>
    <nav class="flex flex-wrap gap-2 text-sm">
      {#each COMPONENTS as name (name)}
        <a href="#{name.split(" ")[0]}" class="rounded-full border border-zinc-200 bg-white px-3 py-1 hover:bg-zinc-100">{name}</a>
      {/each}
    </nav>
  </header>

  <section id="ActivityTimeline" data-component="ActivityTimeline" class="demo">
    <h2 class="demo-title">ActivityTimeline</h2>
    <figure class="variant"><figcaption>Lazy feed: onmore asks for the next page whenever the end comes within 200px of view, here a fake 700 ms request for 8 events, 5 pages in all · ActivitySkeleton fills the wait · footer shows a Retry when a page fails · end once hasNext is false · {feed.length} events, onmore called {feedCalls}×</figcaption>
      <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
        <div class="flex gap-1.5" role="group" aria-label="Activity preset">
          {#each ACTIVITY_PRESETS as [value, name] (name)}
            <button type="button" aria-pressed={feedPreset === value} onclick={() => (feedPreset = value)}
              class="rounded-md border border-zinc-300 px-2.5 py-1 text-xs aria-pressed:border-zinc-900 aria-pressed:bg-zinc-900 aria-pressed:text-white">{name}</button>
          {/each}
        </div>
        <button type="button" aria-pressed={failNext} onclick={() => (failNext = !failNext)}
          class="rounded-md border border-zinc-300 px-2.5 py-1 text-xs aria-pressed:border-red-700 aria-pressed:bg-red-700 aria-pressed:text-white">Fail the next page</button>
        <button type="button" onclick={restartFeed} class="rounded-md border border-zinc-300 px-2.5 py-1 text-xs hover:bg-zinc-100">Start over</button>
      </div>
      <div class="h-96 overflow-y-auto rounded-xl border border-zinc-200 px-4">
        <ActivityTimeline items={feed} preset={feedPreset} loading={feedLoading} hasNext={feedHasNext} onmore={loadFeed} end="You're all caught up"
          className="text-sm [--activity-marker-size:1.75rem]">
          {#snippet marker(item)}
            {#if item.kind === "comment"}<ActivityAvatar name={item.actor} src={AVATARS[item.actor]} />
            {:else}<ActivityMarker color={item.color}>{@render activityIcon(item.kind)}</ActivityMarker>{/if}
          {/snippet}
          {#snippet entry(item)}
            {#snippet reply()}<p class="m-0">{item.text}</p>{/snippet}
            <ActivityEntry at={item.at} body={item.text ? reply : undefined} bodyClass="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-zinc-700">
              <b class="font-semibold">{item.actor}</b> {item.verb} <a href="#ActivityTimeline" class="font-medium text-indigo-700 hover:underline">{item.target}</a>{#if item.after}{" "}{item.after}{/if}
            </ActivityEntry>
          {/snippet}
          {#snippet placeholder()}<ActivitySkeleton />{/snippet}
          {#snippet footer({ loading, more })}
            {#if feedError && !loading}
              <div role="alert" class="mb-3 flex items-center justify-between gap-3 rounded-lg bg-red-50 px-3 py-2 text-red-800">
                {feedError}
                <button type="button" class="rounded-md border border-red-300 bg-white px-2.5 py-1 text-xs hover:bg-red-100" onclick={more}>Retry</button>
              </div>
            {/if}
          {/snippet}
        </ActivityTimeline>
      </div>
    </figure>
    <div class="variants mt-6">
      <figure class="variant"><figcaption>Defaults: items with label, color and at give dots, day headings and relative times that keep themselves current</figcaption>
        <ActivityTimeline items={RECENT} className="text-sm" />
      </figure>
      <figure class="variant"><figcaption>LIST preset with group false: notifications whose ActivityAvatar shows an image, or initials when there is none or it fails to load · itemClass tints unread rows</figcaption>
        <ActivityTimeline items={NOTICES} preset={ActivityPreset.LIST} group={false} label="Notifications" itemClass={(item) => item.unread && "bg-sky-50"}
          className="text-sm [--activity-marker-size:2rem]">
          {#snippet marker(item)}<ActivityAvatar name={item.actor} src={item.avatar} />{/snippet}
          {#snippet entry(item)}<ActivityEntry at={item.at}><b class="font-semibold">{item.actor}</b> {item.text}</ActivityEntry>{/snippet}
        </ActivityTimeline>
      </figure>
    </div>
  </section>

  <section id="Breadcrumbs" data-component="Breadcrumbs" class="demo">
    <h2 class="demo-title">Breadcrumbs</h2>
    <div class="variants">
      <figure class="variant"><figcaption>Default</figcaption>
        <Breadcrumbs crumbs={[{ label: "Home", href: "#", home: true }, { label: "Clients", href: "#" }, { label: "Ada Lovelace" }]} />
      </figure>
      <figure class="variant"><figcaption>Text separator and home icon</figcaption>
        <Breadcrumbs separator="/" homeIcon="⌂" crumbs={[{ label: "Home", href: "#", home: true }, { label: "Settings", href: "#" }, { label: "Billing", href: "#" }, { label: "Invoices" }]} />
      </figure>
    </div>
  </section>

  <section id="Calendar" data-component="Calendar" class="demo">
    <h2 class="demo-title">Calendar</h2>
    <div class="flex flex-col gap-6">
      <figure class="variant"><figcaption>Full width: reminders are pills that end in an ellipsis · onview: {calendarRange} · onday: {calendarNote}</figcaption>
        <div class="flex gap-1.5" role="group" aria-label="Number alignment">
          {#each CALENDAR_PRESETS as [preset, name] (name)}
            <button type="button" aria-pressed={calendarPreset === preset} onclick={() => (calendarPreset = preset)}
              class="rounded-md border border-zinc-300 px-2.5 py-1 text-xs aria-pressed:border-zinc-900 aria-pressed:bg-zinc-900 aria-pressed:text-white">{name}</button>
          {/each}
        </div>
        <Calendar label="Agenda" days={AGENDA} preset={calendarPreset} onday={(day) => (calendarNote = describeDay(day))} onview={(view) => (calendarRange = `${view.from} to ${view.to}`)} />
      </figure>
      <figure class="variant"><figcaption>Drag the corner to resize: pills from 44rem, dots that open in place from 30rem, compact with tooltips below</figcaption>
        <div class="max-w-full min-w-48 resize-x overflow-auto rounded-xl border border-dashed border-zinc-300 p-3" style="width: 38rem">
          <Calendar label="Resizable agenda" days={AGENDA} />
        </div>
      </figure>
    </div>
    <div class="variants mt-6">
      <figure class="variant"><figcaption>Compact: dots, hover one for its tooltip; monthTextClass colours the month</figcaption>
        <Calendar label="Compact agenda" days={AGENDA} monthTextClass="text-red-500" />
      </figure>
      <figure class="variant"><figcaption>reminderMini: a bar instead of a dot when compact</figcaption>
        <Calendar label="Agenda with bars" days={AGENDA}>
          {#snippet reminderMini(item)}<span class="mx-px inline-block h-1 w-3 rounded-full align-top" style:background-color={item.color ?? "var(--color-violet-500)"}><span class="sr-only">{item.label}</span></span>{/snippet}
        </Calendar>
      </figure>
      <figure class="variant"><figcaption>Days as a function; release day has its own onclick · {overrideNote}</figcaption>
        <Calendar label="Release calendar" onday={(day) => (overrideNote = describeDay(day))}
          days={(day) => day.iso === dayOf(0, 12) ? { reminders: AGENDA[day.iso].reminders, onclick: () => (overrideNote = "Release day: its own handler ran instead of onday") } : AGENDA[day.iso]} />
      </figure>
    </div>
    <figure class="variant mt-6"><figcaption>Views: one Calendar that picks month, week or day by its width (AUTO: month from 44rem, week from 30rem, day below) or stays on one. It keeps its date and scroll between views, slides or fades between periods and only renders the period either side · month and year open CalendarWheel · opt-in Today, todayTextClass · drag the corner to resize · onview: {viewRange} · onday: {viewNote}</figcaption>
      <div class="flex flex-wrap gap-x-4 gap-y-2">
        <div class="flex gap-1.5" role="group" aria-label="Layout">
          {#each CALENDAR_LAYOUTS as [value, name] (name)}
            <button type="button" aria-pressed={viewLayout === value} onclick={() => (viewLayout = value)}
              class="rounded-md border border-zinc-300 px-2.5 py-1 text-xs aria-pressed:border-zinc-900 aria-pressed:bg-zinc-900 aria-pressed:text-white">{name}</button>
          {/each}
        </div>
        <div class="flex gap-1.5" role="group" aria-label="Heading">
          {#each CALENDAR_NAVS as [value, name] (name)}
            <button type="button" aria-pressed={viewNav === value} onclick={() => (viewNav = value)}
              class="rounded-md border border-zinc-300 px-2.5 py-1 text-xs aria-pressed:border-zinc-900 aria-pressed:bg-zinc-900 aria-pressed:text-white">{name}</button>
          {/each}
        </div>
        <div class="flex gap-1.5" role="group" aria-label="Transition">
          {#each CALENDAR_TRANSITIONS as [value, name] (name)}
            <button type="button" aria-pressed={viewTransition === value} onclick={() => (viewTransition = value)}
              class="rounded-md border border-zinc-300 px-2.5 py-1 text-xs aria-pressed:border-zinc-900 aria-pressed:bg-zinc-900 aria-pressed:text-white">{name}</button>
          {/each}
        </div>
      </div>
      <div class="max-w-full min-w-48 resize-x overflow-auto rounded-xl border border-dashed border-zinc-300 p-3" style="width: 56rem">
        <Calendar label="Schedule" days={SCHEDULE} layout={viewLayout} nav={viewNav} transition={viewTransition} today="Today" todayTextClass="bg-red-500 text-white"
          onday={(day) => (viewNote = describeDay(day))} onview={(range) => (viewRange = `${range.from} to ${range.to}`)}>
          {#snippet monthPicker(picker)}<CalendarWheel {...picker} />{/snippet}
          {#snippet yearPicker(picker)}<CalendarWheel {...picker} from={NOW.getFullYear() - 10} to={NOW.getFullYear() + 10} />{/snippet}
        </Calendar>
      </div>
    </figure>
    <figure class="variant mt-6"><figcaption>layout WEEK, heading AROUND, fading: dayHeading draws the column headings, reminder adds the start time, hourLabel counts 24 hours, startHour scrolls to 07:00</figcaption>
      <Calendar label="Week planner" layout={CalendarLayout.WEEK} nav={CalendarNav.AROUND} transition={CalendarTransition.FADE} today="This week" days={SCHEDULE} hourLabel={clock24} startHour={7}>
        {#snippet dayHeading(date)}
          <span class="flex flex-col items-center leading-tight">
            <span class={date.today ? "text-lg font-bold text-red-500" : "text-lg"}>{date.day}</span>
            <span class="text-[0.625rem] uppercase opacity-60">{SHORT_DAY.format(date.date)}</span>
          </span>
        {/snippet}
        {#snippet reminder(item)}<CalendarReminder label={item.start ? `${item.start} ${item.label}` : item.label} color={item.color} />{/snippet}
      </Calendar>
    </figure>
    <div class="variants mt-6">
      <figure class="variant"><figcaption>layout DAY, heading BEFORE: allDay text, the hours from noon</figcaption>
        <Calendar label="Day planner" layout={CalendarLayout.DAY} nav={CalendarNav.BEFORE} today="Today" allDay="All day" startHour={12} days={SCHEDULE} />
      </figure>
      <figure class="variant"><figcaption>Compact month, heading BEFORE: month and year wheels</figcaption>
        <Calendar label="Compact wheels" nav={CalendarNav.BEFORE} days={AGENDA}>
          {#snippet monthPicker(picker)}<CalendarWheel {...picker} />{/snippet}
          {#snippet yearPicker(picker)}<CalendarWheel {...picker} />{/snippet}
        </Calendar>
      </figure>
    </div>
    <figure class="variant mt-6"><figcaption>Weekdays: weekStart picks the first column (the locale's by default), outsideDays hides the other months' days, and nothing is grey unless you ask: dayClass styles each day's cell and its week and day columns, dayTextClass its number, weekdayTextClass the weekday names · drag the corner narrower for the week and day views</figcaption>
      <div class="flex flex-wrap gap-x-4 gap-y-2">
        <div class="flex gap-1.5" role="group" aria-label="Week starts">
          {#each WEEK_STARTS as [value, name] (name)}
            <button type="button" aria-pressed={weekStartPick === value} onclick={() => (weekStartPick = value)}
              class="rounded-md border border-zinc-300 px-2.5 py-1 text-xs aria-pressed:border-zinc-900 aria-pressed:bg-zinc-900 aria-pressed:text-white">{name}</button>
          {/each}
        </div>
        <div class="flex gap-1.5" role="group" aria-label="Outside days">
          {#each OUTSIDE_DAYS as [value, name] (name)}
            <button type="button" aria-pressed={outsidePick === value} onclick={() => (outsidePick = value)}
              class="rounded-md border border-zinc-300 px-2.5 py-1 text-xs aria-pressed:border-zinc-900 aria-pressed:bg-zinc-900 aria-pressed:text-white">{name}</button>
          {/each}
        </div>
        <div class="flex gap-1.5" role="group" aria-label="Weekday style">
          {#each WEEKDAY_LOOKS as [name] (name)}
            <button type="button" aria-pressed={lookName === name} onclick={() => (lookName = name)}
              class="rounded-md border border-zinc-300 px-2.5 py-1 text-xs aria-pressed:border-zinc-900 aria-pressed:bg-zinc-900 aria-pressed:text-white">{name}</button>
          {/each}
        </div>
      </div>
      <div class="max-w-full min-w-48 resize-x overflow-auto rounded-xl border border-dashed border-zinc-300 p-3" style="width: 48rem">
        <Calendar label="Weekdays" days={AGENDA} layout={CalendarLayout.AUTO} weekStart={weekStartPick} outsideDays={outsidePick}
          dayClass={look.dayClass} dayTextClass={look.dayTextClass} weekdayTextClass={look.weekdayTextClass} />
      </div>
    </figure>
    <figure class="variant mt-6"><figcaption>Timeline: onreminder turns week and day reminders into buttons (click one, or Tab to it and press Enter) · hover or focus a reminder to grow it to fit its text · dayClass tints the weekend columns, weekStart Monday · {timelineNote}</figcaption>
      <Calendar label="Timeline" layout={CalendarLayout.WEEK} weekStart={1} today="Today" days={TIMELINE}
        dayClass={(day, part) => day.weekend && part !== "heading" && "bg-zinc-50"}
        onreminder={(item, day) => (timelineNote = `${item.label}, ${day.iso}${item.start ? ` at ${item.start}` : ""}`)} />
    </figure>
    <figure class="variant mt-6"><figcaption>Sprint: a dayClass callback tints a range of days with Tailwind classes · onhover reports the day under the pointer or focus: {hoverNote}</figcaption>
      <Calendar label="Sprint" dayClass={sprintClass} days={AGENDA} today="Today" onhover={(day) => (hoverNote = day ? describeDay(day) : "hover a day")} />
    </figure>
  </section>

  <section id="CardA" data-component="CardA" class="demo">
    <h2 class="demo-title">CardA</h2>
    <div class="variants">
      {#each [[Interact.HOVER, "Flips on hover"], [Interact.CLICK, "Flips on click"], [Interact.HOVER_N_CLICK, "Hover or click"]] as [interact, caption] (caption)}
        <figure class="variant"><figcaption>{caption}</figcaption>
          <div class="h-40">
            <CardA interact={Number(interact)} className="h-full" cardClass="rounded-xl">
              <svelte:fragment slot="image"><div class="h-full w-full rounded-xl bg-indigo-300"></div></svelte:fragment>
              <div class="flex h-full items-center justify-center rounded-xl bg-indigo-900 p-4 text-white">Back of the card</div>
            </CardA>
          </div>
        </figure>
      {/each}
    </div>
  </section>

  <section id="CardB" data-component="CardB" class="demo">
    <h2 class="demo-title">CardB</h2>
    <div class="variants">
      {#each [[CardPreset.TO_RIGHT, "TO_RIGHT", "from-indigo-900"], [CardPreset.TO_TOP, "TO_TOP", "from-rose-900"], [CardPreset.TO_LEFT_AT_HALF, "TO_LEFT_AT_HALF", "from-amber-900"], [CardPreset.TO_BOTTOM_AT_HALF, "TO_BOTTOM_AT_HALF", "from-emerald-900"]] as [preset, caption, color] (caption)}
        <figure class="variant"><figcaption>{caption}</figcaption>
          <div class="h-40">
            <CardB from_color={color} preset={preset as CardPreset} className="h-full rounded-xl">
              <svelte:fragment slot="image"><div class="h-full w-full bg-zinc-300"></div></svelte:fragment>
              <p class="p-4 text-white">Revealed on hover</p>
            </CardB>
          </div>
        </figure>
      {/each}
    </div>
  </section>

  <Charts />

  <section id="ColorPicker" data-component="ColorPicker" class="demo">
    <h2 class="demo-title">ColorPicker</h2>
    <div class="variants">
      <figure class="variant"><figcaption>Pad and hue; the value is a hex string</figcaption>
        <ColorPicker label="Accent" bind:value={accent} />
        <span class="flex items-center gap-2 text-sm"><span class="size-4 rounded-full ring-1 ring-black/10" style:background={accent}></span><code>{accent}</code></span>
      </figure>
      <figure class="variant"><figcaption>alpha, swatches and a TextboxB for the hex</figcaption>
        <ColorPicker label="Label colour" bind:value={labelColour} alpha swatches={SWATCH_COLOURS}>
          {#snippet field(input)}<TextboxB {...input} />{/snippet}
        </ColorPicker>
      </figure>
      <figure class="variant"><figcaption>In a DropdownB, opened from a button</figcaption>
        <DropdownB label="Theme colour" triggerClass="field-box inline-flex items-center gap-2" menuClass="p-3">
          {#snippet children()}<span class="size-4 rounded-full ring-1 ring-black/10" style:background={themeColour}></span><code>{themeColour}</code>{/snippet}
          {#snippet menu()}
            <ColorPicker label="Theme colour" bind:value={themeColour}>
              {#snippet field(input)}<TextboxC {...input} />{/snippet}
            </ColorPicker>
          {/snippet}
        </DropdownB>
      </figure>
      <figure class="variant"><figcaption>name adds a hidden input for forms</figcaption>
        <form class="flex flex-col gap-3" onsubmit={(event) => { event.preventDefault(); submittedBrand = String(new FormData(event.currentTarget).get("brand")); }}>
          <ColorPicker label="Brand colour" value="#8b5cf6" name="brand" />
          <div class="flex items-center gap-3">
            <button type="submit" class="field-box w-auto flex-none">Save</button>
            <span class="text-xs text-zinc-500">{submittedBrand ? `Submitted brand=${submittedBrand}` : "Not submitted yet"}</span>
          </div>
        </form>
      </figure>
    </div>
  </section>

  <section id="Combobox" data-component="Combobox" class="demo">
    <h2 class="demo-title">Combobox</h2>
    <div class="variants">
      <figure class="variant"><figcaption>Fixed options filtered as you type, field = TextboxB{city ? ` · picked ${city}` : ""}</figcaption>
        <Combobox label="City" formId="demo-combo-city" options={CITIES} bind:value={city}>
          {#snippet field(input)}<TextboxB {...input} />{/snippet}
        </Combobox>
      </figure>
      <figure class="variant"><figcaption>Async lookup with the default loading row, field = SearchField{person ? ` · picked ${person}` : ""}</figcaption>
        <Combobox label="Person" formId="demo-combo-person" options={findPeople(false)} onchange={(_, choice) => (person = choice.label)}>
          {#snippet field(input)}
            <SearchField {...input} action={clearAction}>
              {#snippet field(box)}<TextboxA {...box} />{/snippet}
            </SearchField>
          {/snippet}
        </Combobox>
      </figure>
      <figure class="variant"><figcaption>Custom loading row, minLength = 2, field = TextboxC</figcaption>
        <Combobox label="Teammate" formId="demo-combo-mate" options={findPeople(false)} minLength={2}>
          {#snippet field(input)}<TextboxC {...input} placeholder="Type two letters" />{/snippet}
          {#snippet loading()}<p class="combobox-status animate-pulse">Searching the directory…</p>{/snippet}
          {#snippet option(choice, active)}<span class="flex w-full justify-between">{choice.label}{#if active}<kbd class="text-xs text-zinc-400">Enter</kbd>{/if}</span>{/snippet}
        </Combobox>
      </figure>
      <figure class="variant"><figcaption>Failing lookup with your own Retry</figcaption>
        <Combobox label="Reviewer" formId="demo-combo-fail" options={findPeople(true)}>
          {#snippet field(input)}<TextboxB {...input} />{/snippet}
          {#snippet failure(error, retry)}
            <p class="combobox-status combobox-failure">{error instanceof Error ? error.message : "Failed."}
              <button type="button" class="ml-auto underline" onclick={retry}>Retry</button></p>
          {/snippet}
        </Combobox>
      </figure>
    </div>
  </section>

  <section id="DatePicker" data-component="DatePicker" class="demo">
    <h2 class="demo-title">DatePicker</h2>
    <div class="variants">
      <figure class="variant"><figcaption>Default</figcaption>
        <DatePicker label="Due date" formId="demo-picker" value={date} onchange={(iso) => (date = iso)} />
      </figure>
      <figure class="variant"><figcaption>French locale</figcaption>
        <DatePicker label="Échéance" formId="demo-picker-fr" locale="fr-FR" value={date} onchange={(iso) => (date = iso)} />
      </figure>
      <figure class="variant"><figcaption>Narrow: compact day labels</figcaption>
        <DatePicker label="Narrow" formId="demo-picker-mini" value={date} onchange={(iso) => (date = iso)} className="max-w-52" />
      </figure>
      <figure class="variant"><figcaption>Month and year wheels (CalendarWheel), heading AROUND, fading{birthday ? ` · ${birthday}` : ""}</figcaption>
        <DatePicker label="Birthday" formId="demo-picker-birthday" value={birthday} onchange={(iso) => (birthday = iso)} nav={CalendarNav.AROUND} transition={CalendarTransition.FADE}>
          {#snippet monthPicker(picker)}<CalendarWheel {...picker} />{/snippet}
          {#snippet yearPicker(picker)}<CalendarWheel {...picker} from={NOW.getFullYear() - 100} to={NOW.getFullYear()} />{/snippet}
        </DatePicker>
      </figure>
      <figure class="variant"><figcaption>weekStart Monday, outsideDays off; dayTextClass and weekdayTextClass colour the weekend</figcaption>
        <DatePicker label="Monday first" formId="demo-picker-monday" value={date} onchange={(iso) => (date = iso)} weekStart={1} outsideDays={false}
          dayTextClass={(day) => day.weekend && "text-rose-500"} weekdayTextClass={(weekday) => weekday.weekend && "text-rose-500"} />
      </figure>
    </div>
    <figure class="variant mt-6"><figcaption>With reminders: typed tasks drawn through CalendarReminder, a different reminder when compact, weekends refused by their own onclick, monthTextClass, your own ‹ › and Today, and a footer · drag the corner to resize</figcaption>
      <div class="flex gap-1.5" role="group" aria-label="Trip planner number alignment">
        {#each CALENDAR_PRESETS as [preset, name] (name)}
          <button type="button" aria-pressed={plannerPreset === preset} onclick={() => (plannerPreset = preset)}
            class="rounded-md border border-zinc-300 px-2.5 py-1 text-xs aria-pressed:border-zinc-900 aria-pressed:bg-zinc-900 aria-pressed:text-white">{name}</button>
        {/each}
      </div>
      <div class="max-w-full min-w-48 resize-x overflow-auto rounded-xl border border-dashed border-zinc-300 p-3" style="width: 48rem">
        <DatePicker label="Trip planner" formId="demo-picker-planner" value={date} onchange={pickPlanned} preset={plannerPreset}
          monthTextClass="text-rose-500" today="Now" days={plannerDays}>
          {#snippet prev()}<svg viewBox="0 0 20 20" class="size-4" aria-hidden="true"><path d="M12.5 4.5 7 10l5.5 5.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>{/snippet}
          {#snippet next()}<svg viewBox="0 0 20 20" class="size-4" aria-hidden="true"><path d="M7.5 4.5 13 10l-5.5 5.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>{/snippet}
          {#snippet reminder(item: Task)}
            <CalendarReminder label={item.time ? `${item.time} ${item.label}` : item.label} color={item.done ? "var(--color-zinc-400)" : item.color} className={item.done ? "line-through" : undefined} />
          {/snippet}
          {#snippet reminderMini(item: Task)}
            <CalendarReminder label={item.done ? `Done: ${item.label}` : item.label} color={item.done ? "var(--color-zinc-400)" : item.color} />
          {/snippet}
          <p class="pt-2 text-xs text-zinc-500">{plannerNote || "Weekends are closed: clicking one runs its own onclick instead of picking it."}</p>
        </DatePicker>
      </div>
    </figure>
  </section>

  <section id="DatePickerInput" data-component="DatePickerInput" class="demo">
    <h2 class="demo-title">DatePickerInput</h2>
    <div class="variants">
      <figure class="variant"><figcaption>field = TextboxA, opens below</figcaption>
        <DatePickerInput label="Start date" formId="demo-picker-input" value={date} onchange={(iso) => (date = iso)}>
          {#snippet field(input)}<TextboxA {...input} />{/snippet}
        </DatePickerInput>
      </figure>
      <figure class="variant"><figcaption>field = TextboxB</figcaption>
        <DatePickerInput label="Due date" formId="demo-picker-input-b" value={date} onchange={(iso) => (date = iso)}>
          {#snippet field(input)}<TextboxB {...input} />{/snippet}
        </DatePickerInput>
      </figure>
      <figure class="variant"><figcaption>field = TextboxC, format MM/DD/YYYY, opens above</figcaption>
        <DatePickerInput label="End date" formId="demo-picker-input-c" format="MM/DD/YYYY" preset={DropdownBPreset.TOP} value={date} onchange={(iso) => (date = iso)}>
          {#snippet field(input)}<TextboxC {...input} placeholder="MM/DD/YYYY" />{/snippet}
        </DatePickerInput>
      </figure>
      <figure class="variant"><figcaption>With reminders: dots with tooltips, weekends refused, monthTextClass{plannerNote ? ` · ${plannerNote}` : ""}</figcaption>
        <DatePickerInput label="Travel date" formId="demo-picker-input-planner" value={date} onchange={pickPlanned} days={plannerDays} monthTextClass="text-rose-500">
          {#snippet field(input)}<TextboxB {...input} />{/snippet}
          {#snippet reminderMini(item: Task)}
            <CalendarReminder label={item.time ? `${item.time} ${item.label}` : item.label} color={item.done ? "var(--color-zinc-400)" : item.color} />
          {/snippet}
        </DatePickerInput>
      </figure>
    </div>
  </section>

  <section id="DateRangePicker" data-component="DateRangePicker" class="demo">
    <h2 class="demo-title">DateRangePicker</h2>
    <div class="variants">
      <figure class="variant"><figcaption>Defaults; the first click starts the range, the pointer or focus previews it, the second click ends it · {rangeText(sprint)}</figcaption>
        <DateRangePicker label="Sprint" value={sprint} onchange={(range) => (sprint = range)} />
      </figure>
      <figure class="variant"><figcaption>weekStart Monday, outsideDays off, uncontrolled · {rangeText(compact)}</figcaption>
        <DateRangePicker label="Leave" weekStart={1} outsideDays={false} onchange={(range) => (compact = range)} />
      </figure>
    </div>
    <figure class="variant mt-6"><figcaption>Wide: past 30rem the band fills whole cells · {rangeText(stay)}</figcaption>
      <div class="max-w-[38rem]">
        <DateRangePicker label="Stay" value={stay} onchange={(range) => (stay = range)} />
      </div>
    </figure>
    <figure class="variant mt-6"><figcaption>Your own look: rangeClass returns Tailwind classes for each day from its mark (inRange, start, end, preview), and --calendar-selected colours both ends · {rangeText(roseStay)}</figcaption>
      <div class="max-w-[38rem]">
        <DateRangePicker label="Rose stay" value={roseStay} onchange={(range) => (roseStay = range)} rangeClass={roseRange} className="[--calendar-selected:var(--color-rose-500)]" />
      </div>
    </figure>
    <figure class="variant mt-6"><figcaption>Showcase: CalendarWheel pickers, heading AROUND, Today, booked days refused by their own onclick, oninput while picking, Escape cancels, a footer with presets · drag the corner wider for the full-cell band</figcaption>
      <div class="max-w-full min-w-48 resize-x overflow-auto rounded-xl border border-dashed border-zinc-300 p-3" style="width: 24rem">
        <DateRangePicker label="Trip" value={trip} nav={CalendarNav.AROUND} today="Today" days={tripDays} oninput={typedTrip}>
          {#snippet monthPicker(picker)}<CalendarWheel {...picker} />{/snippet}
          {#snippet yearPicker(picker)}<CalendarWheel {...picker} />{/snippet}
          <p class="mr-auto text-xs text-zinc-500">{tripNote || rangeText(trip)}</p>
          <button type="button" class="rounded-md border border-zinc-300 px-2.5 py-1 text-xs" onclick={() => typedTrip({ from: around(0), to: around(6) })}>Next 7 days</button>
          <button type="button" class="rounded-md border border-zinc-300 px-2.5 py-1 text-xs" onclick={() => typedTrip({ from: "", to: "" })}>Clear</button>
        </DateRangePicker>
      </div>
    </figure>
  </section>

  <section id="DateRangePickerInput" data-component="DateRangePickerInput" class="demo">
    <h2 class="demo-title">DateRangePickerInput</h2>
    <div class="variants">
      <figure class="variant"><figcaption>field = TextboxB, opens below · {rangeText(inputStay)}</figcaption>
        <DateRangePickerInput label="Stay" formId="demo-range-input" value={inputStay} onchange={(range) => (inputStay = range)}>
          {#snippet field(input)}<TextboxB {...input} />{/snippet}
        </DateRangePickerInput>
      </figure>
      <figure class="variant"><figcaption>field = TextboxC, format DD.MM.YYYY, separator " to ", opens above, your own rangeClass · {rangeText(inputTrip)}</figcaption>
        <DateRangePickerInput label="Trip" formId="demo-range-input-c" format="DD.MM.YYYY" separator=" to " preset={DropdownBPreset.TOP}
          rangeClass={roseRange} value={inputTrip} onchange={(range) => (inputTrip = range)}>
          {#snippet field(input)}<TextboxC {...input} placeholder="DD.MM.YYYY to DD.MM.YYYY" />{/snippet}
        </DateRangePickerInput>
      </figure>
    </div>
  </section>

  <section id="Digitbox" data-component="Digitbox" class="demo">
    <h2 class="demo-title">Digitbox</h2>
    <div class="variants">
      <figure class="variant"><figcaption>6 digits, numbers only</figcaption>
        <Digitbox label="Code" formId="demo-digits" digits={6} />
      </figure>
      <figure class="variant"><figcaption>4 characters in a form</figcaption>
        <form><Digitbox label="Invite" formId="demo-digits-text" name="code" digits={4} isNumeric={false} /></form>
      </figure>
      <figure class="variant"><figcaption>Disabled</figcaption>
        <Digitbox label="Locked" formId="demo-digits-off" digits={4} disabled />
      </figure>
    </div>
  </section>

  <section id="Disclosure" data-component="Disclosure" class="demo">
    <h2 class="demo-title">Disclosure</h2>
    <div class="flex flex-col gap-6">
      <div class="variants">
        <figure class="variant"><figcaption>Accordion: each section opens on its own</figcaption>
          <div class="divide-y divide-zinc-200 border-y border-zinc-200">
            {#each FAQ as item (item.key)}
              <Disclosure summary={item.question}><p class="pb-3 text-sm text-zinc-600">{item.answer}</p></Disclosure>
            {/each}
          </div>
        </figure>
        <figure class="variant"><figcaption>One open at a time (name="faq-radio")</figcaption>
          <div class="divide-y divide-zinc-200 border-y border-zinc-200">
            {#each FAQ as item (item.key)}
              <Disclosure summary={item.question} name="faq-radio">
                <p class="pb-3 text-sm text-zinc-600">{item.answer}</p>
              </Disclosure>
            {/each}
          </div>
        </figure>
        <figure class="variant"><figcaption>TOP: opens above its summary</figcaption>
          <div class="border-y border-zinc-200">
            <Disclosure preset={DisclosurePreset.TOP} summary="Earlier messages">
              <ul class="flex flex-col gap-1 pt-3 text-sm text-zinc-600"><li>Ada: Shipped the fix.</li><li>Alan: Verifying now.</li><li>Grace: Looks good here.</li></ul>
            </Disclosure>
          </div>
        </figure>
      </div>
      <div class="variants">
        <figure class="variant"><figcaption>mount = lazy: the content fetches when first opened and stays mounted</figcaption>
          <div class="border-y border-zinc-200">
            <Disclosure summary="Quarterly report" mount="lazy"><div class="pb-3"><Feed load={fetchStamp} /></div></Disclosure>
          </div>
        </figure>
        <figure class="variant"><figcaption>mount = shown: unmounted once it has closed, so it fetches on every open</figcaption>
          <div class="border-y border-zinc-200">
            <Disclosure summary="Team roster" mount="shown"><div class="pb-3"><Feed load={fetchStamp} /></div></Disclosure>
          </div>
        </figure>
        <figure class="variant"><figcaption>children(open): stays mounted and fetches again each time it opens</figcaption>
          <div class="border-y border-zinc-200">
            <Disclosure summary="Billing history" mount="lazy">
              {#snippet children(open)}<div class="pb-3"><Feed load={fetchStamp} active={open} /></div>{/snippet}
            </Disclosure>
          </div>
        </figure>
      </div>
      <figure class="variant"><figcaption>LEFT and RIGHT: sidebars that resize to zero width (the page is the summary)</figcaption>
        <div class="flex h-56 overflow-hidden rounded-xl border border-zinc-200">
          <Disclosure preset={DisclosurePreset.LEFT} open className="h-full flex-1">
            {#snippet summary(left, leftOpen)}
              <Disclosure preset={DisclosurePreset.RIGHT} className="h-full">
                {#snippet summary(right, rightOpen)}
                  <div class="flex h-full flex-col gap-3 p-4 text-sm text-zinc-600">
                    <div class="flex flex-wrap gap-2">{@render sidebarSwitch(left, leftOpen, "filters")}{@render sidebarSwitch(right, rightOpen, "details")}</div>
                    <p>The page reflows while each sidebar resizes, instead of the sidebar sliding over it.</p>
                  </div>
                {/snippet}
                <aside class="h-full w-48 border-l border-zinc-200 bg-zinc-50 p-3 text-sm text-zinc-600">Details for the selected row.</aside>
              </Disclosure>
            {/snippet}
            <nav class="flex h-full w-44 flex-col gap-1 border-r border-zinc-200 bg-zinc-50 p-3 text-sm">
              {#each ["Inbox", "Starred", "Sent", "Archive"] as item (item)}<a href="#Disclosure" class="rounded-md px-2 py-1 hover:bg-zinc-200">{item}</a>{/each}
            </nav>
          </Disclosure>
        </div>
      </figure>
    </div>
  </section>

  <section id="DualSlider" data-component="DualSlider" class="demo">
    <h2 class="demo-title">DualSlider</h2>
    <div class="variants">
      <figure class="variant"><figcaption>Labels outside</figcaption>
        <DualSlider label="Price" formId="demo-dual" max={100} labelPos="o" />
      </figure>
      <figure class="variant"><figcaption>Step 0.5 with a formatter</figcaption>
        <DualSlider label="Rating" formId="demo-dual-step" min={0} max={10} step={0.5} labelPos="o" labelParse={(n) => `${n.toFixed(1)}★`} />
      </figure>
      <figure class="variant"><figcaption>Labels inside the thumbs</figcaption>
        <DualSlider label="Age" formId="demo-dual-in" min={18} max={99} labelPos="i" thumbClass="w-8" />
      </figure>
      <figure class="variant"><figcaption>No labels, custom colours</figcaption>
        <DualSlider label="Range" formId="demo-dual-bare" max={1000} step={50} trackClass="bg-indigo-600" thumbClass="bg-indigo-600" />
      </figure>
    </div>
  </section>

  <section id="FieldGuide" data-component="FieldGuide" class="demo">
    <h2 class="demo-title">FieldGuide</h2>
    <div class="variants">
      <figure class="variant"><figcaption>Short: no toggle</figcaption>
        <FieldGuide text="Use a work email you can reach." />
      </figure>
      <figure class="variant"><figcaption>Long: default 3rem limit</figcaption>
        <FieldGuide text={LONG_GUIDE} />
      </figure>
      <figure class="variant"><figcaption>{"limit={1.5} with custom toggles"}</figcaption>
        <FieldGuide text={LONG_GUIDE} limit={1.5} expand="Read more ↓" collapse="Show less ↑" />
      </figure>
    </div>
  </section>

  <section id="FileViewer" data-component="FileViewer" class="demo">
    <h2 class="demo-title">FileViewer</h2>
    <div class="variants">
      <figure class="variant"><figcaption>Image</figcaption>
        <div class="h-56"><FileViewer src="/sample.svg" name="sample.svg" /></div>
      </figure>
      <figure class="variant"><figcaption>Text from content</figcaption>
        <div class="h-56"><FileViewer src="" name="notes.txt" content={"Meeting notes\n\n- Ship the demo\n- Review the z-index scale\n- Publish 1.2.0"} /></div>
      </figure>
      <figure class="variant"><figcaption>Unsupported type: fallback</figcaption>
        <div class="h-56"><FileViewer src="/sample.svg" name="archive.zip" kind="other" fallback="No preview for this file type." /></div>
      </figure>
    </div>
  </section>

  <section id="FilterRow" data-component="FilterRow" class="demo">
    <h2 class="demo-title">FilterRow</h2>
    <div class="flex flex-col gap-6">
      <figure class="variant"><figcaption>Search only</figcaption>
        <FilterRow id="demo-filter" {query} oninput={(text) => (query = text)} clearable={!!query} onclear={() => (query = "")} placeholder="Filter people" />
      </figure>
      <figure class="variant"><figcaption>With a filter control and refresh (filters the table below)</figcaption>
        <FilterRow id="demo-filter-role" {query} oninput={(text) => (query = text)} sizes={[FILTER_SIZE]} applied={!!role} clearable={!!query || !!role}
          onclear={() => { query = ""; role = ""; }} onrefresh={() => {}} placeholder="Filter people">
          {#snippet controls(slot)}
            <Select label="Role" className="filter-slot" style={slot(0)} options={ROLES} value={role} placeholder="Any role" clearable onchange={(value) => (role = value)} />
          {/snippet}
        </FilterRow>
      </figure>
      <figure class="variant"><figcaption>Three filters: the More filters toggle appears only when they wrap</figcaption>
        <FilterRow id="demo-filter-many" {query} oninput={(text) => (query = text)} sizes={[FILTER_SIZE, FILTER_SIZE, WIDE_SIZE]} applied={!!role || !!standing || !!joinedIn}
          clearable={!!query || !!role || !!standing || !!joinedIn} onclear={() => { query = ""; role = ""; standing = ""; joinedIn = ""; }} placeholder="Filter people">
          {#snippet controls(slot)}
            <Select label="Role" className="filter-slot" style={slot(0)} options={ROLES} value={role} placeholder="Any role" clearable onchange={(value) => (role = value)} />
            <Select label="Status" className="filter-slot" style={slot(1)} options={STANDINGS} value={standing} placeholder="Any status" clearable onchange={(value) => (standing = value)} />
            <Select label="Joined in" className="filter-slot" style={slot(2)} options={YEARS} value={joinedIn} placeholder="Any year" clearable onchange={(value) => (joinedIn = value)} />
          {/snippet}
        </FilterRow>
      </figure>
    </div>
  </section>

  <section id="GridView" data-component="GridView" class="demo">
    <h2 class="demo-title">GridView</h2>
    <div class="flex flex-col gap-6">
      <figure class="variant"><figcaption>Columns follow the container width</figcaption>
        <GridView className="h-56" cardClass="rounded-lg" childrens={[["a", tileShort], ["b", tileMedium], ["c", tileTall], ["d", tileSky], ["e", tileShort], ["f", tileTall], ["g", tileMedium], ["h", tileSky]]} />
      </figure>
      <figure class="variant"><figcaption>{"columns={2}"}</figcaption>
        <GridView className="h-56" columns={2} cardClass="rounded-lg" childrens={[["a", tileTall], ["b", tileSky], ["c", tileMedium], ["d", tileShort]]} />
      </figure>
    </div>
  </section>

  <section id="ImageCarousel" data-component="ImageCarousel" class="demo">
    <h2 class="demo-title">ImageCarousel</h2>
    <div class="flex flex-col gap-8">
      <figure class="variant"><figcaption>Autoplay with indicators</figcaption>
        <div class="h-56">
          <ImageCarousel timeout={4} className="h-full" cursor_color="text-zinc-700"
            indicators={{ indicated_color: "bg-indigo-600", dormant_color: "bg-zinc-300" }}
            images={[["indigo", slideIndigo], ["rose", slideRose], ["amber", slideAmber], ["emerald", slideEmerald]]} />
        </div>
      </figure>
      <figure class="variant"><figcaption>Autoplay with a progress loader</figcaption>
        <div class="h-56">
          <ImageCarousel timeout={5} className="h-full" cursor_color="text-zinc-700"
            loader={{ preset: LoaderPreset.LINEAR, fill_color: "bg-indigo-600", empty_color: "bg-zinc-200", onBottom: true }}
            images={[["amber", slideAmber], ["emerald", slideEmerald], ["indigo", slideIndigo]]} />
        </div>
      </figure>
      <figure class="variant"><figcaption>Manual only</figcaption>
        <div class="h-56">
          <ImageCarousel className="h-full" cursor_color="text-zinc-700" images={[["rose", slideRose], ["indigo", slideIndigo]]} />
        </div>
      </figure>
    </div>
  </section>

  <section id="ImageCropper" data-component="ImageCropper" class="demo">
    <h2 class="demo-title">ImageCropper</h2>
    <div class="variants">
      <figure class="variant sm:col-span-2"><figcaption>Free or locked to an aspect, which refits the box; Tab to the box or a corner and use the arrow keys</figcaption>
        <div class="flex flex-wrap items-center gap-2">
          {#each ASPECTS as [name, ratio] (name)}
            <button type="button" class="field-box w-auto flex-none aria-pressed:bg-zinc-900 aria-pressed:text-white" aria-pressed={photoAspect === ratio}
              onclick={() => (photoAspect = ratio)}>{name}</button>
          {/each}
          <label class="field-box inline-flex w-auto flex-none cursor-pointer items-center focus-within:ring-2 focus-within:ring-zinc-400">Choose a photo
            <input class="sr-only" type="file" accept="image/*" onchange={choosePhoto} /></label>
        </div>
        <ImageCropper src={photo.src} alt="A balloon over a lake at dusk" bind:crop={photoCrop} aspect={photoAspect} />
        <p class="text-xs text-zinc-500" data-crop-pixels>{photoPixels ? `${photoPixels.width} × ${photoPixels.height} px from ${photoPixels.x}, ${photoPixels.y}` : "Loading the photo"}</p>
      </figure>
      <figure class="variant"><figcaption>cropImage cuts the photo to a Blob, here a JPEG</figcaption>
        <div class="flex items-center gap-2">
          <button type="button" class="field-box w-auto flex-none" disabled={!photoCrop} onclick={cutPhoto}>Crop the photo</button>
          <span class="text-xs text-zinc-500">{croppedSize || "Nothing cropped yet"}</span>
        </div>
        {#if croppedUrl}<img class="max-h-48 max-w-full self-start rounded-md border border-zinc-200" src={croppedUrl} alt="The cropped result" />{/if}
      </figure>
      <figure class="variant"><figcaption>ROUND with aspect 1 for an avatar; cropPreview shows the result live</figcaption>
        <div class="flex flex-wrap items-center gap-4">
          <ImageCropper className="w-64" src={SAMPLE_PHOTO} alt="A balloon over a lake at dusk" bind:crop={avatarCrop} aspect={1} preset={ImageCropperPreset.ROUND} />
          <div class="flex flex-col items-center gap-2 text-xs text-zinc-500">
            <span class="size-20 rounded-full bg-zinc-200 bg-no-repeat" role="img" aria-label="Avatar preview" style:background-image="url({SAMPLE_PHOTO})"
              style:background-size={avatarPreview?.backgroundSize} style:background-position={avatarPreview?.backgroundPosition}></span>
            Preview
          </div>
        </div>
      </figure>
    </div>
  </section>

  <section id="LongList" data-component="LongList" class="demo">
    <h2 class="demo-title">LongList</h2>
    <div class="variants">
      <figure class="variant"><figcaption>10,000 items, all in the page; content-visibility skips drawing the ones off screen</figcaption>
        <LongList label="All orders" items={ORDERS} itemKey={(entry) => entry.id} className="h-72 overflow-y-auto rounded-xl border border-zinc-200 p-2 [--lazy-paint-height:3rem]" item={orderRow} />
      </figure>
      <figure class="variant"><figcaption>load: the skeleton shows now, the items replace it; 25 per chunk, ends at 200</figcaption>
        <LongList label="Recent orders" load={loadOrders} itemKey={(entry) => entry.id} className="h-72 overflow-y-auto rounded-xl border border-zinc-200 p-2 [--lazy-paint-height:3rem]"
          item={orderRow} end="No more orders" />
      </figure>
      <figure class="variant"><figcaption>The second chunk fails once; failure renders your Retry</figcaption>
        <LongList label="Flaky orders" load={loadFlaky} itemKey={(entry) => entry.id} className="h-72 overflow-y-auto rounded-xl border border-zinc-200 p-2 [--lazy-paint-height:3rem]"
          item={orderRow} end="That was all of them">
          {#snippet failure(error, retry)}
            <p class="flex items-center gap-2 px-1 py-2 text-sm text-red-700" role="alert">{error instanceof Error ? error.message : "Failed."}
              <button type="button" class="ml-auto underline" onclick={retry}>Retry</button></p>
          {/snippet}
        </LongList>
      </figure>
    </div>
    <figure class="variant mt-6"><figcaption>HORIZONTAL: load returns null after 60 items to stop</figcaption>
      <LongList label="Order strip" preset={LongListPreset.HORIZONTAL} load={loadStrip} itemKey={(entry) => entry.id}
        className="overflow-x-auto rounded-xl border border-zinc-200 p-2 [--lazy-paint-height:6rem] [--lazy-paint-width:10rem]" end="End of the strip">
        {#snippet item(entry)}
          <div class="flex h-24 w-40 flex-col justify-between rounded-lg border border-zinc-200 p-3 text-sm"><span>{entry.title}</span><span class="text-zinc-500">${entry.total.toFixed(2)}</span></div>
        {/snippet}
      </LongList>
    </figure>
  </section>

  <section id="Modal" data-component="Modal" class="demo">
    <h2 class="demo-title">Modal</h2>
    <div class="variants">
      <figure class="variant"><figcaption>Centered (default); Cancel is a label for its id</figcaption>
        <Modal id="demo-modal-delete" trigger="Delete file" label="Delete file">
          <h3 class="text-lg font-semibold">Delete this file?</h3>
          <p class="mt-2 max-w-sm text-sm text-zinc-600">It moves to the trash, where it stays for 30 days.</p>
          <div class="mt-6 flex justify-end gap-2">
            <label for="demo-modal-delete" class="field-box inline-flex cursor-pointer items-center justify-center">Cancel</label>
            <label for="demo-modal-delete" class="field-box inline-flex cursor-pointer items-center justify-center bg-red-600 text-white">Delete</label>
          </div>
        </Modal>
      </figure>
      <figure class="variant"><figcaption>Positions (ModalPreset)</figcaption>
        <Select label="Position" options={MODAL_OPTIONS} value={modalAt} onchange={(value) => (modalAt = value as ModalPreset)} />
        <Modal trigger="Open at this position" label="Positioned dialog" preset={modalAt}>
          <p class="max-w-xs text-sm text-zinc-600">This dialog sits at {MODAL_POSITIONS.find(([preset]) => preset === modalAt)?.[1]}.</p>
        </Modal>
      </figure>
      <figure class="variant"><figcaption>Opened from code (bind:open)</figcaption>
        <div class="flex items-center gap-3">
          <button type="button" class="field-box" onclick={() => (modalOpen = true)}>Open from code</button>
          <span class="text-xs whitespace-nowrap text-zinc-500">open: {String(modalOpen)}</span>
        </div>
        <Modal bind:open={modalOpen} label="Opened from code">
          <p class="max-w-xs text-sm text-zinc-600">This dialog has no trigger of its own; a button outside opened it.</p>
          <div class="mt-6 flex justify-end"><button type="button" class="field-box" onclick={() => (modalOpen = false)}>Done</button></div>
        </Modal>
      </figure>
      <figure class="variant"><figcaption>A Select inside, and a dialog opened from a dialog</figcaption>
        <Modal trigger="Edit profile" label="Edit profile">
          <div class="flex w-80 max-w-full flex-col gap-4">
            <h3 class="text-lg font-semibold">Edit profile</h3>
            <Select label="Role" options={ROLES} value={modalRole} onchange={(value) => (modalRole = value)} />
            <Modal trigger="Open a nested dialog" label="Nested dialog" zIndex={Z.modal + 1}>
              <p class="max-w-xs text-sm text-zinc-600">Escape closes only this dialog; the one below stays open.</p>
            </Modal>
          </div>
        </Modal>
      </figure>
      <figure class="variant"><figcaption>mount = shown: the content fetches its report each time the dialog opens</figcaption>
        <Modal trigger="Open report" label="Report" mount="shown">
          <div class="flex w-80 max-w-full flex-col gap-3">
            <h3 class="text-lg font-semibold">Report</h3>
            <Feed load={fetchStamp} />
          </div>
        </Modal>
      </figure>
      <figure class="variant"><figcaption>mount = lazy: fetched on first open and kept; it fails every other attempt and retries itself</figcaption>
        <Modal trigger="Open billing" label="Billing" mount="lazy">
          <div class="flex w-80 max-w-full flex-col gap-3">
            <h3 class="text-lg font-semibold">Billing</h3>
            <Feed load={fetchFlaky} />
          </div>
        </Modal>
      </figure>
      <figure class="variant"><figcaption>Recipe: a command palette from Modal and Combobox; ⌘K or Ctrl+K opens it from anywhere</figcaption>
        <div class="flex items-center gap-3">
          <button type="button" class="field-box inline-flex w-auto flex-none items-center gap-2" onclick={() => (paletteOpen = true)}>Commands <kbd class="text-xs text-zinc-500">⌘K</kbd></button>
          <span class="text-xs text-zinc-500">{ranCommand ? `Ran: ${ranCommand}` : "Nothing run yet"}</span>
        </div>
        <Modal id="demo-command-palette" label="Command palette" bind:open={paletteOpen} mount="shown" preset={ModalPreset.TOP_MIDDLE} modalClass="w-[28rem] max-w-full">
          {#snippet close()}{/snippet}
          <Combobox label="Type a command" options={COMMANDS} onchange={runCommand}>
            {#snippet field(input)}<TextboxB {...input} autofocus />{/snippet}
            {#snippet option(command)}<span class="flex w-full items-center justify-between gap-4"><span>{command.label}</span><kbd class="text-xs text-zinc-500">{command.hint ?? ""}</kbd></span>{/snippet}
          </Combobox>
        </Modal>
      </figure>
    </div>
  </section>

  <section id="MultiSelect" data-component="MultiSelect" class="demo">
    <h2 class="demo-title">MultiSelect</h2>
    <div class="variants">
      <figure class="variant"><figcaption>Fixed options, field = TextboxB, name = cities · {cities.length} picked</figcaption>
        <MultiSelect label="Cities" formId="demo-multi-cities" options={CITIES} bind:value={cities} name="cities">
          {#snippet field(input)}<TextboxB {...input} />{/snippet}
        </MultiSelect>
      </figure>
      <figure class="variant"><figcaption>Async lookup, field = TextboxA{crew.length ? ` · ${crew.map((mate) => mate.label).join(", ")}` : ""}</figcaption>
        <MultiSelect label="Crew" formId="demo-multi-crew" options={findPeople(false)} value={crew} onchange={(next) => (crew = next)}>
          {#snippet field(input)}<TextboxA {...input} />{/snippet}
        </MultiSelect>
      </figure>
      <figure class="variant"><figcaption>Tags: the typed text is offered as an option, field = TextboxC</figcaption>
        <MultiSelect label="Tags" formId="demo-multi-tags" options={suggestTags} delay={0} bind:value={tags}>
          {#snippet field(input)}<TextboxC {...input} placeholder="Type a tag" />{/snippet}
        </MultiSelect>
      </figure>
      <figure class="variant"><figcaption>Your own chip, and a ClearAction on the field</figcaption>
        <MultiSelect label="Reviewers" formId="demo-multi-reviewers" options={TEAM} bind:value={reviewers}>
          {#snippet field(input)}<TextboxB {...input} action={clearAction} />{/snippet}
          {#snippet chip(mate, remove)}
            <span class="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 py-0.5 pr-1 pl-0.5 text-sm text-indigo-900">
              <span class="grid size-5 place-items-center rounded-full bg-indigo-600 text-[0.625rem] font-semibold text-white">{initials(mate.label)}</span>{mate.label}
              <button type="button" class="grid size-5 place-items-center rounded-full text-indigo-400 hover:bg-indigo-100 hover:text-indigo-900" aria-label="Remove {mate.label}" onclick={remove}>✕</button>
            </span>
          {/snippet}
        </MultiSelect>
      </figure>
    </div>
  </section>

  <section id="Pagination" data-component="Pagination" class="demo">
    <h2 class="demo-title">Pagination</h2>
    <div class="flex flex-col gap-6">
      <figure class="variant"><figcaption>OffsetPaginationA with a page size select · page {pageA + 1}, {sizeA} per page</figcaption>
        <OffsetPaginationA page={pageA} pages={12} onpage={(to) => (pageA = to)} pageSize={sizeA} pageSizes={[10, 25, 50]}
          onpagesize={(size) => {
            sizeA = size;
            pageA = 0;
          }} />
      </figure>
      <figure class="variant"><figcaption>OffsetPaginationB: type a page and press Enter, or step with the arrow keys · page {pageB + 1}</figcaption>
        <OffsetPaginationB page={pageB} pages={240} onpage={(to) => (pageB = to)} />
      </figure>
      <figure class="variant"><figcaption>CursorPagination: no page count, Next until the API runs out · page {cursorAt + 1}</figcaption>
        <CursorPagination page={cursorAt} hasNext={cursorAt < 3} onpage={(to) => (cursorAt = to)} />
      </figure>
    </div>
  </section>

  <section id="Panel" data-component="Panel" class="demo">
    <h2 class="demo-title">Panel</h2>
    <div class="variants">
      {#each [[PanelPreset.BOTTOM, "BOTTOM"], [PanelPreset.TOP, "TOP"], [PanelPreset.LEFT, "LEFT"], [PanelPreset.RIGHT, "RIGHT"]] as [preset, caption] (caption)}
        <figure class="variant"><figcaption>{caption}</figcaption>
          <div class="relative h-56 overflow-hidden rounded-xl border border-zinc-200">
            <Panel preset={preset as PanelPreset} default_ratio="40%" modalClass="bg-white">
              <div class="h-full w-full bg-zinc-100 p-4">Main content</div>
              <svelte:fragment slot="modal"><p class="p-4">Drag the handle.</p></svelte:fragment>
            </Panel>
          </div>
        </figure>
      {/each}
      <figure class="variant"><figcaption>Snaps to 25% or 75%</figcaption>
        <div class="relative h-56 overflow-hidden rounded-xl border border-zinc-200">
          <Panel preset={PanelPreset.BOTTOM} ratio={[0, "<=", 0.25, "<", 0.5, "<=", 0.75, "<=", 1]} default_ratio={0} modalClass="bg-white">
            <div class="h-full w-full bg-zinc-100 p-4">Main content</div>
            <svelte:fragment slot="modal"><p class="p-4">Let go and it snaps.</p></svelte:fragment>
          </Panel>
        </div>
      </figure>
      <figure class="variant"><figcaption>layout = SPLIT, LEFT: the content shrinks beside the pane</figcaption>
        <div class="relative h-56 overflow-hidden rounded-xl border border-zinc-200">
          <Panel preset={PanelPreset.LEFT} layout={PanelLayout.SPLIT} default_ratio="40%" modalClass="bg-white">
            <div class="h-full w-full bg-zinc-100 p-4">Main content</div>
            <svelte:fragment slot="modal"><p class="p-4">Drag the divider.</p></svelte:fragment>
          </Panel>
        </div>
      </figure>
    </div>
    <figure class="variant mt-6"><figcaption>Showcase: layout = AUTO, RIGHT · a split at 48rem and wider, a sheet over the content when narrower · drag the corner to resize</figcaption>
      <div class="relative h-64 max-w-full min-w-64 resize-x overflow-hidden rounded-xl border border-dashed border-zinc-300" style="width: 52rem">
        <Panel preset={PanelPreset.RIGHT} layout={PanelLayout.AUTO} default_ratio="35%" modalClass="bg-white">
          <div class="h-full w-full bg-zinc-100 p-4">Main content</div>
          <svelte:fragment slot="modal"><p class="p-4">Wide: beside the content. Narrow: over it.</p></svelte:fragment>
        </Panel>
      </div>
    </figure>
  </section>

  <section id="PasswordField" data-component="PasswordField" class="demo">
    <h2 class="demo-title">PasswordField</h2>
    <div class="variants">
      <figure class="variant"><figcaption>field = TextboxA, action = RevealAction</figcaption>
        <PasswordField label="Password" formId="demo-password" action={revealAction}>
          {#snippet field(input)}<TextboxA {...input} />{/snippet}
        </PasswordField>
      </figure>
      <figure class="variant"><figcaption>field = TextboxB, new password with an error</figcaption>
        <PasswordField label="New password" formId="demo-password-new" autocomplete="new-password" value="abc" error="Use at least 12 characters" action={revealAction}>
          {#snippet field(input)}<TextboxB {...input} />{/snippet}
        </PasswordField>
      </figure>
      <figure class="variant"><figcaption>field = TextboxC, custom text action</figcaption>
        <PasswordField label="PIN" formId="demo-password-text" maxLength={8} className="[--textbox-action-space:4rem]" action={pinAction}>
          {#snippet field(input)}<TextboxC {...input} placeholder="8 characters" />{/snippet}
        </PasswordField>
      </figure>
    </div>
  </section>

  <section id="PhoneField" data-component="PhoneField" class="demo">
    <h2 class="demo-title">PhoneField</h2>
    <div class="variants">
      <figure class="variant"><figcaption>Default input (menu opens above)</figcaption>
        <PhoneField label="Phone" formId="demo-phone" />
      </figure>
      <figure class="variant"><figcaption>field = TextboxB, menu below</figcaption>
        <PhoneField label="Mobile" formId="demo-phone-b" preset={DropdownBPreset.BOTTOM}>
          {#snippet field(input)}<TextboxB {...input} />{/snippet}
        </PhoneField>
      </figure>
      <figure class="variant"><figcaption>field = TextboxC, with an error</figcaption>
        <PhoneField label="Phone" formId="demo-phone-c" value="12" error="That number is too short" preset={DropdownBPreset.BOTTOM}>
          {#snippet field(input)}<TextboxC {...input} placeholder="412 345 678" />{/snippet}
        </PhoneField>
      </figure>
      <figure class="variant"><figcaption>field = TextboxA</figcaption>
        <PhoneField label="Work phone" formId="demo-phone-a" preset={DropdownBPreset.BOTTOM}>
          {#snippet field(input)}<TextboxA {...input} />{/snippet}
        </PhoneField>
      </figure>
    </div>
  </section>

  <section id="QrCode" data-component="QrCode" class="demo">
    <h2 class="demo-title">QrCode</h2>
    <div class="variants">
      <figure class="variant"><figcaption>Level M (default)</figcaption>
        <QrCode value="https://github.com/marthvon/gibbing-headless-ui" label="Repository link" className="w-40" />
      </figure>
      <figure class="variant"><figcaption>Level H, no quiet zone</figcaption>
        <QrCode value="https://github.com/marthvon/gibbing-headless-ui" label="Repository link" level="H" quiet={0} className="w-40" />
      </figure>
      <figure class="variant"><figcaption>Level L, small</figcaption>
        <QrCode value="gibbing" label="Short text" level="L" className="w-24" />
      </figure>
    </div>
  </section>

  <section id="RadioGroup" data-component="RadioGroup" class="demo">
    <h2 class="demo-title">RadioGroup</h2>
    <div class="variants">
      <figure class="variant"><figcaption>DOT, COLUMN, PLAIN (the defaults), one option disabled · {plan}</figcaption>
        <RadioGroup label="Billing period" options={PLANS} name="plan" bind:value={plan} />
      </figure>
      <figure class="variant sm:col-span-2"><figcaption>RadioPreset: the six indicators (ROW)</figcaption>
        <div class="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
          {#each RADIO_PRESETS as [look, title] (title)}
            <RadioGroup label={title} options={SIZES} value="m" preset={look} layout={RadioLayout.ROW} groupClass="gap-x-4" />
          {/each}
        </div>
      </figure>
      <figure class="variant sm:col-span-2"><figcaption>RadioLayout on BORDERED options, SQUARE_CHECK · {RADIO_LAYOUTS.find((entry) => entry.value === radioLayout)?.label}</figcaption>
        <Select label="Layout" options={RADIO_LAYOUTS} value={radioLayout} onchange={(next) => (radioLayout = next)} className="max-w-48" />
        <RadioGroup label="T-shirt size" options={SHIRTS} value="m" layout={radioLayout as RadioLayout} frame={RadioFrame.BORDERED} preset={RadioPreset.SQUARE_CHECK} />
      </figure>
      <figure class="variant sm:col-span-2"><figcaption>A quiz question: marks A–D, CIRCLE_CHECK, BORDERED, TWO_COLUMNS, a caption snippet and an error · {planet || "none"}</figcaption>
        <form class="flex flex-col items-start gap-3" novalidate onsubmit={(event) => {
          event.preventDefault();
          planetError = !planet ? "Pick an answer first." : planet === "mars" ? null : "Not quite: it is the one covered in rusty dust.";
          planetVerdict = planet === "mars" ? "Correct." : "";
        }}>
          <RadioGroup label="1. Which planet is known as the Red Planet?" options={PLANETS} name="planet" bind:value={planet} required error={planetError}
            preset={RadioPreset.CIRCLE_CHECK} frame={RadioFrame.BORDERED} layout={RadioLayout.TWO_COLUMNS} className="w-full" groupClass="w-full"
            onchange={() => (planetError = null, planetVerdict = "")}>
            {#snippet caption(title, id)}<p {id} class="text-sm font-medium text-zinc-900">{title}</p>{/snippet}
          </RadioGroup>
          <div class="flex items-center gap-3">
            <button type="submit" class="field-button">Check answer</button>
            {#if planetVerdict}<span class="text-xs text-emerald-700">{planetVerdict}</span>{/if}
          </div>
        </form>
      </figure>
      <figure class="variant col-span-full"><figcaption>An answer sheet: FILL, ROW, marks only, the question number as the caption · {Object.keys(answers).length} of {QUESTIONS.length} answered</figcaption>
        <div class="grid grid-cols-[repeat(auto-fill,minmax(12rem,1fr))] gap-x-10 gap-y-3 [--radio-size:1.75rem]">
          {#each QUESTIONS as question (question)}
            <RadioGroup label="Question {question}" options={BUBBLES} value={answers[question] ?? ""} preset={RadioPreset.FILL} layout={RadioLayout.ROW}
              className="flex-row items-center gap-3" groupClass="gap-x-2" onchange={(answer) => (answers = { ...answers, [question]: answer })}>
              {#snippet caption(_, id)}<span {id} class="w-6 text-right text-sm font-semibold text-zinc-700 tabular-nums"><span class="sr-only">Question</span> {question}</span>{/snippet}
            </RadioGroup>
          {/each}
        </div>
      </figure>
      <figure class="variant col-span-full @container"><figcaption>A text snippet with rich content, CIRCLE_CHECK in indigo via --radio-accent; COLUMN, and a row once the container is @2xl · {tier}</figcaption>
        <RadioGroup label="Plan" options={TIERS} bind:value={tier} preset={RadioPreset.CIRCLE_CHECK} frame={RadioFrame.BORDERED}
          className="[--radio-accent:var(--color-indigo-600)]" groupClass="w-full @2xl:radio-row" optionClass="items-start">
          {#snippet text(option)}
            <span class="flex min-w-0 flex-1 flex-col gap-0.5">
              <span class="flex items-baseline justify-between gap-3 font-medium">{option.label}<span class="text-zinc-500">{TIER_INFO[option.value].price} / month</span></span>
              <span class="text-xs text-zinc-500">{TIER_INFO[option.value].detail}</span>
            </span>
          {/snippet}
        </RadioGroup>
      </figure>
      <figure class="variant"><figcaption>An indicator snippet of your own and no text: colour swatches · {swatch}</figcaption>
        <RadioGroup label="Accent colour" options={ACCENTS} bind:value={swatch} layout={RadioLayout.ROW} groupClass="gap-x-3"
          optionClass="rounded-full has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-zinc-900">
          {#snippet indicator(option, checked)}
            <span aria-hidden="true" class="{ACCENT_TONES[option.value]} size-8 rounded-full ring-zinc-900 ring-offset-2 transition-shadow {checked ? 'ring-2' : 'ring-0'}"></span>
          {/snippet}
          {#snippet text()}{/snippet}
        </RadioGroup>
      </figure>
    </div>
  </section>

  <section id="Rating" data-component="Rating" class="demo">
    <h2 class="demo-title">Rating</h2>
    <div class="variants">
      <figure class="variant"><figcaption>Stars (default icon) · {stars} of 5</figcaption>
        <Rating label="Your rating" bind:value={stars} />
      </figure>
      <figure class="variant"><figcaption>Read-only, fractional 3.6</figcaption>
        <Rating label="Average" value={3.6} readonly className="h-6" />
      </figure>
      <figure class="variant"><figcaption>Custom icon, 10 hearts · {hearts}</figcaption>
        <Rating label="Love" max={10} bind:value={hearts} className="h-6 gap-0.5">
          {#snippet icon({ filled })}
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" class={filled ? "size-full text-rose-500" : "size-full text-zinc-300"}>
              <path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 8 3.4 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.6 0 5.6 3.5 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2z" />
            </svg>
          {/snippet}
        </Rating>
      </figure>
      <figure class="variant"><figcaption>RatingStar passed explicitly, recoloured, h-12</figcaption>
        <Rating label="Big" value={4} className="h-12">
          {#snippet icon(star)}<RatingStar {...star} className={star.filled ? "text-indigo-500" : undefined} />{/snippet}
        </Rating>
      </figure>
      <figure class="variant"><figcaption>Disabled</figcaption>
        <Rating label="Locked" value={2} disabled />
      </figure>
    </div>
  </section>

  <section id="ResourceTable" data-component="ResourceTable" class="demo">
    <h2 class="demo-title">ResourceTable</h2>
    <div class="flex flex-col gap-6">
      <figure class="variant"><figcaption>Table: sorting, selection, paging, row actions{lastAction ? ` · last action: ${lastAction}` : ""}</figcaption>
        <ResourceTable
          stackAt={40}
          columns={COLUMNS}
          {rows}
          {status}
          actions={(person) => [
            { id: "edit", label: "Edit", run: () => (lastAction = `Edit ${person.name}`) },
            { id: "archive", label: "Archive", tone: "caution", run: () => (lastAction = `Archive ${person.name}`) },
            { id: "delete", label: "Delete", tone: "danger", run: () => (lastAction = `Delete ${person.name}`) }
          ]}
          menu
          {sorts}
          sortable={SORTABLE}
          selectable
          {selected}
          onselect={toggleRow}
          onselectpage={(on) => (selected = on ? new Set(rows.map((row) => row.id)) : new Set())}
          page={shownPage}
          {pages}
          {from}
          to={from + rows.length}
          total={sorted.length}
          {pageSize}
          pageSizes={[5, 10, 20]}
          onpage={(next) => (page = next)}
          onpagesize={(size) => {
            pageSize = size;
            page = 0;
          }}
        >
          {#snippet sortHeading(key, label)}<SortHeading {key} {label} {sorts} onsort={sortBy} />{/snippet}
        </ResourceTable>
      </figure>
      <figure class="variant"><figcaption>Stacked cards (default stackAt) with an inline action</figcaption>
        <ResourceTable columns={COLUMNS} rows={PEOPLE.slice(0, 3)} {status} actions={(person) => [{ id: "open", label: "Open", run: () => (lastAction = `Open ${person.name}`) }]} />
      </figure>
      <figure class="variant"><figcaption>Row menus in a scrolling table inside a dialog</figcaption>
        <Modal trigger="Open team table" label="Team">
          <div class="flex h-72 w-[36rem] max-w-full flex-col pt-6">
            <ResourceTable fill stackAt={32} columns={COLUMNS} rows={PEOPLE} {status} menu
              actions={(person) => [
                { id: "edit", label: "Edit", run: () => (lastAction = `Edit ${person.name}`) },
                { id: "delete", label: "Delete", tone: "danger", run: () => (lastAction = `Delete ${person.name}`) }
              ]} />
          </div>
        </Modal>
      </figure>
      <div class="variants">
        <figure class="variant"><figcaption>pager = OffsetPaginationB, 2 per page</figcaption>
          <ResourceTable stackAt={24} columns={COLUMNS} rows={PEOPLE.slice(jumpPage * 2, jumpPage * 2 + 2)} page={jumpPage} pages={Math.ceil(PEOPLE.length / 2)}
            from={jumpPage * 2} to={Math.min(PEOPLE.length, jumpPage * 2 + 2)} total={PEOPLE.length} onpage={(to) => (jumpPage = to)}>
            {#snippet pager(paging)}<OffsetPaginationB {...paging} />{/snippet}
          </ResourceTable>
        </figure>
        <figure class="variant"><figcaption>cursor: CursorPagination by default</figcaption>
          <ResourceTable stackAt={24} columns={COLUMNS} rows={PEOPLE.slice(cursorPage * cursorSize, (cursorPage + 1) * cursorSize)} cursor
            hasNext={(cursorPage + 1) * cursorSize < PEOPLE.length} page={cursorPage} pageSize={cursorSize} pageSizes={[2, 3, 5]} onpage={(to) => (cursorPage = to)}
            onpagesize={(size) => {
              cursorSize = size;
              cursorPage = 0;
            }} />
        </figure>
      </div>
      <div class="variants">
        <figure class="variant"><figcaption>Loading</figcaption>
          <ResourceTable stackAt={24} columns={COLUMNS} rows={[]} busy />
        </figure>
        <figure class="variant"><figcaption>Empty, custom message</figcaption>
          <ResourceTable stackAt={24} columns={COLUMNS} rows={[]} empty="No people match these filters." />
        </figure>
      </div>
    </div>
  </section>

  <section id="SearchField" data-component="SearchField" class="demo">
    <h2 class="demo-title">SearchField</h2>
    <div class="variants">
      <figure class="variant"><figcaption>field = TextboxA, action = ClearAction, Enter searches</figcaption>
        <SearchField label="Search" formId="demo-search" onsearch={(value) => (searched = value)} action={clearAction}>
          {#snippet field(input)}<TextboxA {...input} />{/snippet}
        </SearchField>
        <p class="text-sm text-zinc-600">Searched: {searched || "nothing yet"}</p>
      </figure>
      <figure class="variant"><figcaption>field = TextboxB, action = ClearAction</figcaption>
        <SearchField label="Find a person" formId="demo-search-b" action={clearAction}>
          {#snippet field(input)}<TextboxB {...input} />{/snippet}
        </SearchField>
      </figure>
      <figure class="variant"><figcaption>No action: no clear button</figcaption>
        <SearchField label="Filter" formId="demo-search-plain">
          {#snippet field(input)}<TextboxA {...input} />{/snippet}
        </SearchField>
      </figure>
    </div>
  </section>

  <section id="Select" data-component="Select" class="demo">
    <h2 class="demo-title">Select &amp; Dropdown</h2>
    <div class="variants">
      <figure class="variant"><figcaption>Single</figcaption>
        <Select label="Fruit" options={FRUITS} value={fruit} onchange={(value) => (fruit = value)} />
      </figure>
      <figure class="variant"><figcaption>Multiple</figcaption>
        <Select label="Fruits" options={FRUITS} multiple values={fruits} summary={fruits.length ? `${fruits.length} selected` : ""} ontoggle={toggleFruit} />
      </figure>
      <figure class="variant"><figcaption>Clearable with a placeholder</figcaption>
        <Select label="Fruit" options={FRUITS} value={clearableFruit} placeholder="Pick one" clearable onchange={(value) => (clearableFruit = value)} />
      </figure>
      <figure class="variant"><figcaption>Custom option and error</figcaption>
        <Select label="Fruit" options={FRUITS} value={fruit} option={fruitOption} error="Apples are out of season" onchange={(value) => (fruit = value)} />
      </figure>
      <figure class="variant"><figcaption>Opens above</figcaption>
        <Select label="Fruit" options={FRUITS} value={fruit} preset={DropdownBPreset.TOP} onchange={(value) => (fruit = value)} />
      </figure>
    </div>
    <div id="SelectABC" data-component="SelectA" class="mt-6">
      <h3 class="demo-subtitle">SelectA, SelectB, SelectC (TextboxA, B and C looks)</h3>
      <div class="variants">
        <figure class="variant"><figcaption>SelectA, clearable (empty: label sits inside)</figcaption>
          <SelectA label="Fruit" options={FRUITS} bind:value={pickA} clearable />
        </figure>
        <figure class="variant"><figcaption>SelectA with an error</figcaption>
          <SelectA label="Fruit" options={FRUITS} value="apple" error="Apples are out of season" />
        </figure>
        <figure class="variant"><figcaption>SelectB, clearable (label floats onto the border)</figcaption>
          <SelectB label="Fruit" options={FRUITS} bind:value={pickB} clearable />
        </figure>
        <figure class="variant"><figcaption>SelectB, multiple</figcaption>
          <SelectB label="Fruits" options={FRUITS} multiple values={fruits} summary={fruits.length ? `${fruits.length} selected` : ""} ontoggle={toggleFruit} />
        </figure>
        <figure class="variant"><figcaption>SelectC with a placeholder</figcaption>
          <SelectC label="Fruit" options={FRUITS} bind:value={pickC} placeholder="Pick one" clearable />
        </figure>
        <figure class="variant"><figcaption>SelectC with an error</figcaption>
          <SelectC label="Fruit" options={FRUITS} value="banana" error="Bananas are sold out" />
        </figure>
      </div>
    </div>
    <div id="Dropdown" data-component="Dropdown" class="mt-6">
      <h3 class="demo-subtitle">Dropdown</h3>
      <div class="variants">
        <figure class="variant"><figcaption>Click, below</figcaption>
          <Dropdown preset={DropdownPreset.BOTTOM} interact={Interact.CLICK} clickOut className="w-full" innerModalClass="border border-zinc-200 p-1">
            {#snippet menu()}{@render menuItems()}{/snippet}
            <span class="field-box flex items-center justify-between">Open menu {@render chevron()}</span>
          </Dropdown>
        </figure>
        <figure class="variant"><figcaption>Hover, below</figcaption>
          <Dropdown preset={DropdownPreset.BOTTOM} interact={Interact.HOVER} className="w-full" innerModalClass="border border-zinc-200 p-1">
            {#snippet menu()}{@render menuItems()}{/snippet}
            <span class="field-box flex items-center justify-between">Hover me {@render chevron()}</span>
          </Dropdown>
        </figure>
        <figure class="variant"><figcaption>Click, opens to the right</figcaption>
          <Dropdown preset={DropdownPreset.RIGHT} interact={Interact.CLICK} clickOut innerModalClass="border border-zinc-200 p-1">
            {#snippet menu()}{@render menuItems()}{/snippet}
            <span class="field-box flex items-center gap-2">Open →</span>
          </Dropdown>
        </figure>
        <figure class="variant"><figcaption>Select inside a Dropdown</figcaption>
          <Dropdown preset={DropdownPreset.BOTTOM} interact={Interact.CLICK} clickOut innerModalClass="w-64 border border-zinc-200 p-3">
            {#snippet menu()}<Select label="Fruit" options={FRUITS} value={fruit} onchange={(value) => (fruit = value)} />{/snippet}
            <span class="field-box flex items-center justify-between">Open settings {@render chevron()}</span>
          </Dropdown>
        </figure>
      </div>
    </div>
    <div id="DropdownB" data-component="DropdownB" class="mt-6">
      <h3 class="demo-subtitle">DropdownB (popover: never clipped, follows its trigger){picked ? ` · picked ${picked}` : ""}</h3>
      <div class="variants">
        <figure class="variant"><figcaption>BOTTOM</figcaption>
          <DropdownB triggerClass="field-box justify-between gap-2" menuClass="w-48" menu={actionItems}>
            {#snippet children(open)}Actions <span class={open ? "rotate-180" : ""}>{@render chevron()}</span>{/snippet}
          </DropdownB>
        </figure>
        <figure class="variant"><figcaption>BOTTOM_END, icon trigger with a label</figcaption>
          <div class="flex justify-end">
            <DropdownB preset={DropdownBPreset.BOTTOM_END} label="More actions" triggerClass="field-icon-button" menuClass="w-48" menu={actionItems}>
              {#snippet children()}<span aria-hidden="true">⋯</span>{/snippet}
            </DropdownB>
          </div>
        </figure>
        <figure class="variant"><figcaption>Inside a small scrolling box (not clipped)</figcaption>
          <div class="h-24 overflow-auto rounded-md border border-zinc-200 p-2">
            <p class="mb-8 text-xs text-zinc-500">Scroll me while the menu is open.</p>
            <DropdownB triggerClass="field-box" menuClass="w-48" menu={actionItems}>
              {#snippet children()}Open inside the box{/snippet}
            </DropdownB>
            <p class="mt-16 text-xs text-zinc-500">End of the box.</p>
          </div>
        </figure>
        <figure class="variant"><figcaption>Opened from code (bind:open) · {menuOpen ? "open" : "closed"}</figcaption>
          <div class="flex items-center gap-2">
            <DropdownB bind:open={menuOpen} preset={DropdownBPreset.RIGHT} triggerClass="field-box" menuClass="w-48" menu={actionItems}>
              {#snippet children()}Menu{/snippet}
            </DropdownB>
            <button type="button" class="field-button" onclick={() => (menuOpen = !menuOpen)}>Toggle from code</button>
          </div>
        </figure>
      </div>
    </div>
  </section>

  <section id="SignaturePad" data-component="SignaturePad" class="demo">
    <h2 class="demo-title">SignaturePad</h2>
    <div class="variants">
      <figure class="variant"><figcaption>Sign with a mouse, pen or finger; Undo and Clear come from controls</figcaption>
        <SignaturePad label="Signature" bind:strokes={signature} placeholder="Sign here">
          {#snippet controls({ undo, clear, empty })}
            <div class="flex items-center gap-2">
              <button type="button" class="field-box w-auto flex-none" disabled={empty} onclick={undo}>Undo</button>
              <button type="button" class="field-box w-auto flex-none" disabled={empty} onclick={clear}>Clear</button>
              <span class="ml-auto text-xs text-zinc-500">{signature.length} strokes · {signature.reduce((sum, stroke) => sum + stroke.length, 0)} points</span>
            </div>
          {/snippet}
        </SignaturePad>
      </figure>
      <figure class="variant"><figcaption>signatureSvg as an image; signaturePng on request</figcaption>
        <img class="h-20 w-60 rounded-md border border-zinc-200 object-contain" src={signatureUrl} alt="The signature as SVG" />
        <div class="flex items-center gap-2">
          <button type="button" class="field-box w-auto flex-none" disabled={!signature.length} onclick={exportPng}>Make a PNG</button>
          <span class="text-xs text-zinc-500">{pngSize || "No PNG yet"}</span>
        </div>
        {#if pngUrl}<img class="h-20 w-60 rounded-md border border-zinc-200 object-contain" src={pngUrl} alt="The signature as PNG" />{/if}
      </figure>
      <figure class="variant"><figcaption>readonly, smaller and in another ink colour: the same points</figcaption>
        <SignaturePad label="Saved signature" strokes={signature} readonly className="w-48 text-indigo-700" />
      </figure>
    </div>
  </section>

  <section id="Slider" data-component="Slider" class="demo">
    <h2 class="demo-title">Slider</h2>
    <div class="variants">
      <figure class="variant"><figcaption>Label on the right</figcaption>
        <Slider label="Volume" formId="demo-slider" max={100} defaultValue={40} labelPos="r" />
      </figure>
      <figure class="variant"><figcaption>Label on the left, step 0.25</figcaption>
        <Slider label="Zoom" formId="demo-slider-left" min={0.5} max={3} step={0.25} defaultValue={1} labelPos="l" labelParse={(n) => `${n.toFixed(2)}×`} />
      </figure>
      <figure class="variant"><figcaption>Label inside the thumb</figcaption>
        <Slider label="Level" formId="demo-slider-in" max={10} defaultValue={3} labelPos="i" thumbClass="w-8" />
      </figure>
      <figure class="variant"><figcaption>No label, custom colours</figcaption>
        <Slider label="Bare" formId="demo-slider-bare" max={100} defaultValue={70} trackClass="bg-emerald-600" thumbClass="bg-emerald-600" />
      </figure>
    </div>
  </section>

  <section id="SmartGridView" data-component="SmartGridView" class="demo">
    <h2 class="demo-title">SmartGridView</h2>
    <div class="variants">
      <figure class="variant"><figcaption>3 columns</figcaption>
        <SmartGridView className="h-56" columns={3} images={[["a", 1, tileShort], ["b", 1.5, tileMedium], ["c", 2, tileTall], ["d", 1.5, tileSky], ["e", 1, tileShort], ["f", 2, tileTall]]} />
      </figure>
      <figure class="variant"><figcaption>2 columns</figcaption>
        <SmartGridView className="h-56" columns={2} images={[["a", 2, tileTall], ["b", 1, tileShort], ["c", 1.5, tileSky], ["d", 1, tileMedium]]} />
      </figure>
    </div>
  </section>

  <section id="SortHeading" data-component="SortHeading" class="demo">
    <h2 class="demo-title">SortHeading</h2>
    <p class="mb-3 text-sm text-zinc-500">Shares its sort state with the table above: {sorts.length ? sorts.map((sort) => `${sort.key} ${sort.direction}`).join(", ") : "unsorted"}</p>
    <table><thead><tr>
      <th class="pr-8"><SortHeading key="name" label="Name" {sorts} onsort={sortBy} /></th>
      <th class="pr-8"><SortHeading key="role" label="Role" {sorts} onsort={sortBy} /></th>
      <th><SortHeading key="joined" label="Joined" {sorts} onsort={sortBy} ascLabel="Oldest" descLabel="Newest" /></th>
    </tr></thead></table>
  </section>

  <section id="Sortable" data-component="Sortable" class="demo">
    <h2 class="demo-title">Sortable</h2>
    <div class="variants">
      <figure class="variant"><figcaption>The whole card is the handle: drag it, or focus it and press Space, the arrow keys, then Space</figcaption>
        <Sortable label="Chores" bind:items={chores} itemKey={(chore) => chore.id} itemLabel={(chore) => chore.title}>
          {#snippet item(chore, { handle })}
            <div {...handle} class="flex flex-col rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-zinc-400">
              <span class="font-medium">{chore.title}</span><span class="text-xs text-zinc-500">{chore.when}</span>
            </div>
          {/snippet}
        </Sortable>
      </figure>
      <figure class="variant"><figcaption>A grip is the handle; the remove button beside it still clicks, and empty shows when none are left</figcaption>
        <Sortable label="Playlist" bind:items={tracks} itemKey={(track) => track.id} itemLabel={(track) => track.title} empty="The playlist is empty">
          {#snippet item(track, { handle })}
            <div class="flex items-center gap-2 rounded-lg border border-zinc-200 bg-white py-1.5 pr-1.5 pl-1 text-sm">
              <span {...handle} aria-label="Move {track.title}" class="grid size-7 flex-none place-items-center rounded text-zinc-400 outline-none hover:bg-zinc-100 focus-visible:ring-2 focus-visible:ring-zinc-400">{@render grip()}</span>
              <span class="min-w-0 flex-1 truncate">{track.title} <span class="text-zinc-500">· {track.artist}</span></span>
              <span class="text-xs text-zinc-500 tabular-nums">{track.length}</span>
              <button type="button" class="grid size-7 flex-none place-items-center rounded text-zinc-500 hover:bg-zinc-100" aria-label="Remove {track.title}"
                onclick={() => (tracks = tracks.filter((entry) => entry.id !== track.id))}>×</button>
            </div>
          {/snippet}
        </Sortable>
      </figure>
      <figure class="variant"><figcaption>ghost replaces the placeholder: here a line where the step will land, instead of a box</figcaption>
        <Sortable label="Recipe" bind:items={recipeSteps} itemKey={(step) => step.id} itemLabel={(step) => step.title} listClass="[--sortable-gap:0.25rem]">
          {#snippet item(step, { handle, index })}
            <div {...handle} class="flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-zinc-400">
              <span class="grid size-5 flex-none place-items-center rounded-full bg-zinc-100 text-xs text-zinc-600 tabular-nums">{index + 1}</span>{step.title}
            </div>
          {/snippet}
          {#snippet ghost()}<div class="h-0.5 rounded-full bg-indigo-500"></div>{/snippet}
        </Sortable>
      </figure>
      <figure class="variant"><figcaption>HORIZONTAL in a scrolling strip: hold a tile near either end to scroll</figcaption>
        <Sortable label="Palette" preset={SortablePreset.HORIZONTAL} bind:items={palette} itemKey={(paint) => paint.id} itemLabel={(paint) => paint.label}
          className="overflow-x-auto rounded-xl border border-zinc-200 p-2">
          {#snippet item(paint, { handle })}
            <div {...handle} class="flex h-20 w-24 items-end rounded-lg p-2 text-xs font-medium outline-none focus-visible:ring-2 focus-visible:ring-zinc-500" style:background="hsl({paint.hue} 70% 85%)">{paint.label}</div>
          {/snippet}
        </Sortable>
      </figure>
    </div>
    <figure class="variant mt-6"><figcaption>Showcase: a Kanban board of three lists sharing group="board" · the board scrolls sideways and each column scrolls down, so hold a card near an edge · with the keyboard, Left and Right carry a picked-up card between columns</figcaption>
      <div class="flex gap-4 overflow-x-auto rounded-xl bg-zinc-100 p-3">
        {#each columns as column (column.name)}
          <div class="flex w-64 flex-none flex-col gap-2 rounded-lg bg-zinc-50 p-2">
            <h3 class="px-1 text-sm font-semibold">{column.label} <span class="font-normal text-zinc-500">{column.cards.length}</span></h3>
            <Sortable label={column.label} name={column.name} group="board" bind:items={column.cards} itemKey={(card) => card.id} itemLabel={(card) => card.title}
              listClass="max-h-80 overflow-y-auto p-0.5" empty="No cards yet" onmove={describeMove}>
              {#snippet item(card, { handle })}
                <div {...handle} class="flex flex-col gap-1 rounded-lg border border-zinc-200 bg-white p-2.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-zinc-400">
                  <span>{card.title}</span><span class="self-start rounded bg-zinc-100 px-1.5 py-0.5 text-xs text-zinc-600">{card.tag}</span>
                </div>
              {/snippet}
              {#snippet ghost(_, { height })}
                <span class="grid place-items-center rounded-lg border-2 border-dashed border-zinc-300 bg-zinc-50 text-xs text-zinc-400" style:height="{height}px">Drop here</span>
              {/snippet}
            </Sortable>
          </div>
        {/each}
      </div>
      <p class="text-sm text-zinc-500" aria-live="polite">{lastMove || "Move a card to see what onmove receives."}</p>
    </figure>
  </section>

  <section id="Spinner" data-component="Spinner" class="demo">
    <h2 class="demo-title">Spinner</h2>
    <div class="variants">
      <figure class="variant"><figcaption>CHASE (default): head and tail meet somewhere new each lap</figcaption><Spinner /></figure>
      <figure class="variant"><figcaption>RING: a fixed arc with a gap</figcaption><Spinner preset={SpinnerPreset.RING} /></figure>
      <figure class="variant"><figcaption>Sizes and colours</figcaption>
        <span class="flex items-center gap-4"><Spinner className="size-4 text-zinc-400" /><Spinner className="size-6 text-indigo-600" /><Spinner preset={SpinnerPreset.RING} className="size-12 text-emerald-600" /></span>
      </figure>
      <figure class="variant"><figcaption>Thin stroke (--spinner-stroke: 2)</figcaption><Spinner className="size-10 [--spinner-stroke:2]" /></figure>
      <figure class="variant"><figcaption>Inside a button</figcaption>
        <button type="button" class="field-box inline-flex items-center gap-2 self-start" disabled><Spinner className="size-4" />Saving…</button>
      </figure>
    </div>
  </section>

  <section id="SplitTabs" data-component="SplitTabs" class="demo">
    <h2 class="demo-title">SplitTabs</h2>
    <figure class="variant"><figcaption>columnWidth 16 (rem), TabA passed as the group: drag the box's corner, and leading tabs leave the tab list as columns while there is room · active {splitActive}</figcaption>
      <div class="split-demo w-full min-w-64 max-w-full resize-x overflow-auto rounded-xl border border-zinc-200 p-4">
        <SplitTabs tabs={splitTabs} columnWidth={16} bind:active={splitActive}>
          {#snippet group(props, pinned)}<TabA {...props} label={pinned ? undefined : "Project"} mount={tabMount} />{/snippet}
        </SplitTabs>
      </div>
    </figure>
  </section>

  <section id="StepperA" data-component="StepperA" class="demo">
    <h2 class="demo-title">StepperA</h2>
    <figure class="variant"><figcaption>StepperHeader passed as the header; summaries sit under the badges and panels slide sideways; mount = lazy · step {stepA}</figcaption>
      <div class="flex flex-col gap-4">
        <StepperA label="Sign up" steps={stepsA} bind:active={stepA} mount="lazy" panelsClass="rounded-xl border border-zinc-200 p-4">
          {#snippet header(props)}<StepperHeader {...props} />{/snippet}
        </StepperA>
        <div class="flex gap-2">
          <button type="button" class="field-box" onclick={() => stepBy("a", -1)}>Back</button>
          <button type="button" class="field-box" onclick={() => stepBy("a", 1)}>Next</button>
        </div>
      </div>
    </figure>
  </section>

  <section id="StepperB" data-component="StepperB" class="demo">
    <h2 class="demo-title">StepperB</h2>
    <figure class="variant"><figcaption>vertical: the header stands beside the panels, which cross-fade; mount = shown · step {stepB}</figcaption>
      <div class="flex flex-col gap-4">
        <StepperB label="Sign up" vertical steps={stepsB} bind:active={stepB} mount="shown" panelsClass="rounded-xl border border-zinc-200 p-4">
          {#snippet header(props)}<StepperHeader {...props} />{/snippet}
        </StepperB>
        <div class="flex gap-2">
          <button type="button" class="field-box" onclick={() => stepBy("b", -1)}>Back</button>
          <button type="button" class="field-box" onclick={() => stepBy("b", 1)}>Next</button>
        </div>
      </div>
    </figure>
  </section>

  <section id="StepperZ" data-component="StepperZ" class="demo">
    <h2 class="demo-title">StepperZ</h2>
    <div class="flex flex-col gap-6">
      <figure class="variant"><figcaption>vertical: scroll the box and the header follows; click a step to scroll to it. mount = lazy: each section mounts when it comes into view · step {stepZ}</figcaption>
        <div class="flex flex-col gap-3">
          <StepperZ label="Application" vertical steps={stepsZ} bind:active={stepZ} mount="lazy" bodyClass="h-80 max-h-none rounded-xl border border-zinc-200 p-4">
            {#snippet header(props)}<StepperHeader {...props} />{/snippet}
          </StepperZ>
          <button type="button" class="field-box self-start" onclick={() => (unlockedZ = !unlockedZ)}>{unlockedZ ? "Lock" : "Unlock"} Submit</button>
        </div>
      </figure>
      <figure class="variant"><figcaption>horizontal, with letter badges through StepperHeader's badge snippet · step {stepH}</figcaption>
        <StepperZ label="Checklist" steps={stepsH} bind:active={stepH} bodyClass="h-64 max-h-none rounded-xl border border-zinc-200 p-4">
          {#snippet header(props)}
            <StepperHeader {...props}>
              {#snippet badge({ at, state })}{state === "complete" ? "✓" : String.fromCharCode(65 + at)}{/snippet}
            </StepperHeader>
          {/snippet}
        </StepperZ>
      </figure>
    </div>
  </section>

  <section id="TabA" data-component="TabA" class="demo">
    <h2 class="demo-title">TabA</h2>
    <div class="flex flex-col gap-6">
      <Select label="mount (TabA, TabB and SplitTabs demos)" options={MOUNT_OPTIONS} value={tabMount} onchange={(value) => (tabMount = value as Mount)} className="max-w-xs" />
      <figure class="variant"><figcaption>SLIDE_Y (default): panels slide up and down</figcaption>
        <TabA label="Project" tabs={demoTabs} mount={tabMount} panelsClass="rounded-xl border border-zinc-200 p-4" />
      </figure>
      <figure class="variant"><figcaption>SLIDE_X: panels slide sideways</figcaption>
        <TabA label="Project" preset={TabPreset.SLIDE_X} tabs={demoTabs} mount={tabMount} panelsClass="rounded-xl border border-zinc-200 p-4" />
      </figure>
    </div>
  </section>

  <section id="TabB" data-component="TabB" class="demo">
    <h2 class="demo-title">TabB</h2>
    <div class="flex flex-col gap-6">
      <figure class="variant"><figcaption>Panels cross-fade in place (uses the mount picked under TabA)</figcaption>
        <TabB label="Project" tabs={demoTabs} mount={tabMount} panelsClass="rounded-xl border border-zinc-200 p-4" />
      </figure>
      <figure class="variant"><figcaption>vertical: the default TabHeader stacks beside the panels; Up and Down arrows move between tabs</figcaption>
        <TabB label="Settings" vertical tabs={demoTabs} mount={tabMount} panelsClass="rounded-xl border border-zinc-200 p-4" />
      </figure>
    </div>
  </section>

  <section id="TextEditor" data-component="TextEditor" class="demo">
    <h2 class="demo-title">TextEditor</h2>
    <div class="flex flex-col gap-6">
      <figure class="variant"><figcaption>Full toolbar with insertable snippets</figcaption>
        <TextEditor label="Message" formId="demo-editor" maxLength={500} snippets={[{ label: "First name", text: "{{first_name}}" }, { label: "Company", text: "{{company}}" }]} />
      </figure>
      <div class="variants">
        <figure class="variant"><figcaption>Short, with an error</figcaption>
          <TextEditor label="Bio" formId="demo-editor-error" rows={4} value="Hi" error="Write at least 20 characters" />
        </figure>
        <figure class="variant"><figcaption>Read-only</figcaption>
          <TextEditor label="Terms" formId="demo-editor-ro" rows={4} readonly value={"**These terms** are read-only.\n\n- You can select text\n- You cannot edit it"} />
        </figure>
      </div>
    </div>
  </section>

  <section id="TextboxA" data-component="TextboxA" class="demo">
    <h2 class="demo-title">TextboxA</h2>
    <div class="variants">
      <figure class="variant"><figcaption>Default</figcaption>
        <TextboxA label="Full name" formId="demo-a" />
      </figure>
      <figure class="variant"><figcaption>With an error</figcaption>
        <TextboxA label="Username" formId="demo-a-error" error="That name is taken" />
      </figure>
      <figure class="variant"><figcaption>Digits only (guard)</figcaption>
        <TextboxA label="Postcode" formId="demo-a-guard" mode="numeric" guard={/^\d{0,5}$/} maxLength={5} />
      </figure>
      <figure class="variant"><figcaption>Textarea (height 6)</figcaption>
        <TextboxA label="Notes" formId="demo-a-area" height={6} wrap />
      </figure>
    </div>
  </section>

  <section id="TextboxB" data-component="TextboxB" class="demo">
    <h2 class="demo-title">TextboxB</h2>
    <div class="variants">
      <figure class="variant"><figcaption>Default</figcaption>
        <TextboxB label="Email" formId="demo-b" mode="email" />
      </figure>
      <figure class="variant"><figcaption>With an error</figcaption>
        <TextboxB label="Email" formId="demo-b-error" value="ada@" error="Enter a valid email" />
      </figure>
      <figure class="variant"><figcaption>Textarea (height 6)</figcaption>
        <TextboxB label="Message" formId="demo-b-area" height={6} wrap />
      </figure>
      <figure class="variant"><figcaption>On a tinted background</figcaption>
        <TextboxB label="Search" formId="demo-b-tint" mode="search" className="rounded-xl bg-indigo-50 px-3" />
      </figure>
    </div>
  </section>

  <section id="TextboxC" data-component="TextboxC" class="demo">
    <h2 class="demo-title">TextboxC</h2>
    <div class="variants">
      <figure class="variant"><figcaption>Default with a placeholder</figcaption>
        <TextboxC label="Label" formId="demo-c" placeholder="Input text" />
      </figure>
      <figure class="variant"><figcaption>With an error</figcaption>
        <TextboxC label="Amount" formId="demo-c-error" mode="decimal" value="-5" error="Must be positive" />
      </figure>
      <figure class="variant"><figcaption>Textarea (height 6)</figcaption>
        <TextboxC label="Address" formId="demo-c-area" height={6} wrap placeholder="Street, city, postcode" />
      </figure>
    </div>
  </section>

  <section id="TimePickerA" data-component="TimePickerA" class="demo">
    <h2 class="demo-title">TimePickerA</h2>
    <div class="variants">
      <figure class="variant"><figcaption>HH:mm: 24-hour, inner ring for 13–00 · {clockTime || "none"}</figcaption>
        <TimePickerA label="Start" value={clockTime} onchange={(time) => (clockTime = time)} />
      </figure>
      <figure class="variant"><figcaption>hh:mm:ss A: 12-hour with seconds · {clockLong || "none"}</figcaption>
        <TimePickerA label="Alarm" format="hh:mm:ss A" value={clockLong} onchange={(time) => (clockLong = time)} />
      </figure>
      <figure class="variant"><figcaption>mm:ss: minutes and seconds only</figcaption>
        <TimePickerA label="Timer" format="mm:ss" />
      </figure>
      <figure class="variant"><figcaption>minuteStep = 15: the hand snaps to quarter hours · {clockSlot || "none"}</figcaption>
        <TimePickerA label="Slot" minuteStep={15} value={clockSlot} onchange={(time) => (clockSlot = time)} />
      </figure>
      <figure class="variant"><figcaption>mm:ss, minuteStep = 5, secondStep = 2: dots mark the steps between numbers</figcaption>
        <TimePickerA label="Interval" format="mm:ss" minuteStep={5} secondStep={2} />
      </figure>
    </div>
  </section>

  <section id="TimePickerB" data-component="TimePickerB" class="demo">
    <h2 class="demo-title">TimePickerB</h2>
    <div class="variants">
      <figure class="variant"><figcaption>field = TextboxB, HH:mm · {wheelTime || "none"}</figcaption>
        <TimePickerB label="Meeting" formId="demo-time-b" value={wheelTime} onchange={(time) => (wheelTime = time)}>
          {#snippet field(input)}<TextboxB {...input} />{/snippet}
        </TimePickerB>
      </figure>
      <figure class="variant"><figcaption>field = TextboxA, hh:mm:ss A · {wheelLong || "none"}</figcaption>
        <TimePickerB label="Reminder" formId="demo-time-a" format="hh:mm:ss A" value={wheelLong} onchange={(time) => (wheelLong = time)}>
          {#snippet field(input)}<TextboxA {...input} />{/snippet}
        </TimePickerB>
      </figure>
      <figure class="variant"><figcaption>field = TextboxC, mm:ss, opens above</figcaption>
        <TimePickerB label="Lap" formId="demo-time-c" format="mm:ss" preset={DropdownBPreset.TOP}>
          {#snippet field(input)}<TextboxC {...input} placeholder="mm:ss" />{/snippet}
        </TimePickerB>
      </figure>
      <figure class="variant"><figcaption>minuteStep = 15: quarter-hour wheel, other minutes can't be typed · {wheelSlot || "none"}</figcaption>
        <TimePickerB label="Appointment" formId="demo-time-d" minuteStep={15} value={wheelSlot} onchange={(time) => (wheelSlot = time)}>
          {#snippet field(input)}<TextboxB {...input} />{/snippet}
        </TimePickerB>
      </figure>
      <figure class="variant"><figcaption>HH:mm:ss, minuteStep = 5, secondStep = 10</figcaption>
        <TimePickerB label="Countdown" formId="demo-time-e" format="HH:mm:ss" minuteStep={5} secondStep={10}>
          {#snippet field(input)}<TextboxA {...input} />{/snippet}
        </TimePickerB>
      </figure>
    </div>
  </section>

  <section id="Toast" data-component="Toast" class="demo">
    <h2 class="demo-title">Toast</h2>
    <div class="flex max-w-2xl flex-col gap-4">
      <p class="text-sm text-zinc-600">A ToastQueue holds every toast and its timer; Toast renders what the queue lets through. Stack toasts join the ones on screen while the newest is stackable; overlays wait for the screen to clear. Hovering or focusing a toast pauses its timer. Waiting: {toastsWaiting}</p>
      <div class="grid grid-cols-3 gap-2">
        {#each TOAST_KINDS as [name, options] (name)}
          <button type="button" class="field-box" onclick={() => pushToast(name, options)}>{name}</button>
        {/each}
        <button type="button" class="field-box" onclick={pushSignalled}>Dismissed by a signal</button>
        <button type="button" class="field-box" onclick={() => toasts.pop()}>Pop oldest</button>
        <button type="button" class="field-box" onclick={() => toasts.clear()}>Clear all</button>
      </div>
      <Select label="Position" className="max-w-xs" options={TOAST_POSITIONS.map(([value, label]) => ({ value: value as string, label }))} value={toastAt} onchange={(value) => (toastAt = value as ToastPreset)} />
    </div>
    <Toast queue={toasts} preset={toastAt} />
  </section>

  <section id="Toggle" data-component="Toggle" class="demo">
    <h2 class="demo-title">Toggle</h2>
    <div class="variants">
      <figure class="variant"><figcaption>Default</figcaption>
        <Toggle label="Notifications" formId="demo-toggle" />
      </figure>
      <figure class="variant"><figcaption>Custom colours</figcaption>
        <Toggle label="Dark mode" formId="demo-toggle-color" trackClass="peer-checked:bg-indigo-600" />
      </figure>
    </div>
  </section>

  <section id="ToggleField" data-component="ToggleField" class="demo">
    <h2 class="demo-title">ToggleField</h2>
    <div class="variants">
      <figure class="variant"><figcaption>Text on the right</figcaption><ToggleField right="Email notifications" /></figure>
      <figure class="variant"><figcaption>Text on both sides</figcaption><ToggleField left="Monthly" right="Yearly" /></figure>
      <figure class="variant"><figcaption>Sides that change with the value</figcaption>
        <ToggleField>
          {#snippet left(on, id)}<label for={id} class={on ? "cursor-pointer text-zinc-400" : "cursor-pointer font-medium text-zinc-900"}>Light</label>{/snippet}
          {#snippet right(on, id)}<label for={id} class={on ? "cursor-pointer font-medium text-zinc-900" : "cursor-pointer text-zinc-400"}>Dark</label>{/snippet}
          {#snippet children(control)}<Toggle {...control} label="Dark theme" trackClass="peer-checked:bg-indigo-600" />{/snippet}
        </ToggleField>
      </figure>
      <figure class="variant"><figcaption>The toggle inside a Tooltip</figcaption>
        <ToggleField right="Auto-save">
          {#snippet children(control)}
            <Tooltip content={control.checked ? "Saves every 30 seconds" : "Turn on to save every 30 seconds"}>
              {#snippet children(describe)}<Toggle {...control} {...describe} />{/snippet}
            </Tooltip>
          {/snippet}
        </ToggleField>
      </figure>
      <figure class="variant"><figcaption>Controlled from outside (bind:checked)</figcaption>
        <ToggleField bind:checked={wifi} left="Wi-Fi">
          {#snippet right(on)}<span class="text-xs text-zinc-500">{on ? "Connected" : "Off"}</span>{/snippet}
        </ToggleField>
        <button type="button" class="field-box self-start" onclick={() => (wifi = !wifi)}>Flip from code</button>
      </figure>
    </div>
  </section>

  <section id="Tooltip" data-component="Tooltip" class="demo">
    <h2 class="demo-title">Tooltip</h2>
    <div class="variants">
      <figure class="variant"><figcaption>String content, above (default)</figcaption>
        <Tooltip content="Saves a draft without publishing"><button class="field-box">Save draft</button></Tooltip>
      </figure>
      <figure class="variant"><figcaption>Snippet content, below</figcaption>
        <Tooltip preset={TooltipPreset.BOTTOM}>
          {#snippet content()}<span class="flex flex-col"><b>Ctrl + K</b><span>Opens the command menu</span></span>{/snippet}
          <button class="field-box">Shortcuts</button>
        </Tooltip>
      </figure>
      <figure class="variant"><figcaption>Left and right</figcaption>
        <span class="flex gap-16 px-12">
          <Tooltip preset={TooltipPreset.LEFT} content="Previous"><button class="field-box" aria-label="Previous">←</button></Tooltip>
          <Tooltip preset={TooltipPreset.RIGHT} content="Next"><button class="field-box" aria-label="Next">→</button></Tooltip>
        </span>
      </figure>
      <figure class="variant"><figcaption>Inline, trigger gets aria-describedby</figcaption>
        <p class="text-sm text-zinc-600">Billed as
          <Tooltip content="Annual percentage rate">
            {#snippet children(trigger)}<button type="button" {...trigger} class="cursor-help underline decoration-dotted">APR</button>{/snippet}
          </Tooltip>
          each month.</p>
      </figure>
      <figure class="variant"><figcaption>Interactive, light theme</figcaption>
        <Tooltip interactive innerModalClass="bg-white text-zinc-700 border border-zinc-200">
          {#snippet content()}<span>Read the <a class="text-indigo-600 underline" href="#Tooltip">docs</a></span>{/snippet}
          <button class="field-box">Hover, then click the link</button>
        </Tooltip>
      </figure>
      <figure class="variant"><figcaption>Always open</figcaption>
        <span class="pt-10"><Tooltip open content="Pinned with open"><span class="field-box">Anchor</span></Tooltip></span>
      </figure>
    </div>
  </section>

  <section id="Tree" data-component="Tree" class="demo">
    <h2 class="demo-title">Tree</h2>
    <div class="variants">
      <figure class="variant"><figcaption>Default rows, bind:expanded · selected {fileSelected ?? "nothing"}</figcaption>
        <Tree label="Files" nodes={FILES} bind:expanded={filesOpen} bind:selected={fileSelected} />
      </figure>
      <figure class="variant"><figcaption>node = Disclosure: its summary label takes the item props, the children go in its body</figcaption>
        <Tree label="Settings" nodes={SETTINGS} bind:expanded={settingsOpen}>
          {#snippet node({ node: entry, item, branch, expanded, toggle, children })}
            {#if branch}
              <Disclosure open={expanded} ontoggle={toggle} className="w-full">
                {#snippet summary(target)}
                  <label for={target} {...item} class="tree-row">
                    <span class="tree-chevron" aria-hidden="true"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 5 5 5-5 5" /></svg></span>{entry.label}
                  </label>
                {/snippet}
                {@render children?.()}
              </Disclosure>
            {:else}
              <div {...item} class="tree-row"><span class="tree-chevron"></span>{entry.label}</div>
            {/if}
          {/snippet}
        </Tree>
      </figure>
      <figure class="variant"><figcaption>Your own row: an icon for each kind and a count</figcaption>
        <Tree label="Project" nodes={FILES} bind:expanded={iconsOpen} className="[--tree-indent:1rem]">
          {#snippet node({ node: entry, item, branch, expanded, toggle, children })}
            <!-- svelte-ignore a11y_click_events_have_key_events -->
            <div {...item} class="tree-row" onclick={branch ? () => toggle() : undefined}>
              {#if branch}
                <svg class="size-4 flex-none text-amber-500" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M2 5.5A1.5 1.5 0 0 1 3.5 4h4l2 2h7A1.5 1.5 0 0 1 18 7.5v7a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 2 14.5z" /></svg>
              {:else}
                <svg class="size-4 flex-none text-zinc-400" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 2.5h6.5L15 6v11.5H5z M11.5 2.5V6H15" /></svg>
              {/if}
              <span class="tree-label">{entry.label}</span>
              {#if entry.children}<span class="ml-auto rounded-full bg-zinc-100 px-1.5 text-xs text-zinc-500">{entry.children.length}</span>{/if}
            </div>
            {#if expanded}{@render children?.()}{/if}
          {/snippet}
        </Tree>
      </figure>
      <figure class="variant"><figcaption>Children loaded on expand: onexpand fetches, the node shows Loading… meanwhile</figcaption>
        <Tree label="Clusters" nodes={remote} expanded={remoteOpen} onexpand={expandRemote}>
          {#snippet node({ node: entry, item, branch, expanded, depth, toggle, children })}
            <!-- svelte-ignore a11y_click_events_have_key_events -->
            <div {...item} class="tree-row" onclick={branch ? () => toggle() : undefined}>
              <span class="tree-chevron" aria-hidden="true">{#if branch}<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 5 5 5-5 5" /></svg>{/if}</span>
              <span class="tree-label">{entry.label}</span>
            </div>
            {#if expanded && remoteLoading.includes(entry.id)}
              <p class="py-1.5 pl-[calc(var(--tree-depth)*1.25rem+2.25rem)] text-sm text-zinc-500" style:--tree-depth={depth + 1} role="status">Loading…</p>
            {:else if expanded}
              {@render children?.()}
            {/if}
          {/snippet}
        </Tree>
      </figure>
    </div>
  </section>

  <section id="UploadPanel" data-component="UploadPanel" class="demo">
    <h2 class="demo-title">UploadPanel</h2>
    <div class="flex flex-col gap-6">
      <figure class="variant"><figcaption>Default</figcaption>
        <UploadPanel {upload} />
      </figure>
      <figure class="variant"><figcaption>Extra content and a per-file tag (folder chosen before upload)</figcaption>
        <UploadPanel upload={uploadToFolder} tag={folderTag}>
          <Select label="Upload into" options={FOLDERS} value={folder} onchange={(value) => (folder = value)} className="max-w-xs" />
        </UploadPanel>
      </figure>
      <figure class="variant"><figcaption>Images only, one at a time, always fails, with a clear button</figcaption>
        <UploadPanel upload={failingUpload} accept="image/*" multiple={false}>
          {#snippet clear(run: () => void)}<button type="button" class="upload-clear" onclick={run}>Clear finished</button>{/snippet}
        </UploadPanel>
      </figure>
    </div>
  </section>
</div>

<svelte:window onkeydown={paletteShortcut} />
