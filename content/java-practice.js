// Each trace is a worked example. Tests use the same signature as the learner's Java file.
const JAVA_DRILLS = [
  {
    id: 'pair', level: 'fundamentals', title: 'Find the missing partner', pattern: 'Hashing', minutes: 25,
    problem: 'Two distinct entries must add to the target. Return their indices in increasing order, or an empty array. If several pairs fit, take the first finishing index and then the earliest starting index. Values and target are between −10⁸ and 10⁸.',
    signature: 'int[] solve(int[] values, int target)',
    tests: [['new int[]{4,1,6,3}, 7','[1, 2]'],['new int[]{3,3}, 6','[0, 1]'],['new int[]{4}, 8','[]'],['new int[]{-4,5,5}, 1','[0, 1]'],['new int[]{2,2,8}, 10','[0, 2]'],['new int[]{}, 0','[]']],
    predict: ['For [8, 2, 2, 9] and target 4, which zero-based indices pair?', '1 2', 'A single 2 cannot be used twice. The second occurrence supplies a distinct index.'],
    hint: 'At index i, the only value you need from the past is target − values[i]. What if previous values could tell you their earliest index?',
    trace: [['4','need 3 · {}','No partner yet. Store 4 at index 0.'],['1','need 6 · {4=0}','6 is absent. Store 1 at index 1.'],['6','need 1 · {4=0, 1=1}','1 came from index 1. Return [1, 2] before processing 3.']],
    why: 'Trying every pair repeats a search through the past for each new value. Instead, keep one index for each earlier value in a map. Check before inserting so the current entry cannot pair with itself. Stopping at the first match minimizes the finishing index. putIfAbsent preserves the earliest start.',
    code: `Map<Integer, Integer> first = new HashMap<>();
for (int i = 0; i < values.length; i++) {
    Integer partner = first.get(target - values[i]);
    if (partner != null) return new int[]{partner, i};
    first.putIfAbsent(values[i], i);
}
return new int[0];`,
    cost: 'Expected O(n) time and O(n) extra space. The two-loop baseline takes O(n²) time and O(1) extra space.',
    variation: 'If the input is already sorted and any valid pair will do, can you remove the map? Explain what each pointer move rules out.'
  },
  {
    id: 'rename', level: 'fundamentals', title: 'Trace replacements backwards', pattern: 'Map composition', minutes: 30,
    problem: 'Each operation [a, b] replaces every current a with b. Return the final array in its original order. Values may repeat, and an operation can refer to a value absent at that moment. Avoid scanning the array once per operation.',
    signature: 'int[] solve(int[] values, int[][] changes)',
    tests: [['new int[]{1,2}, new int[][]{{1,3},{3,9}}','[9, 2]'],['new int[]{1,3}, new int[][]{{3,9},{1,3}}','[3, 9]'],['new int[]{1,1,4}, new int[][]{{1,2},{2,1},{1,7}}','[7, 7, 4]'],['new int[]{3}, new int[0][]','[3]'],['new int[]{1,2}, new int[][]{{1,2},{1,6}}','[2, 2]']],
    predict: ['Start with [1, 2]. Apply 1→4, then 4→7, then 2→4. What is the final array?', '7 4', 'The last 4 arrives after the move to 7. Each replacement acts only on values present then.'],
    hint: 'Read from the last operation upward. If the later changes already tell you where b ends, where will a finish after a→b?',
    trace: [['Start','final = {}','No later operation means a value stays itself.'],['3 → 9','{3=9}','Any 3 reaching the last operation finishes at 9.'],['1 → 3','{3=9, 1=9}','Earlier 1 becomes 3, then follows the known fate of 3.'],['[1, 2]','[9, 2]','Look up each starting value once. Missing 2 means keep 2.']],
    why: 'Imagine pausing just before a change. The map answers a precise question about the remaining changes. If x entered now, where would it finish? For a → b only the answer for a changes, to the later answer for b. getOrDefault(b, b) means use that known answer or b itself. The map already holds final values, so follow it once.',
    code: `Map<Integer, Integer> end = new HashMap<>();
for (int i = changes.length - 1; i >= 0; i--) {
    int from = changes[i][0], to = changes[i][1];
    end.put(from, end.getOrDefault(to, to));
}
int[] result = values.clone();
for (int i = 0; i < result.length; i++) {
    result[i] = end.getOrDefault(values[i], values[i]);
}
return result;`,
    cost: 'For n inputs and m changes, expected O(n + m) time, O(m) map space and O(n) output space.',
    variation: 'Explain why following map links repeatedly breaks [1,3] with changes 3→9 and then 1→3. Write the answer after swapping the two changes.'
  },
  {
    id: 'balance', level: 'fundamentals', title: 'Balance two sides', pattern: 'Running sums', minutes: 20,
    problem: 'Find the first index where the sum strictly to its left equals the sum strictly to its right. Return −1 if there is none. Negative values are allowed. Sums fit in a Java long.',
    signature: 'int solve(int[] a)',
    tests: [['new int[]{2,3,9,5}','2'],['new int[]{7}','0'],['new int[]{1,2}','-1'],['new int[]{0,0}','0'],['new int[]{-1,4,-1}','1'],['new int[]{}','-1']],
    predict: ['What is the first balance index in [1, 2, 9, 3]?', '2', '1 + 2 equals 3. The 9 is excluded.'],
    hint: 'Use one pass to sum the entire array. On the second pass, subtract the current item before comparing.',
    trace: [['2','left 0 · right 17','19 total minus the current 2.'],['3','left 2 · right 14','The previous 2 has moved to the left.'],['9','left 5 · right 5','Return index 2.']],
    why: 'Recomputing both sides for every index is quadratic. Moving one step changes each sum by one term. At comparison time neither side includes the pivot. Scan left to right to get the earliest valid answer.',
    code: `long right = 0, left = 0;
for (int x : a) right += x;
for (int i = 0; i < a.length; i++) {
    right -= a[i];
    if (left == right) return i;
    left += a[i];
}
return -1;`,
    cost: 'O(n) time for two passes. O(1) extra space. Two consecutive loops add their costs.',
    variation: 'For many range-sum requests on one unchanged array, store every prefix sum. Derive the sum of [l, r) and explain the extra memory.'
  },
  {
    id: 'brackets', level: 'fundamentals', title: 'Validate nested commands', pattern: 'Stack', minutes: 25,
    problem: 'A command string contains only (), [] and {}. Every opening bracket must close in the correct nesting order. Return true for a valid string, including the empty string.',
    signature: 'boolean solve(String text)',
    tests: [['"([])"','true'],['"([)]"','false'],['""','true'],['"]"','false'],['"(([]"','false'],['"{}[]()"','true']],
    predict: ['Is ([)] valid? Type true or false.', 'false', 'The third character closes the outer pair while the inner pair still expects ].'],
    hint: 'Store the closing symbol you expect next. Which recent opening must be closed first?',
    trace: [['(','top → )','The next required close is ).'],['[','top → ] )','The newer pair must close first.'],[']','top → )','Match and remove ].'],[')','empty','No unfinished pair remains.']],
    why: 'Counts cannot distinguish crossing pairs. The most recent unfinished pair determines the only legal close. Push expected closers onto a stack. A close on an empty stack or the wrong close fails immediately. A nonempty stack at the end means an unfinished pair.',
    code: `Deque<Character> expected = new ArrayDeque<>();
for (int i = 0; i < text.length(); i++) {
    char c = text.charAt(i);
    if (c == '(') expected.push(')');
    else if (c == '[') expected.push(']');
    else if (c == '{') expected.push('}');
    else if (expected.isEmpty() || expected.pop() != c) return false;
}
return expected.isEmpty();`,
    cost: 'O(n) time and O(n) extra space for a deeply nested input.',
    variation: 'Report the first offending index. What extra information must the stack keep if the input ends with unfinished pairs?'
  },
  {
    id: 'chain', level: 'fundamentals', title: 'Reverse a linked chain', pattern: 'Linked lists', minutes: 25,
    problem: 'Reverse a singly linked list in place and return its new head. Node has int value and Node next. The supplied file builds lists with list(...) and prints the returned chain. Empty input is null.',
    signature: 'Node solve(Node head)',
    tests: [['list(3, 8, 5)','[5, 8, 3]'],['list()','[]'],['list(7)','[7]'],['list(4, 4, 6, 0)','[0, 6, 4, 4]']],
    predict: ['For 3 → 8 → 5, after reversing exactly the first two links, which node heads the reversed part?', '8', '8 now points to 3, and 5 is still pending.'],
    hint: 'Before you overwrite a link, save the only pointer to the remainder.',
    trace: [['3','done ∅ · todo 3 → 8 → 5','Keep 8 before rewriting 3.next.'],['8','done 3 · todo 8 → 5','Link 8 back to 3.'],['5','done 8 → 3 · todo 5','Save null and prepend 5.'],['End','5 → 8 → 3','The previous node is the new head.']],
    why: 'Maintain two disjoint chains. previous heads the reversed prefix, and current heads the untouched suffix. Each iteration takes the first node of the suffix and prepends it to the prefix. Saving the link first prevents losing the suffix.',
    code: `Node previous = null, current = head;
while (current != null) {
    Node remaining = current.next;
    current.next = previous;
    previous = current;
    current = remaining;
}
return previous;`,
    cost: 'O(n) time and O(1) extra space. A recursive version would also use stack space.',
    variation: 'Reverse only the nodes between two given positions. Identify which two links connect the reversed segment to the rest.'
  },
  {
    id: 'merge', level: 'fundamentals', title: 'Sort a batch of timestamps', pattern: 'Merge sort', minutes: 35,
    problem: 'Return all integer timestamps in ascending order without a library sort. Keep equal values. You may modify the input. Use a divide-and-conquer algorithm with O(n log n) worst-case time.',
    signature: 'int[] solve(int[] a)',
    tests: [['new int[]{4,1,3,1}','[1, 1, 3, 4]'],['new int[]{}','[]'],['new int[]{-4,0,-7}','[-7, -4, 0]'],['new int[]{2}','[2]'],['new int[]{9,7,6,3,2}','[2, 3, 6, 7, 9]']],
    predict: ['Merging [1, 4] and [1, 3], what are the first three outputs?', '1 1 3', 'Each side is sorted. Only the current two heads can be next.'],
    hint: 'Double the sorted run width each pass. Use a temporary buffer so a write never destroys unread input.',
    trace: [['Start','[4] [1] [3] [1]','Each one-item run is sorted.'],['Width 1','[1, 4] [1, 3]','Merge adjacent runs independently.'],['Width 2','[1, 1, 3, 4]','Emit the smaller head until both sides are exhausted.']],
    why: 'Once both halves are sorted, the smallest unconsumed value must sit at the front of one half. Choosing the left item on ties preserves stable order. Each pass touches all n items and halves the number of runs. If the last run has no partner, copy it as is.',
    code: `int n = a.length;
int[] work = new int[n];
for (long width = 1; width < n; width *= 2) {
    for (long start = 0; start < n; start += 2 * width) {
        int mid = (int) Math.min(start + width, n);
        int end = (int) Math.min(start + 2 * width, n);
        int left = (int) start, right = mid;
        for (int k = left; k < end; k++) {
            if (left < mid && (right == end || a[left] <= a[right])) {
                work[k] = a[left++];
            } else {
                work[k] = a[right++];
            }
        }
    }
    System.arraycopy(work, 0, a, 0, n);
}
return a;`,
    cost: 'O(n log n) time and O(n) buffer space. Doubling the width needs log₂ n passes.',
    variation: 'If records are too large for memory, how could you merge pre-sorted files with a small priority queue?'
  },
  {
    id: 'sorted-pair', level: 'patterns', title: 'Pair sorted readings', pattern: 'Two pointers', minutes: 20,
    problem: 'Given nondecreasing readings, decide whether two different positions sum to target. Values fit in int. Use constant auxiliary space.',
    signature: 'boolean solve(int[] a, int target)',
    tests: [['new int[]{1,2,4,9}, 6','true'],['new int[]{2,2}, 4','true'],['new int[]{5}, 10','false'],['new int[]{-7,3,6}, -1','true'],['new int[]{2147483647,2147483647}, -2','false']],
    predict: ['For [1, 2, 4, 9] and target 6, which pointer moves first? Type left or right.', 'right', 'Even the smallest partner gives 10, so 9 cannot belong to a solution.'],
    hint: 'When the sum is too small, could the left value ever work with a smaller right value?',
    trace: [['1 + 9','10 > 6','Discard 9 and move the right pointer.'],['1 + 4','5 < 6','Discard 1 and move the left pointer.'],['2 + 4','6 = 6','The two positions are distinct.']],
    why: 'The sorted order gives a proof for each move. A sum below target rules out the smallest item with every remaining partner. A sum above target rules out the largest. Stop when the two indices meet because one entry cannot be used twice.',
    code: `int left = 0, right = a.length - 1;
while (left < right) {
    long sum = (long) a[left] + a[right];
    if (sum == target) return true;
    if (sum < target) left++;
    else right--;
}
return false;`,
    cost: 'O(n) time and O(1) space for sorted input. Include sorting cost if the input is unsorted.',
    variation: 'Count all index pairs including duplicates. If the two endpoint values differ, how do their occurrence counts combine?'
  },
  {
    id: 'window', level: 'patterns', title: 'Longest distinct stretch', pattern: 'Sliding window', minutes: 30,
    problem: 'Return the length of the longest contiguous span of lowercase English letters containing no duplicate. An empty string has length zero.',
    signature: 'int solve(String text)',
    tests: [['"abba"','2'],['"tmmzuxt"','5'],['""','0'],['"aaaaa"','1'],['"abcabcbb"','3']],
    predict: ['In abba, what is the left index just after processing the final a?', '2', 'The previous a at index 0 lies outside the current span. Moving back would restore the duplicate b.'],
    hint: 'Record the next legal left boundary for each character. Never move the current boundary backwards.',
    trace: [['a · 0','[a]bba · best 1','The first window begins at 0.'],['b · 1','[ab]ba · best 2','No collision.'],['b · 2','ab[b]a · best 2','Skip the previous b at index 1.'],['a · 3','ab[ba] · best 2','The old a was already outside the window.']],
    why: 'A repeated letter inside the window forces every start through its previous position to be invalid. Jump past it. The maximum with the current left boundary prevents reintroducing duplicates. The resulting window is the longest valid one ending at this position.',
    code: `int[] after = new int[26];
int left = 0, best = 0;
for (int right = 0; right < text.length(); right++) {
    int letter = text.charAt(right) - 'a';
    left = Math.max(left, after[letter]);
    best = Math.max(best, right - left + 1);
    after[letter] = right + 1;
}
return best;`,
    cost: 'O(n) time and O(1) extra space for the fixed 26-letter alphabet.',
    variation: 'Allow at most two distinct letters, with repeats. Use counts and explain why a last-seen-only duplicate check would reject legal windows.'
  },
  {
    id: 'prefix', level: 'patterns', title: 'Count target-sum spans', pattern: 'Prefix frequencies', minutes: 35,
    problem: 'Count nonempty contiguous subarrays whose sum equals k. Negative numbers are allowed. Use long for the count and running sum.',
    signature: 'long solve(int[] a, int k)',
    tests: [['new int[]{1,-1,1}, 1','3'],['new int[]{0,0,0}, 0','6'],['new int[]{1,2,3}, 3','2'],['new int[]{}, 9','0'],['new int[]{-3,2,-2}, -3','2']],
    predict: ['How many nonempty contiguous subarrays of [0, 0] total zero?', '3', 'Both single entries and the two-entry span count. Repeated prefix sums matter.'],
    hint: 'If the current prefix is p, how many earlier prefixes equal p − k? Include an empty prefix.',
    trace: [['Start','{0=1} · count 0','The prefix before index 0 sums to zero.'],['1','sum 1 · count 1','One earlier zero. Store prefix 1.'],['−1','sum 0 · count 1','No earlier −1. A second zero is now recorded.'],['1','sum 1 · count 3','Two earlier zeros produce two more spans.']],
    why: 'Subtracting two prefix sums leaves only the entries between them. Store how many times each sum occurred, since different starts can yield the same total. Look up matches before recording the current prefix, otherwise k = 0 would also count an empty span.',
    code: `Map<Long, Integer> counts = new HashMap<>();
counts.put(0L, 1);
long sum = 0, answer = 0;
for (int x : a) {
    sum += x;
    answer += counts.getOrDefault(sum - k, 0);
    counts.merge(sum, 1, Integer::sum);
}
return answer;`,
    cost: 'Expected O(n) time and O(n) space. Negative values break the usual monotone sum-window rule.',
    variation: 'Find the longest span instead of the count. Which occurrence of each prefix should you store?'
  },
  {
    id: 'bound', level: 'patterns', title: 'Locate the first valid release', pattern: 'Binary search', minutes: 25,
    problem: 'Given sorted integer releases, return the first index with value at least target. Use array length if all are smaller. Repeated releases are allowed.',
    signature: 'int solve(int[] a, int target)',
    tests: [['new int[]{2,4,4,7}, 4','1'],['new int[]{}, 5','0'],['new int[]{1,2,3}, 4','3'],['new int[]{5}, -1','0'],['new int[]{1,2,5}, 4','2']],
    predict: ['For [2, 4, 4, 7] and target 4, what is the returned index?', '1', 'The first match is at index 1 even if the first midpoint is 2.'],
    hint: 'Maintain an interval [lo, hi). At a match, keep mid as a possible boundary while searching earlier positions.',
    trace: [['[0, 4)','mid 2 · value 4','Index 2 qualifies. Try to find an earlier match.'],['[0, 2)','mid 1 · value 4','Shrink the upper boundary to 1.'],['[0, 1)','mid 0 · value 2','Raise lo to 1. Boundaries meet.']],
    why: 'Everything left of lo is too small. Everything at or beyond hi, if it exists, qualifies. Each update proves more of the array belongs to one of those groups. When lo meets hi, that boundary is the answer.',
    code: `int lo = 0, hi = a.length;
while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] < target) lo = mid + 1;
    else hi = mid;
}
return lo;`,
    cost: 'O(log n) time and O(1) extra space.',
    variation: 'Change the requirement to strictly greater. Subtract the original boundary from the new one to count target occurrences.'
  },
  {
    id: 'intervals', level: 'patterns', title: 'Merge outage intervals', pattern: 'Sort and sweep', minutes: 30,
    problem: 'A service logs closed outage intervals [start, end], with start ≤ end. Return the number of disjoint outages after merging overlapping intervals. Shared endpoints count as overlap. You may reorder the input.',
    signature: 'int solve(int[][] ranges)',
    tests: [['new int[][]{{8,9},{1,3},{3,5}}','2'],['new int[][]{{1,10},{2,4},{9,12}}','1'],['new int[0][]','0'],['new int[][]{{0,0},{1,2}}','2']],
    predict: ['After merging [1,10] and [2,4], what is the active end?', '10', 'An interval inside the current one cannot shrink it.'],
    hint: 'Sort by start. A new start beyond the furthest reached endpoint creates a new group.',
    trace: [['[1,3]','groups 1 · end 3','The first group begins.'],['[3,5]','groups 1 · end 5','The endpoints touch.'],['[8,9]','groups 2 · end 9','8 is past 5. Later intervals cannot close this gap.']],
    why: 'Every future start is at least the current start. Once a gap opens it can never be bridged by an interval encountered later. Track the maximum end, including when one interval is nested inside another.',
    code: `Arrays.sort(ranges, Comparator.comparingInt(r -> r[0]));
int groups = 0, end = 0;
for (int[] r : ranges) {
    if (groups == 0 || r[0] > end) {
        groups++;
        end = r[1];
    } else {
        end = Math.max(end, r[1]);
    }
}
return groups;`,
    cost: 'O(n log n) time. Java object-array sorting may use O(n) auxiliary space. The scan uses O(1).',
    variation: 'Count the maximum number of simultaneous meetings for half-open intervals [start, end). What should happen for a tie between a start and an end?'
  },
  {
    id: 'hotter', level: 'patterns', title: 'Next higher reading', pattern: 'Monotonic stack', minutes: 30,
    problem: 'For each sensor reading, return the number of steps until the next strictly higher reading. Use zero if none appears.',
    signature: 'int[] solve(int[] a)',
    tests: [['new int[]{5,4,4,6,1}','[3, 2, 1, 0, 0]'],['new int[]{7,7}','[0, 0]'],['new int[]{}','[]'],['new int[]{1,3,2,4}','[1, 2, 1, 0]']],
    predict: ['In [3, 3, 4], how long does the first 3 wait?', '2', 'Equal values are still waiting. Both positions resolve at 4.'],
    hint: 'Keep unanswered indices on a stack. One new value may resolve several older positions.',
    trace: [['5','stack [0]','Index 0 is waiting.'],['4, 4','stack [0, 1, 2]','Neither 4 resolves the other.'],['6','waits [3, 2, 1]','Pop indices 2, 1 and 0, then push index 3.'],['1','[3, 2, 1, 0, 0]','The last two never see a higher reading.']],
    why: 'Values from the bottom to the top of the stack never increase. Once a larger reading arrives, it resolves a suffix of waiting indices. It must be the first higher one because an earlier higher reading would already have removed that index.',
    code: `Deque<Integer> waiting = new ArrayDeque<>();
int[] wait = new int[a.length];
for (int i = 0; i < a.length; i++) {
    while (!waiting.isEmpty() && a[i] > a[waiting.peek()]) {
        int j = waiting.pop();
        wait[j] = i - j;
    }
    waiting.push(i);
}
return wait;`,
    cost: 'O(n) time even with nested loops. Each index enters and leaves at most once. O(n) extra space.',
    variation: 'Find the next greater or equal reading. Which comparison changes, and what does [3,3] return now?'
  },
  {
    id: 'heap', level: 'patterns', title: 'Keep the k largest latencies', pattern: 'Priority queue', minutes: 25,
    problem: 'Return the kth largest latency including repeated values. The input is nonempty and 1 ≤ k ≤ n. Store at most k + 1 candidates.',
    signature: 'int solve(int[] a, int k)',
    tests: [['new int[]{7,2,9,8}, 2','8'],['new int[]{9,9,2}, 2','9'],['new int[]{-5,-2,-1}, 3','-5'],['new int[]{1}, 1','1']],
    predict: ['After 7, 2 and 9 with k = 2, what is the smallest retained reading?', '7', 'Keep 7 and 9. The smaller of these is the second largest so far.'],
    hint: 'The least valuable member of the current top k should be cheapest to remove.',
    trace: [['7, 2','retained {2, 7}','The heap minimum is 2.'],['9','retained {7, 9}','The extra entry forces 2 out.'],['8','retained {8, 9}','Evict 7. The minimum is the answer.']],
    why: 'A min-heap exposes the smallest of the current leaders. Any removed element already has at least k elements as large, so it cannot improve the answer on a later step. The heap stores items, including duplicates.',
    code: `PriorityQueue<Integer> top = new PriorityQueue<>();
for (int x : a) {
    top.add(x);
    if (top.size() > k) top.remove();
}
return top.element();`,
    cost: 'O(n log(k + 1)) time and O(k) space.',
    variation: 'Return the k most frequent event IDs. Explain which data must be collected before ranking and how to break frequency ties.'
  },
  {
    id:'choose', level:'advanced', title:'Choose a review team', pattern:'Backtracking', minutes:35,
    problem:'An array holds up to 18 positive review times in minutes, each at most 500. Count subsets with sum exactly target, a nonnegative integer. Two reviewers with the same time are still distinct. The empty subset counts.',
    signature:'int solve(int[] times, int target)',
    tests:[['new int[]{1,2,3}, 3','2'],['new int[]{2,2,2}, 4','3'],['new int[]{}, 0','1'],['new int[]{1}, 6','0']],
    predict:['With [2, 2, 4], how many subsets total 4?', '2','Choose both 2s together or choose the single 4.'],
    hint:'For the current reviewer there are two disjoint branches. Advance the index in both.',
    trace:[['[1,2,3] · need 3','include 1','Need 2 from [2,3]. Only taking 2 works.'],['skip 1','need 3 from [2,3]','Only taking 3 works.'],['return','1 + 1','Distinct branches count distinct sets.']],
    why:'Each decision fixes one reviewer forever. Every subset corresponds to exactly one path through these decisions. Positive times let us stop when we overshoot. Each recursive call owns its remaining sum, so returning undoes that choice.',
    code:`class Search {
    int count(int i, int left) {
        if (left == 0) return 1;
        if (i == times.length || left < 0) return 0;
        return count(i+1, left-times[i]) + count(i+1, left);
    }
}
return new Search().count(0, target);`,
    cost:'O(2ⁿ) time in the worst case, O(n) stack space.', variation:'If zero-minute reviews become legal, why can returning immediately at zero undercount?'
  },
  {
    id:'tree',level:'advanced',title:'Read a tree by level',pattern:'Tree traversal',minutes:30,
    problem:'Return the maximum value at each depth, starting at the root. The tree uses array positions. Children of i are 2i+1 and 2i+2. A null slot is absent, and no present node has an absent ancestor. At most 100,000 slots.',
    signature:'int[] solve(Integer[] tree)',
    tests:[['new Integer[]{8,4,6,null,3,9}','[8, 6, 9]'],['new Integer[]{-4,-6,-7}','[-4, -6]'],['new Integer[]{}','[]'],['new Integer[]{1,null,3,null,null,null,7}','[1, 3, 7]']],
    predict:['At depth 1 of [-1, -5, -2], what maximum should we report?', '-2','An initial maximum of zero would invent a value.'],
    hint:'Freeze the queue length before removing the first item of a level.',
    trace:[['index 0','queue [0]','Record 8. Enqueue children 1 and 2.'],['indices 1, 2','width 2','Compare 4 with 6. Enqueue 4 and 5 for later.'],['indices 4, 5','width 2','The last level gives 9.']],
    why:'A queue removes the oldest entry first. At the start of each round all queued nodes have the same depth. Processing exactly that many leaves their children as the entire next round.',
    code:`if (tree.length == 0 || tree[0] == null) return new int[0];
Queue<Integer> q = new ArrayDeque<>();
q.add(0);
List<Integer> out = new ArrayList<>();
while (!q.isEmpty()) {
    int best = Integer.MIN_VALUE;
    for (int n = q.size(); n > 0; n--) {
        int i = q.remove();
        best = Math.max(best, tree[i]);
        for (int j = 2*i+1; j <= 2*i+2; j++)
            if (j < tree.length && tree[j] != null) q.add(j);
    }
    out.add(best);
}
return out.stream().mapToInt(i -> i).toArray();`,
    cost:'O(n) time for n present nodes. O(w + h) space for width w and h levels including results.',variation:'Replace the queue with a recursive visit that carries the depth. Compare space for a very wide tree.'
  },
  {
    id:'islands',level:'advanced',title:'Group adjacent failures',pattern:'Depth-first search',minutes:30,
    problem:'In a rectangular grid of 0s and 1s, count groups of failed hosts (1) connected vertically or horizontally. You may overwrite the grid.',
    signature:'int solve(int[][] grid)',
    tests:[['new int[][]{{1,0,1},{1,1,0}}','2'],['new int[][]{{0}}','0'],['new int[][]{}','0'],['new int[][]{{1,1},{1,1}}','1']],
    predict:['How many groups are in [[1,0],[0,1]]?', '2','A diagonal alone is insufficient.'],
    hint:'Count each new starting point once. Consume the whole group before resuming the scan.',
    trace:[['0,0','groups 1','Mark the top left failure visited.'],['1,0 and 1,1','groups 1','These are connected to the same start.'],['0,2','groups 2','No shared edge reaches this failure.']],
    why:'Mark a host as soon as it enters the stack. This prevents several neighbours from pushing it twice. Every connected host is reached by following some path of edges. Any failure left after the stack empties starts a different group.',
    code:`int count = 0, rows = grid.length;
if (rows == 0) return 0;
int cols = grid[0].length;
Deque<int[]> stack = new ArrayDeque<>();
int[] d = {-1,0,1,0,-1};
for (int r=0; r<rows; r++) for (int c=0; c<cols; c++) {
    if (grid[r][c] == 0) continue;
    count++;
    stack.push(new int[]{r,c});
    grid[r][c] = 0;
    while (!stack.isEmpty()) {
        int[] at = stack.pop();
        for (int i=0; i<4; i++) {
            int x=at[0]+d[i], y=at[1]+d[i+1];
            if (x>=0 && y>=0 && x<rows && y<cols && grid[x][y]==1) {
                grid[x][y]=0;
                stack.push(new int[]{x,y});
            }
        }
    }
}
return count;`,
    cost:'O(rows × columns) time and worst-case stack space.',variation:'Count the perimeter of the largest component without losing the original coastline.'
  },
  {
    id:'hops',level:'advanced',title:'Find the fewest network hops',pattern:'Breadth-first search',minutes:30,
    problem:'An adjacency list gives the outgoing links of each machine numbered from zero. Return the fewest links from machine 0 to the last machine, or −1 if unreachable. There is at least one machine.',
    signature:'int solve(int[][] links)',
    tests:[['new int[][]{{1,2},{3},{3},{}}','2'],['new int[][]{{1},{0},{}}','-1'],['new int[][]{{}}','0'],['new int[][]{{1,3},{2},{3},{}}','1']],
    predict:['Given links 0→1, 0→2, 1→2, 2→3, how many hops to 3?', '2','Visiting 1 first adds an unnecessary hop.'],
    hint:'Mark distances on enqueue. Compare with the level traversal of a tree.',
    trace:[['0','distance 0','The start needs no hops.'],['1, 2','distance 1','Both are direct neighbours.'],['3','distance 2','When 2 discovers 3, all shorter routes have already been explored.']],
    why:'For equal-cost links, each successive queue layer adds exactly one hop. Discovering the same machine again would produce an equal or longer route. The distance array also acts as the visited set.',
    code:`int[] dist = new int[links.length];
Arrays.fill(dist,-1);
dist[0]=0;
Queue<Integer> q = new ArrayDeque<>();
q.add(0);
while (!q.isEmpty()) {
    int u=q.remove();
    for (int v:links[u]) if (dist[v] == -1) {
        dist[v]=dist[u]+1;
        q.add(v);
    }
}
return dist[links.length-1];`,
    cost:'O(V + E) time and O(V) extra space for V machines and E links.',variation:'What changes if every link has a different positive latency? Give a counterexample to the fewest-hop answer.'
  },
  {
    id:'build',level:'advanced',title:'Resolve build dependencies',pattern:'Topological sort',minutes:35,
    problem:'after[u] lists all tasks that must run after u. Can every task run? All IDs are valid zero-based indices. A task can have several prerequisites.',
    signature:'boolean solve(int[][] after)',
    tests:[['new int[][]{{1,2},{3},{3},{}}','true'],['new int[][]{{1},{0}}','false'],['new int[][]{{0}}','false'],['new int[][]{{},{2},{1}}','false'],['new int[][]{}','true']],
    predict:['For A→C and B→C, how many prerequisites remain for C after A finishes?', '1','B is still pending.'],
    hint:'Count incoming edges. A task can start when that count becomes zero.',
    trace:[['A, B','ready','C waits on both.'],['finish A','C waits on 1','Only B is ready.'],['finish B','C waits on 0','Release C. All three can run.']],
    why:'Finishing a ready task removes precisely its outgoing constraints. If tasks remain and no task is ready, following a remaining prerequisite repeatedly must eventually revisit a task. That cycle blocks completion.',
    code:`int[] need = new int[after.length];
for (int[] row:after) for (int v:row) need[v]++;
Queue<Integer> ready = new ArrayDeque<>();
for (int i=0; i<need.length; i++) if (need[i]==0) ready.add(i);
int done=0;
while (!ready.isEmpty()) {
    int u=ready.remove();
    done++;
    for (int v:after[u]) if (--need[v]==0) ready.add(v);
}
return done==after.length;`,
    cost:'O(V + E) time and O(V) extra space.',variation:'Return the lexicographically smallest valid build order. Where does a heap change the cost?'
  },
  {
    id:'dp',level:'advanced',title:'Budget independent releases',pattern:'Dynamic programming',minutes:30,
    problem:'Each slot offers a nonnegative reward. Adjacent slots cannot both be used. Return the maximum total as a long. Choosing no slots is legal.',
    signature:'long solve(int[] reward)',
    tests:[['new int[]{4,5,4}','8'],['new int[]{}','0'],['new int[]{7}','7'],['new int[]{2000000000,0,2000000000}','4000000000'],['new int[]{2,7,9,3,1}','12']],
    predict:['What is the best reward for [4, 5, 4]?', '8','Taking 5 immediately blocks two rewards worth 8 together.'],
    hint:'Partition all choices by whether the final slot is used. Which earlier prefix is still compatible?',
    trace:[['4','max(0, 0 + 4) = 4','Take the first slot.'],['5','max(4, 0 + 5) = 5','Taking the middle temporarily wins.'],['4','max(5, 4 + 4) = 8','Recover the best prefix from two steps ago.']],
    why:'Every optimal solution either skips the last position or takes it and skips its neighbour. The best prefix ending before the forbidden neighbour is independent of this last choice. Save both prefix answers before updating.',
    code:`long older=0, last=0;
for (int x:reward) {
    long next=Math.max(last,older+x);
    older=last;
    last=next;
}
return last;`,
    cost:'O(n) time and O(1) extra space.',variation:'If the first and last slots also conflict, solve two shorter linear cases. Handle one slot separately.'
  },
  {
    id:'coins',level:'advanced',title:'Minimize batch count',pattern:'Unbounded DP',minutes:35,
    problem:'You may use each positive batch size any number of times. Return the fewest batches that total exactly n jobs, or −1 if impossible. 0 ≤ n ≤ 10,000.',
    signature:'int solve(int[] sizes, int n)',
    tests:[['new int[]{1,3,4}, 6','2'],['new int[]{2}, 3','-1'],['new int[]{}, 0','0'],['new int[]{5,3}, 10','2']],
    predict:['With sizes 1, 3 and 4, how many batches cover 6 optimally?', '2','Take 3 twice. Greedily taking 4 leaves two 1s.'],
    hint:'Let dp[x] be the fewest batches to reach x. Seed zero and use a sentinel larger than any possible answer.',
    trace:[['0','0 batches','Empty is feasible.'],['3, 4','one each','Both are available sizes.'],['6','min(1+dp[5], 1+dp[3], 1+dp[2])','The middle choice gives 2.']],
    why:'Try every legal last batch. Removing it leaves a smaller target whose optimal answer is already known. With positive sizes any feasible solution uses at most n batches. Using n+1 as infinity avoids overflow.',
    code:`int[] dp=new int[n+1];
Arrays.fill(dp,n+1);
dp[0]=0;
for(int x=1;x<=n;x++)
    for(int s:sizes) if(s<=x)
        dp[x]=Math.min(dp[x],1+dp[x-s]);
return dp[n]>n ? -1 : dp[n];`,
    cost:'O(n × number of sizes) time and O(n) space.',variation:'Store the last batch that improved each entry and reconstruct the actual choices.'
  },
  {
    id:'schedule',level:'advanced',title:'Schedule the most interviews',pattern:'Greedy exchange',minutes:30,
    problem:'Each interview has [start,end) with start < end. Return the maximum number one person can attend. Touching endpoints are allowed. You may reorder slots.',
    signature:'int solve(int[][] slots)',
    tests:[['new int[][]{{1,9},{2,3},{3,4}}','2'],['new int[][]{}','0'],['new int[][]{{-4,-1},{-1,2},{0,1}}','2'],['new int[][]{{1,3},{1,3}}','1']],
    predict:['For [1,8), [2,3), [3,4), which end time should you choose first?', '3','The earliest finish leaves both time and a compatible second meeting.'],
    hint:'Compare the end of your first choice with the first interval of any optimal schedule.',
    trace:[['[2,3)','end 3','Finish earliest.'],['[3,4)','end 4','An exact boundary is legal.'],['[1,8)','skip','It starts before the last chosen finish.']],
    why:'Swap the first interval of an optimal solution for the earliest finisher. Every later interval still fits since the new first one ends no later. Repeating this argument on the remaining compatible intervals proves optimality.',
    code:`Arrays.sort(slots,Comparator.comparingInt(a -> a[1]));
int end=Integer.MIN_VALUE, count=0;
for(int[] s:slots) if(s[0]>=end) {
    count++;
    end=s[1];
}
return count;`,
    cost:'O(n log n) time and up to O(n) temporary space for Java object-array sorting.',variation:'Show why the exchange fails if slots carry different rewards. What information would a DP need?'
  },
  {
    id:'union',level:'advanced',title:'Track connected services',pattern:'Union–find',minutes:40,
    problem:'Start with n isolated services. For each undirected link [u,v] between valid zero-based IDs, return the remaining component count after adding it. Duplicate links are allowed.',
    signature:'int[] solve(int n, int[][] links)',
    tests:[['4, new int[][]{{0,1},{1,2},{2,0},{3,1}}','[3, 2, 2, 1]'],['1, new int[][]{{0,0}}','[1]'],['3, new int[][]{}','[]'],['2, new int[][]{{1,0},{1,0}}','[1, 1]']],
    predict:['With four services, add 0–1, 1–2, 0–2. How many components remain?', '2','The third edge closes a cycle. Service 3 remains alone.'],
    hint:'Identify each component by a root. Only a link between different roots can reduce the count.',
    trace:[['0–1','3 groups','Join two isolated services.'],['1–2','2 groups','Root of 1 already represents 0 and 1.'],['0–2','2 groups','Equal roots, no change.']],
    why:'Parent pointers encode a forest. Find walks to a root. Linking smaller trees below larger ones limits growth, and skipping up the path shortens future walks. Compare roots before changing the count.',
    code:`int[] p=new int[n], size=new int[n], out=new int[links.length];
for(int i=0;i<n;i++){p[i]=i;size[i]=1;}
class DS {
    int root(int i) {
        while(p[i]!=i){p[i]=p[p[i]];i=p[i];}
        return i;
    }
}
DS ds=new DS();
for(int i=0;i<links.length;i++){
    int a=ds.root(links[i][0]), b=ds.root(links[i][1]);
    if(a!=b){
        if(size[a]<size[b]){int t=a;a=b;b=t;}
        p[b]=a;
        size[a]+=size[b];
        n--;
    }
    out[i]=n;
}
return out;`,
    cost:'O(n + m α(n)) amortized time for m links. The inverse Ackermann factor grows extremely slowly. O(n) extra space beyond output.', variation:'Explain why removing an edge cannot be implemented by undoing the latest union in general.'
  }
];

