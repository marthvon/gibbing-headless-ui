"use server";

export enum PanelServerPreset {
  TOP="panel-container-t panel-drag-t t",
  LEFT="panel-container-l panel-drag-l l",
  RIGHT="panel-container-r panel-drag-r r",
  BOTTOM="panel-container-b panel-drag-b b"
}

export enum PanelServerLayout {
  OVERLAY="panel-overlay",
  SPLIT="panel-split",
  AUTO="panel-auto"
}

export enum CardServerPresetB {
  TO_RIGHT="bg-gradient-to-r bg-position bg-x-down | -translate-x-full",
  TO_LEFT="bg-gradient-to-l -bg-position-x bg-x-1/2 | translate-x-full",
  TO_TOP="bg-gradient-to-t bg-position bg-y-down | translate-y-full",
  TO_BOTTOM="bg-gradient-to-b -bg-position-y bg-y-1/2 | -translate-y-full",
  TO_RIGHT_AT_HALF="bg-gradient-to-r bg-half | -translate-x-full",
  TO_LEFT_AT_HALF="bg-gradient-to-l bg-half-overhang | translate-x-full",
  TO_TOP_AT_HALF="bg-gradient-to-t bg-half | translate-y-full",
  TO_BOTTOM_AT_HALF="bg-gradient-to-b bg-half-overhang | -translate-y-full",
}

export enum DropdownServerPreset {
  TOP="flex-col-reverse dropdown-click-top dropdown-hover-top", 
  LEFT="flex-row-reverse dropdown-click-left dropdown-hover-left", 
  BOTTOM="flex-col dropdown-click-bottom dropdown-hover-bottom", 
  RIGHT="flex-row dropdown-click-right dropdown-hover-right"
}

export enum DropdownBServerPreset {
  BOTTOM="dropdown-b-bottom",
  BOTTOM_END="dropdown-b-bottom-end",
  TOP="dropdown-b-top",
  TOP_END="dropdown-b-top-end",
  LEFT="dropdown-b-left",
  RIGHT="dropdown-b-right"
}

export enum DropdownServerAnchor {
  BELOW_START="absolute top-full left-0 max-h-none max-w-none pointer-events-none peer-checked:pointer-events-auto",
  BELOW_END="absolute top-full right-0 max-h-none max-w-none pointer-events-none peer-checked:pointer-events-auto",
  ABOVE_START="absolute bottom-full left-0 max-h-none max-w-none pointer-events-none peer-checked:pointer-events-auto",
  ABOVE_END="absolute bottom-full right-0 max-h-none max-w-none pointer-events-none peer-checked:pointer-events-auto"
}

export enum InteractServerEnum {
  HOVER=1,
  CLICK=2,
  HOVER_N_CLICK=3
}

export enum TooltipServerPreset {
  TOP="tooltip-top",
  BOTTOM="tooltip-bottom",
  LEFT="tooltip-left",
  RIGHT="tooltip-right"
}

export enum LoaderServerPreset {
  LINEAR="linear-loader-base linear-loader | linear-loader-fill"
}

export enum SpinnerServerPreset {
  RING="spinner-ring",
  CHASE="spinner-chase"
}

export enum ModalServerPreset {
  CENTER="modal-center",
  TOP_LEFT="modal-top-left",
  TOP_MIDDLE="modal-top-middle",
  TOP_RIGHT="modal-top-right",
  CENTER_LEFT="modal-center-left",
  CENTER_RIGHT="modal-center-right",
  BOTTOM_LEFT="modal-bottom-left",
  BOTTOM_MIDDLE="modal-bottom-middle",
  BOTTOM_RIGHT="modal-bottom-right"
}

export enum ToastServerPreset {
  TOP_LEFT="toast-region toast-top-left",
  TOP_MIDDLE="toast-region toast-top-middle",
  TOP_RIGHT="toast-region toast-top-right",
  CENTER_LEFT="toast-region toast-center-left",
  CENTER_RIGHT="toast-region toast-center-right",
  BOTTOM_LEFT="toast-region toast-bottom-left",
  BOTTOM_MIDDLE="toast-region toast-bottom-middle",
  BOTTOM_RIGHT="toast-region toast-bottom-right"
}

