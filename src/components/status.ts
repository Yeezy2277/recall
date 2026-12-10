import { formatInterval, statusOf, type CardState, type Status } from "@/core/schedule";
import type { Locale } from "@/core/locale";
import type { Dict } from "@/i18n";

export function statusText(state: CardState | undefined, now: number, t: Dict, locale: Locale): { status: Status; text: string } {
  const status = statusOf(state, now);
  switch (status) {
    case "new":
      return { status, text: t.status.new };
    case "due":
      return { status, text: t.status.due };
    case "learning":
    case "learned":
      return { status, text: t.status[status](formatInterval((state?.due ?? now) - now, locale)) };
  }
}
