
# Gibbing-HeadLess-UI Component Library

**Author:** marthvon \<mamertvonn@gmail.com>

*"Gib [meaning: fasten (parts) together with a gib] React Components together into your webapp. Giving you HeadLessUI that you need."*

Package of Frontend Components using React <u>></u> 18.

> Note: Only works for TailwindCss versions <u>></u> 4.0

# Installation Guide

``` bash
npm install tailwindcss postcss postcss-import autoprefixer @marthvon/frontail --save-dev
npm install @marthvon/gibbing-headless-ui
```

# Configuration Setup 

## Frontail Styling Library Setup guide

Follow setup guide within this link <a href="https://www.npmjs.com/package/@marthvon/frontail">https://www.npmjs.com/package/@marthvon/frontail</a>

## Setup Tailwind

> tailwind.config.js
``` javascript
const config = {
  content: [
    // ...
    "./node_modules/@marthvon/gibbing-headless-ui/dist/**/*.{js,ts,jsx,tsx,mdx,css}"
  ] // ...
```

> global.css
``` css
@import '../../node_modules/@marthvon/frontail/components/index.css';
```
Optionally, import only what you need from components
> global.css
``` css
/* for example */
@import '../../node_modules/@marthvon/frontail/components/image_carousel.css';
@import '../../node_modules/@marthvon/frontail/components/slider.css';
```
Some components share stylesheets, so import these alongside their own:
- `select.css` needs `field.css` and `dropdown.b.css`
- `combobox.css` needs `dropdown.b.css`, `spinner.css` for the default loading row, plus the stylesheet of the Textbox you pass as its `field`
- `select.a.css` and `select.b.css` (SelectA; SelectB and SelectC) need `select.css` and `dropdown.b.css`
- `filter_row.css` needs `field.css`, plus `select.css` for Selects placed in the row
- `phone_field.css` needs `field.css`, `select.css` and `dropdown.b.css`, plus the stylesheet of any Textbox you pass as its `field`
- Textboxes given an `action` (RevealAction, ClearAction or your own `textbox-action` button) need `textbox.action.css` next to the textbox's own stylesheet
- DatePicker needs `datepicker.css` and `calendar.css`
- DatePickerInput needs `datepicker.css`, `calendar.css` and `dropdown.b.css`, plus the stylesheet of the Textbox you pass as its `field`
- CalendarWheel needs `calendar.css`, `time_picker.b.css` and `dropdown.b.css`
- ActivityTimeline and its extensions (ActivityEntry, ActivityTime, ActivityMarker, ActivityAvatar, ActivitySkeleton) all use `activity_timeline.css`
- Chart and everything you put inside it (ChartAxis, ChartBars, ChartLine, ChartDots, ChartCells, ChartPie, ChartNetwork, ChartTreemap, ChartRule, ChartLayer, ChartLegend, ChartTooltip) all use `chart.css`
- TimePickerB needs `time_picker.b.css` and `dropdown.b.css`, plus the stylesheet of the Textbox you pass as its `field`
- `resource_table.css` needs `pagination.css` for its pager, and `sort_heading.css` if you render SortHeading in its `sortHeading` slot
- `text_editor.css` needs `field.css`
- `radio_group.css` needs `field.css`
- `tooltip.css` needs `dropdown.css`, imported before it
- ImageCarousel's `loader` needs `linear_loader.css`
- `split_tabs.css` needs `tabs.css` for the TabA or TabB you render in it
- StepperA and StepperB need `tabs.css`, plus `stepper.css` for StepperHeader; StepperZ needs `stepper.css`
- `toggle_field.css` needs `toggle.css`, plus `tooltip.css` when the toggle sits in a Tooltip
- Textbox B and Textbox C both use `textbox.b.css`
- Toasts, dialogs, popovers, backdrops and sticky headers use frontail's z-index scale (`--z-toast`, `--z-modal`, `--z-popover`, `--z-backdrop`, `--z-sticky` and so on). Import `utilities/layers.css` to use the same `z-*` utilities in your app; see frontail's README for the rules
- DropdownB, Select (A, B, C), Combobox, DatePickerInput, TimePickerB, CalendarWheel, PhoneField and ResourceTable's row menu open their menus, and ChartTooltip its card, as native popovers in the top layer, so they stack above whatever opened them and take no `zIndex`
- Dropdown, Tooltip, TextEditor and Modal take a `zIndex` prop for their popups, backdrops and dialogs. When one opens from inside a dialog or another popup, pass the opener's z-index plus one (`Z` from `utils` holds the default scale), so stacked layers always open in the right order

