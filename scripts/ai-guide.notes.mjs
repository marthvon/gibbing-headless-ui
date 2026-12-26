export const INTRO = {
  react: `Headless React components (React 18+, Tailwind CSS 4+). The markup ships here and the styles ship in \`@marthvon/frontail\`. The Svelte twin, \`@marthvon/gibbing-headless-ui-svelte\`, has the same components with the same props.

Read **Conventions** and **Choosing a component** before you write code. Each component section then lists every prop with its type and default; these tables are generated from the source, so trust them over memory.`,
  svelte: `Headless Svelte 5 components (Tailwind CSS 4+). The markup ships here and the styles ship in \`@marthvon/frontail\`. The React twin, \`@marthvon/gibbing-headless-ui\`, has the same components with the same props.

Read **Conventions** and **Choosing a component** before you write code. Each component section then lists every prop with its type and default; these tables are generated from the source, so trust them over memory.`
};

export const CONVENTIONS = {
  all: [
    "**Styles come from frontail.** Import `@marthvon/frontail/components/index.css` once, or import only the stylesheets each component lists under **Stylesheet**, including the ones it depends on. Without them the components render unstyled.",
    "**Import frontail's utilities too.** Many components rely on its utility stylesheets (`utilities/layouts.css`, `modal.css`, `3d.css`, `animate.css`, `layers.css`, plus `theme/keyframes.css`). Import them all once next to the component stylesheets.",
    "**Class props are for containers only.** `className` styles the root and `xxxClass` props style named inner boxes. Text pieces are never styled by a class prop; replace them with a render prop / snippet instead. The exceptions are on Calendar, DatePicker, DatePickerInput, DateRangePicker and DateRangePickerInput: `monthTextClass` and `todayTextClass` colour the month name in the heading and today's date number, and `dayTextClass` and `weekdayTextClass` are functions that return a class for each date number and each weekday name. On the chart layers, functions such as `barClass`, `dotClass` and `tickClass` return a class for each mark or axis label.",
    "**`Content` props take a string or a render function.** Props typed `Content` (or `Content<[args]>`) accept a plain string, which keeps the default element and only changes its text, or a function / snippet, which replaces the element entirely and receives the listed arguments.",
    "**State is controlled by you.** Components report changes through callbacks and render what you pass back. Select, FilterRow, SortHeading and ResourceTable keep no copy of `value`, `values`, `query`, `sorts`, `page` or `selected`; update your state in the callback or nothing changes.",
    "**Ids.** `formId` prefixes generated ids so labels and error messages stay linked; every instance still gets a unique id, so repeating the same `label` is safe.",
    "**Presets are const enums.** `DropdownPreset`, `DropdownBPreset`, `TooltipPreset`, `LoaderPreset`, `PanelPreset`, `CardPreset`, `CalendarPreset`, `CalendarLayout`, `CalendarNav`, `CalendarTransition`, `ModalPreset`, `ToastPreset`, `TabPreset`, `DisclosurePreset`, `RadioPreset`, `RadioLayout`, `RadioFrame`, `SpinnerPreset`, `ActivityPreset`, `PanelLayout`, `LongListPreset`, `SortablePreset`, `ImageCropperPreset`, `ChartTransition`, `ChartHover`, `ChartCursor`, `ChartPalette`, `ChartSide`, `ChartBarPreset`, `ChartArea`, `ChartTooltipPreset`, `ChartLegendPreset` and `Interact` come from the `presets.client` module. Each preset is a set of class names, so pass the enum member, never a string you typed yourself or built by joining pieces: Tailwind only keeps classes it finds written out in full.",
    "**Layering.** Toasts use `--z-toast` (70), dialogs `--z-modal` (60), popovers `--z-popover` (50), their click-out backdrops `--z-backdrop` (40) and sticky headers `--z-sticky` (2). The `Z` export from `utils` holds the same scale.",
    "**`zIndex` for layers opened from other layers.** DropdownB, Select (and SelectA/B/C), Combobox, MultiSelect, DatePickerInput, DateRangePickerInput, TimePickerB, CalendarWheel, PhoneField and ResourceTable's row menu open their menus, and ChartTooltip its card, as native popovers in the top layer, so they always stack above whatever opened them and take no `zIndex`. Dropdown, Tooltip, TextEditor and Modal take `zIndex`, which sets the popups, backdrops and dialogs of that component (and of everything rendered inside it) to that value. When a component opens from inside a dialog or another popup, pass the opener's z-index plus one, e.g. `zIndex={Z.modal + 1}` inside a dialog at `Z.modal`, and keep counting up for each deeper level, so the newest layer is always on top. Never put a dropdown inside a parent with `transform`, `filter`, `opacity` below 1 or its own `z-index`, because that parent traps the popover underneath later content.",
    "**Containers do not fetch.** TabA, TabB, the steppers, Disclosure and Modal never load data and draw no loading or error states. They give your content only their own state (`active` for a tab or step, `open` for a Disclosure or Modal), and `mount` decides when the content exists: `\"always\"` (the default) with the page, `\"lazy\"` from the first time it is shown, or `\"shown\"` only while it is shown (kept until its closing transition ends). Put the fetch, its spinner and its Retry in your own content, such as a component that fetches when it mounts. Lists that load more as they scroll, ActivityTimeline and SmartGridView, only ask: they call you as their end comes near, and you fetch the page, set `loading` and pass the longer list back.",
    "**Optional peers.** TextEditor needs `@codemirror/commands`, `@codemirror/state`, `@codemirror/view` and `markdown-it`; QrCode needs `qrcode-generator`; Chart and its layers need `d3-scale` and `d3-shape`. Install them only if you use those components.",
  ],
  react: [
    "Callbacks are camelCase (`onChange`, `onToggle`, `onSelect`). Render props are functions returning `ReactNode`, for example `option={(option) => <b>{option.label}</b>}`.",
    "Where the Svelte package uses a named slot, React takes a prop of the same name: CardA and CardB `image`, Panel `modal`.",
    "Components are client components (`\"use client\"`). In server-rendered or static pages import presets from `presets.server`; on client-only pages `presets.client` lets the compiler inline the class names.",
    "Components that list **Ref** forward a ref to that element, so `ref` works like it does on the native element.",
  ],
  svelte: [
    "Components use Svelte 5 in legacy mode (`export let`), so they work in both runes and legacy apps.",
    "Callbacks are lowercase props (`onchange`, `ontoggle`, `onselect`). A few older components dispatch component events instead; those are listed under **Events** and are used as `on:change` and so on.",
    "Render props are snippets. Declare `{#snippet option(choice)}…{/snippet}` inside the component tag to pass it as the prop of the same name, or pass a snippet defined elsewhere as `option={mySnippet}`.",
    "Components with **Slots** take legacy slots: the default slot is the tag's children, and a named slot is filled with `<svelte:fragment slot=\"image\">…</svelte:fragment>`.",
    "Props listed under **Bindable**, plus `value` on TextboxB and TextboxC, work with `bind:`. Everything else is one-way; use the callbacks.",
  ]
};

export const CHOOSING = [
  ["A text field", "TextboxB (outlined, label floats onto the border) for most forms; TextboxC (outlined, label always on the border, allows a placeholder); TextboxA (filled, label below the box). All three become a textarea when `height` is above 3.25 (rem). TextboxB and C reserve a line for the error so the form never jumps."],
  ["A password, phone number or code", "PasswordField (pass the Textbox as `field` and RevealAction as `action`; or set `secret` on any Textbox), SearchField (search keyboard and Enter-to-search; add ClearAction as `action`), PhoneField (country dial code + number, stores digits only; pass a Textbox as `field` to match your form), Digitbox (one box per character, for OTP codes)."],
  ["Long formatted text", "TextEditor: a markdown editor with a toolbar and insertable `{{variables}}`."],
  ["Pick from a list", "Select for a form value (single or `multiple`); SelectA, SelectB or SelectC when the form uses TextboxA, B or C, so the select matches them. Combobox when the list is long or comes from an API, so the user types to filter it. MultiSelect when several can be picked: the picks show as removable chips in the text box, and offering the typed text as an option turns it into a tag input. DropdownB for a free-form menu of your own markup (actions, account menu); it opens in the top layer, so no overflow container clips it. Dropdown when the menu must open on hover. Neither holds a value."],
  ["One choice from a few options, a quiz question or an answer sheet", "RadioGroup: every option stays in view. Pick the mark (a dot, a fill, or a check or cross in a circle or square), the grid (a row, a column, two wide or two tall) and plain or bordered options. Put a letter in each mark for multiple choice, or leave out the text for a bubble answer sheet. Use Select when the list is long."],
  ["A date", "DatePickerInput for a form field that opens a calendar; DatePicker for an always-visible calendar that holds the picked date. For a from–to range, such as a stay or a report period, DateRangePickerInput (a form field) or DateRangePicker (always visible): two clicks on one calendar, with a band whose look comes from `rangeClass`."],
  ["A calendar, agenda or schedule", "Calendar: one component with a month, a week and a day view. The month fills its container as a mini month (dots for reminders) when narrow and a full month grid (reminder pills) when wide; the week and day views place timed reminders on an hour grid. `layout={CalendarLayout.AUTO}` shows the month, week or day by the calendar's width, by CSS alone, keeping the date between them. `days` marks dates with reminders and can give a date its own click handler; every other click reports the day's year, month, weekday and ISO date. `weekStart` picks the first day of the week, `outsideDays` hides other months' days and `dayClass` styles any date, weekends included, which look like other days by default. DatePicker, DatePickerInput, DateRangePicker and DateRangePickerInput are built on its month view and take the same `days`."],
  ["A time", "TimePickerB for a form field: type the time or scroll its wheels, which select as they stop under a fixed bar. TimePickerA for a clock face that is always visible, where clicking or dragging sets each part. Both take a `format` such as `HH:mm`, `hh:mm A` or `mm:ss`."],
  ["A number in a range", "Slider for one value, DualSlider for a min/max pair. Both snap to `step` and keep their labels a fixed width."],
  ["A signature", "SignaturePad: drawn with a mouse, pen or finger, kept as points you can save as JSON, and turned into an SVG or a PNG by the `signature` module."],
  ["Cropping a photo or an avatar", "ImageCropper: a crop box over the image to move and resize with a pointer or the arrow keys, free or locked to `aspect`, square or round. It holds the crop as fractions of the image; the `crop` module cuts the image to a Blob or gives the pixels for your server."],
  ["A colour", "ColorPicker: a saturation and brightness pad with a hue slider, plus opacity, swatches and a hex box when you want them. Put it in a DropdownB to open it from a button."],
  ["A star rating", "Rating: click or arrow through `max` stars, or show a fractional average with `readonly` (`readOnly` in React). Pass your own `icon` for hearts or anything else."],
  ["An on/off switch", "Toggle on its own; ToggleField when it needs text beside it (a name, or words that change with its state) or a Tooltip."],
  ["Help text under a field", "FieldGuide: clips long text to `limit` and shows See more / See less only when it overflows."],
  ["A list of records", "ResourceTable (sorting, paging, selection, row actions, stacks into cards on narrow screens). Put a FilterRow above it for search and filters, and render SortHeading in its `sortHeading` slot. Its pager is OffsetPaginationA (CursorPagination with `cursor`); pass OffsetPaginationB as `pager` to let users type a page number. The three pagers also work on their own, under a GridView for example."],
  ["A chart or graph", "Chart with layers inside it: ChartBars (bar, grouped, stacked, horizontal and negative bars, ranges, histograms, Gantt, funnel and bullet charts), ChartLine (line, area, stacked, stream and radar charts), ChartDots (scatter plots, bubble and lollipop charts, timelines), ChartCells (heat maps), ChartPie (pies, donuts, gauges, nested rings), ChartNetwork and ChartTreemap. ChartAxis adds labels and a grid, ChartLegend the series, ChartTooltip a card on hover, ChartRule goals, averages and periods, and ChartLayer your own markup on the plot. Any of them overlay in one Chart. See the recipes for Gantt, timeline, funnel, bullet and radar charts."],
  ["A small trend beside a number", "A Chart with one ChartLine and no axes, such as `<Chart className=\"h-10 text-emerald-600\" tracking=\"none\" …>`; it takes its colour from the text class."],
  ["An activity feed, history, audit log or notification list", "ActivityTimeline: entries grouped under day headings that stick while they scroll (Today, Yesterday, then dates), on a line between markers (`ActivityPreset.TIMELINE`) or divided by rules (`ActivityPreset.LIST`). It asks for the next page through `onmore` (`onMore` in React) as its end scrolls near, never fetches, and never retries a failed page by itself. Fill each entry with ActivityEntry (your text and a relative time that keeps itself current), mark it with ActivityMarker (a dot or an icon) or ActivityAvatar, and pass ActivitySkeleton as `placeholder`."],
  ["Uploading files", "UploadPanel: drop zone, queue with progress, retry. You supply the actual `upload(file, progress)` function."],
  ["Previewing a file", "FileViewer: images, video, PDF, HTML, plain text, or a fallback card."],
  ["Images and media", "ImageCarousel (3D carousel with autoplay), GridView (masonry of your own tiles), SmartGridView (masonry that places tiles by aspect ratio and supports infinite scroll)."],
  ["Interactive cards", "CardA flips to its back on hover/click; CardB slides a gradient panel over an image."],
  ["A resizable drawer or split panes", "Panel: a pane the user drags to resize, optionally snapping to set sizes. `layout` makes it a sheet over the content (`PanelLayout.OVERLAY`), a split pane that shrinks the content beside it (`PanelLayout.SPLIT`), or a split when wide and a sheet when narrow (`PanelLayout.AUTO`)."],
  ["A dialog", "Modal: it opens without JavaScript. Its content renders with the page; `mount=\"lazy\"` or `\"shown\"` waits until the dialog opens, for content that fetches its own data. For a command palette (⌘K), put a Combobox in a Modal; see the recipe."],
  ["Tabs", "TabA slides panels past each other; TabB cross-fades them. Both render a panel with the page, on first show or only while shown (`mount`), stand the tab list beside the panels with `vertical`, and take your own tab list through `header`. Wrap either in SplitTabs to show the leading tabs side by side as columns when the container is wide enough."],
  ["Steps of a form or a wizard", "StepperA (panels slide) or StepperB (panels fade) show one step at a time; StepperZ stacks every step in one scrolling box and highlights the step being read. Pass StepperHeader as `header`, horizontal or `vertical`, and lock steps the user has not reached with `disabled`."],
  ["A long list or feed", "LongList: items stay in the page, so find-in-page, anchors and screen readers keep working, while the browser skips drawing the ones off screen (`content-visibility`), with no JavaScript virtualization. Pass `load` to fetch more as its end nears: it returns a skeleton to show now and a promise of the items that replace it. ActivityTimeline for a dated activity feed. frontail's `lazy-paint` utility does the same on any other list's items, such as SmartGridView's `cardClass`."],
  ["A list the user reorders, or a Kanban board", "Sortable: cards are dragged with the pointer or moved with the keyboard, a ghost marks where one will land, and holding a card near an edge scrolls the list. Lists that share a `group` trade cards, which makes a board of columns. Each card is your own markup."],
  ["A tree, file browser or nested navigation", "Tree: the tree roles, arrow keys and type-ahead, with each node rendered by you: the default row, a Disclosure, or your own markup. It never fetches; load a branch's children when it opens, in `onexpand` (`onExpand` in React)."],
  ["Collapsible sections or a sidebar", "Disclosure: stack several for an accordion; the LEFT and RIGHT presets collapse a sidebar to zero width. Like a tab, `mount` can wait to render a section's content until it opens."],
  ["A hint on hover or focus", "Tooltip: wraps a trigger and shows `content` (a string or snippet) beside it on hover and keyboard focus. Use Dropdown instead when the popup must open on click."],
  ["A loading indicator", "Spinner."],
  ["Toast messages", "Toast with a ToastQueue: push toasts from anywhere, and the queue decides which show together, which wait, and when each one times out. See the recipe."],
  ["Navigation and misc", "Breadcrumbs for a page trail; QrCode to render a scannable code as SVG."],
];

export const RECIPES = {
  react: [
    ["Searchable, sortable, paged table", `const [query, setQuery] = useState("");
const [sorts, setSorts] = useState<Sort[]>([]);
const [page, setPage] = useState(0);
const rows = filterSortAndSlice(people, query, sorts, page, 10);

<FilterRow id="people-search" query={query} onInput={setQuery} clearable={!!query} onClear={() => setQuery("")} placeholder="Search people" />
<ResourceTable
  columns={[{ key: "name", label: "Name" }, { key: "joined", label: "Joined", date: true }]}
  rows={rows}
  sorts={sorts}
  sortable={new Set(["name", "joined"])}
  sortHeading={(key, label) => <SortHeading sortKey={key} label={label} sorts={sorts} onSort={(k, d) => setSorts((s) => headerSort(s, k, d))} />}
  page={page} pages={pageCount} from={page * 10} to={page * 10 + rows.length} total={total} onPage={setPage}
/>`],
    ["A filter control inside FilterRow", `<FilterRow id="people" query={query} onInput={setQuery} sizes={[FILTER_SIZE]} applied={!!role}
  controls={(slot) => <Select label="Role" className="filter-slot" style={slot(0)} options={roles} value={role} clearable onChange={setRole} />} />`],
    ["Toast messages from anywhere in the app", `// notifications.ts
export const notifications = new ToastQueue({ timeout: 5000 });

export function saved(name: string) {
  notifications.push((toast) => (
    <>
      <p>Saved {name}</p>
      <button type="button" className="toast-close" aria-label="Dismiss" onClick={toast.dismiss}>✕</button>
    </>
  ));
}

// App.tsx, rendered once
<Toast queue={notifications} preset={ToastPreset.BOTTOM_RIGHT} />`],
    ["Accordion with one section open", `{faq.map((item) => (
  <Disclosure key={item.key} summary={item.question} name="faq">
    <p className="pb-3 text-sm text-zinc-600">{item.answer}</p>
  </Disclosure>
))}`],
    ["Command palette (⌘K)", `const [open, setOpen] = useState(false);

useEffect(() => {
  const shortcut = (event: KeyboardEvent) => {
    if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return;
    event.preventDefault();
    setOpen((shown) => !shown);
  };
  addEventListener("keydown", shortcut);
  return () => removeEventListener("keydown", shortcut);
}, []);

<Modal id="command-palette" label="Command palette" open={open} onToggle={setOpen} mount="shown"
  preset={ModalPreset.TOP_MIDDLE} modalClass="w-[28rem] max-w-full" close={() => null}>
  <Combobox label="Type a command" options={commands} onChange={(value) => { setOpen(false); run(value); }}
    field={(input) => <TextboxB {...input} autoFocus />}
    option={(command) => <span className="flex w-full justify-between gap-4">{command.label}<kbd>{command.hint}</kbd></span>} />
</Modal>`],
    ["Activity feed that loads as it scrolls", `const [items, setItems] = useState<Activity[]>([]);
const [next, setNext] = useState<string | null>();
const [loading, setLoading] = useState(false);
const [error, setError] = useState("");

const loadMore = async () => {
  setLoading(true);
  setError("");
  try {
    const page = await api.activity({ after: next });
    setItems((list) => [...list, ...page.items]);
    setNext(page.next);
  } catch {
    setError("Could not load more activity.");
  } finally {
    setLoading(false);
  }
};

<div className="h-96 overflow-y-auto">
  <ActivityTimeline
    items={items}
    loading={loading}
    hasNext={next !== null}
    onMore={loadMore}
    end="You're all caught up"
    entry={(item) => <ActivityEntry at={item.at}><b>{item.actor}</b> {item.action}</ActivityEntry>}
    placeholder={<ActivitySkeleton />}
    footer={({ more }) => error ? <p role="alert">{error} <button type="button" onClick={more}>Retry</button></p> : null}
  />
</div>`],
    ["Two charts in step, instead of two scales in one", `const [month, setMonth] = useState<ChartValue | null>(null);
const follow = (active: ChartActive | null) => setMonth(active?.value ?? null);

<Chart label="Sales by month" data={months} x="month" y="sales" yFormat={money} active={month} onHover={follow} padding={0.5} className="h-40">
  <ChartAxis className="w-12" />
  <ChartLine />
  <ChartTooltip />
</Chart>
<Chart label="Visits by month" data={months} x="month" y="visits" active={month} onHover={follow} className="mt-4 h-40">
  <ChartAxis className="w-12" />
  <ChartAxis side={ChartSide.BOTTOM} />
  <ChartBars />
  <ChartTooltip />
</Chart>`],
    ["Gantt chart", `<Chart label="Release plan" data={tasks} y="task" x={["start", "end"]} palette={ChartPalette.HUES}>
  <ChartAxis />
  <ChartAxis side={ChartSide.BOTTOM} />
  <ChartLegend toggle />
  <ChartBars colorBy="owner" label={(bar) => bar.row.owner} labelAt="middle" />
  <ChartRule x={today} label="Today" />
  <ChartTooltip />
</Chart>`],
    ["Timeline of milestones", `<Chart label="Milestones" data={milestones} x="day" y={() => 0} xDomain={["2026-01-01", "2026-12-31"]} yDomain={[-1, 1]}
  tracking="item" minStep={120} transition={ChartTransition.FROM_LEFT} className="h-40">
  <ChartAxis side={ChartSide.BOTTOM} grid={false} />
  <ChartRule y={0} className="border-solid" />
  <ChartDots dot={({ row, index }) => (
    <div className="relative size-3 rounded-full bg-indigo-600">
      <b className={index % 2 ? "absolute top-5 left-1/2 w-28 -translate-x-1/2 text-center text-xs" : "absolute bottom-5 left-1/2 w-28 -translate-x-1/2 text-center text-xs"}>{row.what}</b>
    </div>
  )} />
</Chart>`],
    ["Funnel chart", `<Chart label="From visit to purchase" data={stages} y="stage" x="people" stacking="center" padding={0.04}>
  <ChartAxis />
  <ChartBars stack preset={ChartBarPreset.TAPER} label />
  <ChartTooltip />
</Chart>`],
    ["Bullet chart", `<Chart label="Goals" data={goals} y="goal" className="h-44">
  <ChartAxis />
  <ChartAxis side={ChartSide.BOTTOM} />
  <ChartBars x="good" overlay quiet preset={ChartBarPreset.SQUARE} color="var(--color-zinc-100)" />
  <ChartBars x="fair" overlay quiet preset={ChartBarPreset.SQUARE} color="var(--color-zinc-200)" />
  <ChartBars x="poor" overlay quiet preset={ChartBarPreset.SQUARE} color="var(--color-zinc-300)" />
  <ChartBars x="actual" overlay size={0.35} />
  <ChartBars x="target" overlay size={0.7} preset={ChartBarPreset.TICK} color="var(--color-red-600)" />
  <ChartTooltip />
</Chart>`],
    ["Radar chart", `<Chart label="Plans compared" data={plans} x="quality" polar yDomain={[0, 100]} palette={ChartPalette.HUES}>
  <ChartAxis ticks={[25, 50, 75, 100]} />
  <ChartAxis side={ChartSide.BOTTOM} />
  <ChartLegend toggle />
  <ChartLine y="basic" name="Basic" area={ChartArea.TINT} />
  <ChartLine y="team" name="Team" area={ChartArea.TINT} />
  <ChartTooltip />
</Chart>`],
  ],
  svelte: [
    ["Searchable, sortable, paged table", `<FilterRow id="people-search" {query} oninput={(text) => (query = text)} clearable={!!query} onclear={() => (query = "")} placeholder="Search people" />
<ResourceTable
  columns={[{ key: "name", label: "Name" }, { key: "joined", label: "Joined", date: true }]}
  {rows}
  {sorts}
  sortable={new Set(["name", "joined"])}
  page={page} pages={pageCount} from={page * 10} to={page * 10 + rows.length} total={total} onpage={(next) => (page = next)}
>
  {#snippet sortHeading(key, label)}<SortHeading {key} {label} {sorts} onsort={(k, d) => (sorts = headerSort(sorts, k, d))} />{/snippet}
</ResourceTable>`],
    ["A filter control inside FilterRow", `<FilterRow id="people" {query} oninput={(text) => (query = text)} sizes={[FILTER_SIZE]} applied={!!role}>
  {#snippet controls(slot)}
    <Select label="Role" className="filter-slot" style={slot(0)} options={roles} value={role} clearable onchange={(value) => (role = value)} />
  {/snippet}
</FilterRow>`],
    ["Toast messages from anywhere in the app", `<!-- notifications.ts: export const notifications = new ToastQueue({ timeout: 5000 }); -->
<script lang="ts">
  import Toast, { type ToastControl } from "@marthvon/gibbing-headless-ui-svelte/Toast";
  import { notifications } from "./notifications";

  const saved = (name: string) => notifications.push(message, { data: \`Saved \${name}\` });
</script>

{#snippet message(toast: ToastControl<string>)}
  <p>{toast.data}</p>
  <button type="button" class="toast-close" aria-label="Dismiss" onclick={toast.dismiss}>✕</button>
{/snippet}

<Toast queue={notifications} preset={ToastPreset.BOTTOM_RIGHT} />`],
    ["Accordion with one section open", `{#each faq as item (item.key)}
  <Disclosure summary={item.question} name="faq">
    <p class="pb-3 text-sm text-zinc-600">{item.answer}</p>
  </Disclosure>
{/each}`],
    ["Command palette (⌘K)", `<script lang="ts">
  let open = false;

  function shortcut(event: KeyboardEvent) {
    if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return;
    event.preventDefault();
    open = !open;
  }
</script>

<svelte:window onkeydown={shortcut} />

<Modal id="command-palette" label="Command palette" bind:open mount="shown" preset={ModalPreset.TOP_MIDDLE} modalClass="w-[28rem] max-w-full">
  {#snippet close()}{/snippet}
  <Combobox label="Type a command" options={commands} onchange={(value) => { open = false; run(value); }}>
    {#snippet field(input)}<TextboxB {...input} autofocus />{/snippet}
    {#snippet option(command)}<span class="flex w-full justify-between gap-4">{command.label}<kbd>{command.hint}</kbd></span>{/snippet}
  </Combobox>
</Modal>`],
    ["Activity feed that loads as it scrolls", `<script lang="ts">
  let items: Activity[] = [];
  let next: string | null | undefined = undefined;
  let loading = false;
  let error = "";

  async function loadMore() {
    loading = true;
    error = "";
    try {
      const page = await api.activity({ after: next });
      items = [...items, ...page.items];
      next = page.next;
    } catch {
      error = "Could not load more activity.";
    } finally {
      loading = false;
    }
  }
</script>

<div class="h-96 overflow-y-auto">
  <ActivityTimeline {items} {loading} hasNext={next !== null} onmore={loadMore} end="You're all caught up">
    {#snippet entry(item)}<ActivityEntry at={item.at}><b>{item.actor}</b> {item.action}</ActivityEntry>{/snippet}
    {#snippet placeholder()}<ActivitySkeleton />{/snippet}
    {#snippet footer({ more })}
      {#if error}<p role="alert">{error} <button type="button" onclick={more}>Retry</button></p>{/if}
    {/snippet}
  </ActivityTimeline>
</div>`],
    ["Two charts in step, instead of two scales in one", `<script lang="ts">
  let month: ChartValue | null = null;
  const follow = (active: ChartActive | null) => (month = active?.value ?? null);
</script>

<Chart label="Sales by month" data={months} x="month" y="sales" yFormat={money} active={month} onhover={follow} padding={0.5} className="h-40">
  <ChartAxis className="w-12" />
  <ChartLine />
  <ChartTooltip />
</Chart>
<Chart label="Visits by month" data={months} x="month" y="visits" active={month} onhover={follow} className="mt-4 h-40">
  <ChartAxis className="w-12" />
  <ChartAxis side={ChartSide.BOTTOM} />
  <ChartBars />
  <ChartTooltip />
</Chart>`],
    ["Gantt chart", `<Chart label="Release plan" data={tasks} y="task" x={["start", "end"]} palette={ChartPalette.HUES}>
  <ChartAxis />
  <ChartAxis side={ChartSide.BOTTOM} />
  <ChartLegend toggle />
  <ChartBars colorBy="owner" labelAt="middle">{#snippet label(bar)}{bar.row.owner}{/snippet}</ChartBars>
  <ChartRule x={today} label="Today" />
  <ChartTooltip />
</Chart>`],
    ["Timeline of milestones", `<Chart label="Milestones" data={milestones} x="day" y={() => 0} xDomain={["2026-01-01", "2026-12-31"]} yDomain={[-1, 1]}
  tracking="item" minStep={120} transition={ChartTransition.FROM_LEFT} className="h-40">
  <ChartAxis side={ChartSide.BOTTOM} grid={false} />
  <ChartRule y={0} className="border-solid" />
  <ChartDots>
    {#snippet dot({ row, index })}
      <div class="relative size-3 rounded-full bg-indigo-600">
        <b class={index % 2 ? "absolute top-5 left-1/2 w-28 -translate-x-1/2 text-center text-xs" : "absolute bottom-5 left-1/2 w-28 -translate-x-1/2 text-center text-xs"}>{row.what}</b>
      </div>
    {/snippet}
  </ChartDots>
</Chart>`],
    ["Funnel chart", `<Chart label="From visit to purchase" data={stages} y="stage" x="people" stacking="center" padding={0.04}>
  <ChartAxis />
  <ChartBars stack preset={ChartBarPreset.TAPER} label />
  <ChartTooltip />
</Chart>`],
    ["Bullet chart", `<Chart label="Goals" data={goals} y="goal" className="h-44">
  <ChartAxis />
  <ChartAxis side={ChartSide.BOTTOM} />
  <ChartBars x="good" overlay quiet preset={ChartBarPreset.SQUARE} color="var(--color-zinc-100)" />
  <ChartBars x="fair" overlay quiet preset={ChartBarPreset.SQUARE} color="var(--color-zinc-200)" />
  <ChartBars x="poor" overlay quiet preset={ChartBarPreset.SQUARE} color="var(--color-zinc-300)" />
  <ChartBars x="actual" overlay size={0.35} />
  <ChartBars x="target" overlay size={0.7} preset={ChartBarPreset.TICK} color="var(--color-red-600)" />
  <ChartTooltip />
</Chart>`],
    ["Radar chart", `<Chart label="Plans compared" data={plans} x="quality" polar yDomain={[0, 100]} palette={ChartPalette.HUES}>
  <ChartAxis ticks={[25, 50, 75, 100]} />
  <ChartAxis side={ChartSide.BOTTOM} />
  <ChartLegend toggle />
  <ChartLine y="basic" name="Basic" area={ChartArea.TINT} />
  <ChartLine y="team" name="Team" area={ChartArea.TINT} />
  <ChartTooltip />
</Chart>`],
  ]
};

