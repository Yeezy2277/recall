// Sliding window: a contiguous range that grows on the right and shrinks on the left.
export const slidingWindow = {
  node: "sliding-window",
  summary:
    "When the question is about a contiguous subarray or substring, keep a window [left, right] and update its state as it moves instead of recomputing it. Each index enters and leaves once, so it's O(n).",
  lessons: [
    {
      id: "fixed-window",
      title: "Fixed-size windows",
      minutes: 8,
      body: `For "every block of k consecutive elements", don't re-sum each block (O(n·k)). Slide: add the element that enters, subtract the one that leaves.

\`\`\`ts
// Maximum average of any subarray of length k
function findMaxAverage(nums: number[], k: number): number {
  let sum = 0;
  for (let i = 0; i < k; i++) sum += nums[i]!;
  let best = sum;
  for (let right = k; right < nums.length; right++) {
    sum += nums[right]! - nums[right - k]!; // one in, one out
    best = Math.max(best, sum);
  }
  return best / k;
}
\`\`\`

The window's **state** doesn't have to be a sum: it can be a character count (Permutation in String keeps a 26-letter count of the window and compares it with the pattern's), a set, or a deque.

**Best Time to Buy and Sell Stock** is a window in disguise: keep the lowest price seen so far (the left edge) and, at each day (the right edge), check \`price − minSoFar\`. One pass, O(1) space.`,
      checks: [
        { q: "What two updates move a fixed window of size k one step right?", a: "Add the element entering at `right` and remove the one leaving at `right − k`." },
        { q: "How is Best Time to Buy and Sell Stock a sliding window?", a: "The left edge is the cheapest day so far, the right edge is today; the best profit is the max of price − minSoFar as the right edge moves." },
      ],
      cards: [
        { prompt: "Fixed-size sliding window: how do you avoid recomputing each window?", shortAnswer: "Keep the window's state (sum, counts) and update it by one in, one out as the window moves: add nums[right], remove nums[right − k]. O(n) instead of O(n·k).", answer: "Initialise state over the first k elements, then for each new right: `state += in; state -= out; record`. The state can be a sum, a letter-count array or a set.", difficulty: "easy" },
        { prompt: "Best Time to Buy and Sell Stock (one transaction): approach?", shortAnswer: "One pass keeping the minimum price so far; at each day compute price − min and keep the best. O(n) time, O(1) space.", answer: "Buying must happen before selling, so the best buy for today is the cheapest earlier day. Track `min` and `best = max(best, price − min)`.", difficulty: "easy" },
      ],
    },
    {
      id: "variable-window",
      title: "Variable windows: grow right, shrink left",
      minutes: 12,
      body: `For "longest / shortest contiguous range such that…", grow the window with \`right\` and shrink it from \`left\` whenever it stops satisfying the condition.

\`\`\`ts
// Longest substring without repeating characters
function lengthOfLongestSubstring(s: string): number {
  const inWindow = new Set<string>();
  let left = 0;
  let best = 0;
  for (let right = 0; right < s.length; right++) {
    while (inWindow.has(s[right]!)) inWindow.delete(s[left++]!); // shrink until valid
    inWindow.add(s[right]!);
    best = Math.max(best, right - left + 1);
  }
  return best;
}
\`\`\`
Each character is added once and removed at most once, so it's O(n) even with the inner \`while\`.

**The condition must be monotonic.** Shrinking has to move the window back toward valid, and growing toward invalid (or the reverse for "shortest"). That's why **Minimum Size Subarray Sum** (shortest range with sum ≥ target) works with positive numbers only: adding a positive number raises the sum, removing one lowers it. With negatives that breaks; use prefix sums with a hash map instead (Arrays and hashing chapter).

Template to say out loud: *"for each right: add it; while the window is invalid, remove left; update the answer."*`,
      checks: [
        { q: "Why is the longest-substring solution O(n) despite the nested while loop?", a: "Each character enters the set once (right) and leaves at most once (left); the pointers only move forward, so total work is linear." },
        { q: "Why does Minimum Size Subarray Sum need non-negative numbers for a sliding window?", a: "The window relies on growing raising the sum and shrinking lowering it. With negatives that monotonic behaviour breaks, so you can't know when to shrink." },
      ],
      cards: [
        { prompt: "Longest substring without repeating characters: approach and complexity?", shortAnswer: "Variable window with a set (or last-seen index map): extend right; while s[right] is already inside, drop s[left++]; track the max length. O(n).", answer: "Each character enters and leaves the window at most once. With a map of last-seen index you can jump `left` to `max(left, last[c] + 1)` instead of stepping.", difficulty: "medium" },
        { prompt: "When does a variable sliding window work, and when doesn't it?", shortAnswer: "When the validity condition is monotonic: growing moves toward invalid and shrinking toward valid (e.g. sums of non-negative numbers). With negatives, use prefix sums + a hash map.", answer: "Template: for each right, add it; while invalid, remove left; update the answer. If adding an element can make the window either better or worse unpredictably (negative numbers), you can't decide when to shrink.", difficulty: "medium" },
      ],
    },
    {
      id: "windows-with-counts",
      title: "Windows with counts: replacement, permutations, minimum window",
      minutes: 14,
      body: `Many string problems keep **character counts** for the window.

**Longest Repeating Character Replacement** (longest substring you can make all one letter with at most k changes): a window is valid when \`windowLength − maxCount ≤ k\`, where \`maxCount\` is the count of its most frequent letter, since everything else must be replaced.

\`\`\`ts
function characterReplacement(s: string, k: number): number {
  const count = new Map<string, number>();
  let left = 0;
  let maxCount = 0;
  let best = 0;
  for (let right = 0; right < s.length; right++) {
    const c = s[right]!;
    count.set(c, (count.get(c) ?? 0) + 1);
    maxCount = Math.max(maxCount, count.get(c)!);
    while (right - left + 1 - maxCount > k) {
      count.set(s[left]!, count.get(s[left]!)! - 1);
      left++;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}
\`\`\`
\`maxCount\` never needs to decrease: the answer only grows when a window with a higher max appears.

**Permutation in String** (does \`s2\` contain an anagram of \`s1\`?): a fixed window of length \`s1.length\` with letter counts; compare counts, or track how many letters match so each step is O(1).

**Minimum Window Substring** (smallest window of \`s\` containing all of \`t\`, with multiplicity): count what \`t\` needs; grow \`right\` until every need is met (track a \`formed\` counter rather than comparing maps), then shrink \`left\` while it still holds, recording the smallest. O(|s| + |t|).

**Sliding Window Maximum** needs a different state: a deque of indices with decreasing values, so the front is always the window's max. O(n).`,
      checks: [
        { q: "What makes a window valid in Longest Repeating Character Replacement?", a: "windowLength − maxCount ≤ k: the letters that aren't the most frequent one must fit within k replacements." },
        { q: "In Minimum Window Substring, how do you know the window covers t without comparing whole maps each step?", a: "Keep a counter of how many required characters currently meet their needed count; the window covers t when it equals the number of distinct required characters." },
      ],
      cards: [
        { prompt: "Longest Repeating Character Replacement: what's the window condition?", shortAnswer: "Valid while (window length − count of its most frequent letter) ≤ k. Shrink from the left when it exceeds k. O(n).", answer: "Everything except the dominant letter must be replaced, so the cost of a window is length − maxCount. `maxCount` can be kept as a historical max: a smaller max can't produce a longer answer.", difficulty: "medium" },
        { prompt: "Minimum Window Substring: outline the algorithm.", shortAnswer: "Count t's needs. Expand right until all needs are met (track a 'formed' counter), then shrink left while still valid, recording the smallest window. O(|s| + |t|).", answer: "Two maps (need, window) or one count of remaining needs. `formed` increments when a character's window count reaches its need and decrements when it drops below. Each index enters and leaves once.", difficulty: "hard" },
        { prompt: "Sliding Window Maximum: which data structure, and why?", shortAnswer: "A deque of indices with decreasing values: pop smaller values from the back before pushing, drop the front when it leaves the window. The front is the max. O(n).", answer: "A heap gives O(n log k). The monotonic deque is O(n) because each index is pushed and popped once; elements smaller than a newer one can never be a future max.", difficulty: "hard" },
      ],
    },
  ],
  practice: [
    { title: "Best Time to Buy and Sell Stock", url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/", difficulty: "easy", why: "Minimum so far as the left edge." },
    { title: "Maximum Average Subarray I", url: "https://leetcode.com/problems/maximum-average-subarray-i/", difficulty: "easy", why: "The fixed window in its plainest form." },
    { title: "Longest Substring Without Repeating Characters", url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/", difficulty: "medium", why: "Grow, then shrink until valid." },
    { title: "Minimum Size Subarray Sum", url: "https://leetcode.com/problems/minimum-size-subarray-sum/", difficulty: "medium", why: "Shortest valid window; needs positive numbers." },
    { title: "Longest Repeating Character Replacement", url: "https://leetcode.com/problems/longest-repeating-character-replacement/", difficulty: "medium", why: "A validity rule built from counts." },
    { title: "Permutation in String", url: "https://leetcode.com/problems/permutation-in-string/", difficulty: "medium", why: "Fixed window with letter counts." },
    { title: "Minimum Window Substring", url: "https://leetcode.com/problems/minimum-window-substring/", difficulty: "hard", why: "Needs, a 'formed' counter, shrink while valid." },
    { title: "Sliding Window Maximum", url: "https://leetcode.com/problems/sliding-window-maximum/", difficulty: "hard", why: "A monotonic deque as the window state." },
  ],
  quiz: [
    {
      q: "How do you recognise that a problem can be solved with a sliding window?",
      reference: "It asks about a contiguous subarray or substring (longest, shortest, count, max) and the window's validity behaves monotonically: extending it moves toward breaking the condition and shrinking moves toward satisfying it (or the reverse). Then each element enters and leaves once, giving O(n).",
      points: ["contiguous subarray/substring", "monotonic validity condition", "O(n): each element enters and leaves once"],
    },
    {
      q: "Find the length of the longest substring without repeating characters. Approach and complexity?",
      reference: "Variable window with a set or a map of last-seen indices. Move right one step at a time; if the new character is already in the window, move left past its previous occurrence; track the maximum length. O(n) time, O(min(n, alphabet)) space.",
      points: ["variable window, expand right", "shrink left past the duplicate", "O(n)"],
    },
    {
      q: "Why doesn't a sliding window work for 'shortest subarray with sum ≥ target' when the array has negative numbers?",
      reference: "The window decides when to shrink by assuming that removing elements lowers the sum and adding raises it. Negative numbers break that: shrinking can raise the sum, so the window can't know whether a valid shorter range still exists. Prefix sums (with a monotonic deque for this exact problem, or a hash map for 'equals k') are used instead.",
      points: ["negatives break the monotonic sum behaviour", "you can't tell when to shrink", "mentions prefix sums as the alternative"],
    },
    {
      q: "In Longest Repeating Character Replacement, when is a window valid, and what do you do when it isn't?",
      reference: "A window is valid when its length minus the count of its most frequent character is at most k, because every other character must be replaced. When it exceeds k, move the left edge right (decrementing that character's count) until it's valid again.",
      points: ["length − maxCount ≤ k", "shrink from the left when it exceeds k"],
    },
    {
      q: "Outline Minimum Window Substring (smallest window of s containing every character of t, with counts) and its complexity.",
      reference: "Count the characters t needs. Expand the right edge, updating window counts and a counter of how many required characters are fully satisfied. When all are satisfied, record the window and shrink from the left while it stays valid. Each index enters and leaves once: O(|s| + |t|).",
      points: ["counts of needed characters", "expand until valid, then shrink while valid", "tracks satisfied requirements instead of comparing maps", "O(|s| + |t|)"],
    },
  ],
};