const JAVA_MOCKS = [
  {id:'retry',title:'Duplicate deliveries',signature:'int solve(int[] ids, int k)',
    problem:'Return the earliest index at which an ID repeats within the previous k positions, or −1 if none. k is nonnegative. Up to 200,000 entries.',
    tests:[['new int[]{5,3,1,5,3}, 3','3'],['new int[]{8,8}, 0','-1'],['new int[]{1,2,1,1}, 1','3'],['new int[]{}, 3','-1']],
    why:'The newest earlier position gives the shortest distance. Look it up before replacing it. Expected O(n) time, O(n) space.',
    code:`Map<Integer,Integer> seen=new HashMap<>();
for(int i=0;i<ids.length;i++){
    Integer before=seen.put(ids[i],i);
    if(before!=null && i-before<=k) return i;
}
return -1;`},
  {id:'capacity',title:'Provision a worker',signature:'long solve(int[] work, int days)',
    problem:'Process positive jobs in order over at most days days (days ≥ 1). A job cannot be split. Each day gets the same capacity. Find the smallest capacity that suffices. Up to 100,000 jobs, each at most 10⁹.',
    tests:[['new int[]{2,6,3,5}, 2','8'],['new int[]{6,1,6}, 2','7'],['new int[]{4}, 9','4'],['new int[]{} ,1','0'],['new int[]{1000000000,1000000000,1000000000},1','3000000000']],
    why:'For any capacity, filling today as far as possible leaves the smallest remaining suffix. A feasible capacity stays feasible as it increases. Binary search takes O(n log(sum + 1)) time and O(1) extra space.',
    code:`long lo=0,hi=0;
for(int x:work){lo=Math.max(lo,x);hi+=x;}
while(lo<hi){
    long m=lo+(hi-lo)/2, used=0;
    int need=1;
    for(int x:work){
        if(used+x>m){used=0;need++;}
        used+=x;
    }
    if(need<=days)hi=m;
    else lo=m+1;
}
return lo;`},
  {id:'budget',title:'Find the longest affordable run',signature:'int solve(int[] times, long budget)',
    problem:'Return the maximum length of a contiguous block with total processing time at most budget. Budget and times are nonnegative. Return zero if no job fits. Up to 200,000 jobs.',
    tests:[['new int[]{3,2,1,1,4},4','3'],['new int[]{0,0,9,0},0','2'],['new int[]{8},2','0'],['new int[]{2000000000,2000000000},3000000000L','1']],
    why:'Only nonnegative times make shrinking the left edge safe. When the window exceeds the limit it cannot become cheaper by extending it. Both pointers move at most n times. O(n) time and O(1) space.',
    code:`long sum=0;
int left=0, best=0;
for(int i=0;i<times.length;i++){
    sum+=times[i];
    while(sum>budget) sum-=times[left++];
    best=Math.max(best,i-left+1);
}
return best;`},
  {id:'parallel',title:'Finish a pipeline',signature:'long solve(int[] duration, int[][] after)',
    problem:'Tasks can run in parallel once all their prerequisites finish. after[u] lists immediate dependents of u. Return the earliest time all tasks finish, or −1 for a cycle. Up to 100,000 tasks and 200,000 edges. Durations are positive, input IDs are valid.',
    tests:[['new int[]{2,4,3},new int[][]{{2},{2},{}}','7'],['new int[]{1,2},new int[][]{{1},{0}}','-1'],['new int[]{9,2},new int[][]{{},{}}','9'],['new int[]{},new int[][]{}','0'],['new int[]{2000000000,2000000000},new int[][]{{1},{}}','4000000000']],
    why:'Use prerequisite counts to release ready tasks. Store the latest finish among each task’s parents, since all must finish. O(V + E) time, O(V) space.',
    code:`int n=duration.length,done=0;
int[] need=new int[n];
long[] start=new long[n];
for(int[] row:after) for(int v:row) need[v]++;
Queue<Integer> q=new ArrayDeque<>();
for(int i=0;i<n;i++) if(need[i]==0)q.add(i);
long end=0;
while(!q.isEmpty()){
    int u=q.remove();
    done++;
    long finish=start[u]+duration[u];
    end=Math.max(end,finish);
    for(int v:after[u]){
        start[v]=Math.max(start[v],finish);
        if(--need[v]==0)q.add(v);
    }
}
return done==n ? end : -1;`}
];
function javaSource(d,body=''){
  const list=d.signature.startsWith('Node ');
  const convert=list?'display':d.signature.startsWith('int[]')?'Arrays.toString':'String.valueOf';
  const helper=list?`    static class Node { int value; Node next; Node(int v){value=v;} }
    static Node list(int... a){
        Node head=null;
        for(int i=a.length-1;i>=0;i--){Node p=new Node(a[i]);p.next=head;head=p;}
        return head;
    }
    static String display(Node p){
        List<Integer> result=new ArrayList<>();
        while(p!=null){
            if(result.size()>=1000) return "Possible cycle";
            result.add(p.value);
            p=p.next;
        }
        return result.toString();
    }
`:'';
  const testLines=d.tests.map(([input,expected],i)=>`        check(${i+1}, ${convert}(solve(${input})), ${JSON.stringify(expected)});`).join('\n');
  return `import java.util.*;

class Practice {
${helper}    static ${d.signature} {
        ${(body.trim() || 'throw new UnsupportedOperationException("Replace this line with your solution");').replaceAll('\n','\n        ')}
    }

    static int passed;
    static void check(int i, String actual, String expected){
        boolean ok = actual.equals(expected);
        System.out.println("Test " + i + (ok ? " passed" : " failed. Expected " + expected + ", got " + actual));
        if(ok) passed++;
    }
    public static void main(String[] args) {
${testLines}
        if(passed != ${d.tests.length}) throw new AssertionError("Some checks failed");
        System.out.println("${d.tests.length} checks passed.");
    }
}
`;
}