export const HELPERS = {
  react: [
    { path: "presets.client", summary: "`DropdownPreset` (TOP, BOTTOM, LEFT, RIGHT), `DropdownAnchor`, `PanelPreset` (TOP, BOTTOM, LEFT, RIGHT), `CardPreset` and `Interact` (HOVER, CLICK, HOVER_N_CLICK), `CalendarPreset` (LEFT, MIDDLE, RIGHT), `CalendarLayout` (MONTH, WEEK, DAY, AUTO), `CalendarNav` (AFTER, AROUND, BEFORE), `CalendarTransition` (SLIDE, FADE, NONE), `ModalPreset` and `ToastPreset` (TOP_LEFT, TOP_MIDDLE, TOP_RIGHT, CENTER_LEFT, CENTER_RIGHT, BOTTOM_LEFT, BOTTOM_MIDDLE, BOTTOM_RIGHT; ModalPreset also CENTER), `TabPreset` (SLIDE_Y, SLIDE_X), `DisclosurePreset` (TOP, BOTTOM, LEFT, RIGHT), `RadioPreset` (DOT, FILL, CIRCLE_CHECK, CIRCLE_X, SQUARE_CHECK, SQUARE_X), `RadioLayout` (COLUMN, ROW, TWO_COLUMNS, TWO_ROWS), `RadioFrame` (PLAIN, BORDERED), `SpinnerPreset` (CHASE, RING), `ActivityPreset` (TIMELINE, LIST), `PanelLayout` (OVERLAY, SPLIT, AUTO), `LongListPreset` and `SortablePreset` (VERTICAL, HORIZONTAL), `ImageCropperPreset` (RECT, ROUND), `ChartTransition` (RISE, DROP, FROM_LEFT, FROM_RIGHT, TRACE, TRACE_BACK, SPREAD, SCATTER, SPRING, FADE, NONE), `ChartHover` (DIM, LIFT, SPOTLIGHT, NONE), `ChartCursor` (LINE, BAND, CROSS, NONE), `ChartPalette` (INK, HUES), `ChartSide` (LEFT, RIGHT, TOP, BOTTOM), `ChartBarPreset` (ROUND, SQUARE, PILL, TAPER, TICK), `ChartArea` (TINT, FADE, SOLID), `ChartTooltipPreset` (TOP, SIDE, FOLLOW), `ChartLegendPreset` (TOP, BOTTOM, LEFT, RIGHT). Use on client-rendered pages." },
    { path: "presets.server", summary: "The same presets for server-rendered or statically generated pages, with `Server` in their names, such as `TabServerPreset`, `ChartServerTransition` and `ChartBarServerPreset`." },
    { path: "sorts", summary: "`Sort`, `SortDirection` and `headerSort(sorts, key, direction, mode?)`, which returns the next sort list when a SortHeading arrow is clicked (clicking the active direction removes that sort)." },
    { path: "filters", summary: "`FilterSize` and the presets `SEARCH_SIZE`, `FILTER_SIZE`, `WIDE_SIZE`, `CLEAR_SIZE` for FilterRow's `sizes`." },
    { path: "reorder", summary: "`reorder(items, move)` returns one list with an item moved, `insertAt(items, index, item)` one with an item added, and `applyMove(board, move)` a board kept as `{ [listName]: items }` after a Sortable move within or between its lists; `SortableMove` and `SortablePlace` type the move." },
    { path: "crop", summary: "`cropImage(src, crop, output?)` returns a promise of the cropped image as a Blob (PNG unless `output.type` says otherwise; `output.width` or `output.height` scales it), `cropPixels(crop, naturalWidth, naturalHeight)` turns ImageCropper's fractions into whole pixels for a server to crop with, and `cropPreview(crop)` gives the `backgroundSize` and `backgroundPosition` that show the cropped part of the image as a background. `CropArea` and `CropOutput` type them." },
    { path: "signature", summary: "`signatureSvg(strokes, image)` returns an SVG document string and `signaturePng(strokes, image)` a promise of a PNG Blob for SignaturePad strokes; `signaturePath(stroke)` gives one stroke's SVG path data. `SignatureStroke`, `SignaturePoint` and `SignatureImage` type them." },
    { path: "phone", summary: "`DIAL_COUNTRIES`, `DialCountry`, `joinPhone`, `splitPhone`, `digitsOnly` and `phoneIssue(stored)` (returns an error message or null) for PhoneField values." },
    { path: "utils", summary: "`ify(...classes)` joins truthy class names; `Content` is the string-or-render-function prop type." },
  ],
  svelte: [
    { path: "presets.client", summary: "`DropdownPreset` (TOP, BOTTOM, LEFT, RIGHT), `DropdownAnchor`, `PanelPreset` (TOP, BOTTOM, LEFT, RIGHT), `CardPreset` and `Interact` (HOVER, CLICK, HOVER_N_CLICK), `CalendarPreset` (LEFT, MIDDLE, RIGHT), `CalendarLayout` (MONTH, WEEK, DAY, AUTO), `CalendarNav` (AFTER, AROUND, BEFORE), `CalendarTransition` (SLIDE, FADE, NONE), `ModalPreset` and `ToastPreset` (TOP_LEFT, TOP_MIDDLE, TOP_RIGHT, CENTER_LEFT, CENTER_RIGHT, BOTTOM_LEFT, BOTTOM_MIDDLE, BOTTOM_RIGHT; ModalPreset also CENTER), `TabPreset` (SLIDE_Y, SLIDE_X), `DisclosurePreset` (TOP, BOTTOM, LEFT, RIGHT), `RadioPreset` (DOT, FILL, CIRCLE_CHECK, CIRCLE_X, SQUARE_CHECK, SQUARE_X), `RadioLayout` (COLUMN, ROW, TWO_COLUMNS, TWO_ROWS), `RadioFrame` (PLAIN, BORDERED), `SpinnerPreset` (CHASE, RING), `ActivityPreset` (TIMELINE, LIST), `PanelLayout` (OVERLAY, SPLIT, AUTO), `LongListPreset` and `SortablePreset` (VERTICAL, HORIZONTAL), `ImageCropperPreset` (RECT, ROUND), `ChartTransition` (RISE, DROP, FROM_LEFT, FROM_RIGHT, TRACE, TRACE_BACK, SPREAD, SCATTER, SPRING, FADE, NONE), `ChartHover` (DIM, LIFT, SPOTLIGHT, NONE), `ChartCursor` (LINE, BAND, CROSS, NONE), `ChartPalette` (INK, HUES), `ChartSide` (LEFT, RIGHT, TOP, BOTTOM), `ChartBarPreset` (ROUND, SQUARE, PILL, TAPER, TICK), `ChartArea` (TINT, FADE, SOLID), `ChartTooltipPreset` (TOP, SIDE, FOLLOW), `ChartLegendPreset` (TOP, BOTTOM, LEFT, RIGHT)." },
    { path: "sorts", summary: "`Sort`, `SortDirection` and `headerSort(sorts, key, direction, mode?)`, which returns the next sort list when a SortHeading arrow is clicked (clicking the active direction removes that sort)." },
    { path: "filters", summary: "`FilterSize` and the presets `SEARCH_SIZE`, `FILTER_SIZE`, `WIDE_SIZE`, `CLEAR_SIZE` for FilterRow's `sizes`." },
    { path: "reorder", summary: "`reorder(items, move)` returns one list with an item moved, `insertAt(items, index, item)` one with an item added, and `applyMove(board, move)` a board kept as `{ [listName]: items }` after a Sortable move within or between its lists; `SortableMove` and `SortablePlace` type the move." },
    { path: "crop", summary: "`cropImage(src, crop, output?)` returns a promise of the cropped image as a Blob (PNG unless `output.type` says otherwise; `output.width` or `output.height` scales it), `cropPixels(crop, naturalWidth, naturalHeight)` turns ImageCropper's fractions into whole pixels for a server to crop with, and `cropPreview(crop)` gives the `backgroundSize` and `backgroundPosition` that show the cropped part of the image as a background. `CropArea` and `CropOutput` type them." },
    { path: "signature", summary: "`signatureSvg(strokes, image)` returns an SVG document string and `signaturePng(strokes, image)` a promise of a PNG Blob for SignaturePad strokes; `signaturePath(stroke)` gives one stroke's SVG path data. `SignatureStroke`, `SignaturePoint` and `SignatureImage` type them." },
    { path: "phone", summary: "`DIAL_COUNTRIES`, `DialCountry`, `joinPhone`, `splitPhone`, `digitsOnly` and `phoneIssue(stored)` (returns an error message or null) for PhoneField values." },
    { path: "types/Calendar", summary: "`CalendarDay` (also named `DayCtx`), `WeekdayCtx` and `HeadingCtx`, the arguments of the `day`, `dayHeading`, `weekday` and `heading` snippets and of `onday`; `CalendarDays`, `CalendarDayOptions` and `CalendarReminderData`, the shape of `days`; `CalendarRange`, the argument of `onview`; `CalendarPickerProps`, the argument of `monthPicker` and `yearPicker`; `CalendarViewKind` (`\"month\"`, `\"week\"` or `\"day\"`), the `kind` in `HeadingCtx`; `CalendarWeekday` (0 to 6, 0 is Sunday), the type of `weekStart`; `CalendarDayPart` (`\"cell\"`, `\"heading\"`, `\"allday\"` or `\"column\"`), the box `dayClass` is asked about; `DateRange` (`{ from, to }`), the value of DateRangePicker and DateRangePickerInput, and `DateRangeMark` (`{ inRange, start, end, preview }`), the second argument of their `rangeClass`. Calendar, DatePicker, DatePickerInput, DateRangePicker and DateRangePickerInput also export them from their own modules." },
    { path: "types/DatePicker", summary: "The same types as `types/Calendar`." },
    { path: "types/DateRangePicker", summary: "The same types as `types/Calendar`." },
    { path: "types/DateRangePickerInput", summary: "The same types as `types/Calendar`." },
    { path: "types/ActivityTimeline", summary: "`ActivityData` (`{ id, at?, label?, color? }`, the fields ActivityTimeline reads from each item; extend it with your own), `ActivityGroup`, the argument of the `heading` snippet, and `ActivityFooterCtx`, the argument of `footer`. ActivityTimeline also exports them from its own module." },
    { path: "utils", summary: "`ify(...classes)` joins truthy class names; `Content` is the string-or-snippet prop type." },
  ]
};

const css = (...files) => files.map((file) => `\`${file}\``).join(", ");

