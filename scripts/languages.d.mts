// Types for the one export the tests use; the CLI itself is plain JS.
export function scoreExam(exam: { parts: string[]; pass: number; partMin?: number }, scores: number[]): { score: number; passed: boolean; weak: string[] };
