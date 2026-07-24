import { getQuestions } from "@/lib/contentful";
import { ReviewSession } from "@/components/ReviewSession";

export const revalidate = 60;

export default async function ReviewPage() {
  const questions = await getQuestions();
  const cards = questions.map((q) => ({
    slug: q.slug,
    prompt: q.prompt,
    kind: q.kind,
    shortAnswer: q.shortAnswer,
    answer: q.answer,
  }));
  return <ReviewSession cards={cards} />;
}
