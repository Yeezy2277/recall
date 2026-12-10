import { notFound } from "next/navigation";

// Unknown paths under a language get that language's 404 page.
export default function Rest() {
  notFound();
}
