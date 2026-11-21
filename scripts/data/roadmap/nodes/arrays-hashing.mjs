// Arrays and hashing: the base of most interview problems. Examples in TypeScript.
export const arraysHashing = {
  node: "arrays-hashing",
  summary:
    "Most array problems get faster the moment you stop rescanning: remember what you've seen in a hash map or set, or precompute running totals. This chapter is the toolkit every later pattern builds on.",
  lessons: [
    {
      id: "array-costs",
      title: "What arrays make cheap, and what they don't",
      minutes: 8,
      body: `An array is a block of slots you can reach by index. That shape decides every cost:

| Operation | Cost | Why |
|---|---|---|
| Read or write \`a[i]\` | O(1) | the address is computed, nothing is searched |
| \`push\` / \`pop\` at the end | O(1) amortized | occasional resize copies everything, but rarely |
| Insert or remove in the middle (\`splice\`, \`shift\`) | O(n) | everything after the spot moves |
| Find a value (\`includes\`, \`indexOf\`) | O(n) | it checks slots one by one |

**The trap in interviews:** a loop that calls \`includes\`, \`indexOf\` or \`shift\` inside another loop looks like one pass but is O(n²).

\`\`\`ts
// O(n²): includes scans the array on every step
function hasDuplicateSlow(nums: number[]): boolean {
  return nums.some((x, i) => nums.slice(i + 1).includes(x));
}
\`\`\`

**Sorting** costs O(n log n) and often unlocks an easier pattern (neighbours, two pointers). Remember that \`Array.prototype.sort\` without a comparator sorts as strings: \`[10, 9, 1].sort()\` gives \`[1, 10, 9]\`. Pass \`(a, b) => a - b\` for numbers.

**How to talk about it:** state time and space for your approach before coding, and say what the brute force would cost. "Brute force is O(n²) comparing every pair; I can get O(n) with a set" is the sentence interviewers wait for.`,
      checks: [
        { q: "Why is calling `nums.shift()` in a loop over the whole array a problem?", a: "Each shift moves every remaining element one slot left, O(n) per call, so the loop becomes O(n²). Use an index pointer instead of removing from the front." },
        { q: "What does `[10, 9, 1].sort()` return, and how do you sort numbers correctly?", a: "[1, 10, 9], because the default sort compares strings. Use `sort((a, b) => a - b)`." },
      ],
      cards: [
        { prompt: "Which array operations are O(1) and which are O(n)?", shortAnswer: "Index read/write and push/pop at the end are O(1) (push amortized). Insert/remove in the middle, shift/unshift and searching by value are O(n).", answer: "- **O(1):** `a[i]` read/write, `push`, `pop` (push is amortized because of occasional resizes).\n- **O(n):** `splice` in the middle, `shift`/`unshift`, `includes`/`indexOf`/`find`.\n\nWatch for O(n) calls inside a loop: that is the usual hidden O(n²).", difficulty: "easy" },
        { prompt: "What's the trap with the default `Array.prototype.sort` in JavaScript?", shortAnswer: "Without a comparator it sorts by string value, so numbers sort wrongly ([10, 9, 1] → [1, 10, 9]). Use (a, b) => a - b.", answer: "The default comparator converts elements to strings and compares UTF-16 code units. For numbers pass `(a, b) => a - b`. Sorting is O(n log n) and, since ES2019, stable.", difficulty: "easy" },
      ],
    },
    {
      id: "hash-maps",
      title: "Hash maps and sets: trade memory for time",
      minutes: 10,
      body: `A hash map stores key → value and finds a key in **O(1) on average**: the key is hashed to a bucket, so there's no scan. Worst case is O(n) when many keys collide, which real implementations make rare. You pay with O(n) extra memory.

In TypeScript use \`Map\` and \`Set\` rather than plain objects: any key type, no prototype keys, a real \`size\`, insertion order kept.

Three moves cover most problems:

**1. Seen-set: "have I met this before?"**
\`\`\`ts
function containsDuplicate(nums: number[]): boolean {
  const seen = new Set<number>();
  for (const x of nums) {
    if (seen.has(x)) return true;
    seen.add(x);
  }
  return false;
}
\`\`\`

**2. Complement lookup: "have I met the partner I need?"** (Two Sum)
\`\`\`ts
function twoSum(nums: number[], target: number): [number, number] | null {
  const indexOf = new Map<number, number>(); // value → index
  for (let i = 0; i < nums.length; i++) {
    const j = indexOf.get(target - nums[i]!);
    if (j !== undefined) return [j, i];
    indexOf.set(nums[i]!, i); // after the check, so an element never pairs with itself
  }
  return null;
}
\`\`\`

**3. Counting and grouping: "how many of each / which belong together?"**
\`\`\`ts
function groupAnagrams(words: string[]): string[][] {
  const groups = new Map<string, string[]>();
  for (const w of words) {
    const key = [...w].sort().join(""); // anagrams share a sorted key
    groups.set(key, [...(groups.get(key) ?? []), w]);
  }
  return [...groups.values()];
}
\`\`\`
For lowercase letters a 26-slot count (\`"1#0#2#..."\`) is a key built in O(k) instead of O(k log k).`,
      checks: [
        { q: "In Two Sum, why do you check the map before inserting the current number?", a: "So an element can't pair with itself (target = 2x with a single x), and because the partner, if it exists earlier, is already in the map." },
        { q: "Why is a hash lookup O(1) on average but O(n) in the worst case?", a: "Hashing jumps straight to a bucket; but if many keys collide into the same bucket, the lookup has to scan them." },
        { q: "Name two ways to build a key that groups anagrams.", a: "The sorted letters of the word (O(k log k)), or a letter-count signature such as 26 counts joined into a string (O(k))." },
      ],
      cards: [
        { prompt: "Solve Two Sum in one pass. What do you store, and in which order do you check and insert?", shortAnswer: "A map value → index. For each x, look up target − x first; if found, return both indices; otherwise store x. O(n) time, O(n) space.", answer: "```ts\nconst seen = new Map<number, number>();\nfor (let i = 0; i < nums.length; i++) {\n  const j = seen.get(target - nums[i]);\n  if (j !== undefined) return [j, i];\n  seen.set(nums[i], i);\n}\n```\nChecking before inserting stops an element pairing with itself.", difficulty: "easy" },
        { prompt: "Why use `Map`/`Set` instead of a plain object for lookups in TypeScript?", shortAnswer: "Any key type (objects, numbers stay numbers), no inherited prototype keys, real size, predictable iteration order, and better performance with frequent adds/removes.", answer: "Plain objects coerce keys to strings, carry prototype keys (`toString`, `__proto__` pitfalls) and have no `size`. `Map`/`Set` avoid all of this and are tuned for frequent insert/delete.", difficulty: "easy" },
        { prompt: "How do you group anagrams efficiently?", shortAnswer: "Map from a canonical key to the list of words: sorted letters (O(k log k) per word) or a 26-letter count signature (O(k)). Total O(n·k) with counts.", answer: "Build a key every anagram shares, then group by it in a `Map<string, string[]>`. Sorted letters are simplest; a count signature like `1#0#2#…` avoids sorting. Return `[...map.values()]`.", difficulty: "medium" },
      ],
    },
    {
      id: "prefix-sums",
      title: "Prefix sums and the complement trick",
      minutes: 12,
      body: `A **prefix sum** stores running totals so any range sum costs O(1):

\`\`\`ts
// prefix[i] = sum of nums[0..i-1]; prefix[0] = 0
const prefix = [0];
for (const x of nums) prefix.push(prefix[prefix.length - 1]! + x);
const rangeSum = (l: number, r: number) => prefix[r + 1]! - prefix[l]!; // sum of nums[l..r]
\`\`\`

**Combine it with a hash map** and you can count subarrays with a given sum, even with negative numbers (where a sliding window doesn't work):

\`\`\`ts
// How many contiguous subarrays sum to k?
function subarraySum(nums: number[], k: number): number {
  const seen = new Map<number, number>([[0, 1]]); // prefix sum → how many times seen
  let sum = 0;
  let count = 0;
  for (const x of nums) {
    sum += x;
    count += seen.get(sum - k) ?? 0; // earlier prefixes that leave exactly k
    seen.set(sum, (seen.get(sum) ?? 0) + 1);
  }
  return count;
}
\`\`\`
The \`[0, 1]\` entry counts subarrays that start at index 0. It's the same complement idea as Two Sum, applied to running sums.

**Products work the same way, from both sides.** Product of array except self, without division: one pass left-to-right writes the product of everything before \`i\`, a second pass right-to-left multiplies in everything after \`i\`. O(n) time, O(1) extra space besides the output.

**Longest consecutive sequence in O(n):** put all numbers in a set, and only start counting from \`x\` when \`x − 1\` is not in the set (so each run is walked once).`,
      checks: [
        { q: "Why does `subarraySum` start the map with `{0: 1}`?", a: "A subarray that starts at index 0 has sum equal to the current prefix; the empty prefix (sum 0) must already be counted once for `sum − k = 0` to match it." },
        { q: "Why does Longest Consecutive Sequence stay O(n) even though it has a while loop inside a for loop?", a: "Counting only starts at numbers whose predecessor is missing, so each number is visited by the inner loop at most once overall." },
      ],
      cards: [
        { prompt: "Count subarrays that sum to k (numbers can be negative). Approach and complexity?", shortAnswer: "Running sum + map of how often each prefix sum appeared, seeded with {0:1}. For each new sum add count[sum − k]. O(n) time and space.", answer: "Sliding window fails with negatives (growing the window can lower the sum). Prefix sums turn \"subarray sums to k\" into \"two prefixes differ by k\", which is Two Sum on running totals. Seed `{0: 1}` for subarrays starting at 0.", difficulty: "medium" },
        { prompt: "Product of array except self without division: how?", shortAnswer: "Two passes: left-to-right store the product of everything before i, then right-to-left multiply by the product of everything after i. O(n) time, O(1) extra space.", answer: "```ts\nconst out = new Array(n).fill(1);\nlet left = 1;\nfor (let i = 0; i < n; i++) { out[i] = left; left *= nums[i]; }\nlet right = 1;\nfor (let i = n - 1; i >= 0; i--) { out[i] *= right; right *= nums[i]; }\n```\nDivision fails with zeros and is often disallowed.", difficulty: "medium" },
        { prompt: "Longest consecutive sequence in O(n): what's the trick?", shortAnswer: "Put the numbers in a set; start counting only from x where x − 1 isn't in the set, then walk x+1, x+2… Each number is visited once in total.", answer: "Sorting gives O(n log n). The set approach is O(n): skipping numbers that aren't the start of a run keeps the inner walks from overlapping.", difficulty: "medium" },
      ],
    },
  ],
  practice: [
    { title: "Contains Duplicate", url: "https://leetcode.com/problems/contains-duplicate/", difficulty: "easy", why: "The seen-set in its simplest form." },
    { title: "Two Sum", url: "https://leetcode.com/problems/two-sum/", difficulty: "easy", why: "Complement lookup with a value → index map." },
    { title: "Valid Anagram", url: "https://leetcode.com/problems/valid-anagram/", difficulty: "easy", why: "Counting characters." },
    { title: "Group Anagrams", url: "https://leetcode.com/problems/group-anagrams/", difficulty: "medium", why: "Grouping by a canonical key." },
    { title: "Top K Frequent Elements", url: "https://leetcode.com/problems/top-k-frequent-elements/", difficulty: "medium", why: "Count, then bucket by frequency for O(n)." },
    { title: "Product of Array Except Self", url: "https://leetcode.com/problems/product-of-array-except-self/", difficulty: "medium", why: "Prefix and suffix products." },
    { title: "Subarray Sum Equals K", url: "https://leetcode.com/problems/subarray-sum-equals-k/", difficulty: "medium", why: "Prefix sums plus a hash map." },
    { title: "Longest Consecutive Sequence", url: "https://leetcode.com/problems/longest-consecutive-sequence/", difficulty: "medium", why: "Set lookups that keep a nested loop linear." },
  ],
  quiz: [
    {
      q: "Solve Two Sum (return the indices of two numbers that add up to a target) in better than O(n²). Describe the approach and its complexity.",
      reference: "One pass with a hash map from value to index. For each element, look up target minus the element; if it's there, return the stored index and the current one; otherwise store the element. O(n) time, O(n) space.",
      points: ["uses a hash map (value → index)", "checks the complement target − x", "single pass, O(n) time"],
    },
    {
      q: "Why is looking up a key in a hash map O(1) on average, and when does it degrade?",
      reference: "The key is hashed to a bucket index, so the lookup jumps straight to it without scanning. If many keys collide into the same bucket, the lookup has to compare against all of them, up to O(n) in the worst case.",
      points: ["hashing maps the key to a bucket directly", "collisions make it scan, worst case O(n)"],
    },
    {
      q: "How would you group a list of words into anagram groups, and what does it cost?",
      reference: "Build a canonical key every anagram shares, such as the sorted letters or a letter-count signature, and group words in a map from key to list. With sorting it's O(n·k log k); with counts O(n·k), for n words of length k.",
      points: ["canonical key shared by anagrams (sorted letters or counts)", "map from key to list of words", "states the complexity"],
    },
    {
      q: "Count the contiguous subarrays whose sum equals k when the array may contain negative numbers. Why doesn't a sliding window work, and what does?",
      reference: "With negatives, growing or shrinking the window doesn't move the sum in one direction, so a window can't decide when to shrink. Instead keep a running sum and a map counting how often each prefix sum appeared, seeded with sum 0 once; for each position add the count of (sum − k). O(n).",
      points: ["negatives break the window's monotonic condition", "prefix sums with a map of counts", "seed the map with 0 → 1"],
    },
    {
      q: "Find the length of the longest run of consecutive integers in an unsorted array in O(n).",
      reference: "Put all numbers in a set. For each number whose predecessor (x − 1) is not in the set, count upward x+1, x+2… while they're in the set, and keep the best length. Each number is walked at most once, so it's O(n).",
      points: ["uses a set", "starts only where x − 1 is missing", "explains why it stays O(n)"],
    },
  ],
};
