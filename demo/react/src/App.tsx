import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type ChangeEvent, type CSSProperties } from "react";
import Combobox, { type ComboOption } from "@marthvon/gibbing-headless-ui/combobox";
import ActivityTimeline, { type ActivityData } from "@marthvon/gibbing-headless-ui/activity_timeline";
import ActivityAvatar from "@marthvon/gibbing-headless-ui/extensions/activity_avatar";
import ActivityEntry from "@marthvon/gibbing-headless-ui/extensions/activity_entry";
import ActivityMarker from "@marthvon/gibbing-headless-ui/extensions/activity_marker";
import ActivitySkeleton from "@marthvon/gibbing-headless-ui/extensions/activity_skeleton";
import Breadcrumbs from "@marthvon/gibbing-headless-ui/breadcrumbs";
import Calendar, {
  type CalendarDay, type CalendarDayOptions, type CalendarDays, type CalendarReminderData, type CalendarWeekday, type WeekdayCtx
} from "@marthvon/gibbing-headless-ui/calendar";
import CardA from "@marthvon/gibbing-headless-ui/card.a";
import CardB from "@marthvon/gibbing-headless-ui/card.b";
import DatePicker from "@marthvon/gibbing-headless-ui/date_picker";
import DatePickerInput from "@marthvon/gibbing-headless-ui/date_picker_input";
import DateRangePicker, { type DateRange, type DateRangeMark } from "@marthvon/gibbing-headless-ui/date_range_picker";
import DateRangePickerInput from "@marthvon/gibbing-headless-ui/date_range_picker_input";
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
import ImageCropper, { type CropArea } from "@marthvon/gibbing-headless-ui/image_cropper";
import { cropImage, cropPixels, cropPreview } from "@marthvon/gibbing-headless-ui/crop";
import LongList from "@marthvon/gibbing-headless-ui/long_list";
import Modal from "@marthvon/gibbing-headless-ui/modal";
import MultiSelect from "@marthvon/gibbing-headless-ui/multi_select";
import Panel from "@marthvon/gibbing-headless-ui/panel";
import OffsetPaginationA from "@marthvon/gibbing-headless-ui/extensions/offset_pagination.a";
import OffsetPaginationB from "@marthvon/gibbing-headless-ui/extensions/offset_pagination.b";
import CursorPagination from "@marthvon/gibbing-headless-ui/extensions/cursor_pagination";
import RevealAction from "@marthvon/gibbing-headless-ui/extensions/reveal_action";
import CalendarReminder from "@marthvon/gibbing-headless-ui/extensions/calendar_reminder";
import CalendarWheel from "@marthvon/gibbing-headless-ui/extensions/calendar_wheel";
import ClearAction from "@marthvon/gibbing-headless-ui/extensions/clear_action";
import ColorPicker from "@marthvon/gibbing-headless-ui/color_picker";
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
import SignaturePad, { type SignatureStroke } from "@marthvon/gibbing-headless-ui/signature_pad";
import { signaturePng, signatureSvg } from "@marthvon/gibbing-headless-ui/signature";
import Slider from "@marthvon/gibbing-headless-ui/slider";
import SmartGridView from "@marthvon/gibbing-headless-ui/smart_grid_view";
import SortHeading from "@marthvon/gibbing-headless-ui/extensions/sort_heading";
import Sortable, { type SortableMove } from "@marthvon/gibbing-headless-ui/sortable";
import { applyMove, reorder } from "@marthvon/gibbing-headless-ui/reorder";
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
import Tree from "@marthvon/gibbing-headless-ui/tree";
import { Z } from "@marthvon/gibbing-headless-ui/utils";
import UploadPanel from "@marthvon/gibbing-headless-ui/upload_panel";
import {
  ActivityPreset, CalendarLayout, CalendarNav, CalendarPreset, CalendarTransition, CardPreset, DisclosurePreset, DropdownBPreset, DropdownPreset, ImageCropperPreset, Interact, LoaderPreset, LongListPreset, ModalPreset, PanelLayout, PanelPreset,
  RadioFrame, RadioLayout, RadioPreset, SortablePreset, SpinnerPreset, TabPreset, ToastPreset, TooltipPreset
} from "@marthvon/gibbing-headless-ui/presets.client";
import { FILTER_SIZE, WIDE_SIZE } from "@marthvon/gibbing-headless-ui/filters";
import { headerSort, type Sort } from "@marthvon/gibbing-headless-ui/sorts";
import Charts from "./Charts";
import { Demo, Variant, Variants } from "./Demo";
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
const taskLabel = (item: Task) => (item.time ? `${item.time} ${item.label}` : item.label);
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
const SPRINT: DateRange = { from: around(-3), to: around(10) };
const sprintClass = (day: CalendarDay, part: string) =>
  part === "cell" && day.iso >= SPRINT.from && day.iso <= SPRINT.to && (day.iso === SPRINT.from || day.iso === SPRINT.to ? "bg-sky-200" : "bg-sky-50");
const roseRange = (_day: CalendarDay, mark: DateRangeMark) =>
  mark.inRange && [mark.preview ? "bg-rose-50" : "bg-rose-100", mark.start && "rounded-s-full", mark.end && "rounded-e-full"].filter(Boolean).join(" ");
const EMPTY_RANGE: DateRange = { from: "", to: "" };
const rangeText = (range: DateRange) => (range.from ? `${range.from} → ${range.to || "…"}` : "nothing picked");
const BOOKED = new Set([around(4), around(5), around(18)]);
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
const activityIcon = (kind: ActivityKind) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    {kind === "status" ? <path d="M3 8h10M9 4l4 4-4 4" />
      : kind === "label" ? <><path d="M2.5 2.5h5l6 6-5 5-6-6z" /><circle cx="5.5" cy="5.5" r=".75" /></>
      : kind === "commit" ? <><circle cx="8" cy="8" r="2.75" /><path d="M1.5 8h3.75M10.75 8h3.75" /></>
      : kind === "assign" ? <><circle cx="8" cy="5.5" r="2.75" /><path d="M2.5 14c.6-2.8 2.9-4.5 5.5-4.5s4.9 1.7 5.5 4.5" /></>
      : <path d="M3 8.5l3 3 7-7" />}
  </svg>
);
const DOTS: Record<string, string> = { apple: "bg-red-500", banana: "bg-yellow-400", cherry: "bg-rose-700" };
const SWATCHES = ["bg-indigo-200", "bg-rose-200", "bg-amber-200", "bg-emerald-200", "bg-sky-200", "bg-fuchsia-200"];
const HEIGHTS = ["h-16", "h-24", "h-32"];
const LONG_GUIDE = "We send a confirmation link to this address, and it expires after 24 hours. If it doesn't arrive, check your spam folder or ask for a new one from the sign-in page.\n\nPersonal addresses work too, but a work address lets your team find and invite you. You can change it later in your account settings, and we will confirm the new address the same way.";
const REPO = "https://github.com/marthvon/gibbing-headless-ui";
const COMPONENTS = [
  "ActivityTimeline", "Breadcrumbs", "Calendar", "CardA", "CardB", "Chart", "ChartBars", "ChartCells", "ChartDots", "ChartLine", "ChartNetwork", "ChartPie", "ChartTreemap", "ColorPicker", "Combobox", "DatePicker", "DatePickerInput", "DateRangePicker", "DateRangePickerInput", "Digitbox", "Disclosure", "DualSlider", "FieldGuide",
  "FileViewer", "FilterRow", "GridView", "ImageCarousel", "ImageCropper", "LongList", "Modal", "MultiSelect", "Pagination", "Panel", "PasswordField", "PhoneField", "QrCode", "RadioGroup", "Rating", "ResourceTable", "SearchField",
  "Select & Dropdown", "SignaturePad", "Slider", "SmartGridView", "SortHeading", "Sortable", "Spinner", "SplitTabs", "StepperA", "StepperB", "StepperZ", "TabA", "TabB", "TextEditor", "TextboxA", "TextboxB", "TextboxC", "TimePickerA", "TimePickerB",
  "Toast", "Toggle", "ToggleField", "Tooltip", "Tree", "UploadPanel"
];
const ASPECTS: [string, number | undefined][] = [["Free", undefined], ["1:1", 1], ["4:3", 4 / 3], ["16:9", 16 / 9]];
const SAMPLE_PHOTO = "/crop-sample.svg";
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

