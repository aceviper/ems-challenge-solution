import { useCalendarApp, ScheduleXCalendar } from "@schedule-x/react";
import {
  createViewDay,
  createViewMonthAgenda,
  createViewMonthGrid,
  createViewWeek,
} from "@schedule-x/calendar";
import { createEventsServicePlugin } from "@schedule-x/events-service";
import "temporal-polyfill/global";
import "@schedule-x/theme-default/dist/index.css";
import { useEffect, useMemo, useState } from "react";

type Timesheet = {
  id: number;
  full_name: string;
  start_time: string;
  end_time: string;
};

type Props = {
  timesheets: Timesheet[];
};

function CalendarApp({ timesheets }: Props) {
  const eventsService = useState(() => createEventsServicePlugin())[0];

  const events = useMemo(
    () =>
      timesheets.map((t) => ({
        id: String(t.id),
        title: t.full_name,

        start: Temporal.ZonedDateTime.from(
          `${t.start_time.replace(" ", "T")}[UTC]`
        ),

        end: Temporal.ZonedDateTime.from(
          `${t.end_time.replace(" ", "T")}[UTC]`
        ),
      })),
    [timesheets]
  );

  const calendar = useCalendarApp({
    views: [
      createViewDay(),
      createViewWeek(),
      createViewMonthGrid(),
      createViewMonthAgenda(),
    ],
    events,
    plugins: [eventsService],
  });

  useEffect(() => {
    eventsService.set(events);
  }, [events]);

  return (
    <div>
      <ScheduleXCalendar calendarApp={calendar} />
    </div>
  );
}

export default CalendarApp;