TextEditor is built on CodeMirror and markdown-it, QrCode on qrcode-generator, and Chart on two small D3 modules for its scales and curves. They are optional peer dependencies, so install them only for the components you use:
``` bash
npm install @codemirror/commands @codemirror/state @codemirror/view markdown-it   # TextEditor
npm install qrcode-generator                                                    # QrCode
npm install d3-scale d3-shape                                                   # Chart
```

## Optimizations: Style Inlining and Purge Unused TailwindCss

> tsconfig.json
``` json
{
  "compilerOptions": {
    // ...
    "preserveConstEnums": false,
    "isolatedModules": false,
    // ...
```

Alternatively, adhere to installation guide to setup the following
``` bash
npm install @fullhumam/postcss-purgecss --save-dev
```

### Presets Utilization for Customization

In use cases of Server-Side Rendering or Static Site Generation
``` typescript
import { /*...*/ } from "@marthvon/gibbing-headless-ui/presets.server";
```

When component is expected to be Client Side Rendered, instead use:
``` typescript
import { /*...*/ } from "@marthvon/gibbing-headless-ui/presets.client";
```
The above focuses on inlining the class name styles and avoids talwind compilation of unused component styles. In summary, **Avoids false positives when tailwind scans for css styles to compile (ideally, *experimental*)**.

# Components

