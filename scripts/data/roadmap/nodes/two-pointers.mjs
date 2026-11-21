// Two pointers: walking an array from both ends, or with a reader and a writer.
export const twoPointers = {
  node: "two-pointers",
  summary:
    "Two indices moving through the same array replace a nested loop with one pass. It works when the data has order you can reason about, usually because it's sorted, and when each move provably discards answers you don't need.",
  lessons: [
    {
      id: "opposite-ends",
      title: "From both ends on sorted data",
      minutes: 10,
      body: `Put one pointer at the start and one at the end. Look at the pair, then move **one** pointer based on what you see.

\`\`\`ts
// Two Sum II: nums is sorted ascending; return 1-based indices
function twoSumSorted(nums: number[], target: number): [number, number] | null {
  let l = 0;
  let r = nums.length - 1;
  while (l < r) {
    const sum = nums[l]! + nums[r]!;
    if (sum === target) return [l + 1, r + 1];
    if (sum < target) l++; // need a bigger sum: only moving l can raise it
    else r--;              // need a smaller sum: only moving r can lower it
  }
  return null;
}
\`\`\`

**Why it's correct (say this in the interview):** if \`nums[l] + nums[r]\` is too small, then \`nums[l]\` paired with *any* element left of \`r\` is even smaller, so \`l\` can never be part of the answer and is safe to drop. Each step discards one candidate, so it's O(n) time and O(1) space, against O(n) space for the hash-map Two Sum.

**Palindromes** use the same shape without sorting: compare \`s[l]\` and \`s[r]\`, skip non-alphanumeric characters, move both inward.

**When it doesn't apply:** unsorted input where you must return original indices. Sorting loses them, so use a hash map instead.`,
      checks: [
        { q: "In sorted Two Sum, why is it safe to move `l` forward when the sum is too small?", a: "Every pair using nums[l] with an index ≤ r sums to at most the current sum, which is already too small, so nums[l] can't be in any answer." },
        { q: "When would you choose the hash-map Two Sum over two pointers?", a: "When the input isn't sorted and you need the original indices: sorting would cost O(n log n) and lose them; the map is O(n)." },
      ],
      cards: [
        { prompt: "Why does the two-pointer approach to Two Sum on a sorted array never miss the answer?", shortAnswer: "Each move drops an element that can't be in any valid pair: if the sum is too small, nums[l] with anything ≤ r is too small; if too big, nums[r] with anything ≥ l is too big.", answer: "It's an elimination argument. Every step removes exactly one candidate that provably can't pair with any remaining element, so the true pair is never skipped. O(n) time, O(1) space.", difficulty: "medium" },
        { prompt: "Two pointers or a hash map for Two Sum: how do you choose?", shortAnswer: "Sorted input (or indices not needed): two pointers, O(1) space. Unsorted input needing original indices: hash map, O(n) time and space.", answer: "Two pointers depend on order. If the array isn't sorted, sorting costs O(n log n) and loses positions, so the one-pass map is better. If it's sorted, pointers save memory.", difficulty: "easy" },
      ],
    },
    {
      id: "read-write",
      title: "A reader and a writer: rewriting in place",
      minutes: 8,
      body: `Both pointers move in the same direction. The **reader** visits every element; the **writer** marks where the next kept element goes. Everything before the writer is the answer so far.

\`\`\`ts
// Move all zeroes to the end, keeping the order of the others, in place
function moveZeroes(nums: number[]): void {
  let write = 0;
  for (let read = 0; read < nums.length; read++) {
    if (nums[read] !== 0) {
      [nums[write], nums[read]] = [nums[read]!, nums[write]!];
      write++;
    }
  }
}
\`\`\`

The same skeleton removes duplicates from a sorted array (keep \`nums[read]\` when it differs from \`nums[write - 1]\`) or removes every copy of a value.

**Invariant to state out loud:** "\`nums[0..write)\` holds the kept elements in their original order; \`read\` has seen everything before it." That one sentence is usually enough to convince an interviewer the code is right.

A related variant is **fast and slow pointers** on linked lists (cycle detection, middle of the list): one moves two steps for every one of the other. It belongs to the Linked list chapter.`,
      checks: [
        { q: "What does the region before the `write` pointer contain in Move Zeroes?", a: "All the non-zero elements seen so far, in their original order." },
        { q: "How do you adapt the read/write skeleton to remove duplicates from a sorted array?", a: "Keep nums[read] (write it and advance write) only when it differs from the last kept element nums[write − 1]." },
      ],
      cards: [
        { prompt: "Move zeroes to the end in place, keeping the order of the other elements. Approach?", shortAnswer: "Reader/writer pointers: for each non-zero at read, swap it into write and advance write. Everything before write is the kept, ordered prefix. O(n), O(1) space.", answer: "```ts\nlet w = 0;\nfor (let r = 0; r < nums.length; r++)\n  if (nums[r] !== 0) { [nums[w], nums[r]] = [nums[r], nums[w]]; w++; }\n```\nInvariant: `nums[0..w)` are the non-zeros in order.", difficulty: "easy" },
        { prompt: "What's the invariant behind the read/write (same-direction) two-pointer pattern?", shortAnswer: "Everything before `write` is the finished answer so far, in order; `read` has examined every element before it.", answer: "State it before coding: \"nums[0..write) holds the kept elements in original order.\" It covers move-zeroes, remove-duplicates and remove-element with the same loop.", difficulty: "easy" },
      ],
    },
    {
      id: "three-sum-container",
      title: "Fix one, point two: 3Sum and Container With Most Water",
      minutes: 12,
      body: `**3Sum** (all unique triplets summing to 0) becomes Two Sum II inside a loop:

\`\`\`ts
function threeSum(nums: number[]): number[][] {
  nums.sort((a, b) => a - b);
  const out: number[][] = [];
  for (let i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue; // same first number: same triplets
    let l = i + 1;
    let r = nums.length - 1;
    while (l < r) {
      const sum = nums[i]! + nums[l]! + nums[r]!;
      if (sum < 0) l++;
      else if (sum > 0) r--;
      else {
        out.push([nums[i]!, nums[l]!, nums[r]!]);
        l++;
        while (l < r && nums[l] === nums[l - 1]) l++; // skip duplicate second numbers
      }
    }
  }
  return out;
}
\`\`\`
Sorting makes duplicates adjacent, so skipping them is a comparison with the neighbour, no set needed. O(n²) time, which is the expected bound.

**Container With Most Water:** pointers at both ends; area = width × the shorter wall. Always move the **shorter** wall inward. Moving the taller one can't help: the width shrinks and the height is still capped by the shorter wall. Moving the shorter one is the only chance of a taller cap. O(n).

**Trapping Rain Water** (hard) uses the same two ends with running maxima: water above a bar is \`min(maxLeft, maxRight) − height\`, and you can always settle the side whose max is smaller.`,
      checks: [
        { q: "How does 3Sum avoid duplicate triplets without a set?", a: "It sorts first, then skips a first number equal to the previous one, and after recording a triplet advances l past equal values." },
        { q: "In Container With Most Water, why move the shorter wall?", a: "The area is capped by the shorter wall; moving the taller one only reduces width with no chance of a higher cap, so it can't produce a bigger area." },
      ],
      cards: [
        { prompt: "3Sum: approach, how to avoid duplicates, complexity?", shortAnswer: "Sort, fix i, run two pointers on the rest for −nums[i]. Skip equal values for i and after each hit for l. O(n²) time, O(1) extra space (besides output).", answer: "Sorting turns it into n runs of sorted Two Sum and puts duplicates next to each other, so `if (nums[i] === nums[i-1]) continue` and a `while` skip on `l` remove repeated triplets without a set.", difficulty: "medium" },
        { prompt: "Container With Most Water: which pointer moves, and why is that safe?", shortAnswer: "Move the shorter wall. Area is limited by it; moving the taller wall only shrinks width under the same cap, so it can never improve the answer.", answer: "Start at both ends, area = (r − l) × min(h[l], h[r]). Discarding the shorter wall is the only move that might raise the cap. One pass, O(n).", difficulty: "medium" },
      ],
    },
  ],
  practice: [
    { title: "Valid Palindrome", url: "https://leetcode.com/problems/valid-palindrome/", difficulty: "easy", why: "Opposite ends, skipping non-alphanumerics." },
    { title: "Move Zeroes", url: "https://leetcode.com/problems/move-zeroes/", difficulty: "easy", why: "Reader and writer in place." },
    { title: "Remove Duplicates from Sorted Array", url: "https://leetcode.com/problems/remove-duplicates-from-sorted-array/", difficulty: "easy", why: "The same skeleton with a different keep rule." },
    { title: "Two Sum II - Input Array Is Sorted", url: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/", difficulty: "medium", why: "The elimination argument." },
    { title: "3Sum", url: "https://leetcode.com/problems/3sum/", difficulty: "medium", why: "Fix one, point two, skip duplicates." },
    { title: "Container With Most Water", url: "https://leetcode.com/problems/container-with-most-water/", difficulty: "medium", why: "A greedy move you have to justify." },
    { title: "Trapping Rain Water", url: "https://leetcode.com/problems/trapping-rain-water/", difficulty: "hard", why: "Both ends with running maxima." },
  ],
  quiz: [
    {
      q: "Given a sorted array, find two numbers that add up to a target using O(1) extra space. Explain why your approach can't miss the answer.",
      reference: "Pointers at both ends. If the sum is too small, move the left pointer right; if too big, move the right pointer left. Each move discards an element that can't be in any valid pair (e.g., if the sum is too small, the left element with anything up to the right pointer is too small), so the answer is never skipped. O(n) time.",
      points: ["pointers at both ends, move one based on the sum", "elimination argument for correctness", "O(n) time, O(1) space"],
    },
    {
      q: "Move all zeroes to the end of an array in place while keeping the order of the other elements. Describe the approach and its invariant.",
      reference: "A write pointer and a read pointer. Read scans every element; each non-zero is swapped into the write position and write advances. Invariant: everything before write is the non-zero elements in their original order. O(n) time, O(1) space.",
      points: ["read/write pointers in the same direction", "swap non-zeros to the write position", "states the invariant"],
    },
    {
      q: "Find all unique triplets that sum to zero. How do you avoid duplicate triplets, and what's the complexity?",
      reference: "Sort the array, then for each index i run two pointers on the rest looking for −nums[i]. Skip i when nums[i] equals the previous value, and after recording a triplet move the left pointer past equal values. O(n²) time, O(1) extra space besides the output.",
      points: ["sort, fix one element, two pointers on the rest", "skip duplicates using sorted order", "O(n²)"],
    },
    {
      q: "In Container With Most Water, which pointer do you move at each step and why is that safe?",
      reference: "Move the pointer at the shorter wall. The area is limited by the shorter wall; moving the taller wall only reduces the width while the height stays capped, so it can never give a larger area. Moving the shorter wall is the only way to find a taller cap.",
      points: ["move the shorter wall", "the shorter wall caps the area; moving the taller one can't help"],
    },
    {
      q: "When does the two-pointer technique not apply, and what would you use instead?",
      reference: "When the input has no order to exploit, e.g. an unsorted array where you must return original indices: sorting costs O(n log n) and loses the positions. A hash map gives O(n) there. Two pointers also need each move to provably discard candidates; without that property they can miss answers.",
      points: ["needs order (usually sorted) or a provable discard rule", "unsorted with indices needed → hash map"],
    },
  ],
};
