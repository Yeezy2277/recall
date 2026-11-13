import { formatInterval, statusOf, type CardState, type Status } from "@/core/schedule";

export function statusText(state: CardState | undefined, now: number): { status: Status; text: string } {
  const status = statusOf(state, now);
  switch (status) {
    case "new":
      return { status, text: "New" };
    case "due":
      return { status, text: "Due now" };
    case "learning":
    case "learned":
      return { status, text: `${status === "learned" ? "Learned" : "Learning"}, ${formatInterval((state?.due ?? now) - now)}` };
  }
}