- ImageCarousel
- GridView
- SmartGridView
- Card Modals
- Panels
- Textbox (A, B with a floating outlined label, C with a static outlined label)
- Slider
- DualSlider
- Digitbox
- RadioGroup (one choice drawn the same in every browser: a dot, a fill, or a check or cross in a circle or square; options in a row, a column or a grid two wide or two tall, plain or bordered; builds quiz questions and bubble answer sheets)
- Rating (stars or your own icon, with fractional read-only values; RatingStar is the default icon)
- Toast (a queue that stacks, holds and times out the toasts you push)
- Toggle
- ToggleField (a Toggle with text or your own content on either side, optionally inside a Tooltip)
- Dropdown
- DropdownB (a click menu in a popover, never clipped by scrolling boxes or dialogs)
- Select
- SelectA, SelectB, SelectC (Select with the TextboxA, B and C looks)
- Combobox (type to filter a fixed list or an async lookup)
- FilterRow (an extension: `extensions/FilterRow`, `extensions/filter_row` in React)
- SortHeading (an extension: `extensions/SortHeading`, `extensions/sort_heading` in React)
- ResourceTable
- OffsetPaginationA, OffsetPaginationB, CursorPagination (extensions for ResourceTable's `pager` slot that also work on their own; B lets the user type a page number)
- PasswordField
- SearchField
- RevealAction, ClearAction (buttons for a Textbox's `action` slot)
- PhoneField
- TextEditor
- Breadcrumbs
- FieldGuide
- FileViewer
- QrCode
- UploadPanel
- Calendar (month, week and day views in one component that fits its container: a mini month with reminder dots when narrow, a full month grid with reminder pills when wide, and week and day views that place timed reminders on an hour grid; `CalendarLayout.AUTO` picks the view by width with CSS alone and keeps the date; numbers left, centred or right with `CalendarPreset`; the heading arranged by `CalendarNav`; periods slide or fade with `CalendarTransition`; reminders and a click handler per date through `days`; the week starts on any day with `weekStart`, other months' days hide with `outsideDays`, and `dayClass`, `dayTextClass` and `weekdayTextClass` style dates by weekday or anything else; week and day reminders grow to fit their label on hover and become buttons with `onreminder`; CalendarReminder is the default reminder, and CalendarWheel turns the month and year into scroll wheels)
- DatePicker (a Calendar that holds the picked date)
- DatePickerInput
- TimePickerA (a clock face: click or drag to set hours, minutes and seconds; `minuteStep` and `secondStep` snap to intervals such as 5 or 15)
- TimePickerB (a text box with scroll wheels that select under a fixed bar; `minuteStep` and `secondStep` limit the wheels and typing to intervals)
- Modal (its content renders with the page, on first open or only while open, as `mount` says)
- Tabs (TabA slides, TabB fades; `mount` renders panels with the page, on first show or only while shown; tabs stand beside the panels with `vertical` and take your own tab list as `header`; TabHeader is the default one)
- Steppers (StepperA slides and StepperB fades one step at a time; StepperZ stacks every step in one scrolling box and follows the scroll; StepperHeader draws numbered steps horizontally or vertically)
- SplitTabs (shows leading tabs as side-by-side columns when the container is wide enough)
- Disclosure (accordion sections and collapsible sidebars; `mount` can wait to render content until a section opens)
- Spinner
- Chart (one frame that shares its scales, colours, hover and keyboard with the layers you put inside: ChartBars for grouped, stacked, horizontal, negative, Gantt, funnel and bullet charts, ChartLine for lines, areas and radar charts, ChartDots for scatter plots, bubbles and timelines, ChartCells for heat maps, ChartPie for pies, donuts and gauges, ChartNetwork and ChartTreemap; ChartAxis, ChartRule, ChartLegend, ChartTooltip and ChartLayer add axes, goals, a legend, a card on hover and your own markup; layers overlay freely, every mark can be a render prop or snippet, and `ChartTransition`, `ChartHover`, `ChartCursor` and `ChartPalette` set how marks arrive, react and are coloured)
- ActivityTimeline (an activity feed or notification list: entries grouped under sticky day headings such as Today and Yesterday, on a line between markers or divided by rules with `ActivityPreset`; it asks for the next page through `onmore` as its end scrolls near, in a scroll box or the page, never fetches and never retries a failed page by itself; the extensions ActivityEntry, ActivityTime, ActivityMarker, ActivityAvatar and ActivitySkeleton fill each entry with text and a live relative time, a dot, an icon or an avatar, and draw the loading rows)

# For AI assistants

Each package ships a generated guide for AI coding assistants:

- `node_modules/@marthvon/gibbing-headless-ui/AI_GUIDE.md` (React) and `node_modules/@marthvon/gibbing-headless-ui-svelte/AI_GUIDE.md` (Svelte): conventions, which component to choose, recipes, and every component's import path, stylesheets, props with types and defaults, notes and an example.
- `components.json` next to it holds the same data for tools. It is also exported, so `import guide from "@marthvon/gibbing-headless-ui/components.json"` works.

Point your assistant at the guide, for example with a line in your project's `AGENTS.md` or `CLAUDE.md`: *"Before using @marthvon/gibbing-headless-ui, read node_modules/@marthvon/gibbing-headless-ui/AI_GUIDE.md."*

The prop tables are generated from the component sources by `npm run ai-guide`; descriptions, notes and examples live in `scripts/ai-guide.notes.mjs`. `npm run ai-guide:check` fails when the guides are out of date, and publishing either package runs it.

# Demo

`demo/` holds a React app and a Svelte app that render every component at least once. Run them from the repository root:
``` bash
npm install --legacy-peer-deps
npm run demo:react    # http://localhost:5180
npm run demo:svelte   # http://localhost:5181
```
Both apps import the library from source, so edits to `packages/*/src` show up without a build. When the frontail repository is checked out next to this one (`../frontail`), the demos use it instead of the published package, so unreleased stylesheet changes are picked up too. `npm run check -w gibbing-demo-react` and `npm run check -w gibbing-demo-svelte` type-check the demo pages.
