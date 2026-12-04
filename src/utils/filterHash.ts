import { AttendanceType, FilterState, TimeRange } from "@/types/meeting";
import { getHashParams, hashParamsToString } from "./hashParams";

const TIME_RANGES: TimeRange[] = ["morning", "afternoon", "evening"];
const ATTENDANCE_OPTIONS: AttendanceType[] = ["in_person", "online", "hybrid"];

/**
 * Reads `q`, `days`, `time`, `format` and `meeting_types` out of the URL
 * hash, so a shared link opens already filtered. Anything missing or
 * unrecognized is left out, so the caller's defaults apply instead.
 */
export function readFiltersFromHash(): Partial<FilterState> {
  const params = getHashParams();
  const result: Partial<FilterState> = {};

  const q = params.get("q");
  if (q) result.search = q;

  const daysParam = params.get("days");
  if (daysParam !== null) {
    const days = Number(daysParam);
    if (Number.isInteger(days) && days >= 0 && days <= 6) result.day = days;
  }

  const time = params.get("time") as TimeRange | null;
  if (time && TIME_RANGES.includes(time)) result.timeRange = time;

  const format = params.get("format") as AttendanceType | null;
  if (format && ATTENDANCE_OPTIONS.includes(format)) result.attendance = format;

  const types = params.get("meeting_types");
  if (types) result.types = types.split(",").filter(Boolean);

  return result;
}

/**
 * Mirrors the shareable filters into the URL hash (via replaceState, so
 * typing in the search box doesn't spam browser history). Filters left at
 * their default are dropped from the hash to keep the link short.
 */
export function writeFiltersToHash(filters: FilterState) {
  const params = getHashParams();

  const set = (key: string, value: string | null) => {
    if (value) params.set(key, value);
    else params.delete(key);
  };

  set("q", filters.search.trim() || null);
  set("days", filters.day === null ? null : String(filters.day));
  set("time", filters.timeRange === "all" ? null : filters.timeRange);
  set("format", filters.attendance === "all" ? null : filters.attendance);
  set("meeting_types", filters.types.length ? filters.types.join(",") : null);

  const url = window.location.pathname + window.location.search + hashParamsToString(params);
  history.replaceState(null, "", url);
}