const SWATCH_COLOURS = ["#ef4444", "#f97316", "#f59e0b", "#10b981", "#06b6d4", "#3b82f6", "#8b5cf6", "#ec4899", "#71717a", "#00000080"];
type Command = ComboOption & { hint?: string };
const COMMANDS: Command[] = [
  { value: "new-file", label: "New file", hint: "⌘N" },
  { value: "open-recent", label: "Open recent", hint: "⌘O" },
  { value: "go-to-line", label: "Go to line", hint: "⌃G" },
  { value: "toggle-theme", label: "Toggle dark theme" },
  { value: "share", label: "Share project" },
  { value: "settings", label: "Open settings", hint: "⌘," }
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

function OrderSkeleton({ strip = false }: { strip?: boolean }) {
  return (
    <div className={strip ? "flex gap-2" : "flex flex-col gap-2"} role="status" aria-label="Loading orders">
      {[0, 1, 2].map((row) => <div key={row} className={strip ? "h-24 w-40 animate-pulse rounded-lg bg-zinc-100" : "h-12 animate-pulse rounded-lg bg-zinc-100"}></div>)}
    </div>
  );
}

function orderRow(entry: Order) {
  return <div className="flex h-12 items-center justify-between rounded-lg border border-zinc-200 px-3 text-sm"><span>{entry.title}</span><span className="text-zinc-500">${entry.total.toFixed(2)}</span></div>;
}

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
const CHEVRON = <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m8 5 5 5-5 5" /></svg>;

type Chore = { id: string; title: string; when: string };
type Track = { id: string; title: string; artist: string; length: string };
type Paint = { id: string; label: string; hue: number };
type Card = { id: string; title: string; tag: string };
type BoardName = "todo" | "doing" | "done";

const RECIPE = [
  { id: "preheat", title: "Preheat the oven to 200°C" },
  { id: "mix", title: "Mix the flour, sugar and butter" },
  { id: "eggs", title: "Beat in the eggs" },
  { id: "bake", title: "Bake for 25 minutes" },
  { id: "cool", title: "Cool on a rack" }
];
const CHORES: Chore[] = [
  { id: "chore-1", title: "Water the plants", when: "Daily" },
  { id: "chore-2", title: "Take out the recycling", when: "Tuesday" },
  { id: "chore-3", title: "Clean the fridge", when: "Saturday" },
  { id: "chore-4", title: "Vacuum the stairs", when: "Sunday" },
  { id: "chore-5", title: "Pay the rent", when: "1st of the month" }
];
const TRACKS: Track[] = [
  { id: "track-1", title: "Clair de lune", artist: "Debussy", length: "5:12" },
  { id: "track-2", title: "Gymnopédie No. 1", artist: "Satie", length: "3:05" },
  { id: "track-3", title: "Spiegel im Spiegel", artist: "Pärt", length: "9:46" },
  { id: "track-4", title: "Nocturne Op. 9 No. 2", artist: "Chopin", length: "4:33" },
  { id: "track-5", title: "The Swan", artist: "Saint-Saëns", length: "3:02" }
];
const PALETTE: Paint[] = ["Dune", "Moss", "Tide", "Dusk", "Clay", "Fern", "Rose", "Slate", "Amber", "Iris", "Sage", "Coral"].map((label, index) => ({ id: `paint-${index}`, label, hue: index * 30 }));
const BOARD_COLUMNS: { name: BoardName; label: string }[] = [{ name: "todo", label: "To do" }, { name: "doing", label: "Doing" }, { name: "done", label: "Done" }];
const BOARD: Record<BoardName, Card[]> = {
  todo: [
    { id: "card-1", title: "Write the release notes", tag: "Docs" },
    { id: "card-2", title: "Fix the date parser on Safari", tag: "Bug" },
    { id: "card-3", title: "Add a dark theme", tag: "Design" },
    { id: "card-4", title: "Profile the table render", tag: "Performance" },
    { id: "card-5", title: "Translate the settings page", tag: "i18n" },
    { id: "card-6", title: "Review the upload limits", tag: "Backend" },
    { id: "card-7", title: "Record the onboarding video", tag: "Docs" },
    { id: "card-8", title: "Audit colour contrast", tag: "Design" }
  ],
  doing: [
    { id: "card-9", title: "Migrate to the new router", tag: "Frontend" },
    { id: "card-10", title: "Rotate the API keys", tag: "Security" }
  ],
  done: []
};
const GRIP = <svg viewBox="0 0 20 20" fill="currentColor" className="size-4" aria-hidden="true"><circle cx="7" cy="5" r="1.5" /><circle cx="13" cy="5" r="1.5" /><circle cx="7" cy="10" r="1.5" /><circle cx="13" cy="10" r="1.5" /><circle cx="7" cy="15" r="1.5" /><circle cx="13" cy="15" r="1.5" /></svg>;
const CARD_CLASS = "flex flex-col gap-1 rounded-lg border border-zinc-200 bg-white p-2.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-zinc-400";

function attach(nodes: readonly FileNode[], id: string, children: FileNode[]): FileNode[] {
  return nodes.map((node) => (node.id === id ? { ...node, children } : node.children ? { ...node, children: attach(node.children, id, children) } : node));
}

let flakyCalls = 0;
const loadOrders = (loaded: readonly Order[]) => ({ skeleton: <OrderSkeleton />, items: fetchOrders(loaded.length, 25, 200) });
const loadFlaky = (loaded: readonly Order[]) => ({ skeleton: <OrderSkeleton />, items: fetchOrders(loaded.length, 25, 100, ++flakyCalls === 2) });
const loadStrip = (loaded: readonly Order[]) => (loaded.length >= 60 ? null : { skeleton: <OrderSkeleton strip />, items: fetchOrders(loaded.length, 12, 1000) });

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
  const [calendarPreset, setCalendarPreset] = useState(CalendarPreset.LEFT);
  const [plannerPreset, setPlannerPreset] = useState(CalendarPreset.LEFT);
  const [plannerNote, setPlannerNote] = useState("");
  const [calendarNote, setCalendarNote] = useState("click a day");
  const [calendarRange, setCalendarRange] = useState("");
  const [overrideNote, setOverrideNote] = useState("click a day");
  const [viewLayout, setViewLayout] = useState(CalendarLayout.AUTO);
  const [viewNav, setViewNav] = useState(CalendarNav.AFTER);
  const [viewTransition, setViewTransition] = useState(CalendarTransition.SLIDE);
  const [viewNote, setViewNote] = useState("click a day");
  const [viewRange, setViewRange] = useState("");
  const [birthday, setBirthday] = useState("");
  const [weekStartPick, setWeekStartPick] = useState<CalendarWeekday | undefined>(undefined);
  const [outsidePick, setOutsidePick] = useState(true);
  const [lookName, setLookName] = useState("PLAIN");
  const [timelineNote, setTimelineNote] = useState("click a reminder");
  const [hoverNote, setHoverNote] = useState("hover a day");
  const [stay, setStay] = useState(EMPTY_RANGE);
  const [roseStay, setRoseStay] = useState(EMPTY_RANGE);
  const [inputStay, setInputStay] = useState(EMPTY_RANGE);
  const [inputTrip, setInputTrip] = useState<DateRange>({ from: around(2), to: around(5) });
  const [sprint, setSprint] = useState(EMPTY_RANGE);
  const [compact, setCompact] = useState(EMPTY_RANGE);
  const [trip, setTrip] = useState<DateRange>({ from: around(7), to: around(12) });
  const [tripNote, setTripNote] = useState("");
  const [feed, setFeed] = useState<Activity[]>([]);
  const [feedPage, setFeedPage] = useState(0);
  const [feedLoading, setFeedLoading] = useState(false);
  const [feedCalls, setFeedCalls] = useState(0);
  const [feedError, setFeedError] = useState("");
  const [failNext, setFailNext] = useState(false);
  const [feedPreset, setFeedPreset] = useState<ActivityPreset>(ActivityPreset.TIMELINE);
  const feedTimer = useRef<ReturnType<typeof setTimeout>>();
  const look = WEEKDAY_LOOKS.find(([name]) => name === lookName)?.[1] ?? {};

  function loadFeed() {
    setFeedCalls((calls) => calls + 1);
    setFeedLoading(true);
    setFeedError("");
    const page = feedPage;
    const fail = failNext;
    feedTimer.current = setTimeout(() => {
      setFeedLoading(false);
      if (fail) {
        setFailNext(false);
        setFeedError("Could not load more activity.");
        return;
      }
      setFeed((list) => [...list, ...activityPage(page)]);
      setFeedPage(page + 1);
    }, 700);
  }

  function restartFeed() {
    clearTimeout(feedTimer.current);
    setFeed([]);
    setFeedPage(0);
    setFeedLoading(false);
    setFeedError("");
    setFeedCalls(0);
  }
  const plannerDays: CalendarDays<Task> = (day) => day.weekend
    ? { reminders: TASKS[day.iso]?.reminders, onClick: () => setPlannerNote(`${day.iso} is a weekend: closed, pick a weekday`) }
    : TASKS[day.iso];
  const pickPlanned = (iso: string) => {
    setDate(iso);
    setPlannerNote(`Picked ${iso}`);
  };
  const tripDays: CalendarDays = (day) => BOOKED.has(day.iso)
    ? { reminders: [{ label: "Booked", color: "var(--color-rose-500)" }], onClick: () => setTripNote(`${day.iso} is booked: start or end on another day`) }
    : undefined;
  const typedTrip = (range: DateRange) => {
    setTrip(range);
    setTripNote(!range.from ? "" : range.to ? `${range.from} to ${range.to}` : `From ${range.from}: pick the last day, or press Escape to cancel`);
  };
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
  const [cities, setCities] = useState<readonly ComboOption[]>(() => CITIES.filter((city) => city.value === "lisbon" || city.value === "tokyo"));
  const [crew, setCrew] = useState<readonly ComboOption[]>([]);
  const [tags, setTags] = useState<readonly ComboOption[]>([{ value: "svelte", label: "svelte" }]);
  const [reviewers, setReviewers] = useState<readonly ComboOption[]>([]);
  const [filesOpen, setFilesOpen] = useState<readonly string[]>(["src"]);
  const [fileSelected, setFileSelected] = useState("src/main.ts");
  const [settingsOpen, setSettingsOpen] = useState<readonly string[]>(["account"]);
  const [iconsOpen, setIconsOpen] = useState<readonly string[]>(["src", "src/components"]);
  const [remote, setRemote] = useState<FileNode[]>([{ id: "eu", label: "Region EU", children: [] }, { id: "us", label: "Region US", children: [] }]);
  const [remoteOpen, setRemoteOpen] = useState<readonly string[]>([]);
  const [remoteLoading, setRemoteLoading] = useState<readonly string[]>([]);
  const [chores, setChores] = useState(CHORES);
  const [recipe, setRecipe] = useState(RECIPE);
  const [tracks, setTracks] = useState(TRACKS);
  const [palette, setPalette] = useState(PALETTE);
  const [board, setBoard] = useState(BOARD);
  const [lastMove, setLastMove] = useState("");

  function moveCard(move: SortableMove<Card>) {
    const named = (name: string) => BOARD_COLUMNS.find((column) => column.name === name)?.label ?? name;
    setBoard((lists) => applyMove(lists, move));
    setLastMove(`${move.item.title}: ${named(move.from.list)} #${move.from.index + 1} → ${named(move.to.list)} #${move.to.index + 1}`);
  }

  function expandRemote(next: string[], node: FileNode, open: boolean) {
    setRemoteOpen(next);
    if (!open || node.children?.length) return;
    setRemoteLoading((loading) => [...loading, node.id]);
    setTimeout(() => {
      setRemote((nodes) => attach(nodes, node.id, [{ id: `${node.id}/cluster-a`, label: "cluster-a" }, { id: `${node.id}/cluster-b`, label: "cluster-b", children: [] }]));
      setRemoteLoading((loading) => loading.filter((id) => id !== node.id));
    }, 800);
  }
  const [picked, setPicked] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [pickB, setPickB] = useState("");
  const [pickC, setPickC] = useState("");
  const [modalAt, setModalAt] = useState<ModalPreset>(ModalPreset.TOP_RIGHT);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalRole, setModalRole] = useState("Engineer");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [accent, setAccent] = useState("#3b82f6");
  const [labelColour, setLabelColour] = useState("#10b981cc");
  const [themeColour, setThemeColour] = useState("#f59e0b");
  const [brand, setBrand] = useState("#8b5cf6");
  const [submittedBrand, setSubmittedBrand] = useState("");
  const [signature, setSignature] = useState<SignatureStroke[]>([]);
  const [pngUrl, setPngUrl] = useState("");
  const [pngSize, setPngSize] = useState("");

  async function exportPng() {
    const blob = await signaturePng(signature, { width: 600, height: 200, background: "#fff" });
    if (pngUrl) URL.revokeObjectURL(pngUrl);
    setPngUrl(URL.createObjectURL(blob));
    setPngSize(`PNG ${(blob.size / 1024).toFixed(1)} kB`);
  }
  const [photo, setPhoto] = useState({ src: SAMPLE_PHOTO, width: 1200, height: 800 });
  const [photoCrop, setPhotoCrop] = useState<CropArea>();
  const [photoAspect, setPhotoAspect] = useState<number>();
  const [avatarCrop, setAvatarCrop] = useState<CropArea>();
  const [croppedUrl, setCroppedUrl] = useState("");
  const [croppedSize, setCroppedSize] = useState("");
  const photoPixels = photoCrop && cropPixels(photoCrop, photo.width, photo.height);

  async function choosePhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    if (!file) return;
    const image = new Image();
    image.src = URL.createObjectURL(file);
    await image.decode();
    if (photo.src.startsWith("blob:")) URL.revokeObjectURL(photo.src);
    setPhoto({ src: image.src, width: image.naturalWidth, height: image.naturalHeight });
    setPhotoCrop(undefined);
  }

  async function cutPhoto() {
    if (!photoCrop) return;
    const blob = await cropImage(photo.src, photoCrop, { type: "image/jpeg", quality: 0.9 });
    if (croppedUrl) URL.revokeObjectURL(croppedUrl);
    setCroppedUrl(URL.createObjectURL(blob));
    setCroppedSize(`JPEG ${(blob.size / 1024).toFixed(1)} kB`);
  }
  const [ranCommand, setRanCommand] = useState("");

  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return;
      event.preventDefault();
      setPaletteOpen((shown) => !shown);
    };
    addEventListener("keydown", shortcut);
    return () => removeEventListener("keydown", shortcut);
  }, []);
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

      <Demo name="ActivityTimeline">
        <Variant caption={`Lazy feed: onMore asks for the next page whenever the end comes within 200px of view, here a fake 700 ms request for 8 events, 5 pages in all · ActivitySkeleton fills the wait · footer shows a Retry when a page fails · end once hasNext is false · ${feed.length} events, onMore called ${feedCalls}×`}>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <div className="flex gap-1.5" role="group" aria-label="Activity preset">
              {ACTIVITY_PRESETS.map(([value, name]) => (
                <button key={name} type="button" aria-pressed={feedPreset === value} onClick={() => setFeedPreset(value)}
                  className="rounded-md border border-zinc-300 px-2.5 py-1 text-xs aria-pressed:border-zinc-900 aria-pressed:bg-zinc-900 aria-pressed:text-white">{name}</button>
              ))}
            </div>
            <button type="button" aria-pressed={failNext} onClick={() => setFailNext((on) => !on)}
              className="rounded-md border border-zinc-300 px-2.5 py-1 text-xs aria-pressed:border-red-700 aria-pressed:bg-red-700 aria-pressed:text-white">Fail the next page</button>
            <button type="button" onClick={restartFeed} className="rounded-md border border-zinc-300 px-2.5 py-1 text-xs hover:bg-zinc-100">Start over</button>
          </div>
          <div className="h-96 overflow-y-auto rounded-xl border border-zinc-200 px-4">
            <ActivityTimeline items={feed} preset={feedPreset} loading={feedLoading} hasNext={feedPage < FEED_PAGES} onMore={loadFeed} end="You're all caught up"
              className="text-sm [--activity-marker-size:1.75rem]"
              marker={(item) => item.kind === "comment"
                ? <ActivityAvatar name={item.actor} src={AVATARS[item.actor]} />
                : <ActivityMarker color={item.color}>{activityIcon(item.kind)}</ActivityMarker>}
              entry={(item) => (
                <ActivityEntry at={item.at} body={item.text ? <p className="m-0">{item.text}</p> : undefined} bodyClass="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-zinc-700">
                  <b className="font-semibold">{item.actor}</b> {item.verb} <a href="#ActivityTimeline" className="font-medium text-indigo-700 hover:underline">{item.target}</a>{item.after ? ` ${item.after}` : null}
                </ActivityEntry>
              )}
              placeholder={<ActivitySkeleton />}
              footer={({ loading, more }) => feedError && !loading ? (
                <div role="alert" className="mb-3 flex items-center justify-between gap-3 rounded-lg bg-red-50 px-3 py-2 text-red-800">
                  {feedError}
                  <button type="button" className="rounded-md border border-red-300 bg-white px-2.5 py-1 text-xs hover:bg-red-100" onClick={more}>Retry</button>
                </div>
              ) : null} />
          </div>
        </Variant>
        <div className="mt-6">
          <Variants>
            <Variant caption="Defaults: items with label, color and at give dots, day headings and relative times that keep themselves current">
              <ActivityTimeline items={RECENT} className="text-sm" />
            </Variant>
            <Variant caption="LIST preset with group false: notifications whose ActivityAvatar shows an image, or initials when there is none or it fails to load · itemClass tints unread rows">
              <ActivityTimeline items={NOTICES} preset={ActivityPreset.LIST} group={false} label="Notifications" itemClass={(item) => item.unread && "bg-sky-50"}
                className="text-sm [--activity-marker-size:2rem]"
                marker={(item) => <ActivityAvatar name={item.actor} src={item.avatar} />}
                entry={(item) => <ActivityEntry at={item.at}><b className="font-semibold">{item.actor}</b> {item.text}</ActivityEntry>} />
            </Variant>
          </Variants>
        </div>
      </Demo>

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

      <Demo name="Calendar">
        <div className="flex flex-col gap-6">
          <Variant caption={`Full width: reminders are pills that end in an ellipsis · onView: ${calendarRange} · onDay: ${calendarNote}`}>
            <div className="flex gap-1.5" role="group" aria-label="Number alignment">
              {CALENDAR_PRESETS.map(([preset, name]) => (
                <button key={name} type="button" aria-pressed={calendarPreset === preset} onClick={() => setCalendarPreset(preset)}
                  className="rounded-md border border-zinc-300 px-2.5 py-1 text-xs aria-pressed:border-zinc-900 aria-pressed:bg-zinc-900 aria-pressed:text-white">{name}</button>
              ))}
            </div>
            <Calendar label="Agenda" days={AGENDA} preset={calendarPreset} onDay={(day) => setCalendarNote(describeDay(day))} onView={(view) => setCalendarRange(`${view.from} to ${view.to}`)} />
          </Variant>
          <Variant caption="Drag the corner to resize: pills from 44rem, dots that open in place from 30rem, compact with tooltips below">
            <div className="max-w-full min-w-48 resize-x overflow-auto rounded-xl border border-dashed border-zinc-300 p-3" style={{ width: "38rem" }}>
              <Calendar label="Resizable agenda" days={AGENDA} />
            </div>
          </Variant>
        </div>
        <div className="mt-6">
          <Variants>
            <Variant caption="Compact: dots, hover one for its tooltip; monthTextClass colours the month"><Calendar label="Compact agenda" days={AGENDA} monthTextClass="text-red-500" /></Variant>
            <Variant caption="reminderMini: a bar instead of a dot when compact">
              <Calendar label="Agenda with bars" days={AGENDA} reminderMini={(item) => (
                <span className="mx-px inline-block h-1 w-3 rounded-full align-top" style={{ backgroundColor: item.color ?? "var(--color-violet-500)" }}><span className="sr-only">{item.label}</span></span>
              )} />
            </Variant>
            <Variant caption={`Days as a function; release day has its own onClick · ${overrideNote}`}>
              <Calendar label="Release calendar" onDay={(day) => setOverrideNote(describeDay(day))}
                days={(day) => day.iso === dayOf(0, 12) ? { reminders: AGENDA[day.iso].reminders, onClick: () => setOverrideNote("Release day: its own handler ran instead of onDay") } : AGENDA[day.iso]} />
            </Variant>
          </Variants>
        </div>
        <Variant className="mt-6" caption={`Views: one Calendar that picks month, week or day by its width (AUTO: month from 44rem, week from 30rem, day below) or stays on one. It keeps its date and scroll between views, slides or fades between periods and only renders the period either side · month and year open CalendarWheel · opt-in Today, todayTextClass · drag the corner to resize · onView: ${viewRange} · onDay: ${viewNote}`}>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            <div className="flex gap-1.5" role="group" aria-label="Layout">
              {CALENDAR_LAYOUTS.map(([value, name]) => (
                <button key={name} type="button" aria-pressed={viewLayout === value} onClick={() => setViewLayout(value)}
                  className="rounded-md border border-zinc-300 px-2.5 py-1 text-xs aria-pressed:border-zinc-900 aria-pressed:bg-zinc-900 aria-pressed:text-white">{name}</button>
              ))}
            </div>
            <div className="flex gap-1.5" role="group" aria-label="Heading">
              {CALENDAR_NAVS.map(([value, name]) => (
                <button key={name} type="button" aria-pressed={viewNav === value} onClick={() => setViewNav(value)}
                  className="rounded-md border border-zinc-300 px-2.5 py-1 text-xs aria-pressed:border-zinc-900 aria-pressed:bg-zinc-900 aria-pressed:text-white">{name}</button>
              ))}
            </div>
            <div className="flex gap-1.5" role="group" aria-label="Transition">
              {CALENDAR_TRANSITIONS.map(([value, name]) => (
                <button key={name} type="button" aria-pressed={viewTransition === value} onClick={() => setViewTransition(value)}
                  className="rounded-md border border-zinc-300 px-2.5 py-1 text-xs aria-pressed:border-zinc-900 aria-pressed:bg-zinc-900 aria-pressed:text-white">{name}</button>
              ))}
            </div>
          </div>
          <div className="max-w-full min-w-48 resize-x overflow-auto rounded-xl border border-dashed border-zinc-300 p-3" style={{ width: "56rem" }}>
            <Calendar label="Schedule" days={SCHEDULE} layout={viewLayout} nav={viewNav} transition={viewTransition} today="Today" todayTextClass="bg-red-500 text-white"
              onDay={(day) => setViewNote(describeDay(day))} onView={(range) => setViewRange(`${range.from} to ${range.to}`)}
              monthPicker={(picker) => <CalendarWheel {...picker} />}
              yearPicker={(picker) => <CalendarWheel {...picker} from={NOW.getFullYear() - 10} to={NOW.getFullYear() + 10} />} />
          </div>
        </Variant>
        <Variant className="mt-6" caption="layout WEEK, heading AROUND, fading: dayHeading draws the column headings, reminder adds the start time, hourLabel counts 24 hours, startHour scrolls to 07:00">
          <Calendar label="Week planner" layout={CalendarLayout.WEEK} nav={CalendarNav.AROUND} transition={CalendarTransition.FADE} today="This week" days={SCHEDULE} hourLabel={clock24} startHour={7}
            dayHeading={(date) => (
              <span className="flex flex-col items-center leading-tight">
                <span className={date.today ? "text-lg font-bold text-red-500" : "text-lg"}>{date.day}</span>
                <span className="text-[0.625rem] uppercase opacity-60">{SHORT_DAY.format(date.date)}</span>
              </span>
            )}
            reminder={(item) => <CalendarReminder label={item.start ? `${item.start} ${item.label}` : item.label} color={item.color} />} />
        </Variant>
        <div className="mt-6">
          <Variants>
            <Variant caption="layout DAY, heading BEFORE: allDay text, the hours from noon">
              <Calendar label="Day planner" layout={CalendarLayout.DAY} nav={CalendarNav.BEFORE} today="Today" allDay="All day" startHour={12} days={SCHEDULE} />
            </Variant>
            <Variant caption="Compact month, heading BEFORE: month and year wheels">
              <Calendar label="Compact wheels" nav={CalendarNav.BEFORE} days={AGENDA} monthPicker={(picker) => <CalendarWheel {...picker} />} yearPicker={(picker) => <CalendarWheel {...picker} />} />
            </Variant>
          </Variants>
        </div>
        <Variant className="mt-6" caption="Weekdays: weekStart picks the first column (the locale's by default), outsideDays hides the other months' days, and nothing is grey unless you ask: dayClass styles each day's cell and its week and day columns, dayTextClass its number, weekdayTextClass the weekday names · drag the corner narrower for the week and day views">
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            <div className="flex gap-1.5" role="group" aria-label="Week starts">
              {WEEK_STARTS.map(([value, name]) => (
                <button key={name} type="button" aria-pressed={weekStartPick === value} onClick={() => setWeekStartPick(value)}
                  className="rounded-md border border-zinc-300 px-2.5 py-1 text-xs aria-pressed:border-zinc-900 aria-pressed:bg-zinc-900 aria-pressed:text-white">{name}</button>
              ))}
            </div>
            <div className="flex gap-1.5" role="group" aria-label="Outside days">
              {OUTSIDE_DAYS.map(([value, name]) => (
                <button key={name} type="button" aria-pressed={outsidePick === value} onClick={() => setOutsidePick(value)}
                  className="rounded-md border border-zinc-300 px-2.5 py-1 text-xs aria-pressed:border-zinc-900 aria-pressed:bg-zinc-900 aria-pressed:text-white">{name}</button>
              ))}
            </div>
            <div className="flex gap-1.5" role="group" aria-label="Weekday style">
              {WEEKDAY_LOOKS.map(([name]) => (
                <button key={name} type="button" aria-pressed={lookName === name} onClick={() => setLookName(name)}
                  className="rounded-md border border-zinc-300 px-2.5 py-1 text-xs aria-pressed:border-zinc-900 aria-pressed:bg-zinc-900 aria-pressed:text-white">{name}</button>
              ))}
            </div>
          </div>
          <div className="max-w-full min-w-48 resize-x overflow-auto rounded-xl border border-dashed border-zinc-300 p-3" style={{ width: "48rem" }}>
            <Calendar label="Weekdays" days={AGENDA} layout={CalendarLayout.AUTO} weekStart={weekStartPick} outsideDays={outsidePick}
              dayClass={look.dayClass} dayTextClass={look.dayTextClass} weekdayTextClass={look.weekdayTextClass} />
          </div>
        </Variant>
        <Variant className="mt-6" caption={`Timeline: onReminder turns week and day reminders into buttons (click one, or Tab to it and press Enter) · hover or focus a reminder to grow it to fit its text · dayClass tints the weekend columns, weekStart Monday · ${timelineNote}`}>
          <Calendar label="Timeline" layout={CalendarLayout.WEEK} weekStart={1} today="Today" days={TIMELINE}
            dayClass={(day, part) => day.weekend && part !== "heading" && "bg-zinc-50"}
            onReminder={(item, day) => setTimelineNote(`${item.label}, ${day.iso}${item.start ? ` at ${item.start}` : ""}`)} />
        </Variant>
        <Variant className="mt-6" caption={`Sprint: a dayClass callback tints a range of days with Tailwind classes · onHover reports the day under the pointer or focus: ${hoverNote}`}>
          <Calendar label="Sprint" dayClass={sprintClass} days={AGENDA} today="Today" onHover={(day) => setHoverNote(day ? describeDay(day) : "hover a day")} />
        </Variant>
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

      <Charts />

      <Demo name="ColorPicker">
        <Variants>
          <Variant caption="Pad and hue; the value is a hex string">
            <ColorPicker label="Accent" value={accent} onChange={setAccent} />
            <span className="flex items-center gap-2 text-sm"><span className="size-4 rounded-full ring-1 ring-black/10" style={{ background: accent }}></span><code>{accent}</code></span>
          </Variant>
          <Variant caption="alpha, swatches and a TextboxB for the hex">
            <ColorPicker label="Label colour" value={labelColour} onChange={setLabelColour} alpha swatches={SWATCH_COLOURS} field={(input) => <TextboxB {...input} />} />
          </Variant>
          <Variant caption="In a DropdownB, opened from a button">
            <DropdownB label="Theme colour" triggerClass="field-box inline-flex items-center gap-2" menuClass="p-3"
              menu={() => <ColorPicker label="Theme colour" value={themeColour} onChange={setThemeColour} field={(input) => <TextboxC {...input} />} />}>
              {() => <><span className="size-4 rounded-full ring-1 ring-black/10" style={{ background: themeColour }}></span><code>{themeColour}</code></>}
            </DropdownB>
          </Variant>
          <Variant caption="name adds a hidden input for forms">
            <form className="flex flex-col gap-3" onSubmit={(event) => { event.preventDefault(); setSubmittedBrand(String(new FormData(event.currentTarget).get("brand"))); }}>
              <ColorPicker label="Brand colour" value={brand} onChange={setBrand} name="brand" />
              <div className="flex items-center gap-3">
                <button type="submit" className="field-box w-auto flex-none">Save</button>
                <span className="text-xs text-zinc-500">{submittedBrand ? `Submitted brand=${submittedBrand}` : "Not submitted yet"}</span>
              </div>
            </form>
          </Variant>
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
          <Variant caption={`Month and year wheels (CalendarWheel), heading AROUND, fading${birthday ? ` · ${birthday}` : ""}`}>
            <DatePicker label="Birthday" formId="demo-picker-birthday" value={birthday} onChange={setBirthday} nav={CalendarNav.AROUND} transition={CalendarTransition.FADE}
              monthPicker={(picker) => <CalendarWheel {...picker} />}
              yearPicker={(picker) => <CalendarWheel {...picker} from={NOW.getFullYear() - 100} to={NOW.getFullYear()} />} />
          </Variant>
          <Variant caption="weekStart Monday, outsideDays off; dayTextClass and weekdayTextClass colour the weekend">
            <DatePicker label="Monday first" formId="demo-picker-monday" value={date} onChange={setDate} weekStart={1} outsideDays={false}
              dayTextClass={(day) => day.weekend && "text-rose-500"} weekdayTextClass={(weekday) => weekday.weekend && "text-rose-500"} />
          </Variant>
        </Variants>
        <Variant className="mt-6" caption="With reminders: typed tasks drawn through CalendarReminder, a different reminder when compact, weekends refused by their own onClick, monthTextClass, your own ‹ › and Today, and a footer · drag the corner to resize">
          <div className="flex gap-1.5" role="group" aria-label="Trip planner number alignment">
            {CALENDAR_PRESETS.map(([preset, name]) => (
              <button key={name} type="button" aria-pressed={plannerPreset === preset} onClick={() => setPlannerPreset(preset)}
                className="rounded-md border border-zinc-300 px-2.5 py-1 text-xs aria-pressed:border-zinc-900 aria-pressed:bg-zinc-900 aria-pressed:text-white">{name}</button>
            ))}
          </div>
          <div className="max-w-full min-w-48 resize-x overflow-auto rounded-xl border border-dashed border-zinc-300 p-3" style={{ width: "48rem" }}>
            <DatePicker label="Trip planner" formId="demo-picker-planner" value={date} onChange={pickPlanned} preset={plannerPreset}
              monthTextClass="text-rose-500" today="Now" days={plannerDays}
              prev={<svg viewBox="0 0 20 20" className="size-4" aria-hidden="true"><path d="M12.5 4.5 7 10l5.5 5.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
              next={<svg viewBox="0 0 20 20" className="size-4" aria-hidden="true"><path d="M7.5 4.5 13 10l-5.5 5.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
              reminder={(item) => <CalendarReminder label={taskLabel(item)} color={item.done ? "var(--color-zinc-400)" : item.color} className={item.done ? "line-through" : undefined} />}
              reminderMini={(item) => <CalendarReminder label={item.done ? `Done: ${item.label}` : item.label} color={item.done ? "var(--color-zinc-400)" : item.color} />}>
              <p className="pt-2 text-xs text-zinc-500">{plannerNote || "Weekends are closed: clicking one runs its own onClick instead of picking it."}</p>
            </DatePicker>
          </div>
        </Variant>
      </Demo>

      <Demo name="DatePickerInput">
        <Variants>
          <Variant caption="field = TextboxA, opens below"><DatePickerInput label="Start date" formId="demo-picker-input" value={date} onChange={setDate} field={(input) => <TextboxA {...input} />} /></Variant>
          <Variant caption="field = TextboxB"><DatePickerInput label="Due date" formId="demo-picker-input-b" value={date} onChange={setDate} field={(input) => <TextboxB {...input} />} /></Variant>
          <Variant caption="field = TextboxC, format MM/DD/YYYY, opens above"><DatePickerInput label="End date" formId="demo-picker-input-c" format="MM/DD/YYYY" preset={DropdownBPreset.TOP} value={date} onChange={setDate} field={(input) => <TextboxC {...input} placeholder="MM/DD/YYYY" />} /></Variant>
          <Variant caption={`With reminders: dots with tooltips, weekends refused, monthTextClass${plannerNote ? ` · ${plannerNote}` : ""}`}>
            <DatePickerInput label="Travel date" formId="demo-picker-input-planner" value={date} onChange={pickPlanned} days={plannerDays} monthTextClass="text-rose-500"
              reminderMini={(item) => <CalendarReminder label={taskLabel(item)} color={item.done ? "var(--color-zinc-400)" : item.color} />}
              field={(input) => <TextboxB {...input} />} />
          </Variant>
        </Variants>
      </Demo>

      <Demo name="DateRangePicker">
        <Variants>
          <Variant caption={`Defaults; the first click starts the range, the pointer or focus previews it, the second click ends it · ${rangeText(sprint)}`}>
            <DateRangePicker label="Sprint" value={sprint} onChange={setSprint} />
          </Variant>
          <Variant caption={`weekStart Monday, outsideDays off, uncontrolled · ${rangeText(compact)}`}>
            <DateRangePicker label="Leave" weekStart={1} outsideDays={false} onChange={setCompact} />
          </Variant>
        </Variants>
        <Variant className="mt-6" caption={`Wide: past 30rem the band fills whole cells · ${rangeText(stay)}`}>
          <div className="max-w-[38rem]"><DateRangePicker label="Stay" value={stay} onChange={setStay} /></div>
        </Variant>
        <Variant className="mt-6" caption={`Your own look: rangeClass returns Tailwind classes for each day from its mark (inRange, start, end, preview), and --calendar-selected colours both ends · ${rangeText(roseStay)}`}>
          <div className="max-w-[38rem]">
            <DateRangePicker label="Rose stay" value={roseStay} onChange={setRoseStay} rangeClass={roseRange} className="[--calendar-selected:var(--color-rose-500)]" />
          </div>
        </Variant>
        <Variant className="mt-6" caption="Showcase: CalendarWheel pickers, heading AROUND, Today, booked days refused by their own onClick, onInput while picking, Escape cancels, a footer with presets · drag the corner wider for the full-cell band">
          <div className="max-w-full min-w-48 resize-x overflow-auto rounded-xl border border-dashed border-zinc-300 p-3" style={{ width: "24rem" }}>
            <DateRangePicker label="Trip" value={trip} nav={CalendarNav.AROUND} today="Today" days={tripDays} onInput={typedTrip}
              monthPicker={(picker) => <CalendarWheel {...picker} />} yearPicker={(picker) => <CalendarWheel {...picker} />}>
              <p className="mr-auto text-xs text-zinc-500">{tripNote || rangeText(trip)}</p>
              <button type="button" className="rounded-md border border-zinc-300 px-2.5 py-1 text-xs" onClick={() => typedTrip({ from: around(0), to: around(6) })}>Next 7 days</button>
              <button type="button" className="rounded-md border border-zinc-300 px-2.5 py-1 text-xs" onClick={() => typedTrip(EMPTY_RANGE)}>Clear</button>
            </DateRangePicker>
          </div>
        </Variant>
      </Demo>

      <Demo name="DateRangePickerInput">
        <Variants>
          <Variant caption={`field = TextboxB, opens below · ${rangeText(inputStay)}`}>
            <DateRangePickerInput label="Stay" formId="demo-range-input" value={inputStay} onChange={setInputStay} field={(input) => <TextboxB {...input} />} />
          </Variant>
          <Variant caption={`field = TextboxC, format DD.MM.YYYY, separator " to ", opens above, your own rangeClass · ${rangeText(inputTrip)}`}>
            <DateRangePickerInput label="Trip" formId="demo-range-input-c" format="DD.MM.YYYY" separator=" to " preset={DropdownBPreset.TOP}
              rangeClass={roseRange} value={inputTrip} onChange={setInputTrip} field={(input) => <TextboxC {...input} placeholder="DD.MM.YYYY to DD.MM.YYYY" />} />
          </Variant>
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

      <Demo name="ImageCropper">
        <Variants>
          <Variant caption="Free or locked to an aspect, which refits the box; Tab to the box or a corner and use the arrow keys" className="sm:col-span-2">
            <div className="flex flex-wrap items-center gap-2">
              {ASPECTS.map(([name, ratio]) => (
                <button key={name} type="button" className="field-box w-auto flex-none aria-pressed:bg-zinc-900 aria-pressed:text-white" aria-pressed={photoAspect === ratio}
                  onClick={() => setPhotoAspect(ratio)}>{name}</button>
              ))}
              <label className="field-box inline-flex w-auto flex-none cursor-pointer items-center focus-within:ring-2 focus-within:ring-zinc-400">Choose a photo
                <input className="sr-only" type="file" accept="image/*" onChange={choosePhoto} /></label>
            </div>
            <ImageCropper src={photo.src} alt="A balloon over a lake at dusk" crop={photoCrop} onChange={setPhotoCrop} aspect={photoAspect} />
            <p className="text-xs text-zinc-500" data-crop-pixels="">{photoPixels ? `${photoPixels.width} × ${photoPixels.height} px from ${photoPixels.x}, ${photoPixels.y}` : "Loading the photo"}</p>
          </Variant>
          <Variant caption="cropImage cuts the photo to a Blob, here a JPEG">
            <div className="flex items-center gap-2">
              <button type="button" className="field-box w-auto flex-none" disabled={!photoCrop} onClick={cutPhoto}>Crop the photo</button>
              <span className="text-xs text-zinc-500">{croppedSize || "Nothing cropped yet"}</span>
            </div>
            {croppedUrl ? <img className="max-h-48 max-w-full self-start rounded-md border border-zinc-200" src={croppedUrl} alt="The cropped result" /> : null}
          </Variant>
          <Variant caption="ROUND with aspect 1 for an avatar; cropPreview shows the result live">
            <div className="flex flex-wrap items-center gap-4">
              <ImageCropper className="w-64" src={SAMPLE_PHOTO} alt="A balloon over a lake at dusk" crop={avatarCrop} onChange={setAvatarCrop} aspect={1} preset={ImageCropperPreset.ROUND} />
              <div className="flex flex-col items-center gap-2 text-xs text-zinc-500">
                <span className="size-20 rounded-full bg-zinc-200 bg-no-repeat" role="img" aria-label="Avatar preview"
                  style={{ backgroundImage: `url(${SAMPLE_PHOTO})`, ...(avatarCrop && cropPreview(avatarCrop)) }}></span>
                Preview
              </div>
            </div>
          </Variant>
        </Variants>
      </Demo>

      <Demo name="LongList">
        <Variants>
          <Variant caption="10,000 items, all in the page; content-visibility skips drawing the ones off screen">
            <LongList label="All orders" items={ORDERS} itemKey={(entry) => entry.id} className="h-72 overflow-y-auto rounded-xl border border-zinc-200 p-2 [--lazy-paint-height:3rem]" item={orderRow} />
          </Variant>
          <Variant caption="load: the skeleton shows now, the items replace it; 25 per chunk, ends at 200">
            <LongList label="Recent orders" load={loadOrders} itemKey={(entry) => entry.id} className="h-72 overflow-y-auto rounded-xl border border-zinc-200 p-2 [--lazy-paint-height:3rem]"
              item={orderRow} end="No more orders" />
          </Variant>
          <Variant caption="The second chunk fails once; failure renders your Retry">
            <LongList label="Flaky orders" load={loadFlaky} itemKey={(entry) => entry.id} className="h-72 overflow-y-auto rounded-xl border border-zinc-200 p-2 [--lazy-paint-height:3rem]"
              item={orderRow} end="That was all of them"
              failure={(error, retry) => (
                <p className="flex items-center gap-2 px-1 py-2 text-sm text-red-700" role="alert">{error instanceof Error ? error.message : "Failed."}
                  <button type="button" className="ml-auto underline" onClick={retry}>Retry</button></p>
              )} />
          </Variant>
        </Variants>
        <Variant caption="HORIZONTAL: load returns null after 60 items to stop" className="mt-6">
          <LongList label="Order strip" preset={LongListPreset.HORIZONTAL} load={loadStrip} itemKey={(entry) => entry.id}
            className="overflow-x-auto rounded-xl border border-zinc-200 p-2 [--lazy-paint-height:6rem] [--lazy-paint-width:10rem]" end="End of the strip"
            item={(entry) => <div className="flex h-24 w-40 flex-col justify-between rounded-lg border border-zinc-200 p-3 text-sm"><span>{entry.title}</span><span className="text-zinc-500">${entry.total.toFixed(2)}</span></div>} />
        </Variant>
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
          <Variant caption="Recipe: a command palette from Modal and Combobox; ⌘K or Ctrl+K opens it from anywhere">
            <div className="flex items-center gap-3">
              <button type="button" className="field-box inline-flex w-auto flex-none items-center gap-2" onClick={() => setPaletteOpen(true)}>Commands <kbd className="text-xs text-zinc-500">⌘K</kbd></button>
              <span className="text-xs text-zinc-500">{ranCommand ? `Ran: ${ranCommand}` : "Nothing run yet"}</span>
            </div>
            <Modal id="demo-command-palette" label="Command palette" open={paletteOpen} onToggle={setPaletteOpen} mount="shown" preset={ModalPreset.TOP_MIDDLE} modalClass="w-[28rem] max-w-full" close={() => null}>
              <Combobox label="Type a command" options={COMMANDS} onChange={(_value, command) => { setPaletteOpen(false); setRanCommand(command.label); }}
                field={(input) => <TextboxB {...input} autoFocus />}
                option={(command) => <span className="flex w-full items-center justify-between gap-4"><span>{command.label}</span><kbd className="text-xs text-zinc-500">{command.hint ?? ""}</kbd></span>} />
            </Modal>
          </Variant>
        </Variants>
      </Demo>

      <Demo name="MultiSelect">
        <Variants>
          <Variant caption={`Fixed options, field = TextboxB, name = cities · ${cities.length} picked`}>
            <MultiSelect label="Cities" formId="demo-multi-cities" options={CITIES} value={cities} onChange={setCities} name="cities" field={(input) => <TextboxB {...input} />} />
          </Variant>
          <Variant caption={`Async lookup, field = TextboxA${crew.length ? ` · ${crew.map((mate) => mate.label).join(", ")}` : ""}`}>
            <MultiSelect label="Crew" formId="demo-multi-crew" options={findPeople(false)} value={crew} onChange={setCrew} field={(input) => <TextboxA {...input} />} />
          </Variant>
          <Variant caption="Tags: the typed text is offered as an option, field = TextboxC">
            <MultiSelect label="Tags" formId="demo-multi-tags" options={suggestTags} delay={0} value={tags} onChange={setTags} field={(input) => <TextboxC {...input} placeholder="Type a tag" />} />
          </Variant>
          <Variant caption="Your own chip, and a ClearAction on the field">
            <MultiSelect label="Reviewers" formId="demo-multi-reviewers" options={TEAM} value={reviewers} onChange={setReviewers}
              field={(input) => <TextboxB {...input} action={(control) => <ClearAction {...control} />} />}
              chip={(mate, remove) => (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 py-0.5 pr-1 pl-0.5 text-sm text-indigo-900">
                  <span className="grid size-5 place-items-center rounded-full bg-indigo-600 text-[0.625rem] font-semibold text-white">{initials(mate.label)}</span>{mate.label}
                  <button type="button" className="grid size-5 place-items-center rounded-full text-indigo-400 hover:bg-indigo-100 hover:text-indigo-900" aria-label={`Remove ${mate.label}`} onClick={remove}>✕</button>
                </span>
              )} />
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
          <Variant caption="layout = SPLIT, LEFT: the content shrinks beside the pane">
            <div className="relative h-56 overflow-hidden rounded-xl border border-zinc-200">
              <Panel preset={PanelPreset.LEFT} layout={PanelLayout.SPLIT} default_ratio="40%" modalClass="bg-white" modal={<p className="p-4">Drag the divider.</p>}>
                <div className="h-full w-full bg-zinc-100 p-4">Main content</div>
              </Panel>
            </div>
          </Variant>
        </Variants>
        <Variant caption="Showcase: layout = AUTO, RIGHT · a split at 48rem and wider, a sheet over the content when narrower · drag the corner to resize" className="mt-6">
          <div className="relative h-64 max-w-full min-w-64 resize-x overflow-hidden rounded-xl border border-dashed border-zinc-300" style={{ width: "52rem" }}>
            <Panel preset={PanelPreset.RIGHT} layout={PanelLayout.AUTO} default_ratio="35%" modalClass="bg-white" modal={<p className="p-4">Wide: beside the content. Narrow: over it.</p>}>
              <div className="h-full w-full bg-zinc-100 p-4">Main content</div>
            </Panel>
          </div>
        </Variant>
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

      <Demo name="SignaturePad">
        <Variants>
          <Variant caption="Sign with a mouse, pen or finger; Undo and Clear come from controls">
            <SignaturePad label="Signature" strokes={signature} onChange={setSignature} placeholder="Sign here"
              controls={({ undo, clear, empty }) => (
                <div className="flex items-center gap-2">
                  <button type="button" className="field-box w-auto flex-none" disabled={empty} onClick={undo}>Undo</button>
                  <button type="button" className="field-box w-auto flex-none" disabled={empty} onClick={clear}>Clear</button>
                  <span className="ml-auto text-xs text-zinc-500">{signature.length} strokes · {signature.reduce((sum, stroke) => sum + stroke.length, 0)} points</span>
                </div>
              )} />
          </Variant>
          <Variant caption="signatureSvg as an image; signaturePng on request">
            <img className="h-20 w-60 rounded-md border border-zinc-200 object-contain" src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(signatureSvg(signature, { width: 600, height: 200 }))}`} alt="The signature as SVG" />
            <div className="flex items-center gap-2">
              <button type="button" className="field-box w-auto flex-none" disabled={!signature.length} onClick={exportPng}>Make a PNG</button>
              <span className="text-xs text-zinc-500">{pngSize || "No PNG yet"}</span>
            </div>
            {pngUrl ? <img className="h-20 w-60 rounded-md border border-zinc-200 object-contain" src={pngUrl} alt="The signature as PNG" /> : null}
          </Variant>
          <Variant caption="readonly, smaller and in another ink colour: the same points">
            <SignaturePad label="Saved signature" strokes={signature} readOnly className="w-48 text-indigo-700" />
          </Variant>
        </Variants>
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

      <Demo name="Sortable">
        <Variants>
          <Variant caption="The whole card is the handle: drag it, or focus it and press Space, the arrow keys, then Space">
            <Sortable label="Chores" items={chores} itemKey={(chore) => chore.id} itemLabel={(chore) => chore.title} onMove={(move) => setChores((list) => reorder(list, move))}
              item={(chore, { handle }) => (
                <div {...handle} className="flex flex-col rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-zinc-400">
                  <span className="font-medium">{chore.title}</span><span className="text-xs text-zinc-500">{chore.when}</span>
                </div>
              )} />
          </Variant>
          <Variant caption="A grip is the handle; the remove button beside it still clicks, and empty shows when none are left">
            <Sortable label="Playlist" items={tracks} itemKey={(track) => track.id} itemLabel={(track) => track.title} empty="The playlist is empty"
              onMove={(move) => setTracks((list) => reorder(list, move))}
              item={(track, { handle }) => (
                <div className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-white py-1.5 pr-1.5 pl-1 text-sm">
                  <span {...handle} aria-label={`Move ${track.title}`} className="grid size-7 flex-none place-items-center rounded text-zinc-400 outline-none hover:bg-zinc-100 focus-visible:ring-2 focus-visible:ring-zinc-400">{GRIP}</span>
                  <span className="min-w-0 flex-1 truncate">{track.title} <span className="text-zinc-500">· {track.artist}</span></span>
                  <span className="text-xs text-zinc-500 tabular-nums">{track.length}</span>
                  <button type="button" className="grid size-7 flex-none place-items-center rounded text-zinc-500 hover:bg-zinc-100" aria-label={`Remove ${track.title}`}
                    onClick={() => setTracks((list) => list.filter((entry) => entry.id !== track.id))}>×</button>
                </div>
              )} />
          </Variant>
          <Variant caption="ghost replaces the placeholder: here a line where the step will land, instead of a box">
            <Sortable label="Recipe" items={recipe} itemKey={(step) => step.id} itemLabel={(step) => step.title} listClass="[--sortable-gap:0.25rem]"
              onMove={(move) => setRecipe((list) => reorder(list, move))}
              item={(step, { handle, index }) => (
                <div {...handle} className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-zinc-400">
                  <span className="grid size-5 flex-none place-items-center rounded-full bg-zinc-100 text-xs text-zinc-600 tabular-nums">{index + 1}</span>{step.title}
                </div>
              )}
              ghost={() => <div className="h-0.5 rounded-full bg-indigo-500" />} />
          </Variant>
          <Variant caption="HORIZONTAL in a scrolling strip: hold a tile near either end to scroll">
            <Sortable label="Palette" preset={SortablePreset.HORIZONTAL} items={palette} itemKey={(paint) => paint.id} itemLabel={(paint) => paint.label}
              className="overflow-x-auto rounded-xl border border-zinc-200 p-2" onMove={(move) => setPalette((list) => reorder(list, move))}
              item={(paint, { handle }) => (
                <div {...handle} className="flex h-20 w-24 items-end rounded-lg p-2 text-xs font-medium outline-none focus-visible:ring-2 focus-visible:ring-zinc-500" style={{ background: `hsl(${paint.hue} 70% 85%)` }}>{paint.label}</div>
              )} />
          </Variant>
        </Variants>
        <Variant className="mt-6" caption={'Showcase: a Kanban board of three lists sharing group="board" · the board scrolls sideways and each column scrolls down, so hold a card near an edge · with the keyboard, Left and Right carry a picked-up card between columns'}>
          <div className="flex gap-4 overflow-x-auto rounded-xl bg-zinc-100 p-3">
            {BOARD_COLUMNS.map((column) => (
              <div key={column.name} className="flex w-64 flex-none flex-col gap-2 rounded-lg bg-zinc-50 p-2">
                <h3 className="px-1 text-sm font-semibold">{column.label} <span className="font-normal text-zinc-500">{board[column.name].length}</span></h3>
                <Sortable label={column.label} name={column.name} group="board" items={board[column.name]} itemKey={(card) => card.id} itemLabel={(card) => card.title}
                  listClass="max-h-80 overflow-y-auto p-0.5" empty="No cards yet" onMove={moveCard}
                  item={(card, { handle }) => (
                    <div {...handle} className={CARD_CLASS}>
                      <span>{card.title}</span><span className="self-start rounded bg-zinc-100 px-1.5 py-0.5 text-xs text-zinc-600">{card.tag}</span>
                    </div>
                  )}
                  ghost={(_, { height }) => (
                    <span className="grid place-items-center rounded-lg border-2 border-dashed border-zinc-300 bg-zinc-50 text-xs text-zinc-400" style={{ height }}>Drop here</span>
                  )} />
              </div>
            ))}
          </div>
          <p className="text-sm text-zinc-500" aria-live="polite">{lastMove || "Move a card to see what onMove receives."}</p>
        </Variant>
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

      <Demo name="Tree">
        <Variants>
          <Variant caption={`Default rows, expanded + onExpand · selected ${fileSelected || "nothing"}`}>
            <Tree label="Files" nodes={FILES} expanded={filesOpen} onExpand={setFilesOpen} selected={fileSelected} onSelect={(node) => setFileSelected(node.id)} />
          </Variant>
          <Variant caption="node = Disclosure: its summary label takes the item props, the children go in its body">
            <Tree label="Settings" nodes={SETTINGS} expanded={settingsOpen} onExpand={setSettingsOpen}
              node={({ node, item, branch, expanded, toggle, children }) => branch ? (
                <Disclosure open={expanded} onToggle={toggle} className="w-full"
                  summary={(target) => <label htmlFor={target} {...item} className="tree-row"><span className="tree-chevron" aria-hidden="true">{CHEVRON}</span>{node.label}</label>}>
                  {children?.()}
                </Disclosure>
              ) : <div {...item} className="tree-row"><span className="tree-chevron"></span>{node.label}</div>} />
          </Variant>
          <Variant caption="Your own row: an icon for each kind and a count">
            <Tree label="Project" nodes={FILES} expanded={iconsOpen} onExpand={setIconsOpen} className="[--tree-indent:1rem]"
              node={({ node, item, branch, expanded, toggle, children }) => (
                <>
                  <div {...item} className="tree-row" onClick={branch ? () => toggle() : undefined}>
                    {branch
                      ? <svg className="size-4 flex-none text-amber-500" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M2 5.5A1.5 1.5 0 0 1 3.5 4h4l2 2h7A1.5 1.5 0 0 1 18 7.5v7a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 2 14.5z" /></svg>
                      : <svg className="size-4 flex-none text-zinc-400" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M5 2.5h6.5L15 6v11.5H5z M11.5 2.5V6H15" /></svg>}
                    <span className="tree-label">{node.label}</span>
                    {node.children ? <span className="ml-auto rounded-full bg-zinc-100 px-1.5 text-xs text-zinc-500">{node.children.length}</span> : null}
                  </div>
                  {expanded ? children?.() : null}
                </>
              )} />
          </Variant>
          <Variant caption="Children loaded on expand: onExpand fetches, the node shows Loading… meanwhile">
            <Tree label="Clusters" nodes={remote} expanded={remoteOpen} onExpand={expandRemote}
              node={({ node, item, branch, expanded, depth, toggle, children }) => (
                <>
                  <div {...item} className="tree-row" onClick={branch ? () => toggle() : undefined}>
                    <span className="tree-chevron" aria-hidden="true">{branch ? CHEVRON : null}</span>
                    <span className="tree-label">{node.label}</span>
                  </div>
                  {expanded && remoteLoading.includes(node.id)
                    ? <p className="py-1.5 pl-[calc(var(--tree-depth)*1.25rem+2.25rem)] text-sm text-zinc-500" style={{ "--tree-depth": depth + 1 } as CSSProperties} role="status">Loading…</p>
                    : expanded ? children?.() : null}
                </>
              )} />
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
