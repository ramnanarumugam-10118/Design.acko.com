import { useState } from "react";
import { Calendar, DateInput } from "@acko/calendar";
import type { CalendarVariant, CalendarView, DateRange } from "@acko/calendar";

/* Live pieces for the Calendar page. This file exports components only. */

/** A fixed day, so the picture on the index card never changes. */
const SAMPLE_DAY = new Date(2026, 0, 14);

/** The calendar is 308 wide, so the index card shows it at half size. zoom shrinks the space it takes up too. */
export function CalendarPreview() {
  return (
    <div className="zoom-50">
      <Calendar value={SAMPLE_DAY} showToday={false} />
    </div>
  );
}

/** The date field with a fixed day, for its index card. */
export function DateInputPreview() {
  return (
    <div className="w-240">
      <DateInput label="Policy start date" value={SAMPLE_DAY} onChange={() => {}} />
    </div>
  );
}

export function CalendarPlay({ variant, view, showToday, futureOnly }: { variant: CalendarVariant; view: CalendarView; showToday: boolean; futureOnly: boolean }) {
  const [today] = useState(() => new Date());
  const [date, setDate] = useState<Date | null>(null);
  const [range, setRange] = useState<DateRange | null>(null);
  const [dates, setDates] = useState<Date[]>([]);
  const shared = { defaultView: view, showToday, minDate: futureOnly ? today : undefined };
  if (variant === "range") return <Calendar variant="range" value={range} onChange={setRange} {...shared} />;
  if (variant === "multi") return <Calendar variant="multi" value={dates} onChange={setDates} {...shared} />;
  return <Calendar value={date} onChange={setDate} {...shared} />;
}

export function StartDate() {
  const [start, setStart] = useState<Date | null>(null);
  return <Calendar value={start} onChange={setStart} minDate={new Date()} />;
}

export function TripDates() {
  const [trip, setTrip] = useState<DateRange | null>(null);
  return <Calendar variant="range" value={trip} onChange={setTrip} minDate={new Date()} />;
}

export function DateField() {
  const [start, setStart] = useState<Date | null>(null);
  return (
    <div className="w-320">
      <DateInput label="Policy start date" value={start} onChange={setStart} minDate={new Date()} />
    </div>
  );
}

export function BirthDate() {
  const [dob, setDob] = useState<Date | null>(null);
  return (
    <div className="w-320">
      <DateInput mode="dob" label="Date of birth" value={dob} onChange={setDob} />
    </div>
  );
}