export const COMPONENTS = [
  {
    name: "ActivityAvatar", react: "extensions/activity_avatar", svelte: "extensions/ActivityAvatar",
    summary: "A round picture of a person for an ActivityTimeline marker that shows their initials when there is no picture or it fails to load.",
    css: css("activity_timeline.css"),
    notes: {
      all: [
        "It takes `name`, `src` and `className` and fills the marker column (`--activity-marker-size`). The initials are the first letters of the first and last words of `name`.",
        "It is hidden from screen readers and its picture has empty alt text, so write the person's name in the entry's text. `name` shows as a tooltip on hover.",
      ],
    },
    example: {
      react: `<ActivityTimeline items={activity} marker={(item) => <ActivityAvatar name={item.actor} src={item.avatar} />} />`,
      svelte: `<ActivityTimeline items={activity}>
  {#snippet marker(item)}<ActivityAvatar name={item.actor} src={item.avatar} />{/snippet}
</ActivityTimeline>`
    }
  },
  {
    name: "ActivityEntry", react: "extensions/activity_entry", svelte: "extensions/ActivityEntry",
    summary: "What ActivityTimeline shows for each item by default: your text and how long ago it happened on one line, with an optional body below.",
    css: css("activity_timeline.css"),
    notes: {
      all: [
        "Its children are the text. `at` (a `Date`, a timestamp or an ISO string) is written by ActivityTime, which also receives `locale` and `format`; leave `at` out for no time.",
        "`body` goes below the line in a box styled by `bodyClass`, for a comment, a quote or a preview.",
        "The text and the time share a line from 32rem of list width, the time at its end; narrower, the time wraps below the text.",
      ],
      react: ["`body` is a node. Nothing is drawn for `null`, `false` or an empty string, so `body={item.comment && <p>{item.comment}</p>}` works."],
      svelte: ["`body` is a snippet declared inside the ActivityEntry tag; the rest of the tag's content is the text."],
    },
    example: {
      react: `<ActivityTimeline
  items={activity}
  entry={(item) => (
    <ActivityEntry at={item.at} bodyClass="rounded-lg bg-zinc-50 px-3 py-2" body={item.comment && <p>{item.comment}</p>}>
      <b>{item.actor}</b> commented on <a href={item.href}>{item.target}</a>
    </ActivityEntry>
  )}
/>`,
      svelte: `<ActivityTimeline items={activity}>
  {#snippet entry(item)}
    <ActivityEntry at={item.at} bodyClass="rounded-lg bg-zinc-50 px-3 py-2">
      <b>{item.actor}</b> commented on <a href={item.href}>{item.target}</a>
      {#snippet body()}<p>{item.comment}</p>{/snippet}
    </ActivityEntry>
  {/snippet}
</ActivityTimeline>`
    }
  },
  {
    name: "ActivityMarker", react: "extensions/activity_marker", svelte: "extensions/ActivityMarker",
    summary: "A dot on ActivityTimeline's line, or a tinted circle around an icon you pass as its children.",
    css: css("activity_timeline.css"),
    notes: {
      all: [
        "`color` takes any CSS colour and sets `--activity-marker-color`; without it the dot is a muted shade of the text colour.",
        "With children it fills the marker column (`--activity-marker-size`), tints its background with the colour and gives its content the colour itself. An `svg` inside takes three fifths of the circle, so draw icons with `currentColor`.",
        "It is hidden from screen readers, so the entry's text must say what happened.",
      ],
    },
    example: {
      react: `<ActivityTimeline
  items={activity}
  marker={(item) => item.kind === "release"
    ? <ActivityMarker color="var(--color-emerald-600)"><RocketIcon /></ActivityMarker>
    : <ActivityMarker color={item.color} />}
/>`,
      svelte: `<ActivityTimeline items={activity}>
  {#snippet marker(item)}
    {#if item.kind === "release"}
      <ActivityMarker color="var(--color-emerald-600)"><RocketIcon /></ActivityMarker>
    {:else}
      <ActivityMarker color={item.color} />
    {/if}
  {/snippet}
</ActivityTimeline>`
    }
  },
  {
    name: "ActivitySkeleton", react: "extensions/activity_skeleton", svelte: "extensions/ActivitySkeleton",
    summary: "Grey rows in ActivityTimeline's layout that pulse while the next page loads. Pass it as `placeholder`.",
    css: css("activity_timeline.css"),
    notes: {
      all: [
        "`rows` (3) sets how many rows it draws and `label` (\"Loading\") names it for screen readers; it has the `progressbar` role.",
        "ActivityTimeline shows it only while `loading` is true. With the TIMELINE preset the line runs on into it, and with LIST a rule separates it from the last entry.",
        "The pulse stops when the user prefers reduced motion.",
      ],
    },
    example: {
      react: `<ActivityTimeline items={items} loading={loading} onMore={loadMore} placeholder={<ActivitySkeleton rows={2} />} />`,
      svelte: `<ActivityTimeline {items} {loading} onmore={loadMore}>
  {#snippet placeholder()}<ActivitySkeleton rows={2} />{/snippet}
</ActivityTimeline>`
    }
  },
  {
    name: "ActivityTime", react: "extensions/activity_time", svelte: "extensions/ActivityTime",
    summary: "A `<time>` that writes how long ago a moment was (\"5 minutes ago\", \"yesterday\", \"Dec 14\") and keeps it current.",
    css: css("activity_timeline.css"),
    notes: {
      all: [
        "`at` takes a `Date`, a timestamp or an ISO string; an ISO date without a time is local midnight, and an invalid date draws nothing. `datetime` holds the ISO value and the tooltip shows the full date and time.",
        "The words come from `Intl.RelativeTimeFormat` in `locale`: now, then minutes up to 45, hours up to 22 and days up to a week, then the date, with the year when it is not this year. `format(date, now)` returns your own text instead.",
        "Every ActivityTime on the page shares one clock that ticks every 30 seconds. Rendered on the server it writes the server's time and corrects itself once the page runs.",
        "ActivityEntry draws it for its `at`. Use it on its own anywhere else, such as in a table cell.",
      ],
    },
    example: {
      react: `<p>Edited <ActivityTime at={note.editedAt} /></p>`,
      svelte: `<p>Edited <ActivityTime at={note.editedAt} /></p>`
    }
  },
  {
    name: "ActivityTimeline", react: "activity_timeline", svelte: "ActivityTimeline",
    summary: "An activity feed or notification list: entries grouped under day headings that stick while they scroll, on a line between markers or divided by rules, that asks for the next page as its end scrolls near.",
    css: css("activity_timeline.css"),
    notes: {
      all: [
        "`items` renders in the order you give it, usually newest first. Each item needs an `id`, unique in the list, and may carry `at` (a `Date`, a timestamp or an ISO string; a date alone, `YYYY-MM-DD`, is local midnight), `label` and `color`, which the default entry and marker show. Extra fields are kept and reach your `entry` and `marker`.",
        "Neighbouring items for which `group(item)` returns the same key share a heading. By default the key is the local day of `at`, and the heading reads \"Today\", \"Yesterday\" or \"Tomorrow\" in the locale's words, otherwise the weekday and date, with the year when it is not this year; the headings change at midnight. Any other key, such as `\"Pinned\"` or a month name, is the heading's text. An empty key, an item without `at`, or `group={false}` gives no heading, and `label` then names the list for screen readers. `heading` replaces the heading's content and receives the group: `{ id, key, label, date, items, start }`.",
        "It never fetches. With the load callback set and `hasNext` true (the default), it calls the callback whenever the end of the list comes within `threshold` (200) pixels of view, so the first page loads by itself when the list starts empty, and pages keep loading until the list fills its box. It never calls it while `loading` is true, and after each call it waits for `items` to change, in length or in its first or last item, before calling again. Set `loading` while a page loads and `hasNext={false}` after the last one.",
        "A page that fails or adds nothing is not requested again by itself, so a failing API is never called in a loop: the list asks again when its end scrolls out of view and back, or when you call `more()`. `footer` renders last and receives `{ loading, ended, more }`; put your error message and a Retry button that calls `more` there. Replacing the list for a new filter or search counts as a change, so loading carries on; only a list that is empty again after a load that added nothing, such as one emptied while its first page was loading, waits for `more()` or a fresh mount (`key` in React, `{#key}` in Svelte).",
        "It sets no height and no overflow. To scroll inside a box, give it or a box around it a height and `overflow-y: auto` (e.g. `h-96 overflow-y-auto`); otherwise the page scrolls and the list loads as the window reaches its end. The day headings stick to the top of whichever scrolls: `--activity-sticky-top` moves them below a fixed header, and `--activity-surface` (`Canvas`) fills them, so set it to the background behind the list.",
        "`preset` is `ActivityPreset.TIMELINE` (the default: a line joins the markers and runs on into `placeholder` while a page loads) or `ActivityPreset.LIST` (a rule between entries, for notifications).",
        "Without `entry` an item shows its `label` and how long ago `at` was (ActivityEntry); without `marker`, a dot in its `color` (ActivityMarker). Build your own `entry` and `marker` from ActivityEntry, ActivityTime, ActivityMarker and ActivityAvatar to keep the layout, and pass ActivitySkeleton as `placeholder`, which shows only while `loading`.",
        "`end` shows below the last item once nothing more will load (`hasNext` false, or no load callback), and `empty` instead when the list ended with no items. Both are `Content`.",
        "`groupClass`, `headingClass` and `listClass` style each group's section, its heading box and its list. `itemClass` styles each entry's box and takes a class or a function of the item, e.g. one that returns `\"bg-sky-50\"` for unread items.",
        "Each group is a `<section>` holding an ordered list named by its heading, and the root carries `aria-busy` while `loading`. Markers and avatars are hidden from screen readers, so name the person and what happened in the entry's text. Keyboard users load more by tabbing to the last link or button in the list. In a scroll box whose entries hold nothing focusable, give the box `tabindex=\"0\"` and a name so it can be scrolled with the keyboard in Safari.",
        "Each entry's text and time share a line from 32rem of list width, the time at the end; narrower, the time wraps below the text.",
        "Variables: `--activity-marker-size` (1.5rem, the marker column; the first line of text centres on it), `--activity-column-gap`, `--activity-gap` (between entries), `--activity-group-gap`, `--activity-rail` and `--activity-rail-width` (the line), `--activity-divider` (the rules), `--activity-sticky-top` and `--activity-surface`.",
        "Headings and relative times follow the clock and time zone of whatever renders them, so a server-rendered list can disagree with the browser near midnight or across time zones. The times correct themselves once the page runs; for headings, render the list in the browser or return day keys computed in one time zone from `group`.",
      ],
      react: [
        "The load callback is `onMore`. `entry={(item, index) => …}` (the index is the item's place in `items`), `marker={(item) => …}`, `heading={(group) => …}` and `footer={({ loading, ended, more }) => …}` are render props, and `placeholder` is a node, e.g. `placeholder={<ActivitySkeleton />}`. ActivityTimeline is generic over the item type, so extra fields are typed in them.",
      ],
      svelte: [
        "The load callback is `onmore`. The `entry` snippet receives the item and its place in `items`, `marker` the item, `heading` the group and `footer` `{ loading, ended, more }`; `placeholder` takes no arguments, e.g. `{#snippet placeholder()}<ActivitySkeleton />{/snippet}`. ActivityTimeline is generic over the item type, so extra fields are typed in the snippets.",
      ],
    },
    example: {
      react: `<div className="h-96 overflow-y-auto">
  <ActivityTimeline
    items={activity}
    loading={loading}
    hasNext={next !== null}
    onMore={loadMore}
    end="You're all caught up"
    marker={(item) => <ActivityAvatar name={item.actor} src={item.avatar} />}
    entry={(item) => (
      <ActivityEntry at={item.at}>
        <b>{item.actor}</b> commented on <a href={item.href}>{item.target}</a>
      </ActivityEntry>
    )}
    placeholder={<ActivitySkeleton />}
  />
</div>`,
      svelte: `<div class="h-96 overflow-y-auto">
  <ActivityTimeline items={activity} {loading} hasNext={next !== null} onmore={loadMore} end="You're all caught up">
    {#snippet marker(item)}<ActivityAvatar name={item.actor} src={item.avatar} />{/snippet}
    {#snippet entry(item)}
      <ActivityEntry at={item.at}><b>{item.actor}</b> commented on <a href={item.href}>{item.target}</a></ActivityEntry>
    {/snippet}
    {#snippet placeholder()}<ActivitySkeleton />{/snippet}
  </ActivityTimeline>
</div>`
    }
  },
  {
    name: "Breadcrumbs", react: "breadcrumbs", svelte: "Breadcrumbs",
    summary: "A trail of links to the current page. The last crumb is the current page and is not a link.",
    css: css("breadcrumbs.css"),
    notes: { all: ["`crumbs` is `{ label, href?, home? }[]`; `home: true` shows `homeIcon` before that crumb.", "`separator` and `homeIcon` accept text (\"/\", \"⌂\") or your own element."] },
    example: {
      react: `<Breadcrumbs separator="/" crumbs={[{ label: "Home", href: "/", home: true }, { label: "Clients", href: "/clients" }, { label: "Ada Lovelace" }]} />`,
      svelte: `<Breadcrumbs separator="/" crumbs={[{ label: "Home", href: "/", home: true }, { label: "Clients", href: "/clients" }, { label: "Ada Lovelace" }]} />`
    }
  },
  {
    name: "Calendar", react: "calendar", svelte: "Calendar",
    summary: "A calendar with a month, a week and a day view that adapts to the width of its container, from a mini month to a full month grid or an hourly schedule, with reminders on any date and a click handler per date. Dates are ISO strings (`YYYY-MM-DD`).",
    css: css("calendar.css"),
    notes: {
      all: [
        "`layout` picks the view: `CalendarLayout.MONTH` (the default), `CalendarLayout.WEEK`, `CalendarLayout.DAY`, or `CalendarLayout.AUTO`, which renders all three and lets CSS show the month from 44rem, the week from 30rem to 44rem and the day below 30rem. One component holds one date for every view, so a move in one view shows in the others and resizing never loses it; the week and day views also share their scroll position. MONTH, WEEK and DAY render only their own view.",
        "Every size follows the calendar's own width through a container query, not the screen and not JavaScript, so the markup is the same at every size. Below 30rem the month is a mini month: one-letter weekdays, centred numbers, dimmed days of other months, reminders as dots. From 30rem it is a full month grid: lines and \"1 Jan\" on the first of each month. Each week row of the full grid is at least `--calendar-row` (5.5rem) tall; the rows share one height, which grows to fit the day with the most reminders and stretches when you give the calendar more height.",
        "The week and day views have an all-day row and an hour grid that scrolls, plus a row of day headings in the week view. A reminder with `start` (and `end`, both `\"HH:mm\"`; one hour long without `end`) sits on the hour grid at that time, side by side with the reminders it overlaps; a reminder without `start` goes in the all-day row. The grid first scrolls to just above `startHour` (8). `hourLabel(hour)` writes the hour labels (the locale's, such as \"9 AM\", by default) and `allDay` the all-day row's label. `--calendar-hour` (3rem) is the height of an hour, `--calendar-time-height` (30rem) the height of the grid and `--calendar-gutter` the width of the hour labels. The week's day headings are buttons that pick the day; `dayHeading` replaces their content.",
        "Each view has its own heading: a title, ‹ and ›, which move by a month, a week or a day, and a Today button only when you pass `today` (its content, e.g. `today=\"Today\"`). Below 15rem Today hides. `nav` arranges them: `CalendarNav.AFTER` (the default: the title, then ‹ Today ›), `CalendarNav.AROUND` (‹ title › Today, the title centred) or `CalendarNav.BEFORE` (‹ Today ›, then the title). They are in the page in the order you see them, so Tab goes through them, and the month and year pickers in the title, from left to right. The title is the month and year, or the date and weekday in the day view; `heading` replaces it.",
        "`monthPicker` and `yearPicker` turn the month and the year in the title into your own control. Each receives `value` (the month, 1 to 12, or the year), `text` (as the title writes it), `unit`, `locale`, `className` (keep it to keep the title's look and `monthTextClass`) and a callback that moves the view to another month or year, keeping the day. Pass CalendarWheel for a scroll wheel like TimePickerB's; leave them out and the title stays plain text.",
        "`transition` animates a move: `CalendarTransition.SLIDE` (the default), `CalendarTransition.FADE` or `CalendarTransition.NONE`. Each view renders only the period before the shown one, the shown one and the one after, never a whole year, so a step of one period animates and a jump (Today, a picked year) switches at once. Reduced motion turns the animation off.",
        "`preset` places the day numbers, weekday names and reminders of the full month grid: `CalendarPreset.LEFT` (the default), `CalendarPreset.MIDDLE` or `CalendarPreset.RIGHT`. The mini month always centres them. The `--calendar-align` variable (`start`, `center` or `end`) overrides the preset from CSS.",
        "`days` marks dates, either as an object keyed by ISO date or as a function that receives each `CalendarDay` and returns that date's options or `undefined`. The options are `reminders`, a list of `{ label, color?, start?, end? }` (extra fields are kept and reach your `reminder` render function), and a click handler for that date alone, which runs instead of the general one.",
        "No colour is built in: the month name has none, today's number is only bold and weekends look like every other day. Pass text classes such as `monthTextClass=\"text-red-500\"` and `todayTextClass=\"text-red-500\"` (or `\"bg-red-500 text-white\"` for a filled circle) to colour them. `monthTextClass` is ignored when you replace the title with `heading`, and `todayTextClass` where you replace the date with `day` or `dayHeading`.",
        "To style dates by their weekday or anything else in `CalendarDay`, pass functions that return a class, or `undefined`, `null` or `false` for none. `dayClass(day, part)` styles the date's box: the month cell (`\"cell\"`), the week view's day heading (`\"heading\"`), and the all-day cell (`\"allday\"`) and hour column (`\"column\"`) of the week and day views, so `dayClass={(day) => day.weekend && \"bg-zinc-50\"}` tints weekends in every view and `part` lets you skip one. `dayTextClass(day)` styles each date number (ignored where `day` or `dayHeading` replace the date) and `weekdayTextClass(weekday)` each weekday name, in the month's header and the week's headings; it receives a `WeekdayCtx`, whose `weekday` is 0 for Sunday like `CalendarDay`'s. Every other day of the month view keeps its `data-weekend`, `data-today`, `data-selected` and `data-outside` attributes for CSS too. The function runs on every render, so a range or any other span is a comparison of `day.iso` with your own dates: `dayClass={(day, part) => part === \"cell\" && day.iso >= from && day.iso <= to && \"bg-sky-50\"}`.",
        "A `CalendarDay` holds `iso`, `date`, `year`, `month` (1 to 12), `day`, `weekday` (0 is Sunday), `inMonth`, `today`, `weekend` and `selected`.",
        "The default reminder is CalendarReminder, one element whose look changes with the width alone. In the month view: from 44rem a pill that ends in an ellipsis; from 30rem to 44rem a dot that opens in place into a pill with the whole label when hovered, without moving the dot; below 30rem a dot that shows its label as a tooltip when hovered, with at most three dots per day drawn and the rest left to screen readers. In the week and day views it is a pill that fills its time, its label wrapping.",
        "`reminder` replaces the reminder in every view and at every width. `reminderMini` draws a different reminder in the mini month only; without it the full one is used at every width. `day` and `dayMini` do the same for the month view's date. Both versions are in the page and CSS shows one, so nothing re-renders on resize.",
        "`selected` marks an ISO date, or a list of them, and moves the view to the first. Marked dates are filled (`--calendar-selected`), `aria-selected` and `data-selected`. Calendar holds no value of its own: DatePicker picks one date with it, and DateRangePicker marks both ends of its range.",
        "The week starts on the locale's first day unless `weekStart` names one: 0 for Sunday, 1 for Monday, up to 6 for Saturday. It sets the month's columns and the week view's days. The weekend days come from the locale; `locale` defaults to the browser's. Where the browser has no week data the week starts on Sunday and the weekend is Saturday and Sunday.",
        "`outsideDays={false}` leaves other months' days out of the month view: their cells stay, empty, so the columns hold, and a week with no day of the month is dropped, so a month takes four to six rows. The range reported on each move then starts and ends with the month's own days.",
        "A reminder in the week and day views that is clipped by its time or its lane grows to fit its whole label while it is hovered or focused, keeping its width and drawn above its neighbours on `--calendar-surface`; an all-day reminder wraps instead of ending in an ellipsis.",
        "Month reminders render inside each day's button, so a custom reminder must not contain links or buttons. Each day reads its full date to screen readers, and today carries `aria-current=\"date\"`. Each title is also announced when it changes, and each day of the hour grid is a group named by its date whose reminders read their time first.",
        "Colour variables, each with a default taken from the text colour or the system colours: `--calendar-selected` and `--calendar-selected-text`, `--calendar-line`, `--calendar-focus`, `--calendar-dot` (dot size), `--calendar-tooltip` and `--calendar-tooltip-text`, and `--calendar-surface` and `--calendar-surface-text` behind an opened dot or a grown reminder. A reminder's `color` sets its dot or pill.",
      ],
      react: [
        "The per-date click handler is `onClick` in the options, e.g. `{ reminders: [...], onClick: () => openRelease() }`. Every other click, on a month day or a week heading, calls `onDay(day)` with the `CalendarDay` and shows that day.",
        "`onView(range)` reports `{ iso, year, month, day, from, to }` when the calendar mounts and whenever the shown date or the rendered dates change. `iso` and its parts are the shown date; `from` and `to` are the first and last ISO dates rendered in any view, the periods either side included, so fetch reminders for that range there and the next step already has them.",
        "The pickers' callback is `onPick`, so `monthPicker={(picker) => <CalendarWheel {...picker} />}` wires a wheel.",
        "`onReminder(reminder, day)` makes each reminder of the week and day views, timed or all-day, a button that calls it with the reminder and its `CalendarDay`. Without it they are not interactive. Month reminders stay inside the day's button and never call it.",
        "`onHover(day)` reports the day under the pointer or keyboard focus, on the month view's days and the week view's day headings, and `onHover(undefined)` when it leaves. DateRangePicker previews its range with it.",
        "Render props receive the item and its day: `reminder={(item, day) => …}`, `day={(day) => …}`. Calendar is generic over the reminder type, so extra fields on reminders are typed in `reminder`.",
      ],
      svelte: [
        "The per-date click handler is `onclick` in the options, e.g. `{ reminders: [...], onclick: () => openRelease() }`. Every other click, on a month day or a week heading, calls `onday(day)` with the `CalendarDay` and shows that day.",
        "`onview(range)` reports `{ iso, year, month, day, from, to }` when the calendar mounts and whenever the shown date or the rendered dates change. `iso` and its parts are the shown date; `from` and `to` are the first and last ISO dates rendered in any view, the periods either side included, so fetch reminders for that range there and the next step already has them.",
        "The pickers' callback is `onpick`, so `{#snippet monthPicker(picker)}<CalendarWheel {...picker} />{/snippet}` wires a wheel.",
        "`onreminder(reminder, day)` makes each reminder of the week and day views, timed or all-day, a button that calls it with the reminder and its `CalendarDay`. Without it they are not interactive. Month reminders stay inside the day's button and never call it.",
        "`onhover(day)` reports the day under the pointer or keyboard focus, on the month view's days and the week view's day headings, and `onhover(undefined)` when it leaves. DateRangePicker previews its range with it.",
        "Snippets receive the item and its day: `{#snippet reminder(item, day)}…{/snippet}`. Calendar is generic over the reminder type, so extra fields on reminders are typed in `reminder`.",
      ],
    },
    example: {
      react: `<Calendar
  layout={CalendarLayout.AUTO}
  today="Today"
  monthTextClass="text-red-500"
  todayTextClass="bg-red-500 text-white"
  days={{
    "2026-01-01": { reminders: [{ label: "New Year's Day" }, { label: "Brunch", start: "10:30", end: "12:00", color: "var(--color-amber-500)" }] },
    "2026-01-26": { reminders: [{ label: "Australia Day", color: "var(--color-sky-500)" }], onClick: () => openHoliday("australia-day") },
  }}
  onDay={(day) => openAgenda(day.iso)}
  onView={(range) => loadReminders(range.from, range.to)}
  monthPicker={(picker) => <CalendarWheel {...picker} />}
  yearPicker={(picker) => <CalendarWheel {...picker} />}
/>`,
      svelte: `<Calendar
  layout={CalendarLayout.AUTO}
  today="Today"
  monthTextClass="text-red-500"
  todayTextClass="bg-red-500 text-white"
  days={{
    "2026-01-01": { reminders: [{ label: "New Year's Day" }, { label: "Brunch", start: "10:30", end: "12:00", color: "var(--color-amber-500)" }] },
    "2026-01-26": { reminders: [{ label: "Australia Day", color: "var(--color-sky-500)" }], onclick: () => openHoliday("australia-day") },
  }}
  onday={(day) => openAgenda(day.iso)}
  onview={(range) => loadReminders(range.from, range.to)}
>
  {#snippet monthPicker(picker)}<CalendarWheel {...picker} />{/snippet}
  {#snippet yearPicker(picker)}<CalendarWheel {...picker} />{/snippet}
</Calendar>`
    }
  },
  {
    name: "CalendarReminder", react: "extensions/calendar_reminder", svelte: "extensions/CalendarReminder",
    summary: "The reminder Calendar draws by default: a pill with an ellipsis on a wide month, a dot that opens in place on hover at medium widths, a dot with a tooltip on a mini month, and a pill filling its time in the week and day views, from one element.",
    css: css("calendar.css"),
    notes: {
      all: [
        "It takes `label`, `color` (any CSS colour; the text colour by default) and `className`. The label stays in the page at every width, so screen readers read it even when only a dot shows.",
        "Calendar uses it unless you pass `reminder`, so import it only to wrap it or pass it other props. Without `reminderMini`, the mini month uses the same reminder as the full grid.",
      ],
      react: ["Use it inside your own `reminder`: `reminder={(item) => <CalendarReminder label={item.label} color={item.done ? \"var(--color-zinc-400)\" : item.color} />}`."],
      svelte: ["Use it inside your own `reminder`: `{#snippet reminder(item)}<CalendarReminder label={item.label} color={item.done ? \"var(--color-zinc-400)\" : item.color} />{/snippet}`."],
    },
    example: {
      react: `<Calendar days={agenda} reminder={(item) => <CalendarReminder label={item.label} color={item.done ? "var(--color-zinc-400)" : item.color} />} />`,
      svelte: `<Calendar days={agenda}>
  {#snippet reminder(item)}<CalendarReminder label={item.label} color={item.done ? "var(--color-zinc-400)" : item.color} />{/snippet}
</Calendar>`
    }
  },
  {
    name: "CalendarWheel", react: "extensions/calendar_wheel", svelte: "extensions/CalendarWheel",
    summary: "A month or year picker for Calendar's title: the month or the year opens a scroll wheel like TimePickerB's in a DropdownB popover.",
    css: css("calendar.css", "time_picker.b.css", "dropdown.b.css"),
    notes: {
      all: [
        "Pass it as Calendar's `monthPicker` or `yearPicker` (DatePicker and DatePickerInput pass those on) and spread the props it receives. It writes the month or the year as the title did and opens a wheel of the twelve months or of the years; the view moves, keeping the day, once the wheel stops on a value.",
        "The year wheel spans 100 years either side of this year; `from` and `to` set the first and last year, e.g. `from={1926} to={2026}` for a birthday. The shown year is always included.",
        "`label` names the wheel for screen readers (\"Month\" or \"Year\" by default), `preset` places the popover (`DropdownBPreset.BOTTOM` by default), and `menuClass`, `wheelClass` and `optionClass` style the popover, the wheel and each option. The wheel scrolls with the pointer, a click on a value, or the arrow keys, Page Up and Down, Home and End.",
        "The popover sits in the top layer, so the calendar never clips it. Calendar does not import it: without a picker the title is plain text and neither DropdownB nor the wheel ends up in your bundle.",
      ],
    },
    example: {
      react: `<Calendar
  monthPicker={(picker) => <CalendarWheel {...picker} />}
  yearPicker={(picker) => <CalendarWheel {...picker} from={1926} to={2026} />}
/>`,
      svelte: `<Calendar>
  {#snippet monthPicker(picker)}<CalendarWheel {...picker} />{/snippet}
  {#snippet yearPicker(picker)}<CalendarWheel {...picker} from={1926} to={2026} />{/snippet}
</Calendar>`
    }
  },
  {
    name: "CardA", react: "card.a", svelte: "CardA",
    summary: "A card that flips from an image to a back face on hover, click, or both.",
    css: "frontail utilities `3d.css`, `layouts.css` and `modal.css`",
    notes: { all: ["Give the parent a fixed height; the card fills it.", "`interact` takes `Interact.HOVER`, `Interact.CLICK` or `Interact.HOVER_N_CLICK`."], svelte: ["The front goes in the `image` slot and the back in the default slot."] },
    example: {
      react: `<div className="h-40">
  <CardA interact={Interact.CLICK} className="h-full" cardClass="rounded-xl" image={<img src="/cover.jpg" alt="" className="h-full w-full rounded-xl object-cover" />}>
    <div className="flex h-full items-center justify-center rounded-xl bg-indigo-900 p-4 text-white">Back of the card</div>
  </CardA>
</div>`,
      svelte: `<div class="h-40">
  <CardA interact={Interact.CLICK} className="h-full" cardClass="rounded-xl">
    <svelte:fragment slot="image"><img src="/cover.jpg" alt="" class="h-full w-full rounded-xl object-cover" /></svelte:fragment>
    <div class="flex h-full items-center justify-center rounded-xl bg-indigo-900 p-4 text-white">Back of the card</div>
  </CardA>
</div>`
    }
  },
  {
    name: "CardB", react: "card.b", svelte: "CardB",
    summary: "An image card that slides a gradient panel with your content over it on hover.",
    css: "frontail utilities `modal.css` and `layouts.css`",
    notes: { all: ["`from_color` is the Tailwind gradient start, e.g. `from-indigo-900`.", "`preset` is a `CardPreset` member: TO_RIGHT, TO_LEFT, TO_TOP, TO_BOTTOM, or the `_AT_HALF` versions that stop half way."], svelte: ["The image goes in the `image` slot and the overlay content in the default slot."] },
    example: {
      react: `<CardB from_color="from-indigo-900" preset={CardPreset.TO_RIGHT} className="h-40 rounded-xl" image={<img src="/cover.jpg" alt="" className="h-full w-full object-cover" />}>
  <p className="p-4 text-white">Revealed on hover</p>
</CardB>`,
      svelte: `<CardB from_color="from-indigo-900" preset={CardPreset.TO_RIGHT} className="h-40 rounded-xl">
  <svelte:fragment slot="image"><img src="/cover.jpg" alt="" class="h-full w-full object-cover" /></svelte:fragment>
  <p class="p-4 text-white">Revealed on hover</p>
</CardB>`
    }
  },
  {
    name: "Chart", react: "chart", svelte: "Chart",
    summary: "A chart you compose from layers: bars, lines, areas, dots, heat maps, pies, networks and treemaps, with axes, goals, a legend and a card on hover, all reading the same rows and sharing one set of scales.",
    css: css("chart.css"),
    notes: {
      all: [
        "Everything is a layer you put inside. ChartBars, ChartLine, ChartDots, ChartCells, ChartPie, ChartNetwork and ChartTreemap draw the data; ChartAxis and ChartRule draw around it; ChartLayer holds your own markup; ChartLegend and ChartTooltip add a legend and a card on hover. Combine them freely: they paint in the order you write them, so axes usually come first, and a line written after bars runs over them.",
        "`data`, `x` and `y` are defaults for every layer, and a layer's own win. A field is a key of the row, a function `(row, index) => value`, or a pair such as `x={[\"start\", \"end\"]}` for marks that reach from one value to another. A missing value (`null`, `undefined`, `\"\"` or `NaN`) leaves its mark out and breaks a line.",
        "The values decide the scale. Texts get one slot each in order of appearance, numbers a linear scale with round ends, and `Date`s or ISO strings a time scale, where a date alone (`YYYY-MM-DD`) is local midnight. Categories on `x` give upright bars, categories on `y` horizontal ones. When only one of `x` and `y` is on Chart, that is the side its layers share, which settles it when both sides hold numbers: `<Chart x=\"year\"><ChartBars y=\"total\" /></Chart>`.",
        "Bars and filled areas always include zero, unless a pair of fields gives them both ends. `xDomain` and `yDomain` set the two ends, `null` leaving one automatic, as in `[0, null]`; for texts they list which ones to show and in what order. Marks outside are clipped, so changing a domain zooms. `xScale` and `yScale` take a D3 scale such as `scaleLog()`, whose domain and range Chart sets.",
        "`padding` is the empty share of each slot: 0.25 with bars, 0.06 with cells. A chart of only lines or dots over texts on `x` puts its first and last point on the edges of the plot; `padding={0.5}` moves every point to the middle of its slot, where a bar would stand.",
        "`xFormat` and `yFormat` write a side's values everywhere: ticks, labels, the card and the screen reader text. Without them numbers and dates follow `locale`, or the browser's language.",
        "`stacking` says how layers with `stack` add up: `\"sum\"` (the default), `\"share\"` as percentages of the whole, or `\"center\"` around the middle, for a stream or a funnel chart.",
        "`polar` bends the chart round a centre: a line becomes a radar chart, bars a rose chart, and bars with their categories on `y` a set of rings. `{ start, end, inner, outer }` takes the angles in degrees clockwise from the top, the hole as a share of the radius and the radius as a share of the space.",
        "`tracking` is what the pointer picks: `\"shared\"` every mark at the nearest category or date, `\"item\"` the single nearest mark, `\"none\"` nothing, which makes the chart a plain picture without a tab stop. Left out, it is shared with bars, lines, or dots over named categories, and item otherwise. `hover` styles the picked marks (DIM, LIFT, SPOTLIGHT, NONE) and `cursor` draws a guide behind them (LINE, BAND, CROSS, NONE; left out, a line when lines are tracked together).",
        "The hover callback receives `{ value, heading, marks }`, or `null` when the pointer leaves; the select callback receives the same on a click, a tap, Enter or Space. `active` picks marks from outside: pass it the `value` another chart reported to show the same place in both. A chart has one scale per side on purpose, so put two units in two charts linked like that; see the recipe.",
        "By touch, a tap or a short hold picks the nearest marks, a sideways drag follows the finger, a vertical swipe still scrolls the page, and a tap elsewhere lets go. By keyboard the chart is one tab stop: the arrow keys step through the marks, Page Up and Page Down by a tenth of them, Home and End go to the ends, and Escape lets go.",
        "`transition` is how marks arrive, for all layers or, set on a layer, for that one: RISE (from the base line, the default), DROP (from the top), FROM_LEFT, FROM_RIGHT, TRACE (drawn from left to right), TRACE_BACK, SPREAD (from the middle outwards), SCATTER (popping up at random), SPRING, FADE or NONE. The entrance waits until the chart scrolls into view and also plays when rows arrive after an empty start. Remount the chart to play it again (`key` in React, `{#key}` in Svelte).",
        "After the entrance, new rows, domains and sizes move every mark from where it was to its new place, and marks that are new grow or fade in. Marks are matched by their category or date; pass `itemKey(row)` when several rows share one, or when both sides are numbers. NONE only drops the entrance: `[--chart-move:0ms]` also stops the later moves. Readers who prefer reduced motion get neither.",
        "Marks move by transform on the GPU, all of a layer starting and ending together, so entrances stay smooth. Line paths, slices and polar bars are redrawn while they change. A layer with more than 200 marks enters as one piece instead of mark by mark, and above 1,000 marks, or 2,000 points on a line, new data shows at once.",
        "Each series takes the next palette colour and keeps it while others are hidden; layers with the same `name` share a colour, a legend entry and its toggle. `ChartPalette.INK` (the default) is shades of the text colour, so `text-emerald-700` on the chart tints all of it. `ChartPalette.HUES` is eight colours checked for colour blindness, with their own set under Tailwind's `dark` variant; from the ninth on series share a grey, so group small ones yourself. A layer's `color` takes any CSS colour or a function of the row; text inside a mark with your own colour is `--chart-ink`.",
        "Set `--chart-surface` to the background behind the chart (`Canvas` by default). The rings around dots, the plates behind labels and the fixed axis of a scrolling chart are painted with it, and INK mixes its shades into it.",
        "The chart fills the width it is given and is `--chart-height` (18rem) tall; size it with a class such as `h-64`. `minStep` is the least room in pixels for each category, or for each column of a heat map: when they do not fit, the chart scrolls sideways while a left or right axis stays in view, and with categories on `y` it grows taller. Use about 30 for bars to touch on a phone.",
        "`hidden` lists the names of the series that are left out. A ChartLegend with `toggle` changes it.",
        "`label` names the chart for screen readers, which hear each mark as the arrow keys reach it. `messages` words those texts: `chart` (what it is called), `point(active)` (a picked place) and `toggle(name)` (a legend button). When readers need the exact numbers, offer the rows as a table too, such as a ResourceTable.",
        "`empty` shows while there is nothing to draw. Chart never fetches, so draw your own skeleton while the rows load. On the server it renders an empty frame of its final size, and the marks arrive in the browser.",
        "Render props and class callbacks receive a mark: `row`, `index`, `value`, `label` (the value as text), `name` (its series), `heading` (its category or date as text), `share` (of its stack, pie or treemap, 0 to 1), `color`, `negative`, `active`, and `path` (SVG path data) for slices and polar bars. Class callbacks such as `barClass` style the coloured part of the mark; its moving wrapper is separate, so your classes cannot break an animation.",
        "Every layer that draws data also takes `color`, `transition`, `className` and `quiet`, which keeps it out of the legend, the card and the keyboard, for a background layer; the scales still count it.",
        "Variables, all optional: `--chart-height`, `--chart-inset` (the space around the plot), `--chart-surface`; `--chart-1` to `--chart-8` and `--chart-other` (the palette) with `--chart-1-ink` and so on (text on them); `--chart-line` (grid), `--chart-axis` (axis line), `--chart-focus`; `--chart-dim` and `--chart-faint` (the opacity of marks not picked and of series not pointed at in the legend); `--chart-cursor` and `--chart-cursor-band`; `--chart-duration`, `--chart-delay`, `--chart-spread` (how far apart marks start) and `--chart-ease` for the entrance; `--chart-move` (450ms) and `--chart-move-ease` for the moves after it.",
      ],
      react: [
        "The callbacks are `onHover(active)`, `onSelect(active)` and `onHide(hidden, name, hide)`. Without `hidden` the chart keeps the hidden names itself; pass both `hidden` and `onHide` to keep them yourself.",
        "Keep the row objects stable between renders (a constant, state or `useMemo`), because marks whose row changed are drawn again. Inline functions for fields, formats, classes and render props are fine.",
      ],
      svelte: [
        "The callbacks are `onhover(active)`, `onselect(active)` and `onhide(hidden, name, hide)`, and `hidden` works with `bind:`.",
      ],
    },
    example: {
      react: `<Chart label="Sales and costs by month" data={months} x="month" yFormat={money} palette={ChartPalette.HUES} className="h-72">
  <ChartAxis />
  <ChartAxis side={ChartSide.BOTTOM} />
  <ChartLegend toggle />
  <ChartBars y="sales" name="Sales" />
  <ChartLine y="costs" name="Costs" curve="smooth" transition={ChartTransition.TRACE} />
  <ChartRule y={60} label="Goal" />
  <ChartTooltip />
</Chart>`,
      svelte: `<Chart label="Sales and costs by month" data={months} x="month" yFormat={money} palette={ChartPalette.HUES} className="h-72">
  <ChartAxis />
  <ChartAxis side={ChartSide.BOTTOM} />
  <ChartLegend toggle />
  <ChartBars y="sales" name="Sales" />
  <ChartLine y="costs" name="Costs" curve="smooth" transition={ChartTransition.TRACE} />
  <ChartRule y={60} label="Goal" />
  <ChartTooltip />
</Chart>`
    }
  },
  {
    name: "ChartAxis", react: "extensions/chart_axis", svelte: "extensions/ChartAxis",
    summary: "The labels along one side of a Chart, with its grid and its line.",
    css: css("chart.css"),
    notes: {
      all: [
        "`side` is LEFT (the default) or RIGHT for the `y` values, and TOP or BOTTOM for the `x` values. Every axis is optional: a sparkline has none, a wide chart can have one on each side.",
        "`ticks` is about how many labels to show, or the exact values. Left out, it follows the size: about one per 90px across and one per 48px up. Labels that would touch are skipped, and the first and last move inwards instead of out of the chart.",
        "`grid` draws a line across the plot at each tick and `line` the axis line itself. By default the value side has a grid and the side with the categories or dates a line; scatter plots have a grid both ways and heat maps none.",
        "`inside` puts the labels on the plot, above their grid line, so a chart can fill its card from edge to edge: `<ChartAxis side={ChartSide.RIGHT} inside />` in a Chart with `[--chart-inset:1.5rem_0_0.5rem]`.",
        "`format(value)` writes this axis's labels when they should differ from `xFormat` or `yFormat`. `tick({ value, label, index })` replaces a label with your own element, `tickClass` returns a class for each label, and `gridClass` styles the grid: `[--chart-line:var(--color-zinc-100)]` for its colour, `*:border-dashed` for dashed lines.",
        "`title` is `Content` and stands outside the labels, turned sideways on the left and right.",
        "Charts under each other line up when their axes have one width, such as `className=\"w-12\"`. Long category names wrap at `--chart-label` (40% of the chart's width).",
        "In a `polar` chart the `y` labels climb the rings and the `x` labels run round the rim.",
      ],
      react: ["`tick` is a render prop and `title` a string or a function."],
      svelte: ["`tick` is a snippet and `title` a string or a snippet."],
    },
    example: {
      react: `<Chart label="Visits by day" data={days} x="day" y="visits">
  <ChartAxis title="Visits" ticks={4} />
  <ChartAxis side={ChartSide.BOTTOM} tickClass={({ index }) => index === 0 ? "font-semibold" : undefined} />
  <ChartLine />
</Chart>`,
      svelte: `<Chart label="Visits by day" data={days} x="day" y="visits">
  <ChartAxis title="Visits" ticks={4} />
  <ChartAxis side={ChartSide.BOTTOM} tickClass={({ index }) => index === 0 ? "font-semibold" : undefined} />
  <ChartLine />
</Chart>`
    }
  },
  {
    name: "ChartBars", react: "extensions/chart_bars", svelte: "extensions/ChartBars",
    summary: "Every kind of bar in a Chart: upright, horizontal, grouped, stacked, negative, ranges, histograms, Gantt, funnel and bullet charts.",
    css: css("chart.css"),
    notes: {
      all: [
        "Upright or horizontal follows the data: categories on `x` stand the bars up, categories on `y` lay them down. Negative values hang from zero. Several ChartBars share each slot side by side, in the order you write them.",
        "`stack` puts layers on top of each other; a string names the stack, so `stack=\"2025\"` and `stack=\"2026\"` make two stacks that stand side by side. Chart's `stacking` turns stacks into shares or centres them.",
        "`overlay` gives the layer the whole slot instead of a place beside the others, and `size` is the share of its room each bar takes (1). A bullet chart is a few overlaid layers of different `size`; see the recipe.",
        "A pair of fields gives a bar two ends: `x={[\"start\", \"end\"]}` for a Gantt chart, `y={[\"low\", \"high\"]}` for a range. Spans that overlap in one row take lanes of their own. A pair on the category side makes each bar as wide as its range, for a histogram: `x={[\"from\", \"to\"]} y=\"people\"`.",
        "`colorBy` gives each value of a field its own colour, legend entry and toggle. `color` also takes a function of the row, for example for negative values.",
        "`preset` is ROUND (round at the value end, the default), SQUARE, PILL, TAPER (each bar narrows to the size of the next, for a funnel) or TICK (only a line at the value, for a target).",
        "`label` writes each bar's value, or what your function returns. `labelAt` is `\"end\"` (past the bar, the default), `\"inside\"` (in the bar, at its end) or `\"middle\"` (the default with `stack`); labels in a bar hide when it is too small for them.",
        "`track` draws a pale bar of the full length behind each one, for progress and activity rings.",
        "`barClass(bar)` styles a bar and `bar(bar)` replaces it with your own element: give it `size-full`, and Chart still places, sizes and animates it.",
        "Variables: `--chart-bar-max` (2rem, the thickest a bar gets), `--chart-gap` (2px between bars), `--chart-radius`, `--chart-tick` (3px, the TICK preset) and `--chart-track`.",
      ],
      react: ["`label={(bar) => …}` and `bar={(bar) => …}` are render props; plain `label` writes the value."],
      svelte: ["`label` is `true` or a snippet, and `bar` a snippet; both receive the mark."],
    },
    example: {
      react: `<Chart label="Orders by channel" data={months} x="month" palette={ChartPalette.HUES}>
  <ChartAxis />
  <ChartAxis side={ChartSide.BOTTOM} />
  <ChartLegend toggle />
  <ChartBars y="online" name="Online" stack />
  <ChartBars y="shop" name="Shop" stack />
  <ChartTooltip />
</Chart>

<Chart label="Returns by reason" data={reasons} y="reason" x="count">
  <ChartAxis />
  <ChartBars label barClass={({ row }) => row.count > 40 ? "bg-rose-500" : undefined} />
</Chart>`,
      svelte: `<Chart label="Orders by channel" data={months} x="month" palette={ChartPalette.HUES}>
  <ChartAxis />
  <ChartAxis side={ChartSide.BOTTOM} />
  <ChartLegend toggle />
  <ChartBars y="online" name="Online" stack />
  <ChartBars y="shop" name="Shop" stack />
  <ChartTooltip />
</Chart>

<Chart label="Returns by reason" data={reasons} y="reason" x="count">
  <ChartAxis />
  <ChartBars label barClass={({ row }) => row.count > 40 ? "bg-rose-500" : undefined} />
</Chart>`
    }
  },
  {
    name: "ChartCells", react: "extensions/chart_cells", svelte: "extensions/ChartCells",
    summary: "A heat map in a Chart: one cell for each pair of `x` and `y`, coloured by a value.",
    css: css("chart.css"),
    notes: {
      all: [
        "`value` is the field behind a cell's heat. Its colour runs from the neutral `--chart-calm` at the lowest value to `--chart-hot`, or the layer's `color`, at the highest. `range={[0, 100]}` fixes the two ends; leave one `undefined` to keep it automatic.",
        "`middle` parts the scale in two: values below it warm up in `--chart-cold` instead, e.g. `middle={0}` for gains and losses. When you set `--chart-hot` or `--chart-cold`, set the text on them too: `--chart-hot-ink` and `--chart-cold-ink`.",
        "A ChartLegend shows the colour scale with its lowest and highest value. Set `minStep` on Chart so a wide map scrolls on a phone while its row names stay in view.",
        "`label` writes the value in each cell that has room, in a colour that stays readable on it, or what your function returns. `cellClass(cell)` styles a cell and `cell(cell)` replaces it; both also receive `heat` (0 to 1) and `cold`.",
        "`--chart-radius` (3px) rounds the cells and Chart's `padding` (0.06) spaces them.",
        "Entrances warm the cells up from the neutral colour in the preset's order; SCATTER pops them up at random.",
      ],
      react: ["`label={(cell) => …}` and `cell={(cell) => …}` are render props."],
      svelte: ["`label` is `true` or a snippet, and `cell` a snippet; both receive the cell."],
    },
    example: {
      react: `<Chart label="Orders by hour" data={hours} x="hour" y="day" minStep={24} palette={ChartPalette.HUES}>
  <ChartAxis />
  <ChartAxis side={ChartSide.BOTTOM} />
  <ChartLegend />
  <ChartCells value="orders" />
  <ChartTooltip />
</Chart>`,
      svelte: `<Chart label="Orders by hour" data={hours} x="hour" y="day" minStep={24} palette={ChartPalette.HUES}>
  <ChartAxis />
  <ChartAxis side={ChartSide.BOTTOM} />
  <ChartLegend />
  <ChartCells value="orders" />
  <ChartTooltip />
</Chart>`
    }
  },
  {
    name: "ChartDots", react: "extensions/chart_dots", svelte: "extensions/ChartDots",
    summary: "Points in a Chart: a scatter plot, a bubble chart, a lollipop chart or a timeline of milestones.",
    css: css("chart.css"),
    notes: {
      all: [
        "Numbers on both sides make a scatter plot. `value` adds a third number as the area of each dot, a bubble chart, and `sizes` is the smallest and largest diameter in pixels (`[6, 40]`).",
        "`colorBy` gives each group its own colour, legend entry and toggle.",
        "Over thin ChartBars the dots make a lollipop chart. With dates on `x`, `y={() => 0}` and Chart's `tracking=\"item\"` they make a timeline of milestones, each one your own `dot`.",
        "The pointer picks the nearest dot within 20px, a finger within 32px, so small dots stay easy to reach.",
        "`dotClass(dot)` styles a dot and `dot(dot)` replaces it with your own element, centred on the point. `label` writes the value above each dot, or what your function returns.",
        "Give Chart an `itemKey` such as `(row) => row.id`, so a dot is followed to its new place when the rows change or are sorted. A layer with its own `data` takes its own `itemKey`.",
        "Variables: `--chart-dot` (0.5rem, the size without `value`), `--chart-ring` (2px, the ring in the background colour) and `--chart-bubble` (how solid bubbles are, 45%).",
      ],
      react: ["`label={(dot) => …}` and `dot={(dot) => …}` are render props."],
      svelte: ["`label` is `true` or a snippet, and `dot` a snippet; both receive the mark."],
    },
    example: {
      react: `<Chart label="Income and life expectancy" data={countries} x="income" y="years" itemKey={(row) => row.name}
  transition={ChartTransition.SCATTER} cursor={ChartCursor.CROSS} palette={ChartPalette.HUES}>
  <ChartAxis title="Years" />
  <ChartAxis side={ChartSide.BOTTOM} title="Income per person" />
  <ChartLegend toggle />
  <ChartDots value="people" colorBy="region" />
  <ChartTooltip>{({ marks: [dot] }) => <><b>{dot.row.name}</b><span>{dot.row.people} million people</span></>}</ChartTooltip>
</Chart>`,
      svelte: `<Chart label="Income and life expectancy" data={countries} x="income" y="years" itemKey={(row) => row.name}
  transition={ChartTransition.SCATTER} cursor={ChartCursor.CROSS} palette={ChartPalette.HUES}>
  <ChartAxis title="Years" />
  <ChartAxis side={ChartSide.BOTTOM} title="Income per person" />
  <ChartLegend toggle />
  <ChartDots value="people" colorBy="region" />
  <ChartTooltip>
    {#snippet children({ marks: [dot] })}<b>{dot.row.name}</b><span>{dot.row.people} million people</span>{/snippet}
  </ChartTooltip>
</Chart>`
    }
  },
  {
    name: "ChartLayer", react: "extensions/chart_layer", svelte: "extensions/ChartLayer",
    summary: "A layer of your own markup in a Chart that gets the scales, for notes, pictures or a drawing pinned to values.",
    css: css("chart.css"),
    notes: {
      all: [
        "Its content receives `{ x, y, width, height, active }`. `x(value)` and `y(value)` turn a value into a share of the plot from its left and top edge, 0 to 1, so place with percentages: `left: x(\"Jun\") * 100%`. `width` and `height` are the plot's size in pixels, and `active` is what the pointer picked, or `null`.",
        "It fills the plot and paints where you write it among the layers. It adds nothing to the scales, so a value outside the data lands outside the plot.",
        "The pointer passes through it. Add `pointer-events-auto` to a button or a link inside.",
        "It shows with the chart's entrance but has none itself; animate your own markup if you want one.",
      ],
      react: ["The content is a function: `{({ x, y }) => …}`."],
      svelte: ["The content is the `children` snippet: `{#snippet children({ x, y })}…{/snippet}`."],
    },
    example: {
      react: `<Chart label="Sales by month" data={months} x="month" y="sales">
  <ChartAxis />
  <ChartAxis side={ChartSide.BOTTOM} />
  <ChartLine />
  <ChartLayer>
    {({ x, y }) => (
      <span className="absolute -translate-x-1/2 -translate-y-[calc(100%+0.5rem)] rounded bg-zinc-900 px-2 py-1 text-xs text-white"
        style={{ left: \`\${x("Mar") * 100}%\`, top: \`\${y(72) * 100}%\` }}>New shop</span>
    )}
  </ChartLayer>
</Chart>`,
      svelte: `<Chart label="Sales by month" data={months} x="month" y="sales">
  <ChartAxis />
  <ChartAxis side={ChartSide.BOTTOM} />
  <ChartLine />
  <ChartLayer>
    {#snippet children({ x, y })}
      <span class="absolute -translate-x-1/2 -translate-y-[calc(100%+0.5rem)] rounded bg-zinc-900 px-2 py-1 text-xs text-white"
        style="left:{x('Mar') * 100}%;top:{y(72) * 100}%">New shop</span>
    {/snippet}
  </ChartLayer>
</Chart>`
    }
  },
  {
    name: "ChartLegend", react: "extensions/chart_legend", svelte: "extensions/ChartLegend",
    summary: "The names and colours of a Chart's series, or the colour scale of its heat map. Its names can switch series on and off.",
    css: css("chart.css"),
    notes: {
      all: [
        "It lists every layer with a `name` and every value of a `colorBy`, slice names included, and it renders nothing when there is nothing to list. Pointing at a name fades the other series.",
        "`toggle` makes each name a button that hides its series; the scales, stacks and slices then close up around the rest. Chart's `hidden` holds the hidden names.",
        "`preset` places it: TOP (the default), BOTTOM, LEFT or RIGHT. LEFT and RIGHT move below a chart narrower than 28rem.",
        "`item(series)` replaces a name's content and `itemClass(series)` styles it; both receive `{ name, color, mark, hidden }`.",
        "A chart with one series rarely needs a legend, and lines can carry their name at the end with a ChartLine `label` instead.",
      ],
      react: ["`item={(series) => …}` is a render prop."],
      svelte: ["`item` is a snippet that receives the series."],
    },
    example: {
      react: `<Chart label="Visits by device" data={devices} x="device" y="visits" palette={ChartPalette.HUES}>
  <ChartLegend preset={ChartLegendPreset.RIGHT} toggle />
  <ChartPie inner={0.6} />
</Chart>`,
      svelte: `<Chart label="Visits by device" data={devices} x="device" y="visits" palette={ChartPalette.HUES}>
  <ChartLegend preset={ChartLegendPreset.RIGHT} toggle />
  <ChartPie inner={0.6} />
</Chart>`
    }
  },
  {
    name: "ChartLine", react: "extensions/chart_line", svelte: "extensions/ChartLine",
    summary: "A line in a Chart, plain or filled to an area, stacked, stepped or as a radar chart.",
    css: css("chart.css"),
    notes: {
      all: [
        "`curve` is `\"linear\"`, `\"smooth\"` (through every point, without overshooting), `\"step\"`, `\"step-before\"`, `\"step-after\"` or a D3 curve.",
        "`area` fills below the line: `ChartArea.TINT`, `FADE` (fading towards the base) or `SOLID`. With `stack` the areas add up. A pair of fields fills between two values: `y={[\"low\", \"high\"]} area={ChartArea.TINT}`.",
        "A missing value breaks the line and `connectNulls` bridges it. A point alone between two gaps shows as a dot.",
        "`dots` is `\"hover\"` (a dot on the picked point, the default), `\"always\"` or `\"none\"`. `dotClass(point)` styles a dot, `dot(point)` replaces it, and `label` writes each point's value, or what your function returns: return text for the last point only to name the line at its end.",
        "`lineClass` and `areaClass` style the two paths, e.g. `[stroke-dasharray:5_5]` for a forecast. `line({ path, area, name, color, marks })` replaces them with your own SVG, such as a gradient stroke; give its paths `vector-effect: non-scaling-stroke`, because the drawing is stretched over the plot.",
        "A sparkline is one ChartLine without axes: a class such as `h-10 text-emerald-600` on Chart, and `tracking=\"none\"` when the number beside it says enough.",
        "Variables: `--chart-line-width` (2px), `--chart-area-opacity`, `--chart-dot` (0.5rem) and `--chart-ring` (2px).",
      ],
      react: ["`line`, `dot` and `label={(point) => …}` are render props."],
      svelte: ["`line` and `dot` are snippets, and `label` is `true` or a snippet."],
    },
    example: {
      react: `<Chart label="Visits by day" data={days} x="day" y="visits" transition={ChartTransition.TRACE}>
  <ChartAxis />
  <ChartAxis side={ChartSide.BOTTOM} />
  <ChartLine area={ChartArea.FADE} curve="smooth" />
  <ChartTooltip />
</Chart>

<Chart label="Visits, up 12%" data={days} x="day" y="visits" tracking="none" className="h-10 text-emerald-600">
  <ChartLine />
</Chart>`,
      svelte: `<Chart label="Visits by day" data={days} x="day" y="visits" transition={ChartTransition.TRACE}>
  <ChartAxis />
  <ChartAxis side={ChartSide.BOTTOM} />
  <ChartLine area={ChartArea.FADE} curve="smooth" />
  <ChartTooltip />
</Chart>

<Chart label="Visits, up 12%" data={days} x="day" y="visits" tracking="none" className="h-10 text-emerald-600">
  <ChartLine />
</Chart>`
    }
  },
  {
    name: "ChartNetwork", react: "extensions/chart_network", svelte: "extensions/ChartNetwork",
    summary: "A network in a Chart: rows as nodes that arrange themselves, joined by links, which readers can drag about.",
    css: css("chart.css"),
    notes: {
      all: [
        "Chart's `data` holds the nodes and `x` is their name, unique in the chart. `links` joins them by name: `source` and `target` are fields of a link (`\"source\"` and `\"target\"` by default), and `weight` sets its width.",
        "`value` sizes the nodes between the two diameters of `sizes` (`[10, 36]` pixels) and `colorBy` groups them by colour, with a legend entry and a toggle for each group.",
        "The nodes find their places before the first paint. Drag one by mouse or finger and the rest give way; `still` turns that off. Placing them takes time that grows with the square of their number, so keep to a few hundred.",
        "Picking a node lights up its links and the nodes they lead to.",
        "`flow` makes the links run from source to target. When you give them another dash pattern, set `--chart-flow` (12px) to a multiple of its length so the run stays seamless.",
        "`label` writes each node's name below it, or what your function returns. `nodeClass(node)` styles a node, `node(node)` replaces it with your own element, and `linkClass(link)` styles a link from `{ row, from, to, width, active }`.",
        "Variables: `--chart-link`, `--chart-link-active` and `--chart-link-width`.",
      ],
      react: ["`label={(node) => …}` and `node={(node) => …}` are render props."],
      svelte: ["`label` is `true` or a snippet, and `node` a snippet; both receive the mark."],
    },
    example: {
      react: `<Chart label="Who works with whom" data={people} x="name" palette={ChartPalette.HUES} className="h-96">
  <ChartLegend toggle />
  <ChartNetwork links={pairs} source="from" target="to" weight="projects" colorBy="team" label />
  <ChartTooltip />
</Chart>`,
      svelte: `<Chart label="Who works with whom" data={people} x="name" palette={ChartPalette.HUES} className="h-96">
  <ChartLegend toggle />
  <ChartNetwork links={pairs} source="from" target="to" weight="projects" colorBy="team" label />
  <ChartTooltip />
</Chart>`
    }
  },
  {
    name: "ChartPie", react: "extensions/chart_pie", svelte: "extensions/ChartPie",
    summary: "Slices in a Chart: a pie, a donut with something in its hole, a gauge or nested rings.",
    css: css("chart.css"),
    notes: {
      all: [
        "`x` names the slices and `y` sizes them. They run clockwise from the top in the order of the rows, so sort the rows first; rows without a positive value are left out.",
        "`inner` is the hole and `outer` the radius, as shares of the space (0 and 1), so two ChartPies with their own `inner` and `outer` make nested rings. `gap` (0.015) and `corner` (0) are shares of the radius too.",
        "`start` and `end` are angles in degrees clockwise from the top. A gauge is one slice with a `total` to measure it against and a `track` behind it: `start={-110} end={110} total={100} track`.",
        "`label` writes each slice's value, or what your function returns, such as its `share` as a percentage; return nothing for slices too thin to hold it. `labelAt=\"outside\"` puts the labels around the pie, which shrinks to make room.",
        "`center` fills the hole and can receive the picked slice, or `null`, to show its value while the pointer is on it.",
        "`sliceClass(slice)` styles a slice (`fill-…`, `stroke-…`) and `slice(slice)` replaces it with your own SVG, drawn from `slice.path`.",
        "Six slices or more are easier to compare as horizontal ChartBars.",
      ],
      react: ["`center` is a node, or a function of the picked slice. `label={(slice) => …}` and `slice={(slice) => …}` are render props."],
      svelte: ["`center` is a snippet that receives the picked slice or `null`. `label` is `true` or a snippet, and `slice` a snippet."],
    },
    example: {
      react: `<Chart label="Visits by device" data={devices} x="device" y="visits" palette={ChartPalette.HUES} hover={ChartHover.LIFT}>
  <ChartPie inner={0.7} corner={0.03} label={(slice) => slice.name} labelAt="outside"
    center={(slice) => <><b className="text-2xl">{slice ? slice.label : total}</b><span className="text-xs">{slice ? slice.name : "visits"}</span></>} />
</Chart>

<Chart label="Disk used" data={[{ name: "Used", used: 68 }]} x="name" y="used" className="h-44">
  <ChartPie inner={0.75} start={-110} end={110} total={100} track center={<b className="text-3xl">68%</b>} />
</Chart>`,
      svelte: `<Chart label="Visits by device" data={devices} x="device" y="visits" palette={ChartPalette.HUES} hover={ChartHover.LIFT}>
  <ChartPie inner={0.7} corner={0.03} labelAt="outside">
    {#snippet label(slice)}{slice.name}{/snippet}
    {#snippet center(slice)}<b class="text-2xl">{slice ? slice.label : total}</b><span class="text-xs">{slice ? slice.name : "visits"}</span>{/snippet}
  </ChartPie>
</Chart>

<Chart label="Disk used" data={[{ name: "Used", used: 68 }]} x="name" y="used" className="h-44">
  <ChartPie inner={0.75} start={-110} end={110} total={100} track>
    {#snippet center()}<b class="text-3xl">68%</b>{/snippet}
  </ChartPie>
</Chart>`
    }
  },
  {
    name: "ChartRule", react: "extensions/chart_rule", svelte: "extensions/ChartRule",
    summary: "A line across a Chart at one value, such as a goal, an average or today, or a band between two.",
    css: css("chart.css"),
    notes: {
      all: [
        "`y` draws it across at a value and `x` from top to bottom at a category, a number or a date. A pair makes a band: `x={[\"2026-02-10\", \"2026-02-24\"]}`.",
        "A number or date outside the data widens the scale, so a goal is always in view.",
        "A text in `label` stands beside the line at its end, or at its start with `labelAt=\"start\"`: the right or left end of a `y` rule, the top or bottom of an `x` rule. Your own markup goes inside the rule and places itself, with classes such as `absolute end-0 bottom-1`.",
        "Border and background classes restyle it: `border-solid border-emerald-600`, `border-t-4 border-dotted`, or `bg-amber-200/50` for a band. `--chart-rule`, `--chart-rule-width` (1.5px) and `--chart-rule-fill` do the same from outside.",
        "Write it before the marks to keep it behind them, after them to draw it on top. In a `polar` chart a `y` rule is a ring and an `x` rule a ray, which take `stroke-…` classes instead.",
      ],
      react: ["`label` is a string or a function."],
      svelte: ["`label` is a string or a snippet."],
    },
    example: {
      react: `<Chart label="Visits by day" data={days} x="day" y="visits">
  <ChartAxis />
  <ChartAxis side={ChartSide.BOTTOM} />
  <ChartRule x={["2026-01-05", "2026-01-08"]} label="Sale" className="bg-amber-200/50" />
  <ChartLine />
  <ChartRule y={600} label="Goal" className="border-emerald-600" />
</Chart>`,
      svelte: `<Chart label="Visits by day" data={days} x="day" y="visits">
  <ChartAxis />
  <ChartAxis side={ChartSide.BOTTOM} />
  <ChartRule x={["2026-01-05", "2026-01-08"]} label="Sale" className="bg-amber-200/50" />
  <ChartLine />
  <ChartRule y={600} label="Goal" className="border-emerald-600" />
</Chart>`
    }
  },
  {
    name: "ChartTooltip", react: "extensions/chart_tooltip", svelte: "extensions/ChartTooltip",
    summary: "A card beside the marks the pointer, finger or keyboard has picked in a Chart. It lists their values, or shows your own markup.",
    css: css("chart.css"),
    notes: {
      all: [
        "Without content it shows the heading (the category or date) and each mark's colour, value and series. Your own content receives `{ value, heading, marks }`; each mark's `row` is your data, so the card can hold a picture, a table or another Chart.",
        "`preset` is TOP (above the marks), SIDE (beside them) or FOLLOW (with the pointer). Left out, it goes beside lines and horizontal bars and above everything else. It turns to the other side when there is no room.",
        "It opens in the top layer, so nothing clips or covers it, and takes no `zIndex`.",
        "The pointer passes through it, so keep links and buttons out of it: open a dialog or a DropdownB from Chart's select callback instead. Screen readers hear the picked marks from the chart itself, not from the card.",
        "`cardClass` styles the card and `className` the layer that places it. `--chart-tooltip` and `--chart-tooltip-text` colour it. A Chart inside the card needs its own `palette`.",
      ],
      react: ["The content is a node or a function of what is picked: `{({ heading, marks }) => …}`."],
      svelte: ["The content is the `children` snippet: `{#snippet children({ heading, marks })}…{/snippet}`."],
    },
    example: {
      react: `<Chart label="Sales by month" data={months} x="month" y="sales">
  <ChartAxis />
  <ChartAxis side={ChartSide.BOTTOM} />
  <ChartBars />
  <ChartTooltip preset={ChartTooltipPreset.TOP} cardClass="bg-zinc-900 text-white">
    {({ heading, marks: [{ row, label }] }) => <p>{heading}: <b>{label}</b> from {row.orders} orders</p>}
  </ChartTooltip>
</Chart>`,
      svelte: `<Chart label="Sales by month" data={months} x="month" y="sales">
  <ChartAxis />
  <ChartAxis side={ChartSide.BOTTOM} />
  <ChartBars />
  <ChartTooltip preset={ChartTooltipPreset.TOP} cardClass="bg-zinc-900 text-white">
    {#snippet children({ heading, marks: [{ row, label }] })}<p>{heading}: <b>{label}</b> from {row.orders} orders</p>{/snippet}
  </ChartTooltip>
</Chart>`
    }
  },
  {
    name: "ChartTreemap", react: "extensions/chart_treemap", svelte: "extensions/ChartTreemap",
    summary: "A treemap in a Chart: tiles that fill the plot, each as large as its value.",
    css: css("chart.css"),
    notes: {
      all: [
        "`x` names the tiles and `y` sets their area, the largest first. `colorBy` groups the tiles into blocks of one colour, each with a legend entry and a toggle.",
        "`label` writes each tile's name, clipped to the tile, or what your function returns. `tileClass(tile)` styles a tile and `tile(tile)` replaces it with your own element.",
        "In a tile's mark `heading` is the tile's name, `name` its group and `share` its part of the whole.",
        "`--chart-gap` (2px) parts the tiles and `--chart-radius` rounds them.",
      ],
      react: ["`label={(tile) => …}` and `tile={(tile) => …}` are render props."],
      svelte: ["`label` is `true` or a snippet, and `tile` a snippet; both receive the mark."],
    },
    example: {
      react: `<Chart label="Storage by folder" data={files} x="name" y="size" yFormat={(size) => \`\${size} GB\`} palette={ChartPalette.HUES}>
  <ChartLegend toggle />
  <ChartTreemap colorBy="kind" label />
  <ChartTooltip />
</Chart>`,
      svelte: `<Chart label="Storage by folder" data={files} x="name" y="size" yFormat={(size) => \`\${size} GB\`} palette={ChartPalette.HUES}>
  <ChartLegend toggle />
  <ChartTreemap colorBy="kind" label />
  <ChartTooltip />
</Chart>`
    }
  },
  {
    name: "ClearAction", react: "extensions/clear_action", svelte: "extensions/ClearAction",
    summary: "A ready-made clear (×) button for a Textbox's `action` slot. It empties the field, keeps focus in it and hides itself while the field is empty.",
    css: css("textbox.action.css"),
    notes: { all: [
      "Spread the textbox's action object onto it: `action={(control) => <ClearAction {...control} />}` (Svelte: `{#snippet action(control)}<ClearAction {...control} />{/snippet}`).",
      "Clearing fires an `input` event, so `onChange` / `bind:value` see the empty value.",
      "`className` adds classes to the button. For other markup write your own button and call `clear()`.",
    ] },
    example: {
      react: `<TextboxB label="Search" mode="search" action={(control) => <ClearAction {...control} />} />`,
      svelte: `<TextboxB label="Search" mode="search">
  {#snippet action(control)}<ClearAction {...control} />{/snippet}
</TextboxB>`
    }
  },
  {
    name: "ColorPicker", react: "color_picker", svelte: "ColorPicker",
    summary: "A colour picker: a saturation and brightness pad, a hue slider, an optional opacity slider, optional swatches and a hex text box of your own. The value is a hex string.",
    css: css("color_picker.css", "slider.css") + ", plus the stylesheet of the Textbox you pass as `field`",
    notes: {
      all: [
        "`value` is a hex string: `#rrggbb`, or `#rrggbbaa` with `alpha`, which adds the opacity slider. Short forms (`#abc`, `#abcd`) are read too; changes report the full form. The hue is kept while the colour is grey or black, so the hue slider never jumps back to red.",
        "Drag on the pad, or focus its marker and use the keys: Left and Right change the saturation, Up and Down the brightness, Shift makes the steps 10%, Home and End set no and full saturation, Page Up and Page Down step the brightness. The hue and opacity are Sliders and take the arrow keys too.",
        "`swatches` is a list of hex colours shown as buttons; the one matching the value is pressed (`aria-pressed`).",
        "`field` renders a hex box: spread the props it receives onto TextboxA, B or C. A valid hex applies as soon as it is typed; leaving the box rewrites it in full.",
        "`name` adds a hidden input carrying the hex, for forms.",
        "`padLabel`, `hueLabel`, `alphaLabel` and `fieldLabel` name the parts for screen readers (English defaults); `padText(saturation, brightness)` words the pad's value.",
        "To open it from a button, put it in a DropdownB's `menu`.",
      ],
      react: ["`onChange(value)` fires on every change, drags included."],
      svelte: ["`value` works with `bind:value`; the callback is `onchange`."],
    },
    example: {
      react: `<ColorPicker label="Accent" value={accent} onChange={setAccent} />

<ColorPicker label="Label colour" value={colour} onChange={setColour} alpha swatches={["#ef4444", "#f59e0b", "#10b981", "#3b82f6"]}
  field={(input) => <TextboxB {...input} />} />`,
      svelte: `<ColorPicker label="Accent" bind:value={accent} />

<ColorPicker label="Label colour" bind:value={colour} alpha swatches={["#ef4444", "#f59e0b", "#10b981", "#3b82f6"]}>
  {#snippet field(input)}<TextboxB {...input} />{/snippet}
</ColorPicker>`
    }
  },
  {
    name: "Combobox", react: "combobox", svelte: "Combobox",
    summary: "A text box that filters a list as you type (autocomplete). Options are a fixed list filtered by label, or an async lookup such as an API call; you render the text box.",
    css: css("combobox.css", "dropdown.b.css", "spinner.css") + ", plus the stylesheet of the Textbox you pass as `field`",
    notes: { all: [
      "`field` is required: spread the props it receives (`{...input}`) onto TextboxA/B/C or SearchField. They carry the label, the combobox ARIA attributes and the list anchor; typing, focus and keys are read from the wrapper, so SearchField with a ClearAction works too.",
      "`options` is either `{ value, label }[]`, filtered by label, or `(query, signal) => options | Promise<options>`. Async lookups wait `delay` ms (default 250) after the last keystroke, and a newer query aborts the older request through `signal`.",
      "`minLength` keeps the list closed until enough characters are typed. Picking an option fills the text box with its label and calls `onChange(value, option)`; `value` marks the selected option.",
      "While a lookup runs, the current results stay visible and `loading` renders at the bottom of the list (default: \"Loading\" and a Spinner). `empty(query)` replaces \"No matches\"; `failure(error, retry)` replaces the error line, and only a custom `failure` adds a Retry.",
      "`option(option, active)` renders each row. Arrow keys move through the list, Enter picks, Escape closes it without closing a surrounding dialog.",
      "The list is a DropdownB anchored to the text box: it opens in the top layer, so no scroll container or dialog can clip it, matches the box's width, and flips to the other side when there is no room. `preset={DropdownBPreset.TOP}` opens it above.",
      "`value` can be a list of values instead: the list then takes several picks (`aria-multiselectable`), marks every option in it, and stays open after a pick, clearing what was typed. `onChange(value, option)` reports the option picked; add it to your list, or take it out when it was already there. MultiSelect does this for you and shows the picks as chips.",
      "`lead` renders inside the box before the typed text, such as chips, an icon or a prefix. It reaches the Textbox through the props `field` spreads, so pass it on with them.",
      "Only the text box drives the list. Focus and keys in other controls inside the box, such as an action button or a chip's remove button, leave it alone.",
    ], svelte: ["Supports `bind:value`; the callback is `onchange`. With a list `value`, a pick also adds or removes the option's value in it, so `bind:value` works there too."] },
    example: {
      react: `<Combobox label="Person" options={(query, signal) => api.people(query, { signal })} onChange={(id) => setPerson(id)}
  field={(input) => <SearchField {...input} action={(control) => <ClearAction {...control} />} field={(box) => <TextboxA {...box} />} />} />`,
      svelte: `<Combobox label="Person" options={(query, signal) => api.people(query, { signal })} bind:value={person}>
  {#snippet field(input)}<TextboxB {...input} />{/snippet}
</Combobox>`
    }
  },
  {
    name: "CursorPagination", react: "extensions/cursor_pagination", svelte: "extensions/CursorPagination",
    summary: "Previous / Next paging for cursor-based APIs, where the total page count is unknown. ResourceTable draws it by default when `cursor` is set.",
    css: css("pagination.css"),
    notes: {
      all: [
        "`page` is the zero-based index of the page shown (keep a stack of cursors and use its depth); Previous is disabled on page 0 and Next while `hasNext` is false.",
        "A page size select shows only when you pass the page size callback; `pageSizes` defaults to 10, 20, 50 and 100.",
        "Its root is a `<nav>` named by `label` (\"Pagination\").",
      ],
      react: ["In ResourceTable spread the pager props onto it: `pager={(paging) => <CursorPagination {...paging} />}`."],
      svelte: ["In ResourceTable spread the pager props onto it: `{#snippet pager(paging)}<CursorPagination {...paging} />{/snippet}`."],
    },
    example: {
      react: `<CursorPagination page={cursors.length - 1} hasNext={!!response.nextCursor} onPage={(to) => (to < cursors.length - 1 ? back() : forward(response.nextCursor))} />`,
      svelte: `<CursorPagination page={cursors.length - 1} hasNext={!!response.nextCursor} onpage={(to) => (to < cursors.length - 1 ? back() : forward(response.nextCursor))} />`
    }
  },
  {
    name: "DatePicker", react: "date_picker", svelte: "DatePicker",
    summary: "An always-visible Calendar that holds the picked date. Values are ISO dates (`YYYY-MM-DD`).",
    css: css("datepicker.css", "calendar.css"),
    notes: {
      all: [
        "It draws a Calendar's month view and passes on `locale`, `preset`, `nav`, `transition`, `weekStart`, `outsideDays`, `days`, `monthTextClass`, `todayTextClass`, `dayClass`, `dayTextClass`, `weekdayTextClass`, the class props and the render props (`heading`, `monthPicker`, `yearPicker`, `weekday`, `day`, `dayMini`, `reminder`, `reminderMini`, `prev`, `next`, `today`), so it switches between the mini month and the full grid by its own width just as Calendar does. See Calendar for the layouts, reminders and `CalendarDay`.",
        "The heading has a Today button only when you pass `today`. Pass CalendarWheel as `monthPicker` and `yearPicker` to let people jump to a month or a year, such as a birth year.",
        "`locale` sets the month and weekday names and the first day of the week, e.g. `fr-FR`.",
        "A date whose `days` options carry its own click handler runs that handler and is not picked. Use it to refuse dates such as weekends or booked days and say why.",
      ],
      react: ["`onChange(iso)` fires when a day is picked. Without `value` it keeps its own selection."],
      svelte: ["`onchange(iso)` fires when a day is picked. Without `value` it keeps its own selection."],
    },
    example: {
      react: `<DatePicker label="Due date" formId="task" value={due} onChange={setDue} />`,
      svelte: `<DatePicker label="Due date" formId="task" value={due} onchange={(iso) => (due = iso)} />`
    }
  },
  {
    name: "DatePickerInput", react: "date_picker_input", svelte: "DatePickerInput",
    summary: "A text box that opens a DatePicker in a DropdownB popover. The box can also be typed into, in the pattern set by `format`; keystrokes that cannot lead to a real date are rejected.",
    css: css("datepicker.css", "calendar.css", "dropdown.b.css") + " and the stylesheet of the Textbox you pass as `field`",
    notes: { all: [
      "`field` is required: it renders the text box, so only the Textbox you choose ends up in your bundle. Spread the props it receives (`formId`, `label`, `value`, `maxLength`, `guard`, the popup ARIA attributes, the anchor `style` and the input/blur handlers) onto it, exactly like PhoneField's `field`.",
      "The calendar opens when the box is focused or clicked and closes when a day is picked, on Escape, or when focus leaves the field. It sits in the top layer, anchored to the box, so no scroll container or dialog can clip it; `preset={DropdownBPreset.TOP}` opens it above, and it flips when there is no room. `menuClass` styles the popover.",
      "`format` (default `\"YYYY-MM-DD\"`) is the pattern shown and typed in the box, built from `YYYY`, `MM` and `DD` and any separators, e.g. `\"MM/DD/YYYY\"` or `\"DD.MM.YYYY\"`. Separators are inserted as you type (typing `01011960` gives `01/01/1960`, and pastes are separated the same way); typing one yourself is ignored. A keystroke is refused unless the text can still become a real date: no month 13, no day 32, no 30 February, and no 29 February once a non-leap year is typed. Text left incomplete reverts on blur.",
      "Values are ISO dates whatever the `format`; `onChange` fires when a day is picked or a valid date is typed.",
      "The popup is narrower than 30rem, so its calendar is the mini month, with reminders from `days` as dots. `calendarPreset` is the calendar's `preset`, because `preset` places the popover. `days`, `nav`, `transition`, `weekStart`, `outsideDays`, `monthTextClass`, `todayTextClass`, `dayClass`, `dayTextClass`, `weekdayTextClass`, `monthPicker`, `yearPicker`, `reminder`, `reminderMini`, `today` and the other render props reach the calendar unchanged; see Calendar.",
    ] },
    example: {
      react: `<DatePickerInput label="Due date" formId="task" value={due} onChange={setDue} field={(input) => <TextboxB {...input} />} />`,
      svelte: `<DatePickerInput label="Due date" formId="task" value={due} onchange={(iso) => (due = iso)}>
  {#snippet field(input)}<TextboxB {...input} />{/snippet}
</DatePickerInput>`
    }
  },
  {
    name: "DateRangePicker", react: "date_range_picker", svelte: "DateRangePicker",
    summary: "An always-visible Calendar that picks a range of dates with two clicks on one month view. Values are `{ from, to }` ISO dates (`YYYY-MM-DD`).",
    css: css("daterangepicker.css", "calendar.css"),
    notes: {
      all: [
        "The first click picks one end and the second the other, in either order: the earlier date becomes `from`. In between, the pointer or keyboard focus previews the range, and Escape cancels it. A click after a finished range starts a new one; clicking the same day twice picks a one-day range.",
        "It draws one Calendar month view and passes on `locale`, `preset`, `nav`, `transition`, `weekStart`, `outsideDays`, `days`, `monthTextClass`, `todayTextClass`, `dayClass`, `dayTextClass`, `weekdayTextClass`, the class props and the render props (`heading`, `monthPicker`, `yearPicker`, `weekday`, `day`, `dayMini`, `reminder`, `reminderMini`, `prev`, `next`, `today`). It switches between the mini month and the full grid by its width, like Calendar. See Calendar for `CalendarDay`.",
        "Both ends are Calendar's `selected` dates, filled with `--calendar-selected`. The band between them is a class on each day's cell from `rangeClass(day, mark)`, called for every day with a `DateRangeMark`: `inRange` (the date is in the range, ends included; hidden outside days never are), `start`, `end`, and `preview` (one end is picked and the range runs to the day under the pointer or focus). It returns a class string, or `false`, `null` or `undefined` for none, and is joined with your `dayClass`. The default returns frontail's `daterange-day`, `daterange-start`, `daterange-end` and `daterange-preview`: a band at the height of the numbers in the mini month, half a cell wide at each end, the whole cell in the full grid, and a ring on the previewed end; `--daterange-band` sets its colour. Pass your own to draw any look with Tailwind classes, e.g. `rangeClass={(day, mark) => mark.inRange && (mark.start || mark.end ? \"bg-rose-200\" : \"bg-rose-50\")}`; the default classes are then left out.",
        "Outside days are shown, as in Calendar, so a range that runs into the next or previous month carries on across them; `outsideDays={false}` leaves them out and they are never in range.",
        "A date whose `days` options carry its own click handler runs that handler and becomes neither end: use it to refuse booked or closed days and say why. A range can still span such a date.",
        "Children render in a footer below the calendar, such as preset buttons that set `value`.",
      ],
      react: ["`onInput(range)` fires on every click, with `to` empty after the first, and with the previous range when Escape cancels; `onChange(range)` fires once both ends are picked. Without `value` it keeps its own range. Setting `value` to a different range while one end is picked cancels the pick."],
      svelte: ["`oninput(range)` fires on every click, with `to` empty after the first, and with the previous range when Escape cancels; `onchange(range)` fires once both ends are picked. Without `value` it keeps its own range. Setting `value` to a different range while one end is picked cancels the pick."],
    },
    example: {
      react: `<DateRangePicker label="Stay" value={stay} onChange={setStay} />`,
      svelte: `<DateRangePicker label="Stay" value={stay} onchange={(range) => (stay = range)} />`
    }
  },
  {
    name: "DateRangePickerInput", react: "date_range_picker_input", svelte: "DateRangePickerInput",
    summary: "A text box that opens a DateRangePicker in a DropdownB popover. The box shows and accepts both dates, `from` then `to`, in the pattern set by `format` joined by `separator`; keystrokes that cannot lead to real dates are rejected.",
    css: css("daterangepicker.css", "calendar.css", "dropdown.b.css") + " and the stylesheet of the Textbox you pass as `field`",
    notes: { all: [
      "`field` is required: it renders the text box, so only the Textbox you choose ends up in your bundle. Spread the props it receives onto it, exactly like DatePickerInput's `field` (the same `DateInput` type).",
      "The popup opens when the box is focused or clicked. The first click on a day writes the start and the separator into the box, and the popup stays open; the second click fills in the other end, in date order, and closes it. Escape cancels a pick in progress first and closes the popup when none is; leaving the field closes it too and drops a pick in progress. Focus stays in the box while you click days.",
      "`format` (default `\"YYYY-MM-DD\"`) is the pattern of each date and `separator` (default `\" – \"`) the text between them, e.g. `format=\"DD.MM.YYYY\" separator=\" to \"`. The separators are inserted as you type, including `separator` once the first date is complete, so typing sixteen digits fills both dates; typing a separator yourself is ignored. A keystroke is refused unless both dates can still be real dates. On blur two typed dates are put in order and committed, an empty box commits an empty range, and anything incomplete reverts.",
      "Values are `{ from, to }` ISO dates whatever the `format`. `onChange` fires when a range is picked or typed.",
      "The popup is as wide as DatePickerInput's, narrower than 30rem, so its calendar is the mini month. `rangeClass` and `outsideDays` are DateRangePicker's; `rangeClass` draws the band (see DateRangePicker). `calendarPreset` is the calendar's `preset`, because `preset` places the popover (`DropdownBPreset.TOP` opens it above; it flips when there is no room). `menuClass` styles the popover and `pickerClass` the picker inside it. `days`, `nav`, `transition`, `weekStart`, the text-class functions, `monthPicker`, `yearPicker`, `today` and the other render props reach the calendar unchanged.",
    ] },
    example: {
      react: `<DateRangePickerInput label="Stay" formId="booking" value={stay} onChange={setStay} field={(input) => <TextboxB {...input} />} />`,
      svelte: `<DateRangePickerInput label="Stay" formId="booking" value={stay} onchange={(range) => (stay = range)}>
  {#snippet field(input)}<TextboxB {...input} />{/snippet}
</DateRangePickerInput>`
    }
  },
  {
    name: "Digitbox", react: "digitbox", svelte: "Digitbox",
    summary: "One box per character for verification codes. Focus moves to the next box as the user types.",
    css: css("digitbox.css"),
    notes: { all: ["With `name`, the combined value is submitted once under that name through a hidden input.", "`isNumeric={false}` allows letters.", "Boxes shrink to fit a narrow container."] },
    example: {
      react: `<form><Digitbox label="Code" formId="verify" name="code" digits={6} onChange={() => submit()} /></form>`,
      svelte: `<form><Digitbox label="Code" formId="verify" name="code" digits={6} on:change={() => submit()} /></form>`
    }
  },
  {
    name: "Disclosure", react: "disclosure", svelte: "Disclosure",
    summary: "A section that collapses to zero height or width behind a clickable summary. Stack several for an accordion, or use a side preset for a collapsible sidebar.",
    css: css("disclosure.css") + ", plus frontail utilities `layouts.css` (for `with-navbar`) and `modal.css` (for `ghost-node`)",
    notes: {
      all: [
        "It is a `with-navbar` grid: the summary sits in `main-content` and the collapsing region in the nav area that `preset` names. `DisclosurePreset.BOTTOM` (default) opens below the summary and `TOP` above it, animating height; `LEFT` and `RIGHT` open beside it, animating width.",
        "The region resizes to 0 instead of sliding away, so whatever sits next to it moves as it opens and closes. Give the body a fixed size with `bodyClass` (e.g. `w-56`) if its own text should not reflow while it collapses.",
        "The open state lives in a hidden checkbox, so it opens and closes without JavaScript, and any `<label for={id}>` on the page toggles it. Pass `id` to know the id in advance.",
        "`summary` is a string, rendered as a full-width header with a turning chevron, or your own element, which receives the checkbox id and whether it is open; put a `<label for={id}>` in it. For a sidebar, put your page in `summary` and the toggle label wherever you like.",
        "`open` sets the state from code and `onToggle` reports changes. For an accordion that keeps one section open at a time, give every section the same `name` (see the recipe): the switch becomes a radio in that group, so opening one closes the others without any state of yours, and clicking the open one closes it. `onToggle` still fires on both the opening and the closing section.",
        "With `name`, a custom `summary` receives the id to target, which points at a hidden close radio while the section is open; always use the id it is given.",
        "`chevron` replaces the arrow; a string keeps the turning wrapper.",
        "`mount` decides when the content renders: `\"always\"` (default) with the page, `\"lazy\"` the first time the section opens and from then on, `\"shown\"` only while it is open, removed once the closing transition ends.",
        "Disclosure never fetches and draws no loading or error state. Content that fetches when it mounts fetches on first open with `\"lazy\"` and on every open with `\"shown\"`; to fetch again on each open while staying mounted, read `open` from `children` and fetch when it turns true.",
      ],
      react: ["`children` is your content, or a function that receives `open`."],
      svelte: ["The callback is `ontoggle`, and `open` works with `bind:open`. Write the content as plain children, or as `{#snippet children(open)}…{/snippet}` to receive whether the section is open."]
    },
    example: {
      react: `<Disclosure summary="Shipping">
  <p className="pb-3 text-sm text-zinc-600">Orders ship within two working days.</p>
</Disclosure>

<Disclosure summary="Order history" mount="lazy">
  <OrderHistory />
</Disclosure>`,
      svelte: `<Disclosure summary="Shipping">
  <p class="pb-3 text-sm text-zinc-600">Orders ship within two working days.</p>
</Disclosure>

<Disclosure summary="Order history" mount="lazy">
  <OrderHistory />
</Disclosure>`
    }
  },
  {
    name: "Dropdown", react: "dropdown", svelte: "Dropdown",
    summary: "A trigger that opens your own menu markup. It holds no value; use Select for form values.",
    css: css("dropdown.css") + " and frontail utilities `modal.css` and `layouts.css`",
    notes: { all: ["`preset` picks the direction (DropdownPreset.BOTTOM, TOP, LEFT, RIGHT); `interact` picks hover, click or both.", "`clickOut` adds a backdrop that closes the menu on an outside click (click mode only).", "Style the menu box with `innerModalClass`."], react: ["`menu` is an array of nodes; `children` is the trigger."], svelte: ["Pass the menu as a `menu` snippet; the tag's children are the trigger."] },
    example: {
      react: `<Dropdown preset={DropdownPreset.BOTTOM} interact={Interact.CLICK} clickOut innerModalClass="border border-zinc-200 p-1"
  menu={["Profile", "Sign out"].map((item) => <button key={item} className="block w-full px-3 py-1.5 text-left hover:bg-zinc-100">{item}</button>)}>
  <span className="field-box">Account</span>
</Dropdown>`,
      svelte: `<Dropdown preset={DropdownPreset.BOTTOM} interact={Interact.CLICK} clickOut innerModalClass="border border-zinc-200 p-1">
  {#snippet menu()}
    {#each ["Profile", "Sign out"] as item (item)}<button class="block w-full px-3 py-1.5 text-left hover:bg-zinc-100">{item}</button>{/each}
  {/snippet}
  <span class="field-box">Account</span>
</Dropdown>`
    }
  },
  {
    name: "DropdownB", react: "dropdown.b", svelte: "DropdownB",
    summary: "A trigger button that opens your own menu markup in a popover. The menu sits in the top layer, so a scrolling box or a dialog never clips it, and it stays attached to the trigger when the page or a box scrolls.",
    css: css("dropdown.b.css"),
    notes: { all: ["`preset` picks the side (DropdownBPreset.BOTTOM, BOTTOM_END, TOP, TOP_END, LEFT, RIGHT); the menu flips to the other side when there is no room.", "Click only: an outside click or Escape closes it, and opening another popover menu closes this one.", "`menu` receives `close`; call it from an item to close the menu.", "`label` is the trigger's aria-label; set it when the trigger shows only an icon.", "`stretch` makes the menu at least as wide as the trigger.", "Pass `anchor` instead of the trigger content to anchor the menu to your own control, such as a text box: it receives `{ menuId, open, style }`; put `style` on the control. Then there is no trigger button, the menu opens and closes only through `open`, and pressing inside it keeps focus on your control. Select, Combobox and DatePickerInput are built on DropdownB.", "Positioning is CSS anchor positioning; browsers without it get a small script that places the menu and closes it on scroll."], react: ["`children` is a function of `open` that renders the trigger's content.", "Pass `open` and `onToggle` to control it from code."], svelte: ["The default slot is a snippet of `open` that renders the trigger's content.", "`bind:open` controls it from code; `ontoggle` reports changes."] },
    example: {
      react: `<DropdownB preset={DropdownBPreset.BOTTOM_END} label="More actions" menuClass="min-w-40"
  menu={(close) => ["Rename", "Archive"].map((item) => <button key={item} type="button" onClick={close} className="block w-full rounded-lg px-3 py-1.5 text-left hover:bg-zinc-100">{item}</button>)}>
  {() => <span aria-hidden="true">⋯</span>}
</DropdownB>`,
      svelte: `<DropdownB preset={DropdownBPreset.BOTTOM_END} label="More actions" menuClass="min-w-40">
  {#snippet menu(close)}
    {#each ["Rename", "Archive"] as item (item)}<button type="button" onclick={close} class="block w-full rounded-lg px-3 py-1.5 text-left hover:bg-zinc-100">{item}</button>{/each}
  {/snippet}
  {#snippet children()}<span aria-hidden="true">⋯</span>{/snippet}
</DropdownB>`
    }
  },
  {
    name: "DualSlider", react: "dual_slider", svelte: "DualSlider",
    summary: "A range slider with a minimum and a maximum thumb.",
    css: css("slider.css"),
    notes: { all: ["Values snap to `min + n × step` (default step 1) and are rounded to the step's decimals.", "`labelPos=\"o\"` shows the values outside the bar in fixed-width labels; `\"i\"` shows them inside the thumbs.", "`labelParse` formats the shown value, e.g. `(n) => `$${n}``.", "The current value is `\"min,max\"` on the hidden input (the ref). It is empty until a thumb first moves, so read an empty value as the full range.", "Pressing or tapping the track moves the nearest thumb there, and the same press can go on dragging it. A thumb never reaches or passes the other: moves that would are ignored.", "Touch: each thumb follows the finger that took it, so two fingers can move both thumbs at once. A swipe up or down that starts on the track scrolls the page and leaves the values alone; keep `touch-pan-y` if you replace the track's styles."], react: ["`onInput` fires while a thumb moves. `onChange` receives the `\"min,max\"` string when a drag, press or tap ends."], svelte: ["`on:input` fires while a thumb moves. `on:change` has the `\"min,max\"` string in `event.detail` when a drag, press or tap ends."] },
    example: {
      react: `<DualSlider label="Price" formId="filters" min={0} max={500} step={10} labelPos="o" labelParse={(n) => \`$\${n}\`} />`,
      svelte: `<DualSlider label="Price" formId="filters" min={0} max={500} step={10} labelPos="o" labelParse={(n) => \`$\${n}\`} />`
    }
  },
  {
    name: "FieldGuide", react: "field_guide", svelte: "FieldGuide",
    summary: "Help text for a field. Text taller than `limit` is clipped with a fade and an animated See more / See less toggle; shorter text shows in full with no toggle.",
    css: css("field_guide.css"),
    notes: { all: ["`limit` is in rem (default 3, about three lines).", "Overflow is measured by one shared ResizeObserver, so it is cheap to use many."] },
    example: {
      react: `<FieldGuide text="We send a confirmation link to this address. It expires after 24 hours." limit={2} expand="Read more" />`,
      svelte: `<FieldGuide text="We send a confirmation link to this address. It expires after 24 hours." limit={2} expand="Read more" />`
    }
  },
  {
    name: "FileViewer", react: "file_viewer", svelte: "FileViewer",
    summary: "Previews a file by type: image, video, PDF, HTML, text, or a fallback card for anything else.",
    css: css("file_viewer.css"),
    notes: { all: ["The kind is inferred from `type` (MIME) and `name`; pass `kind` to force it.", "Pass `content` to show text you already have without fetching `src`.", "`prev`/`next` with `onPrev`/`onNext` add arrows for browsing a list.", "Give it a sized parent; it fills it."] },
    example: {
      react: `<div className="h-80"><FileViewer src={file.url} name={file.name} type={file.mime} fallback="No preview for this file type." /></div>`,
      svelte: `<div class="h-80"><FileViewer src={file.url} name={file.name} type={file.mime} fallback="No preview for this file type." /></div>`
    }
  },
  {
    name: "FilterRow", react: "extensions/filter_row", svelte: "extensions/FilterRow",
    summary: "A search box plus filter controls that share one row and wrap behind a \"More filters\" toggle when space runs out.",
    css: css("filter_row.css", "field.css") + ", plus `select.css` for Selects in the row",
    notes: { all: ["`sizes` describes each control in `controls` (use the presets in the `filters` module); `controls(slot)` must give control `i` the class `filter-slot` and the style `slot(i)`. Without both the controls overlap the toggles.", "The More filters toggle only appears when the controls wrap past one line; FilterRow knows the width at which that happens from `sizes`, so it costs no layout measurement. A custom `toggle` should keep the `filter-toggle` class to get this.", "`applied` highlights the toggle; `clearable` + `onClear` shows a Clear button; `onRefresh` adds a refresh button and `refreshing` spins it.", "`id` must be unique on the page."] },
    example: {
      react: `<FilterRow id="people" query={query} onInput={setQuery} sizes={[FILTER_SIZE]} applied={!!role} clearable={!!query || !!role}
  onClear={() => { setQuery(""); setRole(""); }}
  controls={(slot) => <Select label="Role" className="filter-slot" style={slot(0)} options={roles} value={role} clearable onChange={setRole} />} />`,
      svelte: `<FilterRow id="people" {query} oninput={(text) => (query = text)} sizes={[FILTER_SIZE]} applied={!!role} clearable={!!query || !!role}
  onclear={() => { query = ""; role = ""; }}>
  {#snippet controls(slot)}
    <Select label="Role" className="filter-slot" style={slot(0)} options={roles} value={role} clearable onchange={(value) => (role = value)} />
  {/snippet}
</FilterRow>`
    }
  },
  {
    name: "GridView", react: "grid_view", svelte: "GridView",
    summary: "A masonry grid of your own tiles, kept in order across columns.",
    css: css("grid_view.css"),
    notes: { all: ["Columns follow the container width (1 below 28rem, up to 7 when very wide); `columns` forces a count.", "For a long grid, `cardClass=\"lazy-paint\"` (frontail) lets the browser skip drawing off-screen tiles while they stay in the page; see LongList for what it clips."], react: ["`childrens` is a record of key → node.", "`onScrollEnd` fires when the user scrolls to the bottom, for infinite loading."], svelte: ["`childrens` is an array of `[key, snippet]`."] },
    example: {
      react: `<GridView className="h-96" cardClass="rounded-lg" childrens={Object.fromEntries(photos.map((photo) => [photo.id, <img src={photo.url} alt="" className="rounded-lg" />]))} />`,
      svelte: `{#snippet tile()}<div class="h-24 rounded-lg bg-indigo-200"></div>{/snippet}
<GridView className="h-96" cardClass="rounded-lg" childrens={[["a", tile], ["b", tile]]} />`
    }
  },
  {
    name: "ImageCarousel", react: "image_carousel", svelte: "ImageCarousel",
    summary: "A 3D carousel with arrows, optional autoplay, dot indicators and a progress loader.",
    css: css("image_carousel.css") + ", plus `linear_loader.css` for `loader`, and frontail utilities `3d.css`, `layouts.css` and `modal.css`",
    notes: { all: ["Slides need an intrinsic width (an image, or a box like `w-96 max-w-full`); `w-full` slides collapse.", "Side slides are pushed about 250px outward, so give it a full-width row, not a narrow column.", "`timeout` (seconds) enables autoplay; `cursor_color` enables the arrows and colours them.", "`loader` paints a bar that fills over `timeout` seconds and restarts on every slide change; `fill_color` colours the bar and `empty_color` the track; `preset` (LoaderPreset, LINEAR by default) picks the loader style. Clicking it pauses or resumes autoplay."] },
    example: {
      react: `<div className="h-56"><ImageCarousel timeout={4} className="h-full" cursor_color="text-zinc-700" indicators={{ indicated_color: "bg-indigo-600", dormant_color: "bg-zinc-300" }}
  images={photos.map((photo) => [photo.id, <img src={photo.url} alt="" className="h-full rounded-xl" />])} /></div>`,
      svelte: `{#snippet first()}<img src="/a.jpg" alt="" class="h-full rounded-xl" />{/snippet}
{#snippet second()}<img src="/b.jpg" alt="" class="h-full rounded-xl" />{/snippet}
<div class="h-56"><ImageCarousel timeout={4} className="h-full" cursor_color="text-zinc-700" indicators={{ indicated_color: "bg-indigo-600", dormant_color: "bg-zinc-300" }} images={[["a", first], ["b", second]]} /></div>`
    }
  },
  {
    name: "ImageCropper", react: "image_cropper", svelte: "ImageCropper",
    summary: "A crop box over an image, moved and resized with a pointer or the arrow keys, free or locked to an aspect ratio. The `crop` module cuts the image to the crop.",
    css: css("image_cropper.css"),
    notes: {
      all: [
        "`crop` is `{ x, y, width, height }` in fractions of the image (0 to 1), so it holds for any size the image is shown at and for the full-size file. Until there is one, the box starts centred over 80% of the image; set `crop` back to undefined to centre it again.",
        "`aspect` locks the box to a width-to-height ratio in pixels, such as `1` or `16 / 9`; changing it refits the box around its centre. Leave it out for a free crop. `minSize` (0.05) is the smallest fraction of the image's width and height the box may shrink to.",
        "Drag the box to move it and a corner or an edge to resize it. The box and each corner take focus: the arrow keys move the box or resize from that corner by 1% of the image, 10% with Shift, and Escape puts back a crop while it is being dragged. The thirds grid shows while dragging or with keyboard focus.",
        "`preset={ImageCropperPreset.ROUND}` shades a circle, for avatars; pair it with `aspect={1}`. The crop itself stays a rectangle, so show the result with `rounded-full`. The image is at most `--image-cropper-max-height` (70vh) tall and never wider than its container.",
        "The texts screen readers hear are English by default; `messages` replaces any of `box`, `handle(corner)` and `value(crop)`.",
        "From the `crop` module, `cropImage(src, crop, { type?, quality?, width?, height? })` resolves to a Blob of the cropped image. An image from another origin needs CORS headers, or the browser refuses to export it. `cropPixels(crop, naturalWidth, naturalHeight)` gives whole pixels to send to a server instead, and `cropPreview(crop)` gives `backgroundSize` and `backgroundPosition` for a live preview of the crop as a background image.",
      ],
      react: ["`crop` is controlled and required, `undefined` until the image loads: `onChange(crop)` reports the starting crop and every move or resize."],
      svelte: ["`crop` works with `bind:crop`; the callback is `onchange`."],
    },
    example: {
      react: `const [crop, setCrop] = useState<CropArea>();
<ImageCropper src={photoUrl} alt="Your photo" crop={crop} onChange={setCrop} aspect={1} preset={ImageCropperPreset.ROUND} />
<button type="button" className="field-box w-auto" onClick={async () => crop && upload(await cropImage(photoUrl, crop, { width: 256 }))}>Save</button>`,
      svelte: `<script lang="ts">
  let crop: CropArea | undefined;
</script>
<ImageCropper src={photoUrl} alt="Your photo" bind:crop aspect={1} preset={ImageCropperPreset.ROUND} />
<button type="button" class="field-box w-auto" onclick={async () => crop && upload(await cropImage(photoUrl, crop, { width: 256 }))}>Save</button>`
    }
  },
  {
    name: "LongList", react: "long_list", svelte: "LongList",
    summary: "A list that stays fast when long: every item stays in the page while the browser skips drawing the ones off screen. It can load more as its end nears, showing your skeleton until the items arrive.",
    css: css("long_list.css"),
    notes: {
      all: [
        "Every item stays in the page, so find-in-page, anchor links, tab order and screen readers keep working; nothing is unmounted as you scroll. Each item is drawn with `content-visibility: auto`, so the browser skips laying out and painting items far off screen. Until an item has been drawn once it reserves `--lazy-paint-height` (4rem) and, in a horizontal list, `--lazy-paint-width` (16rem); after that the browser remembers its real size. Set them near your real item size so the scrollbar barely moves.",
        "`content-visibility` clips whatever overflows an item, so a Tooltip or a Dropdown inside one is cut off; DropdownB and everything built on it open in the top layer and are not. Safari supports it from version 18; older browsers draw every item, like a plain list. `itemClass=\"[content-visibility:visible]\"` turns it off.",
        "`load(loaded)` is called when the end of the list comes within `threshold` px (400) of the screen, with every item shown so far: `items` followed by what earlier calls returned. Return `{ skeleton, items }`: the skeleton renders at the end of the list straight away and the promise's items replace it when it resolves. It asks again while the end is still in view, so a short first page is topped up. Return `null`, `undefined` or `false`, or resolve an empty list, when there is nothing more, and it stops asking. The list is `aria-busy` while a chunk loads.",
        "A rejected promise stops loading. `failure(error, retry)` then renders after the list; calling `retry` asks again. Without `failure` nothing is shown, so catch errors in your promise to handle them another way.",
        "`items` renders first and stays yours; what `load` returns is kept by the list. To start over, for a new search for example, remount the list (see the example).",
        "`item(entry, index)` renders each item inside an `li`. `itemKey(entry, index)` keys them; the index is the default, which suits a list that only grows at its end. `end` and `empty` are opt-in text for when there is nothing more to load, shown after the items or instead of them.",
        "Vertical lists scroll with the page or with any parent that has a height and `overflow-y-auto`. `LongListPreset.HORIZONTAL` lays the items in a row; give the list or a parent a width and `overflow-x-auto`. `--long-list-gap` (0.5rem) spaces the items.",
        "frontail's `lazy-paint` utility (in `utilities/layouts.css`) applies the same `content-visibility` to any element, such as SmartGridView's or GridView's tiles through `cardClass`. Table rows cannot use it.",
      ],
      react: ["`skeleton` is any node, such as `<OrderSkeleton rows={20} />`. Remount with `key={query}` to start over."],
      svelte: ["`skeleton` is a snippet. Declare it at the top level of your markup, where your `<script>` can return it from `load`. Remount with `{#key query}…{/key}` to start over."],
    },
    example: {
      react: `<LongList key={query} label="Orders" className="h-96 overflow-y-auto" itemKey={(order) => order.id}
  load={(loaded) => ({ skeleton: <OrderSkeleton rows={20} />, items: fetchOrders(query, loaded.length, 20) })}
  item={(order) => <OrderRow order={order} />} end="No more orders" />`,
      svelte: `<script lang="ts">
  let query = "";
  const load = (loaded: readonly Order[]) => ({ skeleton: rows, items: fetchOrders(query, loaded.length, 20) });
</script>

{#snippet rows()}<OrderSkeleton count={20} />{/snippet}
{#key query}
  <LongList label="Orders" className="h-96 overflow-y-auto" itemKey={(order) => order.id} {load} end="No more orders">
    {#snippet item(order)}<OrderRow {order} />{/snippet}
  </LongList>
{/key}`
    }
  },
  {
    name: "Modal", react: "modal", svelte: "Modal",
    summary: "A dialog opened without JavaScript: a hidden checkbox holds the open state, and labels open and close it.",
    css: css("modal.css") + ", plus frontail utilities `modal.css` (for `ghost-node`)",
    notes: {
      all: [
        "`trigger` is a string, rendered as a button-styled label, or your own element, which receives the checkbox id; put a `<label for={id}>` in it. Without a trigger, open it from anywhere with `<label for={id}>` and your own `id`, or with `open`.",
        "The backdrop, the ✕ and Escape close it. `close` takes a string or your own element (it receives the id); return nothing from it to drop the ✕.",
        "`preset` (ModalPreset) places it: CENTER by default, or TOP_LEFT, TOP_MIDDLE, TOP_RIGHT, CENTER_LEFT, CENTER_RIGHT, BOTTOM_LEFT, BOTTOM_MIDDLE, BOTTOM_RIGHT.",
        "Opening moves focus into the dialog, onto the element marked `autofocus` (`autoFocus` in React) when there is one, and closing returns it to whatever opened it. Pair `autofocus` with `mount=\"shown\"` (or `\"lazy\"` in Svelte), so the element is not focused while the dialog is closed. The page behind stops scrolling while any modal is open.",
        "While it is open, the dialog takes focus back when your content removes the element that had it (a Retry button swapped for a spinner, say), so Escape and Tab keep working; it never pulls focus back from something outside the dialog that the user moved to.",
        "`open` opens or closes it from code and `onToggle` reports every change, for example to close it after a form submits.",
        "`modalClass` styles the dialog box, `wrapperClass` the full-screen layer that positions it, and `backdropClass` the backdrop (e.g. `backdrop-blur-sm`; set `--tw-modal-tint` for its colour).",
        "A dialog opened from inside another dialog already stacks above it; `zIndex` moves the whole dialog layer.",
        "`mount` decides when the content renders: `\"always\"` (default) with the page, `\"lazy\"` the first time the dialog opens and from then on, `\"shown\"` only while it is open, removed once the closing fade ends. Modal never fetches; content that fetches when it mounts fetches on first open with `\"lazy\"` and on every open with `\"shown\"`."
      ],
      react: ["`children` is your content, or a function that receives `open`."],
      svelte: ["The callback is `ontoggle`, and `open` works with `bind:open`. Write the content as plain children, or as `{#snippet children(open)}…{/snippet}` to receive whether the dialog is open."]
    },
    example: {
      react: `<Modal id="delete-file" trigger="Delete file" label="Delete file">
  <h2 className="text-lg font-semibold">Delete this file?</h2>
  <div className="mt-6 flex justify-end gap-2">
    <label htmlFor="delete-file" className="field-box cursor-pointer">Cancel</label>
    <button type="button" className="field-box" onClick={remove}>Delete</button>
  </div>
</Modal>`,
      svelte: `<Modal id="delete-file" trigger="Delete file" label="Delete file">
  <h2 class="text-lg font-semibold">Delete this file?</h2>
  <div class="mt-6 flex justify-end gap-2">
    <label for="delete-file" class="field-box cursor-pointer">Cancel</label>
    <button type="button" class="field-box" onclick={remove}>Delete</button>
  </div>
</Modal>`
    }
  },
  {
    name: "MultiSelect", react: "multi_select", svelte: "MultiSelect",
    summary: "A Combobox that keeps several picks, shown as removable chips inside the text box. With options that offer the typed text, it is a tag input.",
    css: css("multiselect.css", "combobox.css", "dropdown.b.css", "spinner.css") + ", plus the stylesheet of the Textbox you pass as `field`",
    notes: {
      all: [
        "It is a Combobox with a list `value`: `options`, `delay`, `minLength`, `preset`, `option`, `loading`, `empty`, `failure` and the class props work as they do there, and `field` is required in the same way: spread its props onto TextboxA, B or C. They include `lead`, which puts the chips in the box.",
        "`value` holds the picked options themselves (`{ value, label }`), so chips keep their labels even when the options come from an API. Picking an option adds it, picking it again removes it, and the list stays open for the next pick.",
        "`chip(option, remove)` replaces the default chip, the label and a ✕ button named \"Remove\" plus the label. Call `remove` to drop it; focus then returns to the text box. Backspace in an empty text box removes the last chip.",
        "For tags, return the typed text as an option from `options`, e.g. `(query) => query ? [{ value: query, label: query }, ...matches(query)] : all`.",
        "`name` adds a hidden input for each picked value, so a surrounding form submits them.",
      ],
      react: ["`onChange(value)` reports the new list; pass it back as `value`."],
      svelte: ["`onchange(value)` reports the new list, and `bind:value` works too. Declare `chip` inside the tag like any snippet prop."],
    },
    example: {
      react: `<MultiSelect label="Fruits" options={fruits} value={picked} onChange={setPicked} name="fruits"
  field={(input) => <TextboxB {...input} />} />`,
      svelte: `<MultiSelect label="Fruits" options={fruits} bind:value={picked} name="fruits">
  {#snippet field(input)}<TextboxB {...input} />{/snippet}
</MultiSelect>`
    }
  },
  {
    name: "OffsetPaginationA", react: "extensions/offset_pagination.a", svelte: "extensions/OffsetPaginationA",
    summary: "Previous / \"Page 3 of 12\" / Next paging, with an optional page size select. ResourceTable's default pager.",
    css: css("pagination.css"),
    notes: {
      all: [
        "`page` is zero-based and `pages` is the page count. `pageText` replaces the \"Page 3 of 12\" text and receives both.",
        "A page size select shows only when you pass the page size callback; `pageSizes` defaults to 10, 20, 50 and 100.",
        "Use OffsetPaginationB when the user should be able to type a page number.",
      ],
      react: ["In ResourceTable it is the default; pass `pager={(paging) => <OffsetPaginationA {...paging} buttonClass=\"px-4\" />}` to give it other props."],
      svelte: ["In ResourceTable it is the default; pass `{#snippet pager(paging)}<OffsetPaginationA {...paging} buttonClass=\"px-4\" />{/snippet}` to give it other props."],
    },
    example: {
      react: `<OffsetPaginationA page={page} pages={pages} onPage={setPage} pageSize={size} onPageSize={(next) => { setSize(next); setPage(0); }} />`,
      svelte: `<OffsetPaginationA {page} {pages} onpage={(to) => (page = to)} pageSize={size} onpagesize={(next) => { size = next; page = 0; }} />`
    }
  },
  {
    name: "OffsetPaginationB", react: "extensions/offset_pagination.b", svelte: "extensions/OffsetPaginationB",
    summary: "Paging where the page number is a field: the user types a page and presses Enter, or steps with the arrow keys. Previous and Next stay beside it.",
    css: css("pagination.css"),
    notes: {
      all: [
        "Enter or leaving the field jumps to the typed page, clamped to 1…`pages`; Escape or an empty field restores the current page. Letters are dropped as they are typed.",
        "ArrowUp and ArrowDown move one page at a time and report each step right away. Enter never submits a surrounding form.",
        "`pageCaption` (\"Page\") and `pageTotal(pages)` (\"of 12\") replace the text around the field; `inputClass` styles the field.",
        "A page size select shows only when you pass the page size callback.",
      ],
      react: ["In ResourceTable: `pager={(paging) => <OffsetPaginationB {...paging} />}`."],
      svelte: ["In ResourceTable: `{#snippet pager(paging)}<OffsetPaginationB {...paging} />{/snippet}`."],
    },
    example: {
      react: `<ResourceTable columns={columns} rows={rows} page={page} pages={pages} from={from} to={to} total={total} onPage={setPage}
  pager={(paging) => <OffsetPaginationB {...paging} />} />`,
      svelte: `<ResourceTable {columns} {rows} {page} {pages} {from} {to} {total} onpage={(to) => (page = to)}>
  {#snippet pager(paging)}<OffsetPaginationB {...paging} />{/snippet}
</ResourceTable>`
    }
  },
  {
    name: "Panel", react: "panel", svelte: "Panel",
    summary: "A pane the user drags to resize, from the top, bottom, left or right: a sheet over your content, or a split pane beside it.",
    css: css("panel.css"),
    notes: { all: ["Put it in a positioned parent with a fixed height; it fills it.", "`layout` decides how the pane meets your content, by CSS alone: `PanelLayout.OVERLAY` (the default) lays it over the content as a sheet; `PanelLayout.SPLIT` gives it its share of the space and shrinks the content beside it, the border between them acting as a divider; `PanelLayout.AUTO` is a split when the Panel is at least 48rem wide and a sheet when narrower. Dragging, `ratio` and `default_ratio` work the same in every layout.", "For LEFT and TOP the pane comes before the content in the markup, so Tab follows what you see.", "`default_ratio` is a CSS size (`\"40%\"`) or the index of a lock point in `ratio`.", "`ratio` alternates bounds, comparators and lock points: `[0, \"<=\", 0.25, \"<\", 0.5, \"<=\", 0.75, \"<=\", 1]` snaps to 25% below half and 75% above it; `\"x\"` as a lock point means stay where dropped."], svelte: ["Main content is the default slot; the drawer content is the `modal` slot."] },
    example: {
      react: `<div className="relative h-96">
  <Panel preset={PanelPreset.BOTTOM} default_ratio="40%" modalClass="bg-white" modal={<p className="p-4">Details</p>}>
    <main className="h-full p-4">Main content</main>
  </Panel>
</div>

<div className="h-96">
  <Panel preset={PanelPreset.LEFT} layout={PanelLayout.SPLIT} default_ratio="30%" modalClass="bg-white" modal={<nav className="p-4">Files</nav>}>
    <main className="h-full overflow-auto p-4">Editor</main>
  </Panel>
</div>`,
      svelte: `<div class="relative h-96">
  <Panel preset={PanelPreset.BOTTOM} default_ratio="40%" modalClass="bg-white">
    <main class="h-full p-4">Main content</main>
    <svelte:fragment slot="modal"><p class="p-4">Details</p></svelte:fragment>
  </Panel>
</div>

<div class="h-96">
  <Panel preset={PanelPreset.LEFT} layout={PanelLayout.SPLIT} default_ratio="30%" modalClass="bg-white">
    <main class="h-full overflow-auto p-4">Editor</main>
    <svelte:fragment slot="modal"><nav class="p-4">Files</nav></svelte:fragment>
  </Panel>
</div>`
    }
  },
  {
    name: "PasswordField", react: "password_field", svelte: "PasswordField",
    summary: "A password field: wires a Textbox with `secret` on, password autocomplete, no spellcheck and a 64-character limit. You pass the Textbox (`field`) and, if you want one, the show/hide button (`action`).",
    css: "the chosen textbox's stylesheet (`textbox.a.css` or `textbox.b.css`) plus `textbox.action.css` when you pass an `action`",
    notes: { all: [
      "`field` is required: spread the props it receives onto any Textbox (`{...input}`), exactly like DatePickerInput's `field`. Nothing is rendered by default, so only the Textbox you choose is bundled.",
      "There is no show/hide button unless you pass one: `action` goes to the textbox, so pass RevealAction (or your own button) there.",
      "Everything else is passed to the textbox, so its props (`error`, `formId`, `revealed`, `boxClass`, …) work here too.",
      "Use `autoComplete=\"new-password\"` (Svelte: `autocomplete`) on sign-up and change-password forms.",
      "For a show/hide toggle on any other field, set `secret` on the textbox directly.",
    ], svelte: ["`onchange` receives the new value; `bind:revealed` tracks whether it is shown."], react: ["`onChange` receives the new value as a string."] },
    example: {
      react: `<PasswordField label="Password" formId="signup" autoComplete="new-password" value={password} error={issue} onChange={setPassword}
  action={(control) => <RevealAction {...control} />} field={(input) => <TextboxB {...input} />} />`,
      svelte: `{#snippet reveal(control)}<RevealAction {...control} />{/snippet}

<PasswordField label="Password" formId="signup" autocomplete="new-password" value={password} error={issue} onchange={(value) => (password = value)} action={reveal}>
  {#snippet field(input)}<TextboxB {...input} />{/snippet}
</PasswordField>`
    }
  },
  {
    name: "PhoneField", react: "phone_field", svelte: "PhoneField",
    summary: "A country dial-code picker with flags plus a number box. The value is digits only, dial code first (`61412345678`).",
    css: css("phone_field.css", "field.css", "select.css", "dropdown.b.css") + ", plus the stylesheet of any Textbox passed as `field`",
    notes: { all: [
      "By default the number box is a plain rounded input with the label above and the error below.",
      "Pass `field` to render the number box with any Textbox instead: spread the props it receives (`label`, `value`, `error`, `maxLength`, `mode`, autocomplete and the input/blur handlers) onto the textbox. The textbox then shows the label and error, and the country picker restyles itself to match TextboxA, B or C.",
      "The country menu opens above by default; pass `preset={DropdownBPreset.BOTTOM}` near the top of a page (it also flips by itself when there is no room).",
      "Validate with `phoneIssue(value)` from the `phone` module; `countries` limits or reorders the list.",
    ] },
    example: {
      react: `<PhoneField label="Phone" formId="contact" value={phone} error={phoneIssue(phone)} onChange={setPhone} />
<PhoneField label="Mobile" formId="contact" value={mobile} onChange={setMobile} field={(input) => <TextboxB {...input} />} />`,
      svelte: `<PhoneField label="Phone" formId="contact" value={phone} error={phoneIssue(phone)} onchange={(value) => (phone = value)} />
<PhoneField label="Mobile" formId="contact" value={mobile} onchange={(value) => (mobile = value)}>
  {#snippet field(input)}<TextboxB {...input} />{/snippet}
</PhoneField>`
    }
  },
  {
    name: "QrCode", react: "qr_code", svelte: "QrCode",
    summary: "Renders text or a URL as a scalable QR code SVG.",
    css: css("qr_code.css"),
    notes: { all: ["Needs the `qrcode-generator` peer dependency.", "Size it with `className` (e.g. `w-40`).", "`level` is error correction (L, M, Q, H); `quiet` is the margin in modules."] },
    example: {
      react: `<QrCode value="https://example.com/invite/42" label="Invite link" className="w-40" />`,
      svelte: `<QrCode value="https://example.com/invite/42" label="Invite link" className="w-40" />`
    }
  },
  {
    name: "RadioGroup", react: "radio_group", svelte: "RadioGroup",
    summary: "One choice from a set of options, drawn the same in every browser: the native radios stay hidden and a mark you pick (a dot, a fill, or a check or cross in a circle or square) shows the choice. Options sit in a row, a column or a grid two wide or two tall, plain or bordered; with letters inside the marks it builds quiz questions and bubble answer sheets.",
    css: css("radio_group.css", "field.css"),
    notes: {
      all: [
        "`options` are `{ value, label?, mark?, disabled? }`: `label` is the text beside the mark, `mark` is short text drawn inside it (a letter such as A). Screen readers name each option by its `label`, else its `mark`, else its `value`. An option without `label` shows only its mark, as on an answer sheet.",
        "`preset` (RadioPreset) picks the mark: DOT (default), FILL (the whole mark shades in; suits letters), CIRCLE_CHECK, CIRCLE_X, SQUARE_CHECK, SQUARE_X. A letter inside the mark hides once a dot, check or cross covers it, and turns white on FILL.",
        "`layout` (RadioLayout) places the options on a grid: COLUMN (default), ROW (one column per option), TWO_COLUMNS (two wide, as many rows as needed) or TWO_ROWS (two tall, filled row by row). The layouts are Tailwind utilities, so variants switch them: `groupClass=\"md:radio-row\"`, or `\"@lg:radio-two-columns\"` inside an `@container`. For any other count set `--radio-columns` (`[--radio-columns:3]`, `md:[--radio-columns:4]`), which wins over every layout.",
        "`frame` (RadioFrame) is PLAIN (default) or BORDERED, which draws each option as a box outlined in the accent colour once chosen. The group is as wide as its options: add `w-full` to `groupClass` to stretch it, and `gap-x-*` or `gap-y-*` there to change the spacing.",
        "Size and colours are CSS variables, read from the group or any ancestor: `--radio-size` (1.25rem), `--radio-accent` (the chosen colour, zinc-900), `--radio-line` (the border before it is chosen), `--radio-hover` and `--radio-on` (the letter on FILL). For example `className=\"[--radio-accent:var(--color-indigo-600)]\"`.",
        "`label` names the group and shows above it; `labelled={false}` keeps it for screen readers only. `caption(label, id)` replaces that caption, and the group is labelled by `id`, so put it on your element: a question's full text, or a bare question number beside the marks with `className=\"flex-row items-center\"`.",
        "`text(option, checked)` replaces the text beside each mark with anything (a price and a description, a formula); one that renders nothing hides the text. `indicator(option, checked)` replaces the mark with your own element: mark it `aria-hidden`, and draw its focus ring through `optionClass` (e.g. `has-focus-visible:outline-2`), because the built-in ring belongs to `.radio-mark`.",
        "The options are native radios sharing one `name`, so arrow keys, Tab, forms and `required` behave as usual. `error` marks the group invalid and shows the message, which `message(error, id)` replaces (keep `id` on it: the group is described by it). `disabled` locks every option; an option's own `disabled` locks only it.",
      ],
      react: ["Controlled with `value` and `onChange`, or uncontrolled with `defaultValue`."],
      svelte: ["`value` is bindable and `onchange` reports each pick. `caption`, `indicator`, `text` and `message` are snippets."],
    },
    example: {
      react: `<RadioGroup label="1. Which planet is known as the Red Planet?" name="q1" value={answer} onChange={setAnswer}
  options={[{ value: "venus", mark: "A", label: "Venus" }, { value: "mars", mark: "B", label: "Mars" }]}
  preset={RadioPreset.CIRCLE_CHECK} frame={RadioFrame.BORDERED} layout={RadioLayout.TWO_COLUMNS} />
<RadioGroup label="Question 7" options={["A", "B", "C", "D"].map((letter) => ({ value: letter, mark: letter }))}
  preset={RadioPreset.FILL} layout={RadioLayout.ROW} className="flex-row items-center gap-3"
  caption={(_, id) => <span id={id}>7</span>} />`,
      svelte: `<RadioGroup label="1. Which planet is known as the Red Planet?" name="q1" bind:value={answer}
  options={[{ value: "venus", mark: "A", label: "Venus" }, { value: "mars", mark: "B", label: "Mars" }]}
  preset={RadioPreset.CIRCLE_CHECK} frame={RadioFrame.BORDERED} layout={RadioLayout.TWO_COLUMNS} />
<RadioGroup label="Question 7" options={["A", "B", "C", "D"].map((letter) => ({ value: letter, mark: letter }))}
  preset={RadioPreset.FILL} layout={RadioLayout.ROW} className="flex-row items-center gap-3">
  {#snippet caption(_, id)}<span {id}>7</span>{/snippet}
</RadioGroup>`
    }
  },
  {
    name: "Rating", react: "rating", svelte: "Rating",
    summary: "A row of `max` icons (stars by default) the user clicks or arrows through to pick a whole number. Read-only, it shows fractional values such as 3.6 by filling part of an icon.",
    css: css("rating.css"),
    notes: {
      all: [
        "Every icon is a square as tall as the row: set the size with a height class on `className` (`h-8` by default), and the gap with a `gap-*` class.",
        "`icon` replaces the star and receives `{ at, filled }`; RatingStar is the default, so import it only to pass it other props. A part-filled icon is drawn twice, once unfilled and once filled and clipped, so any icon of your own gets fractional fill for free.",
        "It is a group of native radios (one per value) named by `label`, so arrow keys, Tab and forms work as with any radio group; `name` submits the value and `required` makes a choice mandatory. `itemLabel(value, max)` names each radio (\"3 of 5\").",
        "Hovering previews a value. `disabled` locks it. Items carry `data-state` (`full`, `partial`, `empty`) for styling.",
      ],
      react: ["Controlled with `value` and `onChange`, or uncontrolled with `defaultValue`. `readOnly` shows the value as an image named \"Rating: 3.6 of 5\"."],
      svelte: ["`value` is bindable; `onchange` reports each pick. `readonly` shows the value as an image named \"Rating: 3.6 of 5\"."],
    },
    example: {
      react: `<Rating label="Your rating" value={stars} onChange={setStars} />
<Rating label="Average" value={4.3} readOnly className="h-5" />`,
      svelte: `<Rating label="Your rating" bind:value={stars} />
<Rating label="Average" value={4.3} readonly className="h-5" />`
    }
  },
  {
    name: "RatingStar", react: "extensions/rating_star", svelte: "extensions/RatingStar",
    summary: "The star Rating draws by default: a rounded five-point star in `currentColor`.",
    css: css("rating.css"),
    notes: {
      all: [
        "Rating colours each item through `data-state` (amber when full, zinc when empty), and the star takes that colour. Recolour it with a text colour class on `className`.",
        "It carries `data-filled` when filled, for your own styling.",
      ],
      react: ["Spread the icon props onto it: `icon={(star) => <RatingStar {...star} className={star.filled ? \"text-indigo-500\" : undefined} />}`."],
      svelte: ["Spread the icon props onto it: `{#snippet icon(star)}<RatingStar {...star} className={star.filled ? \"text-indigo-500\" : undefined} />{/snippet}`."],
    },
    example: {
      react: `<Rating label="Quality" icon={(star) => <RatingStar {...star} className={star.filled ? "text-indigo-500" : undefined} />} />`,
      svelte: `<Rating label="Quality">
  {#snippet icon(star)}<RatingStar {...star} className={star.filled ? "text-indigo-500" : undefined} />{/snippet}
</Rating>`
    }
  },
  {
    name: "ResourceTable", react: "resource_table", svelte: "ResourceTable",
    summary: "A data table with sorting, paging, selection, status pills and row actions. Below a container width it turns each row into a card.",
    css: css("resource_table.css", "pagination.css") + ", plus `sort_heading.css` when you render SortHeading",
    notes: { all: [
      "Rows need an `id` string. `columns` is `{ key, label, date? }[]`; cells show `row[key]` unless `cell` returns other text.",
      "Fully controlled: pass `sorts`, `page`, `pages`, `from`, `to`, `total`, `pageSize` and `selected`, and update them in the callbacks. Do the sorting, filtering and slicing yourself.",
      "`stackAt` is the container width in rem below which rows become cards (24 to 112 in steps of 8). The default is at least 80, so tables in narrow layouts stack; lower it to keep a table.",
      "`actions(row)` returns `{ id, label, tone?, run }[]`. Add `menu` to show them behind a ⋯ button; without it they render as inline links, which suits one or two actions.",
      "The ⋯ menu opens as a native popover in the top layer, anchored to its button with CSS anchor positioning: no scroll container, dialog or z-index can clip it, it flips above when there is no room below, follows its row while the table or page scrolls, and hides once the row scrolls out of view. Outside clicks and Escape close it.",
      "`status(row)` adds a pill column; `busy` shows `loading`; no rows shows `empty`.",
      "`fill` makes the table fill a fixed-height parent with a sticky header.",
      "The pager is OffsetPaginationA, or CursorPagination when `cursor` is set (Previous / Next with `hasNext`, no page count or range). Pass `pager` to swap it, for example for OffsetPaginationB so the user can type a page number. It receives the page, the counts, both callbacks and the pager class and text props in one object: spread it onto any of the three. The page size select shows only when you pass the page size callback.",
    ] },
    example: {
      react: `<ResourceTable
  stackAt={40}
  columns={[{ key: "name", label: "Name" }, { key: "joined", label: "Joined", date: true }]}
  rows={rows}
  status={(row) => ({ label: row.active ? "Active" : "Away", tone: row.active ? "bg-emerald-100 text-emerald-800" : "bg-zinc-100 text-zinc-600" })}
  menu
  actions={(row) => [{ id: "edit", label: "Edit", run: () => edit(row) }, { id: "delete", label: "Delete", tone: "danger", run: () => remove(row) }]}
  sorts={sorts} sortable={new Set(["name", "joined"])}
  sortHeading={(key, label) => <SortHeading sortKey={key} label={label} sorts={sorts} onSort={(k, d) => setSorts((s) => headerSort(s, k, d))} />}
  selectable selected={selected} onSelect={toggleRow} onSelectPage={(on) => setSelected(on ? new Set(rows.map((r) => r.id)) : new Set())}
  page={page} pages={pages} from={from} to={from + rows.length} total={total} pageSize={pageSize} onPage={setPage} onPageSize={setPageSize}
/>`,
      svelte: `<ResourceTable
  stackAt={40}
  columns={[{ key: "name", label: "Name" }, { key: "joined", label: "Joined", date: true }]}
  {rows}
  status={(row) => ({ label: row.active ? "Active" : "Away", tone: row.active ? "bg-emerald-100 text-emerald-800" : "bg-zinc-100 text-zinc-600" })}
  menu
  actions={(row) => [{ id: "edit", label: "Edit", run: () => edit(row) }, { id: "delete", label: "Delete", tone: "danger", run: () => remove(row) }]}
  {sorts} sortable={new Set(["name", "joined"])}
  selectable {selected} onselect={toggleRow}
  {page} {pages} {from} to={from + rows.length} {total} {pageSize} onpage={(next) => (page = next)} onpagesize={(size) => (pageSize = size)}
>
  {#snippet sortHeading(key, label)}<SortHeading {key} {label} {sorts} onsort={(k, d) => (sorts = headerSort(sorts, k, d))} />{/snippet}
</ResourceTable>`
    }
  },
  {
    name: "RevealAction", react: "extensions/reveal_action", svelte: "extensions/RevealAction",
    summary: "A ready-made show/hide (eye) button for a `secret` Textbox's `action` slot.",
    css: css("textbox.action.css"),
    notes: { all: [
      "Spread the textbox's action object onto it: `action={(control) => <RevealAction {...control} />}` (Svelte: `{#snippet action(control)}<RevealAction {...control} />{/snippet}`).",
      "`className` adds classes to the button. For text such as Show / Hide, write your own button and call `reveal()`.",
    ] },
    example: {
      react: `<TextboxB label="Password" secret action={(control) => <RevealAction {...control} />} />`,
      svelte: `<TextboxB label="Password" secret>
  {#snippet action(control)}<RevealAction {...control} />{/snippet}
</TextboxB>`
    }
  },
  {
    name: "SearchField", react: "search_field", svelte: "SearchField",
    summary: "A search box: wires a Textbox with `mode=\"search\"` (search keyboard), no autocomplete or spellcheck, and Enter-to-search. You pass the Textbox (`field`) and, if you want one, the clear button (`action`).",
    css: "the chosen textbox's stylesheet (`textbox.a.css` or `textbox.b.css`) plus `textbox.action.css`",
    notes: { all: [
      "`field` is required: spread the props it receives onto any Textbox (`{...input}`), exactly like PasswordField's `field`.",
      "There is no clear button unless you pass one: `action` goes to the textbox, so pass ClearAction (or your own button) there.",
      "Everything else is passed to the textbox (`error`, `formId`, `boxClass`, …).",
    ], svelte: ["`onchange` receives each new value; `onsearch` receives the value when Enter is pressed."], react: ["`onChange` receives each new value as a string; `onSearch` receives it when Enter is pressed."] },
    example: {
      react: `<SearchField label="Search people" formId="people" onChange={setQuery} onSearch={runSearch}
  action={(control) => <ClearAction {...control} />} field={(input) => <TextboxA {...input} />} />`,
      svelte: `{#snippet clear(control)}<ClearAction {...control} />{/snippet}

<SearchField label="Search people" formId="people" value={query} onchange={(value) => (query = value)} onsearch={runSearch} action={clear}>
  {#snippet field(input)}<TextboxA {...input} />{/snippet}
</SearchField>`
    }
  },
  {
    name: "Select", react: "select", svelte: "Select",
    summary: "A labelled select with a custom menu, single or multiple, with an optional clear option and error line.",
    css: css("select.css", "field.css", "dropdown.b.css"),
    notes: { all: [
      "Single: `value` + `onChange`. Multiple: `multiple`, `values` + `onToggle(value)`, and `summary` for the closed text (e.g. \"2 selected\").",
      "`clearable` adds a first option that sets the value to \"\" and shows `placeholder`.",
      "`option` renders each option and the selected value; `chevron` replaces the arrow; `labelled={false}` hides the label and error.",
      "The trigger is a real button, so Tab reaches it and Enter or Space opens it. The menu is a DropdownB popover: it opens in the top layer, is at least as wide as the box, closes on an outside click or Escape, and flips when there is no room. `preset={DropdownBPreset.TOP}` opens it above.",
    ] },
    example: {
      react: `<Select label="Fruit" options={[{ value: "apple", label: "Apple" }, { value: "pear", label: "Pear" }]} value={fruit} placeholder="Pick one" clearable onChange={setFruit} />`,
      svelte: `<Select label="Fruit" options={[{ value: "apple", label: "Apple" }, { value: "pear", label: "Pear" }]} value={fruit} placeholder="Pick one" clearable onchange={(value) => (fruit = value)} />`
    }
  },
  {
    name: "SelectA", react: "select.a", svelte: "SelectA",
    summary: "Select with TextboxA's look: a filled box with the label under it, sitting inside the box while nothing is picked; an error replaces the label.",
    css: css("select.a.css", "select.css", "dropdown.b.css"),
    notes: { all: [
      "Same props and behaviour as Select (`value`/`onChange`, `multiple`/`values`/`onToggle`/`summary`, `clearable`, `option`, `trigger`, `tick`, `chevron`, `preset`), minus `labelled`; `boxClass` styles the box like on the Textboxes.",
      "`caption(text, invalid)` replaces the label line, which shows the error instead of the label when `error` is set.",
      "Nothing is shown in the box while empty; `placeholder` only names the `clearable` option.",
    ], svelte: ["Supports `bind:value`."] },
    example: {
      react: `<SelectA label="Fruit" options={fruits} value={fruit} clearable onChange={setFruit} />`,
      svelte: `<SelectA label="Fruit" options={fruits} bind:value={fruit} clearable />`
    }
  },
  {
    name: "SelectB", react: "select.b", svelte: "SelectB",
    summary: "Select with TextboxB's look: an outlined box whose label floats onto the border once something is picked or the menu opens, with a reserved error line.",
    css: css("select.b.css", "select.css", "dropdown.b.css"),
    notes: { all: [
      "Same props and behaviour as Select, minus `labelled`; `boxClass` styles the box.",
      "`caption(label)` replaces the floating label and `message(error, id)` the error line, exactly like TextboxB.",
      "Nothing is shown in the box while empty; `placeholder` only names the `clearable` option. Use SelectC to show a placeholder.",
    ], svelte: ["Supports `bind:value`."] },
    example: {
      react: `<SelectB label="Role" options={roles} value={role} error={issue} onChange={setRole} />`,
      svelte: `<SelectB label="Role" options={roles} bind:value={role} error={issue} />`
    }
  },
  {
    name: "SelectC", react: "select.c", svelte: "SelectC",
    summary: "Select with TextboxC's look: the outlined SelectB box with the label always on the border, showing `placeholder` while nothing is picked.",
    css: css("select.b.css", "select.css", "dropdown.b.css"),
    notes: { all: [
      "Shares `select.b.css` with SelectB; same props as SelectB.",
      "With `multiple`, the box shows `summary`, or `placeholder` while it is empty.",
    ], svelte: ["Supports `bind:value`."] },
    example: {
      react: `<SelectC label="Country" options={countries} value={country} placeholder="Choose a country" onChange={setCountry} />`,
      svelte: `<SelectC label="Country" options={countries} bind:value={country} placeholder="Choose a country" />`
    }
  },
  {
    name: "SignaturePad", react: "signature_pad", svelte: "SignaturePad",
    summary: "A pad to sign with a mouse, pen or finger. It keeps the strokes as points and draws them as SVG in the text colour; the `signature` module turns them into an SVG or a PNG.",
    css: css("signature_pad.css"),
    notes: {
      all: [
        "`strokes` is a list of strokes, each a list of `[x, y]` points in the pad's own units: `width` × `height` (600 × 200), which also sets its shape. The points do not depend on the size the pad is drawn at, so save them as JSON and show them again at any size.",
        "A stroke is added when the pointer lifts, and a tap leaves a dot. Touch draws straight away instead of scrolling the page. The ink is the text colour (`currentColor`); `penWidth` (2.5) is its width in the pad's units.",
        "`placeholder` shows while the pad is empty, such as \"Sign here\". `controls({ undo, clear, empty })` renders under the pad; there are no buttons by default.",
        "`readonly` (`readOnly` in React) shows a saved signature without drawing on it.",
        "From the `signature` module, `signatureSvg(strokes, { width, height, penWidth?, color?, background? })` returns an SVG document as a string, and `signaturePng(strokes, { …, scale? })` a promise of a PNG Blob, drawn at `scale` (2) times the pad's units. Both use black ink on a transparent background unless told otherwise.",
        "Drawing needs a pointer. Where a signature is required, offer another way to sign as well, such as typing the name.",
      ],
      react: ["`strokes` is controlled: `onChange(strokes)` fires when a stroke is added, undone or cleared."],
      svelte: ["`strokes` works with `bind:strokes`; the callback is `onchange`."],
    },
    example: {
      react: `<SignaturePad label="Signature" strokes={strokes} onChange={setStrokes} placeholder="Sign here"
  controls={({ undo, clear, empty }) => (
    <div className="flex gap-2">
      <button type="button" className="field-box w-auto" disabled={empty} onClick={undo}>Undo</button>
      <button type="button" className="field-box w-auto" disabled={empty} onClick={clear}>Clear</button>
    </div>
  )} />`,
      svelte: `<SignaturePad label="Signature" bind:strokes placeholder="Sign here">
  {#snippet controls({ undo, clear, empty })}
    <div class="flex gap-2">
      <button type="button" class="field-box w-auto" disabled={empty} onclick={undo}>Undo</button>
      <button type="button" class="field-box w-auto" disabled={empty} onclick={clear}>Clear</button>
    </div>
  {/snippet}
</SignaturePad>`
    }
  },
  {
    name: "Slider", react: "slider", svelte: "Slider",
    summary: "A single-value slider built on a native range input.",
    css: css("slider.css"),
    notes: { all: ["`labelPos` is `\"l\"`, `\"r\"` (fixed-width label beside the bar) or `\"i\"` (inside the thumb).", "`defaultValue` sets the start and leaves it uncontrolled, so read changes from the input/change events. `value` makes it controlled instead.", "`label` names the range input for screen readers. `labelParse` formats the shown value, and the input reads it out as its `aria-valuetext`."], svelte: ["`value` works with `bind:value`."] },
    example: {
      react: `<Slider label="Volume" formId="audio" max={100} defaultValue={40} labelPos="r" onChange={(event) => setVolume(Number(event.currentTarget.value))} />`,
      svelte: `<Slider label="Volume" formId="audio" max={100} defaultValue={40} labelPos="r" on:change={(event) => (volume = Number(event.detail.currentTarget.value))} />`
    }
  },
  {
    name: "SmartGridView", react: "smart_grid_view", svelte: "SmartGridView",
    summary: "A masonry grid that places tiles by their aspect ratio to keep columns even, with infinite scroll.",
    css: css("smart_grid_view.css"),
    notes: { all: ["Each tile carries a height ratio (height ÷ width) used for placement.", "`columns` fixes the column count; otherwise it adapts to width.", "`onScrollEnd` fires within `threshold` px of the bottom; set `loading` while fetching to show `template` placeholders.", "For a long grid, `cardClass=\"lazy-paint\"` (frontail) lets the browser skip drawing off-screen tiles while they stay in the page; see LongList for what it clips."], react: ["`images` is a record of key → `[ratio, node]`."], svelte: ["`images` is an array of `[key, ratio, snippet]`."] },
    example: {
      react: `<SmartGridView className="h-96" columns={3} images={Object.fromEntries(photos.map((photo) => [photo.id, [photo.height / photo.width, <img src={photo.url} alt="" />]]))} onScrollEnd={loadMore} />`,
      svelte: `{#snippet tile()}<div class="h-24 rounded-lg bg-sky-200"></div>{/snippet}
<SmartGridView className="h-96" columns={3} images={[["a", 1, tile], ["b", 1.5, tile]]} onScrollEnd={loadMore} />`
    }
  },
  {
    name: "SortHeading", react: "extensions/sort_heading", svelte: "extensions/SortHeading",
    summary: "A column heading with ascending and descending arrows that shows its rank in a multi-column sort.",
    css: css("sort_heading.css"),
    notes: { all: ["Pair it with `headerSort` from the `sorts` module to compute the next `sorts`.", "Usually rendered through ResourceTable's `sortHeading` slot; it also works in any `<th>`."], react: ["The column key prop is `sortKey` (React reserves `key`)."], svelte: ["The column key prop is `key`."] },
    example: {
      react: `<th><SortHeading sortKey="name" label="Name" sorts={sorts} onSort={(key, direction) => setSorts((s) => headerSort(s, key, direction))} /></th>`,
      svelte: `<th><SortHeading key="name" label="Name" {sorts} onsort={(key, direction) => (sorts = headerSort(sorts, key, direction))} /></th>`
    }
  },
  {
    name: "Sortable", react: "sortable", svelte: "Sortable",
    summary: "A list the user reorders by dragging or with the keyboard; lists that share a `group` trade items, which makes a Kanban board. Dragging is the browser's own drag and drop; Sortable adds the placeholder, the keyboard and the announcements, and each card is yours.",
    css: css("sortable.css"),
    notes: {
      all: [
        "`item(item, context)` renders each card, and Sortable wraps it in an `li`. Spread `context.handle` onto what the user grabs: the whole card, or a grip inside it. It carries `data-sortable-handle`, `draggable`, `tabindex`, `role=\"button\"`, `aria-pressed` while picked up, and the instructions as its description. A grip with no text needs an `aria-label`. Buttons, links and inputs inside a handle keep working, and pressing them never starts a drag.",
        "`itemKey(item)` must be unique across every list of a `group`. `itemLabel(item)` names an item in the announcements (default: its key).",
        "Dragging uses the browser's native drag and drop: the browser draws the dragged card and cancels on Escape or a drop outside the lists. Holding the card near the edge of a scrolling list, a scrolling board or the window scrolls it, faster nearer the edge; `edge` is the size of that zone in pixels (48). Touch dragging works where the browser supports native drag and drop on touch, such as Safari on iOS, after a long press.",
        "While a card is dragged, a placeholder marks where it will land: by default a dashed box of the card's size. `ghost(item, { index, width, height })` replaces it completely, with no look of its own, so it can be a box of your own (size it with `width` or `height`) or a thin line.",
        "Keyboard: Space or Enter picks up the focused card and drops it. The arrow keys along the list move it, the arrow keys across it move it into the previous or next list of its `group`, Home and End jump to the ends, and Escape, or focus leaving the lists, puts it back. A live region announces each step; `messages` replaces any of the English texts.",
        "`SortablePreset.VERTICAL` (the default) stacks the cards and `SortablePreset.HORIZONTAL` lays them in a row. To scroll a list, give it (`listClass`) or a parent a height and `overflow-y-auto`, or a width and `overflow-x-auto`. `--sortable-gap` (0.5rem) spaces the cards and `--sortable-min-size` (3rem) keeps an empty list large enough to drop into.",
        "A Kanban board is one Sortable per column, all with the same `group` and each with its own `name` (default: `label`); a move's `from.list` and `to.list` are those names. `empty` shows while a list has no cards. `context.lifted` is true for a card picked up with the keyboard.",
        "Sortable never fetches; save the new order where you handle the move.",
      ],
      react: ["`items` is controlled. `onMove(move)` fires on the list the item left, with `{ item, key, from, to }`: update one list with `reorder(items, move)`, or a board kept as `{ [name]: items }` with `applyMove(board, move)`, both from the `reorder` module."],
      svelte: ["`bind:items` on each list is all a board needs: the lists update themselves, and `onmove(move)` fires on the list the item left. To keep the board in one object instead, update it in `onmove` with `applyMove(board, move)` from the `reorder` module."],
    },
    example: {
      react: `<Sortable label="Tasks" items={tasks} itemKey={(task) => task.id} itemLabel={(task) => task.title}
  onMove={(move) => setTasks((list) => reorder(list, move))}
  item={(task, { handle }) => <div {...handle} className="rounded-lg border bg-white p-3">{task.title}</div>} />

<div className="flex gap-4 overflow-x-auto">
  {COLUMNS.map((column) => (
    <Sortable key={column.name} label={column.label} name={column.name} group="board" items={board[column.name]}
      itemKey={(card) => card.id} itemLabel={(card) => card.title} empty="No cards" className="w-64 flex-none" listClass="max-h-96 overflow-y-auto"
      onMove={(move) => setBoard((lists) => applyMove(lists, move))}
      item={(card, { handle }) => (
        <div className="flex gap-2 rounded-lg border bg-white p-2">
          <span {...handle} aria-label={\`Move \${card.title}\`}>⠿</span>{card.title}
        </div>
      )} />
  ))}
</div>`,
      svelte: `<Sortable label="Tasks" bind:items={tasks} itemKey={(task) => task.id} itemLabel={(task) => task.title}>
  {#snippet item(task, { handle })}<div {...handle} class="rounded-lg border bg-white p-3">{task.title}</div>{/snippet}
</Sortable>

<div class="flex gap-4 overflow-x-auto">
  {#each columns as column (column.name)}
    <Sortable label={column.label} name={column.name} group="board" bind:items={column.cards}
      itemKey={(card) => card.id} itemLabel={(card) => card.title} empty="No cards" className="w-64 flex-none" listClass="max-h-96 overflow-y-auto">
      {#snippet item(card, { handle })}
        <div class="flex gap-2 rounded-lg border bg-white p-2">
          <span {...handle} aria-label="Move {card.title}">⠿</span>{card.title}
        </div>
      {/snippet}
    </Sortable>
  {/each}
</div>`
    }
  },
  {
    name: "Spinner", react: "spinner", svelte: "Spinner",
    summary: "An indeterminate loading spinner drawn in SVG.",
    css: css("spinner.css"),
    notes: { all: [
      "`preset` (SpinnerPreset): CHASE (default) stretches and shrinks its arc while it turns, so head and tail meet at a different spot every lap; RING turns a fixed arc with a gap.",
      "It takes the text colour and is `size-8` by default, e.g. `className=\"size-5 text-zinc-500\"`. Set `--spinner-stroke` (default 4.5) for a thinner or thicker line.",
      "It renders `role=\"progressbar\"` with `label` (\"Loading\") as its accessible name."
    ] },
    example: {
      react: `<Spinner preset={SpinnerPreset.RING} className="size-6 text-zinc-500" />`,
      svelte: `<Spinner preset={SpinnerPreset.RING} className="size-6 text-zinc-500" />`
    }
  },
  {
    name: "SplitTabs", react: "split_tabs", svelte: "SplitTabs",
    summary: "Splits a list of tabs into side-by-side columns as its container widens: the leading tabs leave the tab list and each gets its own column, while the rest stay together. You pass TabA or TabB yourself through `group`, so every column is your tab component.",
    css: css("split_tabs.css") + ", plus the stylesheet of the tab component you render in `group` (`tabs.css`)",
    notes: { all: [
      "`group(props, pinned)` renders one column: spread `props` (`tabs`, `active` and the change handler) onto TabA or TabB, and add any other props there (`label`, `preset`, `mount`, classes). `pinned` is true for a column holding a single pinned tab.",
      "The container fits `floor(width / columnWidth)` columns (`columnWidth` in rem, default 20). With one column every tab stays in one group; with n columns the first n - 1 tabs are pinned and the rest share the last column; when every tab fits, every tab is pinned. `maxPinned` caps how many leave the group.",
      "The width is measured on the wrapper itself (a container query run by a shared ResizeObserver), not the viewport, so it adapts inside sidebars and dialogs. CSS alone cannot choose which component a tab renders in, which is why this is measured rather than an `@container` rule.",
      "The chosen tab is kept across layouts: if it gets pinned, the group shows its first tab, and it is chosen again when it returns to the group. A tab that moves between a column and the group mounts afresh, so its panel starts over and content that fetches when it mounts fetches again.",
      "A pinned tab is the chosen tab of its own column, so its panel renders as soon as it appears, whatever `mount` says.",
    ], react: ["Controlled with `active` + `onChange`, or uncontrolled with `defaultActive`."], svelte: ["Supports `bind:active`; `onchange` reports changes."] },
    example: {
      react: `<SplitTabs tabs={tabs} columnWidth={18} group={(props, pinned) => <TabA {...props} label={pinned ? undefined : "Project"} />} />`,
      svelte: `<SplitTabs {tabs} columnWidth={18} bind:active>
  {#snippet group(props, pinned)}<TabA {...props} label={pinned ? undefined : "Project"} />{/snippet}
</SplitTabs>`
    }
  },
  {
    name: "StepperA", react: "stepper.a", svelte: "StepperA",
    summary: "A step-by-step flow built on TabA: one step's panel shows at a time and slides to the next, sideways or (when `vertical`) up and down. You pass the header yourself, normally StepperHeader.",
    css: css("tabs.css") + ", plus `stepper.css` for StepperHeader",
    notes: { all: [
      "`header` is required. It receives the same props as TabA's header, so StepperHeader, TabHeader or your own markup all work.",
      "`steps` are TabA tabs with an optional `summary` (shown under the title by StepperHeader) and `done`: `{ key, label, summary?, done?, panel, disabled? }`.",
      "Lock the steps the user has not reached with `disabled: true`; they cannot be clicked or reached with the arrow keys. Move forward from your own Next button by unlocking the next step and setting `active` to it.",
      "`mount` works as in TabA: `\"lazy\"` renders a step's panel the first time it is shown, `\"shown\"` only while it is shown. A panel that fetches its own data then fetches when the user reaches its step, not with the page.",
      "`vertical` puts the header beside the panels, slides panels up and down, and makes Up and Down the arrow keys. Steppers do not reflow on small screens: a horizontal header scrolls sideways with its scrollbar hidden.",
    ], react: ["Controlled with `active` and `onChange`, or uncontrolled with `defaultActive`."], svelte: ["Supports `bind:active`; `onchange` reports changes. Panels are snippets, as in TabA."] },
    example: {
      react: `<StepperA label="Sign up" active={step} onChange={setStep} header={(props) => <StepperHeader {...props} />} steps={[
  { key: "account", label: "Account", summary: "Name and email", panel: <AccountForm /> },
  { key: "plan", label: "Plan", summary: "Pick a tier", panel: <Plans />, disabled: !accountDone },
  { key: "billing", label: "Billing", panel: <Billing />, disabled: !planDone }
]} mount="lazy" />`,
      svelte: `<StepperA label="Sign up" {steps} bind:active={step} mount="lazy">
  {#snippet header(props)}<StepperHeader {...props} />{/snippet}
</StepperA>`
    }
  },
  {
    name: "StepperB", react: "stepper.b", svelte: "StepperB",
    summary: "StepperA built on TabB: the panels cross-fade instead of sliding.",
    css: css("tabs.css") + ", plus `stepper.css` for StepperHeader",
    notes: { all: [
      "Everything else matches StepperA: `header` is required, `steps` take `summary` and `done`, `disabled` locks unreached steps, `mount` works as in TabB, and `vertical` puts the header beside the panels.",
    ], react: ["Controlled with `active` and `onChange`, or uncontrolled with `defaultActive`."], svelte: ["Supports `bind:active`; `onchange` reports changes."] },
    example: {
      react: `<StepperB label="Checkout" vertical steps={steps} active={step} onChange={setStep} header={(props) => <StepperHeader {...props} />} />`,
      svelte: `<StepperB label="Checkout" vertical {steps} bind:active={step}>
  {#snippet header(props)}<StepperHeader {...props} />{/snippet}
</StepperB>`
    }
  },
  {
    name: "StepperHeader", react: "extensions/stepper_header", svelte: "extensions/StepperHeader",
    summary: "A header for StepperA, StepperB and StepperZ: a numbered badge per step joined by lines, with the step's `label` as a title and its `summary` beneath. Pass it explicitly as the stepper's `header`.",
    css: css("stepper.css"),
    notes: { all: [
      "Spread the header props onto it: `header={(props) => <StepperHeader {...props} />}` (Svelte: `{#snippet header(props)}<StepperHeader {...props} />{/snippet}`).",
      "Each step is `current`, `complete` (any step before the current one, or one with `done: true`) or `upcoming` (later steps, or `done: false`). The state is set as `data-state` for styling; complete steps show a check instead of their number, and the line after a complete step is dark.",
      "Horizontal (the default): badges sit in a row with the text centred under each. Every step is at least 8rem wide and the row scrolls sideways, scrollbar hidden, rather than shrinking. Vertical (when the stepper is `vertical`): badges form a column with the text to their right.",
      "`badge({ step, at, state })` replaces what is inside the badge circle (the number or check), e.g. icons or letters. `listClass` and `tabClass` style the container and each step.",
    ] },
    example: {
      react: `<StepperZ steps={steps} header={(props) => <StepperHeader {...props} badge={({ at, state }) => (state === "complete" ? "✓" : String.fromCharCode(65 + at))} />} />`,
      svelte: `<StepperZ {steps}>
  {#snippet header(props)}
    <StepperHeader {...props}>
      {#snippet badge({ at, state })}{state === "complete" ? "✓" : String.fromCharCode(65 + at)}{/snippet}
    </StepperHeader>
  {/snippet}
</StepperZ>`
    }
  },
  {
    name: "StepperZ", react: "stepper.z", svelte: "StepperZ",
    summary: "Every step's section is stacked in one scrolling box. Clicking a step scrolls its section to the top of the box, and scrolling by hand moves the highlight to the section being read.",
    css: css("stepper.css"),
    notes: { all: [
      "`header` is required, as on StepperA. Here its buttons form a navigation that marks the current step with `aria-current=\"step\"` instead of tabs, and each one controls its section.",
      "The box is `.stepper-z-body`, at most 28rem tall by default; set its height with `bodyClass` (e.g. `h-96 max-h-none`). With `vertical` the header stands beside the box, otherwise above it. `sectionClass` styles every section.",
      "The highlight goes to the last section whose top has passed a quarter of the way down the box; once the box is scrolled to the end, the last section gets it, so a short final section can still be reached. Disabled sections are skipped.",
      "After a click, or after you set `active`, the chosen section stays pinned to the top while content above it loads or changes size, and the highlight stays put, until the user scrolls the box themselves (wheel, touch, pointer or keys).",
      "`mount` is `\"always\"` (default) or `\"lazy\"`, which renders a section's panel the first time the section scrolls into view or becomes the active step, and keeps it. Until then the section has `data-pending` and is at least `min-h-48` tall, so the sections after it do not all count as in view at once. A panel that fetches when it mounts then fetches as the user scrolls to it.",
      "`disabled: true` makes a step unclickable and its section `inert` (dimmed by `stepper.css`) until you unlock it.",
    ], react: ["Controlled with `active` and `onChange`, or uncontrolled with `defaultActive`. `onChange` fires on clicks and when scrolling moves the highlight."], svelte: ["Supports `bind:active`; `onchange` fires on clicks and when scrolling moves the highlight."] },
    example: {
      react: `<StepperZ label="Application" vertical bodyClass="h-96 max-h-none" active={step} onChange={setStep} header={(props) => <StepperHeader {...props} />} steps={[
  { key: "intro", label: "Introduction", summary: "What this covers", panel: <Intro /> },
  { key: "documents", label: "Documents", panel: <Documents /> },
  { key: "submit", label: "Submit", panel: <SubmitForm />, disabled: !agreed }
]} mount="lazy" />`,
      svelte: `<StepperZ label="Application" vertical bodyClass="h-96 max-h-none" {steps} bind:active={step} mount="lazy">
  {#snippet header(props)}<StepperHeader {...props} />{/snippet}
</StepperZ>`
    }
  },
  {
    name: "TabA", react: "tab.a", svelte: "TabA",
    summary: "Tabs whose panels slide past each other: up and down by default, sideways with `TabPreset.SLIDE_X`. `mount` renders panels with the page, on first show or only while shown.",
    css: css("tabs.css"),
    notes: {
      all: [
        "`preset` (TabPreset): SLIDE_Y (default) slides panels vertically, SLIDE_X horizontally.",
        "`tabs` is an array of `{ key, label, panel, disabled? }`. `label` is a string or your own content for the tab button, and `panel` is the panel's content; either one, written as a function, receives whether its tab is active.",
        "Every mounted panel sits in the same grid cell, so the panels take the size of the largest.",
        "`mount` decides when a panel renders: `\"always\"` (default) renders every panel with the page; `\"lazy\"` renders a panel the first time its tab is chosen and keeps it; `\"shown\"` renders only the chosen panel and removes the previous one once its slide-out ends, so its state starts over next time.",
        "Tabs never fetch and draw no loading or error state. Put the fetch in the panel, such as a component that fetches when it mounts and shows its own spinner and Retry: it fetches once on first show with `\"lazy\"` and on every show with `\"shown\"`. To fetch again on each return while staying mounted, pass the panel's `active` argument to it and fetch when it turns true.",
        "Left and Right (Up and Down when `vertical`), Home and End move between tabs, skipping disabled ones.",
        "The tab list is the `header`, TabHeader by default, which applies `listClass` and `tabClass`. Pass `header` to draw it yourself or to give TabHeader other props: it receives `{ tabs, index, listClass, tabClass, list, item }`; see TabHeader.",
        "`vertical` puts the tab list beside the panels (`tabs-vertical`) and sets `aria-orientation`."
      ],
      react: ["Controlled with `active` and `onChange`, or uncontrolled with `defaultActive`."],
      svelte: ["`active` works with `bind:active`; `onchange` reports changes. A panel is a snippet passed in the `tabs` array: `{#snippet overview()}…{/snippet}`, or `{#snippet live(active)}…{/snippet}` to receive whether its tab is active."]
    },
    example: {
      react: `<TabA mount="lazy" tabs={[
  { key: "overview", label: "Overview", panel: <p>Welcome back.</p> },
  { key: "activity", label: "Activity", panel: <ActivityFeed /> },
  { key: "live", label: "Live", panel: (active) => <LiveChart paused={!active} /> }
]} />`,
      svelte: `{#snippet overview()}<p>Welcome back.</p>{/snippet}
{#snippet activity()}<ActivityFeed />{/snippet}
{#snippet live(active)}<LiveChart paused={!active} />{/snippet}
<TabA bind:active mount="lazy" tabs={[
  { key: "overview", label: "Overview", panel: overview },
  { key: "activity", label: "Activity", panel: activity },
  { key: "live", label: "Live", panel: live }
]} />`
    }
  },
  {
    name: "TabB", react: "tab.b", svelte: "TabB",
    summary: "Tabs whose panels cross-fade in place. Same tabs and `mount` options as TabA.",
    css: css("tabs.css"),
    notes: {
      all: [
        "Panels fade by opacity, visibility and pointer-events instead of sliding; everything else matches TabA.",
        "`tabs` is an array of `{ key, label, panel, disabled? }`. `label` is a string or your own content for the tab button, and `panel` is the panel's content; either one, written as a function, receives whether its tab is active.",
        "Every mounted panel sits in the same grid cell, so the panels take the size of the largest.",
        "`mount` decides when a panel renders: `\"always\"` (default) renders every panel with the page; `\"lazy\"` renders a panel the first time its tab is chosen and keeps it; `\"shown\"` renders only the chosen panel and removes the previous one once its fade-out ends, so its state starts over next time.",
        "Tabs never fetch and draw no loading or error state. Put the fetch in the panel, such as a component that fetches when it mounts and shows its own spinner and Retry: it fetches once on first show with `\"lazy\"` and on every show with `\"shown\"`. To fetch again on each return while staying mounted, pass the panel's `active` argument to it and fetch when it turns true.",
        "Left and Right (Up and Down when `vertical`), Home and End move between tabs, skipping disabled ones.",
        "The tab list is the `header`, TabHeader by default, which applies `listClass` and `tabClass`. Pass `header` to draw it yourself or to give TabHeader other props: it receives `{ tabs, index, listClass, tabClass, list, item }`; see TabHeader.",
        "`vertical` puts the tab list beside the panels (`tabs-vertical`) and sets `aria-orientation`."
      ],
      react: ["Controlled with `active` and `onChange`, or uncontrolled with `defaultActive`."],
      svelte: ["`active` works with `bind:active`; `onchange` reports changes. A panel is a snippet passed in the `tabs` array: `{#snippet overview()}…{/snippet}`, or `{#snippet live(active)}…{/snippet}` to receive whether its tab is active."]
    },
    example: {
      react: `<TabB mount="lazy" tabs={[
  { key: "overview", label: "Overview", panel: <p>Welcome back.</p> },
  { key: "activity", label: "Activity", panel: <ActivityFeed /> },
  { key: "live", label: "Live", panel: (active) => <LiveChart paused={!active} /> }
]} />`,
      svelte: `{#snippet overview()}<p>Welcome back.</p>{/snippet}
{#snippet activity()}<ActivityFeed />{/snippet}
{#snippet live(active)}<LiveChart paused={!active} />{/snippet}
<TabB bind:active mount="lazy" tabs={[
  { key: "overview", label: "Overview", panel: overview },
  { key: "activity", label: "Activity", panel: activity },
  { key: "live", label: "Live", panel: live }
]} />`
    }
  },
  {
    name: "TabHeader", react: "extensions/tab_header", svelte: "extensions/TabHeader",
    summary: "The tab list TabA and TabB draw by default: a row of tab buttons, or a column when the tabs are `vertical`. Import it to give it other props through `header`, or read its contract to write your own header.",
    css: css("tabs.css"),
    notes: { all: [
      "Pass it through `header` to change its props: `header={(props) => <TabHeader {...props} tabClass=\"px-5\" />}` (Svelte: `{#snippet header(props)}<TabHeader {...props} tabClass=\"px-5\" />{/snippet}`).",
      "A header of your own receives `{ tabs, index, listClass, tabClass, list, item }`: spread `list` on its container and `item(tab, at)` on each clickable element, and use `tabs` (each with its `label`) and `index` (the active position) for the content. The spread props carry the roles, ids, aria wiring, roving tabindex, `disabled` and the click and arrow-key handlers. The same contract drives StepperA, StepperB and StepperZ.",
      "The arrow keys find the buttons by `role=\"tab\"` anywhere inside the container, so wrappers and decorations between them are fine.",
    ] },
    example: {
      react: `<TabA tabs={tabs} header={(props) => <TabHeader {...props} listClass="justify-center" />} />`,
      svelte: `<TabA {tabs}>
  {#snippet header(props)}<TabHeader {...props} listClass="justify-center" />{/snippet}
</TabA>`
    }
  },
  {
    name: "TextEditor", react: "text_editor", svelte: "TextEditor",
    summary: "A markdown editor (CodeMirror) with a formatting toolbar, live styling, a character counter and insertable snippets such as `{{first_name}}`.",
    css: css("text_editor.css", "field.css"),
    notes: { all: ["Needs the CodeMirror and markdown-it peer dependencies.", "The value is markdown text.", "`snippets` (`{ label, text }[]`) fills the Insert menu; `variableClass(name)` styles `{{name}}` tokens, e.g. to flag unknown variables.", "`tools` limits the toolbar groups; `rows` sets the height in lines."], react: ["Read-only is `readOnly`."], svelte: ["Read-only is `readonly`."] },
    example: {
      react: `<TextEditor label="Message" formId="email" value={body} onChange={setBody} maxLength={2000} snippets={[{ label: "First name", text: "{{first_name}}" }]} />`,
      svelte: `<TextEditor label="Message" formId="email" value={body} onchange={(value) => (body = value)} maxLength={2000} snippets={[{ label: "First name", text: "{{first_name}}" }]} />`
    }
  },
  {
    name: "TextboxA", react: "textbox.a", svelte: "TextboxA",
    summary: "A filled text field with the label below it; becomes a textarea when `height` is above 3.25.",
    css: css("textbox.a.css"),
    notes: { all: ["`guard` is a RegExp, or any `{ test(value) }` object, the whole value must pass; keystrokes and pastes that break it are rejected (e.g. `/^\\d{0,5}$/`).", "`mode` sets the keyboard and input type (email, tel, numeric, decimal, …).", "`height` is in rem; `wrap` lets long lines wrap.", "`action` is a snippet (React: render function) for a button inside the right edge of the box. It receives `{ target, revealed, reveal, clear }`: `target` is the field id for `aria-controls`, `reveal()` toggles a `secret` field and `clear()` empties the field and fires `input`. Give the button the `textbox-action` class to position it (needs `textbox.action.css`); widen the reserved space with `--textbox-action-space` (e.g. `className=\"[--textbox-action-space:4rem]\"`).", "Nothing is rendered there unless you pass `action`. The ready-made buttons are separate imports: RevealAction (show/hide for `secret`) and ClearAction (empties the field; hidden while it is empty). Spread the object onto them: `action={(control) => <RevealAction {...control} />}` (Svelte: `{#snippet action(control)}<RevealAction {...control} />{/snippet}`).", "`revealed` is the shown state of a `secret` field (Svelte: `bind:revealed` or `onreveal`; React: `revealed` + `onReveal`, or leave it uncontrolled).", "`lead` (a snippet; React: a node) renders a row above the text inside the filled box, such as MultiSelect's chips; the label and `action` keep their places beside the text."], svelte: ["Supports `bind:value`."] },
    example: {
      react: `<TextboxA label="Postcode" formId="address" mode="numeric" guard={/^\\d{0,5}$/} maxLength={5} />`,
      svelte: `<TextboxA label="Postcode" formId="address" mode="numeric" guard={/^\\d{0,5}$/} maxLength={5} />`
    }
  },
  {
    name: "TextboxB", react: "textbox.b", svelte: "TextboxB",
    summary: "An outlined text field whose label sits inside until focus or input, then floats onto the top border. A line under it is always reserved for the error so the layout never jumps.",
    css: css("textbox.b.css"),
    notes: { all: ["The label and border-gap use the container background (`bg-inherit`); set `className` with a `bg-*` when the field sits on a coloured surface.", "No placeholder: the label plays that role. Use TextboxC if you need one.", "`caption` replaces the label and `message` the error line.", "`secret`, `mode=\"search\"` and `action` work exactly as on TextboxA.", "`lead` (a snippet; React: a node) renders inside the box before the text, such as chips, an icon or a fixed prefix. Its items and the text wrap onto more lines and the box grows; `height` becomes its smallest height. While it is shown the box around them draws the border and takes `style`, and the label stays on the border."], svelte: ["Supports `bind:value`."] },
    example: {
      react: `<TextboxB label="Email" formId="signup" mode="email" value={email} error={emailError} onChange={(event) => setEmail(event.currentTarget.value)} />`,
      svelte: `<TextboxB label="Email" formId="signup" mode="email" bind:value={email} error={emailError} />`
    }
  },
  {
    name: "TextboxC", react: "textbox.c", svelte: "TextboxC",
    summary: "The same outlined field as TextboxB, but the label always sits on the border and a placeholder is allowed.",
    css: css("textbox.b.css"),
    notes: { all: ["Shares `textbox.b.css` with TextboxB.", "`secret`, `mode=\"search\"` and `action` work exactly as on TextboxA; `lead` as on TextboxB."], svelte: ["Supports `bind:value`."] },
    example: {
      react: `<TextboxC label="Address" formId="checkout" placeholder="Street, city, postcode" height={6} wrap />`,
      svelte: `<TextboxC label="Address" formId="checkout" placeholder="Street, city, postcode" height={6} wrap bind:value={address} />`
    }
  },
  {
    name: "TimePickerA", react: "time_picker.a", svelte: "TimePickerA",
    summary: "A clock face for picking a time. Click or drag on the face to set the hours, then the minutes (and seconds when `format` has them); a hand points at the value.",
    css: css("time_picker.a.css"),
    notes: { all: [
      "`format` (default `\"HH:mm\"`) decides which faces exist, from its tokens: `HH` 24-hour, `hh` 12-hour, `mm` minutes, `ss` seconds, `A` or `a` for AM/PM in upper or lower case. `\"hh:mm:ss A\"` gives hours, minutes and seconds with an AM/PM switch; `\"mm:ss\"` has no hour face.",
      "The angle of the click from the centre picks the value: twelve hour positions, or sixty minute and second positions (only every fifth is labelled; anywhere between works). In 24-hour formats an inner ring holds 13 to 23 and 00; click nearer the centre to reach it.",
      "Releasing the pointer commits the value and moves on to the next face. The header shows every part; click one to go back to its face.",
      "`minuteStep` and `secondStep` (`TimeStep`: 1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30 or 60; default 1) limit the minute and second faces to multiples of the step: the hand snaps to them, the labels show only reachable values, and small dots mark the steps between labels when not every step is labelled. Hours are never stepped. Any other number counts as 1.",
      "The face is a slider for keyboards: arrows step by one (by the step on a stepped face), Page Up and Page Down by five (by the gap between labels on a stepped face), Enter moves to the next face. A `value` between steps is shown as it is; the next key press lands on a step.",
      "Values are `\"HH:mm\"`, or `\"HH:mm:ss\"` when the format has seconds, in 24-hour time whatever the format; parts the format leaves out are 0. The header shows `--` until a value is set or picked.",
      "`unitLabel(unit)` names the faces and the AM/PM group for screen readers (default Hours, Minutes, Seconds, AM or PM).",
    ], react: ["`onChange` fires on release, key presses and AM/PM clicks; `onInput` also fires while dragging. Without `value` it keeps its own time; with `value` it follows every change you make to it."], svelte: ["`onchange` fires on release, key presses and AM/PM clicks; `oninput` also fires while dragging. Without `value` it keeps its own time; with `value` it follows every change you make to it."] },
    example: {
      react: `<TimePickerA label="Start" value={start} onChange={setStart} />
<TimePickerA label="Alarm" format="hh:mm:ss A" value={alarm} onChange={setAlarm} />`,
      svelte: `<TimePickerA label="Start" value={start} onchange={(time) => (start = time)} />
<TimePickerA label="Alarm" format="hh:mm:ss A" value={alarm} onchange={(time) => (alarm = time)} />`
    }
  },
  {
    name: "TimePickerB", react: "time_picker.b", svelte: "TimePickerB",
    summary: "A text box that opens scroll wheels in a DropdownB popover, one wheel per part of `format`. Scrolling a wheel selects the number that stops under the fixed bar in the middle, with no click needed. The box can also be typed into in the `format` pattern; keystrokes that cannot lead to a real time are refused.",
    css: css("time_picker.b.css", "dropdown.b.css") + " and the stylesheet of the Textbox you pass as `field`",
    notes: { all: [
      "`field` is required: it renders the text box, so only the Textbox you choose ends up in your bundle. Spread the props it receives onto it (`{...input}`), exactly like DatePickerInput's `field`.",
      "`format` (default `\"HH:mm\"`) uses TimePickerA's tokens (`HH`, `hh`, `mm`, `ss`, `A`, `a`, and any separators) and sets both the wheels and the typed pattern; `\"hh:mm A\"` shows Hours, Minutes and AM/PM wheels.",
      "The bar in the middle marks the selection: scroll a wheel, and the number that snaps under the bar is chosen and written into the box. Clicking a number scrolls it to the bar, which selects it. Each wheel has padding above and below, so the first and last numbers (00 and 23, 12 AM and 11 PM, :00 and :59) also reach the bar.",
      "`minuteStep` and `secondStep` (`TimeStep`: 1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30 or 60; default 1) make the minute and second wheels list only multiples of the step (`minuteStep={15}` gives 00, 15, 30, 45), and typing refuses digits that cannot finish on a multiple. Hours are never stepped. A `value` between steps is shown as it is until the user picks or types another.",
      "Typing follows the DatePickerInput rules: separators are inserted as you type, and keystrokes that cannot lead to a real time are refused (hour 24, minute 60, hour 00 in 12-hour formats). A lone digit that can only start a one-digit value is padded with a zero and the cursor moves on: `7` becomes `07:` in the hour, and `6` to `9` become `06` to `09` in the minute or second (only when the padded value is a multiple of the step). In the hour, `1` waits for a second digit, and so does `2` in 24-hour formats. A single `a` or `p` completes to AM or PM. The wheels follow valid text, and incomplete text reverts when focus leaves.",
      "Values are `\"HH:mm\"`, or `\"HH:mm:ss\"` when the format has seconds, in 24-hour time whatever the format. The change handler fires once a wheel settles (150 ms after its last step) or when focus leaves with a new time; the input handler fires on every wheel step and every valid keystroke.",
      "The menu opens when the box is focused or clicked, and closes on Escape or when focus leaves the field. `preset={DropdownBPreset.TOP}` opens it above; `menuClass`, `wheelClass` and `optionClass` style the popover, each wheel and each number. Each wheel is a listbox: arrow keys, Page Up, Page Down, Home and End scroll it.",
      "Row height and the number of rows shown come from `--time-wheel-item` and `--time-wheel-rows` (keep it odd) on `.time-wheels`.",
    ] },
    example: {
      react: `<TimePickerB label="Meeting" formId="event" value={time} onChange={setTime} field={(input) => <TextboxB {...input} />} />`,
      svelte: `<TimePickerB label="Meeting" formId="event" format="hh:mm A" value={time} onchange={(value) => (time = value)}>
  {#snippet field(input)}<TextboxB {...input} />{/snippet}
</TimePickerB>`
    }
  },
  {
    name: "Toast", react: "toast", svelte: "Toast",
    summary: "Renders the toasts of a ToastQueue. The queue holds every toast pushed to it, decides which are on screen together and which wait, and runs each one's timer; Toast only draws what the queue lets through.",
    css: css("toast.css"),
    notes: { all: [
      "Create one `new ToastQueue({ timeout, leave })` (default `timeout` 5000 ms; `leave` is the exit animation, 200 ms) in a module, render `<Toast queue={queue} />` once, and push from anywhere. The same module export works outside components.",
      "`queue.push(content, options)` returns an id. `content` renders the toast and receives `{ id, data, dismiss }`; call `dismiss` from a close button. `queue.dismiss(id)` removes one from code, `queue.pop()` removes the oldest, `queue.clear()` removes all, and `queue.waiting` counts the ones not on screen yet.",
      "`options.timeout` overrides the queue's default; `null` keeps the toast until it is dismissed. The clock starts only when the toast appears and pauses while it is hovered or focused. `options.signal` (an AbortSignal) dismisses it when aborted, e.g. when an upload finishes.",
      "`options.mode` is `\"stack\"` (default) or `\"overlay\"`, and `options.stackable` (default true) says whether later toasts may join it. A stack toast appears at once when the newest toast on screen is stackable; otherwise it waits. An overlay always waits until the screen is clear, then shows alone. A toast that is not stackable holds every later toast until it leaves; a stackable overlay lets later stack toasts join it.",
      "`preset` (ToastPreset) picks the corner; each toast sits in a `.toast` box (style it with `toastClass`) with `data-mode` set to its mode. Use `.toast-close` for the close button.",
    ], svelte: ["`content` is a snippet, so pass per-toast values through `options.data` and read `toast.data` in it."], react: ["`content` is a function, so it can close over any values; `options.data` is also passed through."] },
    example: {
      react: `const queue = new ToastQueue();
queue.push((toast) => <><p>Connection lost</p><button type="button" className="toast-close" onClick={toast.dismiss}>✕</button></>, { mode: "overlay", stackable: false, timeout: null });

<Toast queue={queue} preset={ToastPreset.TOP_MIDDLE} />`,
      svelte: `{#snippet lost(toast: ToastControl)}<p>Connection lost</p><button type="button" class="toast-close" onclick={toast.dismiss}>✕</button>{/snippet}

<button onclick={() => queue.push(lost, { mode: "overlay", stackable: false, timeout: null })}>Go offline</button>
<Toast {queue} preset={ToastPreset.TOP_MIDDLE} />`
    }
  },
  {
    name: "Toggle", react: "toggle", svelte: "Toggle",
    summary: "An on/off switch backed by a checkbox.",
    css: css("toggle.css"),
    notes: {
      all: [
        "Colour the on state with `trackClass=\"peer-checked:bg-indigo-600\"`.",
        "The checkbox's `value` is \"true\" or \"false\" after a change.",
        "The checkbox is visually hidden but focusable, so Tab and Space work, and it is announced as a switch. `label` is its accessible name; leave it out when a `<label for={id}>` names it, as ToggleField's labels do.",
        "`id` sets the checkbox id. `aria-describedby` goes to the checkbox, so a Tooltip's trigger can be spread on the Toggle."
      ],
      react: ["`checked` with `onChange` controls it; `defaultChecked` sets where it starts."],
      svelte: ["`checked` sets where it starts and works with `bind:checked`. `onchange` receives the change event; the older `on:change` event still fires, with that event in `event.detail`."]
    },
    example: {
      react: `<Toggle label="Notifications" formId="settings" onChange={(event) => setOn(event.currentTarget.checked)} />`,
      svelte: `<Toggle label="Notifications" formId="settings" bind:checked={notify} />`
    }
  },
  {
    name: "ToggleField", react: "toggle_field", svelte: "ToggleField",
    summary: "A Toggle with text or your own content on its left, its right or both, which can change with the toggle's state. You render the toggle yourself when you want it inside a Tooltip.",
    css: css("toggle_field.css", "toggle.css") + ", plus `tooltip.css` if you wrap the toggle in a Tooltip",
    notes: {
      all: [
        "`left` and `right` each take a string or your own content; set either or both. A string renders as a `<label>` for the toggle, so clicking the text flips it and screen readers read it as the toggle's name.",
        "Your own content receives whether the toggle is on and the toggle's id, `(checked, id)`. Use it to change text, icons or styles with the state, and wrap it in `<label for={id}>` if clicking it should flip the toggle.",
        "Without children it renders a plain Toggle. To put the Toggle inside a Tooltip, or to give it `name`, `label` or classes, render it yourself in the children function and spread the control it receives (`id`, `checked` and the change handler) onto it. The control's type is exported as `ToggleControl`.",
        "Every side rendered as a label adds to the toggle's name, so `left=\"Off\" right=\"On\"` names it \"Off On\". When the sides show states rather than a name, render them as your own content with `aria-hidden` and give the Toggle a `label`."
      ],
      react: ["Controlled with `checked` and `onChange(checked)`, or uncontrolled with `defaultChecked`. `children` is a function: `{(toggle) => <Toggle {...toggle} />}`."],
      svelte: ["`checked` works with `bind:checked`, and `onchange(checked)` reports changes. Write the toggle as `{#snippet children(toggle)}<Toggle {...toggle} />{/snippet}` inside the tag."]
    },
    example: {
      react: `<ToggleField left="Email alerts" right={(on) => <span aria-hidden="true" className={on ? "text-emerald-700" : "text-zinc-400"}>{on ? "On" : "Off"}</span>}>
  {(toggle) => (
    <Tooltip content="At most one email a day">
      {(trigger) => <Toggle {...toggle} {...trigger} name="alerts" />}
    </Tooltip>
  )}
</ToggleField>`,
      svelte: `<ToggleField left="Email alerts" bind:checked={alerts}>
  {#snippet right(on)}<span aria-hidden="true" class={on ? "text-emerald-700" : "text-zinc-400"}>{on ? "On" : "Off"}</span>{/snippet}
  {#snippet children(toggle)}
    <Tooltip content="At most one email a day">
      {#snippet children(trigger)}<Toggle {...toggle} {...trigger} name="alerts" />{/snippet}
    </Tooltip>
  {/snippet}
</ToggleField>`
    }
  },
  {
    name: "Tooltip", react: "tooltip", svelte: "Tooltip",
    summary: "Wraps a trigger and shows a small popup beside it on hover and keyboard focus.",
    css: css("tooltip.css") + ", which needs `dropdown.css` imported before it",
    notes: {
      all: [
        "`content` is a string or a snippet; it renders inside `role=\"tooltip\"`.",
        "`preset` takes a TooltipPreset for the side (TOP by default, BOTTOM, LEFT, RIGHT).",
        "It shows on hover (pointer devices only) and whenever focus is inside the trigger, so give non-focusable triggers `tabindex=\"0\"`.",
        "`interactive` keeps it open while the pointer is over it so links inside can be clicked; `open` pins it visible.",
        "The default bubble is dark; restyle it with `innerModalClass` (e.g. `bg-white text-zinc-700 border border-zinc-200`). `--tooltip-shift` sets the slide-in distance."
      ],
      react: ["`children` is the trigger. Pass a function `(trigger) => node` to receive `aria-describedby` and spread it on the trigger element."],
      svelte: ["The tag's children are the trigger. Use `{#snippet children(trigger)}` to receive `aria-describedby` and spread it on the trigger element."]
    },
    example: {
      react: `<Tooltip content="Saves a draft without publishing">
  {(trigger) => <button {...trigger} className="field-box">Save draft</button>}
</Tooltip>`,
      svelte: `<Tooltip content="Saves a draft without publishing">
  {#snippet children(trigger)}<button {...trigger} class="field-box">Save draft</button>{/snippet}
</Tooltip>`
    }
  },
  {
    name: "Tree", react: "tree", svelte: "Tree",
    summary: "A tree view, such as a file browser or nested navigation. It builds the tree roles and the keyboard; each node's look comes from you: the default row, a Disclosure, or your own markup.",
    css: css("tree.css") + ", plus the stylesheet of anything you render as a node, such as `disclosure.css`",
    notes: {
      all: [
        "`nodes` is a list of `{ id, label, children? }` nested to any depth; extra fields come back to you in `node`. A node with `children`, even an empty list, is a branch; one without is a leaf. Ids must be unique in the tree.",
        "`node(context)` renders each node, and Tree wraps it in an `li` that sets `--tree-depth` (0 for roots). Spread `context.item` onto the element that stands for the node, such as a row or a Disclosure's summary label: it carries `role=\"treeitem\"`, the level, position and set size, `aria-expanded`, `aria-selected` and the roving `tabindex`, so it is the element that takes focus. Render `context.children` (branches only) where the subtree belongs: under the row while `expanded`, or as the body of a Disclosure whose `open` is `expanded` and whose toggle callback is `toggle`. Without `node`, every node is a row with a chevron.",
        "Keys: Up and Down move through the visible rows, Right opens a branch and then steps into it, Left closes it or goes to its parent, Home and End jump to the first and last rows, `*` opens every branch beside the current one, and typing letters jumps to the next row whose label starts with them. Enter and Space select. Keys pressed in a control inside a node, such as an input, are left to it.",
        "Clicking a node selects it, and the default row also opens or closes a branch. `context.toggle(open?)` and `context.select()` do the same from your own markup.",
        "`expanded` holds the ids of the open branches and `selected` the selected id; `onExpand(expanded, node, open)` and `onSelect(node)` report each change.",
        "Tree never fetches. To load a branch's children when it opens, give it `children: []`, fetch in `onExpand` when `open` is true, and pass the nodes back with its children filled in; show your own loading row in `node` meanwhile.",
        "frontail's `tree-row` class gives a row the default look: it indents by `--tree-indent` (1.25rem) per level, shows hover, focus and `aria-selected`, and turns a `tree-chevron` inside it while `aria-expanded` is true.",
      ],
      react: ["`context.children` is a function: `{expanded ? children?.() : null}`. Without `expanded` or `selected` it keeps its own state."],
      svelte: ["`context.children` is a snippet: `{#if expanded}{@render children?.()}{/if}`. `expanded` and `selected` work with `bind:`; the callbacks are `onexpand` and `onselect`. Name the node something other than `node` when you destructure it inside `{#snippet node(...)}`, e.g. `{ node: entry }`."],
    },
    example: {
      react: `<Tree label="Files" nodes={files} expanded={open} onExpand={setOpen} onSelect={(file) => show(file.id)} />

<Tree label="Settings" nodes={sections} expanded={open} onExpand={setOpen}
  node={({ node, item, branch, expanded, toggle, children }) => branch
    ? <Disclosure open={expanded} onToggle={toggle} summary={(target) => <label htmlFor={target} {...item} className="tree-row">{node.label}</label>}>{children?.()}</Disclosure>
    : <div {...item} className="tree-row">{node.label}</div>} />`,
      svelte: `<Tree label="Files" nodes={files} bind:expanded bind:selected />

<Tree label="Settings" nodes={sections} bind:expanded>
  {#snippet node({ node: entry, item, branch, expanded, toggle, children })}
    {#if branch}
      <Disclosure open={expanded} ontoggle={toggle}>
        {#snippet summary(target)}<label for={target} {...item} class="tree-row">{entry.label}</label>{/snippet}
        {@render children?.()}
      </Disclosure>
    {:else}
      <div {...item} class="tree-row">{entry.label}</div>
    {/if}
  {/snippet}
</Tree>`
    }
  },
  {
    name: "UploadPanel", react: "upload_panel", svelte: "UploadPanel",
    summary: "A drop zone / file picker with an upload queue, progress bars and retry. You provide the transport.",
    css: css("upload_panel.css"),
    notes: { all: [
      "`upload(file, progress)` must return a promise; call `progress(sent, total)` as bytes go out and throw to mark a failure (the error message is shown with Retry).",
      "`isDuplicate(error)` turns a thrown error into a \"Duplicate\" note instead of a failure.",
      "Children render under the drop zone, e.g. a Select for the destination folder; `tag(upload)` renders next to each file in the queue.",
      "`concurrency` caps parallel uploads; `onSettled` fires when the queue empties.",
      "There is no clear button by default. Pass `clear` to add one: it receives `run()`, which removes finished, failed and duplicate rows, and renders in the queue header only while such rows exist (`upload-clear` styles a plain text button).",
    ], react: ["A ref exposes `add(files)` to queue files from elsewhere (e.g. a paste handler)."], svelte: ["`bind:this` exposes `add(files)` to queue files from elsewhere."] },
    example: {
      react: `<UploadPanel upload={(file, progress) => api.upload(file, folder, progress)} tag={() => <span className="text-xs">{folder}</span>}>
  <Select label="Upload into" options={folders} value={folder} onChange={setFolder} />
</UploadPanel>`,
      svelte: `{#snippet folderTag()}<span class="text-xs">{folder}</span>{/snippet}
<UploadPanel upload={(file, progress) => api.upload(file, folder, progress)} tag={folderTag}>
  <Select label="Upload into" options={folders} value={folder} onchange={(value) => (folder = value)} />
</UploadPanel>`
    }
  },
];
