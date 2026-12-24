<script lang="ts" module>
  export type { CalendarReminderData } from "../_internal/calendar";
</script>

<script lang="ts">
  import { ify } from "../utils";

  export let label: string;
  export let color: string | undefined = undefined;
  export let className: string | undefined = undefined;
</script>

<span class={ify("calendar-reminder", className)} style:--calendar-reminder-color={color}>
  <span class="calendar-reminder-label">{label}</span>
</span>