export enum TabServerPreset {
  SLIDE_Y="tabs-slide-y",
  SLIDE_X="tabs-slide-x"
}

export enum DisclosureServerPreset {
  TOP="disclosure-up | top-nav disclosure-rows",
  BOTTOM="disclosure-down | bottom-nav disclosure-rows",
  LEFT="disclosure-left | left-nav disclosure-cols",
  RIGHT="disclosure-right | right-nav disclosure-cols"
}

export enum RadioServerPreset {
  DOT="radio-dot",
  FILL="radio-fill",
  CIRCLE_CHECK="radio-circle-check",
  CIRCLE_X="radio-circle-x",
  SQUARE_CHECK="radio-square-check",
  SQUARE_X="radio-square-x"
}

export enum RadioServerLayout {
  COLUMN="radio-column",
  ROW="radio-row",
  TWO_COLUMNS="radio-two-columns",
  TWO_ROWS="radio-two-rows"
}

export enum RadioServerFrame {
  PLAIN="radio-plain",
  BORDERED="radio-bordered"
}

export enum CalendarServerPreset {
  LEFT="calendar-align-left",
  MIDDLE="calendar-align-middle",
  RIGHT="calendar-align-right"
}

export enum CalendarServerLayout {
  MONTH="calendar-layout-month",
  WEEK="calendar-layout-week",
  DAY="calendar-layout-day",
  AUTO="calendar-layout-auto"
}

export enum CalendarServerNav {
  AFTER="calendar-nav-after",
  AROUND="calendar-nav-around",
  BEFORE="calendar-nav-before"
}

export enum CalendarServerTransition {
  SLIDE="calendar-slide",
  FADE="calendar-fade",
  NONE="calendar-cut"
}

export enum ActivityServerPreset {
  TIMELINE="activity-timeline",
  LIST="activity-list"
}

export enum LongListServerPreset {
  VERTICAL="long-list-vertical",
  HORIZONTAL="long-list-horizontal"
}

export enum SortableServerPreset {
  VERTICAL="sortable-vertical",
  HORIZONTAL="sortable-horizontal"
}

export enum ImageCropperServerPreset {
  RECT="image-cropper-rect",
  ROUND="image-cropper-round"
}

export enum ChartServerTransition {
  RISE="chart-rise",
  DROP="chart-drop",
  FROM_LEFT="chart-from-left",
  FROM_RIGHT="chart-from-right",
  TRACE="chart-trace",
  TRACE_BACK="chart-trace-back",
  SPREAD="chart-spread",
  SCATTER="chart-scatter",
  SPRING="chart-spring",
  FADE="chart-fade",
  NONE="chart-still"
}

export enum ChartServerHover {
  DIM="chart-hover-dim",
  LIFT="chart-hover-lift",
  SPOTLIGHT="chart-hover-spotlight",
  NONE="chart-hover-none"
}

export enum ChartServerCursor {
  LINE="chart-cursor-line",
  BAND="chart-cursor-band",
  CROSS="chart-cursor-cross",
  NONE="chart-cursor-none"
}

export enum ChartServerPalette {
  INK="chart-ink",
  HUES="chart-hues"
}

export enum ChartServerSide {
  LEFT="chart-axis-left",
  RIGHT="chart-axis-right",
  TOP="chart-axis-top",
  BOTTOM="chart-axis-bottom"
}

export enum ChartBarServerPreset {
  ROUND="chart-bar-round",
  SQUARE="chart-bar-square",
  PILL="chart-bar-pill",
  TAPER="chart-bar-taper",
  TICK="chart-bar-tick"
}

export enum ChartServerArea {
  TINT="chart-area-tint",
  FADE="chart-area-fade",
  SOLID="chart-area-solid"
}

export enum ChartTooltipServerPreset {
  TOP="chart-tooltip-top",
  SIDE="chart-tooltip-side",
  FOLLOW="chart-tooltip-follow"
}

export enum ChartLegendServerPreset {
  TOP="chart-legend-top",
  BOTTOM="chart-legend-bottom",
  LEFT="chart-legend-left",
  RIGHT="chart-legend-right"
}
