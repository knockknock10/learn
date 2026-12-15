// Original problems. Java reference methods and separate small-input oracles.
const CODING_FORMS={
  sprint:{name:'Mixed screen A',mins:70,tasks:['runs','pivot','volume','summits']},
  sprint2:{name:'Mixed screen B',mins:70,tasks:['bits','braces','rooms','match']},
  sprint3:{name:'Mixed screen C',mins:70,tasks:['first','tiles','prefixes','walls']},
  hard:{name:'Extended screen A',mins:90,tasks:['swaps','threshold']},
  hard2:{name:'Extended screen B',mins:90,tasks:['ancestor','revenue']}
};
const SCREEN_PROBLEMS={
  runs:['Log compression','int solve(int[] a)','A sensor emits an integer every second. Store one record at the start of each consecutive run of equal readings. Return the number of records. Empty input uses zero. Up to 200,000 entries, each a signed int.',
    [[ [4,4,1,1,4] ],[ [] ]],
    'Run boundaries','Scan the readings once. The first position starts a run. Every later position starts a new one precisely when it differs from its left neighbor. In the example that happens at indices 0, 2 and 4. A set would lose the second run of 4.','O(n) time and O(1) extra space.','Can you do it if the data arrives one reading at a time? Keep the previous value and a flag for the first reading.','java/balance',
    `int records = 0;
for (int i = 0; i < a.length; i++)
    if (i == 0 || a[i] != a[i-1]) records++;
return records;`],
  pivot:['Circular shifts','int solve(int[] a)','Return the fewest left rotations that put the numbers in nondecreasing order, or −1 if impossible. A left rotation moves the first entry to the end. Allow equal numbers. The array contains 1 to 200,000 signed integers.',
    [[[3,3,1,2]],[[2,1,3]]],
    'Circular comparison','A sorted ring can have at most one downward step, including the edge from last to first. Cut immediately after that step. With no drop all values are equal. In [3,3,1,2] the only drop ends at position 2. In [2,1,3] the wrap from 3 to 2 is a second drop.','O(n) time and O(1) space.','If both left and right rotations are allowed, a valid cut at k costs min(k, n − k).','java/sorted-pair',
    `int drops = 0, cut = 0;
for (int i = 0; i < a.length; i++) {
    int j = (i+1) % a.length;
    if (a[i] > a[j]) { drops++; cut = j; }
}
return drops <= 1 ? cut : -1;`],
  volume:['Two product types','long solve(int[] a)','Count nonempty consecutive ranges containing exactly two distinct product IDs. IDs can have any int value. Length 0 to 200,000. Count ranges by their endpoints.',
    [[[1,2,1,3]],[[9,9,9]]],
    'Two sliding windows','Exactly two equals at most two minus at most one. For each right boundary, shrink until the map has at most k keys. Every start from left through right now works. For [1,2,1,3] the counts with exactly two at each end are 0, 1, 2 and 1. Use long for totals.','Expected O(n) time. The two maps each store at most three keys here.','With a variable k, keep the difference of the two at-most counts. Define k = 0 separately for nonempty ranges.','java/window',
    `long result = 0;
for (int k = 1; k <= 2; k++) {
    Map<Integer,Integer> freq = new HashMap<>();
    int left = 0;
    long count = 0;
    for (int right = 0; right < a.length; right++) {
        freq.merge(a[right], 1, Integer::sum);
        while (freq.size() > k) {
            int x = a[left++];
            if (freq.merge(x, -1, Integer::sum) == 0) freq.remove(x);
        }
        count += right-left+1;
    }
    result += k == 2 ? count : -count;
}
return result;`],
  summits:['Signal triangles','long solve(int[][] grid)','A rectangular grid has 0 or 1 in each cell. Count every downward filled triangle of height at least two. With apex (r,c), row r+d must contain ones in every column from c−d to c+d for d from 0 through height−1. Count each height separately. No upside-down shapes. Each dimension is 1 to 800.',
    [[[[0,1,0],[1,1,1]]],[[[0,0,1,0,0],[0,1,1,1,0],[1,1,1,1,1]]]],
    'Grid dynamic programming','Let height be the tallest triangle starting at a cell. A zero gives 0. A one starts at 1. For each interior column extend by the minimum of the three heights immediately below. Their filled rows cover the next wider row without gaps. A height of 3 gives two triangles from that apex. A missing middle cell kills even height 2.','O(rows × columns) time and O(columns) extra space.','Reverse the row scan for upside-down shapes and sum both orientations. Single cells should still contribute zero.','java/dp',
    `int n = grid[0].length;
int[] below = new int[n];
long total = 0;
for (int r = grid.length-1; r >= 0; r--) {
    int[] here = new int[n];
    for (int c = 0; c < n; c++) if (grid[r][c] == 1) {
        here[c] = 1;
        if (c > 0 && c+1 < n)
            here[c] += Math.min(below[c], Math.min(below[c-1], below[c+1]));
        total += here[c]-1;
    }
    below = here;
}
return total;`],
  bits:['Toggle count','int solve(int x, int y)','Two nonnegative 31-bit integers describe switches. Each action flips one bit of x. Return the minimum actions to obtain y. Both inputs fit nonnegative Java int.',
    [[10,7],[0,0]],
    'Bit operations','XOR has a one precisely where the states differ. Each different bit needs a flip. Each flip can fix only one bit. 10 is 1010 and 7 is 0111, so 1101 has three differences.','O(1) time for a fixed-width int and O(1) space.','Without bitCount, repeatedly apply z &= z − 1 to clear one set bit until zero.','java/balance',
    'return Integer.bitCount(x ^ y);'],
  braces:['Broken brackets','int solve(String s)','The string contains only ( and ). Insert individual parentheses anywhere to make it balanced. Return the minimum number inserted. Empty is balanced. At most 200,000 characters.',
    [['())('],['(()())']],
    'Greedy balance','Every unmatched closing bracket needs a new opening before it. A later opening cannot help. Count those forced insertions, then close every opening that remains. For ())( the third character and final opening each force one insertion.','O(n) time and O(1) space.','With several bracket types one integer loses nesting order. Give ([)] as a counterexample.','java/brackets',
    `int open = 0, added = 0;
for (int i = 0; i < s.length(); i++) {
    if (s.charAt(i) == '(') open++;
    else if (open > 0) open--;
    else added++;
}
return added + open;`],
  rooms:['Interview rooms','int solve(int[][] slots)','Each row [start,end] needs a room during start ≤ t < end. Touching intervals may share a room. Return the minimum rooms. Zero to 200,000 unsorted rows with 0 ≤ start < end ≤ 10⁹.',
    [[[[1,4],[4,5],[3,6]]],[[]]],
    'Overlapping intervals','Process meetings by start. Remove every room whose previous meeting has ended before or at this start, then book one room. Peak simultaneous usage is both a lower bound and enough under this assignment. At time 4 the first meeting has already ended.','O(n log n) time and O(n) space. This solution sorts the input.','If endpoints are both inclusive, free a room only when its end is strictly earlier than the next start.','java/heap',
    `Arrays.sort(slots, Comparator.comparingInt(s -> s[0]));
PriorityQueue<Integer> busy = new PriorityQueue<>();
int peak = 0;
for (int[] s : slots) {
    while (!busy.isEmpty() && busy.peek() <= s[0]) busy.poll();
    busy.offer(s[1]);
    peak = Math.max(peak, busy.size());
}
return peak;`],
  match:['Overlapping markers','int solve(String text, String token)','Count all starting positions where token occurs in text. Overlaps count. Both strings contain only lowercase English letters. Token is nonempty. Each length is at most 200,000. Aim for linear time even when the strings repeat one letter.',
    [['aaaaa','aaa'],['ababa','aba']],
    'Prefix function and KMP','A border is a proper prefix that is also a suffix. Save its longest length at each token position. A mismatch falls back to the next shorter border, preserving already matched text. After matching aaa at position 0 in aaaaa, keep the last two letters. The next letter completes another match. Falling back strictly decreases j, so total fallback work is linear.','O(n + m) time and O(m) extra memory for token length m.','For streamed text, keep the table, j and the total between chunks. A match can cross a chunk boundary.','java/window',
    `int m = token.length(), count = 0;
int[] pi = new int[m];
for (int i = 1, j = 0; i < m; i++) {
    while (j > 0 && token.charAt(i) != token.charAt(j)) j = pi[j-1];
    if (token.charAt(i) == token.charAt(j)) j++;
    pi[i] = j;
}
for (int i = 0, j = 0; i < text.length(); i++) {
    while (j > 0 && text.charAt(i) != token.charAt(j)) j = pi[j-1];
    if (text.charAt(i) == token.charAt(j)) j++;
    if (j == m) { count++; j = pi[m-1]; }
}
return count;`],
  first:['Smallest absent ID','int solve(int[] a)','Return the smallest missing positive integer. Input may contain negatives, zero, duplicates or the largest signed int. Length 0 to 200,000. You may rearrange the input. Aim for constant extra memory.',
    [[[3,4,-1,1]],[[]]],
    'Index placement','The answer lies in 1 through n+1. Put every value v in 1 through n at index v−1 while possible. Skip a duplicate already in place. Each swap seats a value permanently, so the inner loop makes at most n successful swaps in total. The first mismatch gives the missing value.','O(n) time and O(1) extra space.','If input must be preserved, a boolean array of length n+1 trades O(n) space for a read-only pass.','java/pair',
    `for (int i = 0; i < a.length; i++) {
    while (a[i] >= 1 && a[i] <= a.length && a[a[i]-1] != a[i]) {
        int pos = a[i]-1, v = a[i];
        a[i] = a[pos]; a[pos] = v;
    }
}
for (int i = 0; i < a.length; i++) if (a[i] != i+1) return i+1;
return a.length+1;`],
  tiles:['Largest square','int solve(int[][] g)','Find the area of the largest all-one square of adjacent cells in a rectangular binary grid. Return zero if there is no one. Each dimension is 1 to 1,000.',
    [[[[1,1,0],[1,1,1]]],[[[0,1],[1,0]]]],
    'Two-dimensional DP','Store the side of the largest square ending at each cell. A one extends the smallest of the left, top and top-left neighbors by one. Those three squares plus the cell cover the bigger square. A zero resets the state. Track the best side and square it once for area.','O(rows × columns) time and O(columns) space.','For the number of all-one squares, add each side length instead. An endpoint of side k supports k different sizes.','java/dp',
    `int n = g[0].length, best = 0;
int[] dp = new int[n+1];
for (int[] row : g) {
    int diagonal = 0;
    for (int j = 1; j <= n; j++) {
        int old = dp[j];
        dp[j] = row[j-1] == 0 ? 0 : 1 + Math.min(diagonal, Math.min(dp[j-1], old));
        best = Math.max(best, dp[j]);
        diagonal = old;
    }
}
return best * best;`],
  prefixes:['Earlier commands','long solve(String[] words)','Count pairs of indices i < j such that words[i] is a prefix of words[j]. Equal words count. Words contain nonempty lowercase English letters only. Up to 100,000 words and 200,000 characters total.',
    [[['a','ab','a','abc']],[['go','g','go']]],
    'Trie with counts','A trie stores one edge per character of a prefix. Walk a new word from the root. At each node add the number of earlier words ending exactly there. Increment the current word’s end only after the walk. The four words in example one add 0, 1, 1 and 3.','O(total characters) time and O(total characters) space for a fixed alphabet. The 26-child arrays trade memory for simple lookups.','If only strict prefixes count, omit the contribution at the final character.','java/tree',
    `class Node { Node[] next = new Node[26]; int ends; }
Node root = new Node();
long pairs = 0;
for (String w : words) {
    Node cur = root;
    for (int i = 0; i < w.length(); i++) {
        int k = w.charAt(i)-'a';
        if (cur.next[k] == null) cur.next[k] = new Node();
        cur = cur.next[k];
        pairs += cur.ends;
    }
    cur.ends++;
}
return pairs;`],
  walls:['One closed door','int solve(int[][] grid)','Walk from the top-left cell to the bottom-right of a rectangular grid in four directions. Zero is open and one is a door. You can pass through at most one door during the entire route. Endpoints are open. Return minimum moves, or −1 if unreachable. Each dimension is 1 to 400.',
    [[[[0,1,0],[1,1,0],[0,0,0]]],[[[0,1,1,0]]]],
    'BFS with state','Being at one cell with a pass left is different from arriving after using it. Track both states. Edges cost one, so the first goal removed from the queue is optimal. The one-row example needs two doors, and therefore fails.','O(rows × columns) time and space for two states per cell.','For k doors use k+1 states per cell. For nonuniform costs use a distance-ordered queue instead of a simple FIFO.','java/hops',
    `int m = grid.length, n = grid[0].length;
boolean[][][] seen = new boolean[m][n][2];
ArrayDeque<int[]> q = new ArrayDeque<>();
q.add(new int[]{0,0,0,0}); seen[0][0][0] = true;
int[] d = {-1,0,1,0,-1};
while (!q.isEmpty()) {
    int[] p = q.remove();
    if (p[0] == m-1 && p[1] == n-1) return p[3];
    for (int i=0; i<4; i++) {
        int r=p[0]+d[i], c=p[1]+d[i+1];
        if (r<0 || c<0 || r>=m || c>=n) continue;
        int used=p[2]+grid[r][c];
        if (used>1 || seen[r][c][used]) continue;
        seen[r][c][used]=true;
        q.add(new int[]{r,c,used,p[3]+1});
    }
}
return -1;`],
  swaps:['Release dependencies','int solve(int n, int[][] edges, int[][] queries)','Versions are numbered 0 through n−1. A row [u,v] says versions u and v can exchange their payloads. Exchanges are reversible and repeatable. Each independent query [a,b] asks whether the payload at a can reach b. Count successful queries. A payload can stay put. n is 1 to 100,000. Each list has up to 200,000 rows.',
    [[5,[[0,1],[1,4]],[[4,0],[3,3],[2,1]]],[2,[],[[0,1]]]],
    'Connected components','A payload can follow any path. Each exchange stays inside the same connected component, so component equality is both necessary and sufficient. Label components once and compare labels in constant time. In the first case 4 reaches 0, 3 can stay put, and 2 cannot reach 1.','O(n + edges + queries) time and O(n + edges) extra space.','When edges arrive between queries, use a disjoint-set structure with union by size and path compression. Removing edges would need a different strategy.','java/union',
    `List<List<Integer>> graph = new ArrayList<>();
for (int i=0; i<n; i++) graph.add(new ArrayList<>());
for (int[] e:edges) { graph.get(e[0]).add(e[1]); graph.get(e[1]).add(e[0]); }
int[] group = new int[n]; Arrays.fill(group,-1);
ArrayDeque<Integer> q = new ArrayDeque<>();
for (int i=0; i<n; i++) if (group[i]==-1) {
    group[i]=i; q.add(i);
    while (!q.isEmpty()) {
        for (int v:graph.get(q.remove())) if (group[v]==-1) {
            group[v]=i; q.add(v);
        }
    }
}
int count=0;
for (int[] e:queries) if (group[e[0]]==group[e[1]]) count++;
return count;`],
  threshold:['Shortest recovery','int solve(int[] changes, long target)','Find the length of the shortest nonempty consecutive span whose sum is at least target. Negative changes are allowed. Return −1 if no span works. Up to 200,000 entries, each between −10⁹ and 10⁹. Target is from 1 to 10¹⁴.',
    [[[2,-1,2],3],[[1,-3,5],5]],
    'Monotonic deque','Write sums as P[right] − P[left]. At each right, remove qualifying starts from the front after recording their lengths. Any later end only makes those spans longer. At the back, a newer start with a smaller or equal prefix is always at least as useful and gives shorter spans. In [1,−3,5], prefix −2 replaces both older starts and the final 5 alone qualifies.','O(n) time and space. Each index enters and leaves the deque at most once.','With nonnegative changes a simple shrinking window suffices. Demonstrate how a refund invalidates its logic.','java/hotter',
    `int n = changes.length, best = n+1;
long[] p = new long[n+1];
ArrayDeque<Integer> q = new ArrayDeque<>();
for (int i=0; i<=n; i++) {
    if (i>0) p[i]=p[i-1]+changes[i-1];
    while (!q.isEmpty() && p[i]-p[q.peekFirst()]>=target)
        best=Math.min(best,i-q.removeFirst());
    while (!q.isEmpty() && p[i]<=p[q.peekLast()]) q.removeLast();
    q.addLast(i);
}
return best>n ? -1 : best;`],
  ancestor:['Commit ancestry','long solve(int[] parent, int[][] queries)','Commit 0 is the root with parent −1. Every other commit has exactly one earlier parent. For each [v,k] find the commit k parent links above v, using −1 if it does not exist. Return the sum of these answers, including −1 values. A zero jump returns v. Up to 100,000 nodes and 200,000 queries. Each k is between 0 and 10⁹.',
    [[[-1,0,1,1],[[3,1],[3,2],[0,1],[2,0]]],[[-1],[[0,0],[0,1000000000]]]],
    'Binary lifting','Precompute the ancestor 1, 2, 4 and successively doubled steps away. Two jumps of 2^(b−1) produce a jump of 2^b. Decompose a query into set bits. No path has n edges, so a query with k ≥ n can return −1 immediately. The first example adds 1, 0, −1 and 2.','O((n + q) log(n+1)) time and O(n log(n+1)) extra space.','A real merge can have two parents. Clarify a first-parent policy before applying this solution.','java/tree',
    `int n=parent.length, levels=32-Integer.numberOfLeadingZeros(n);
int[][] up=new int[levels][n];
up[0]=parent;
for (int b=1; b<levels; b++) for (int i=0; i<n; i++) {
    int p=up[b-1][i];
    up[b][i]=p<0 ? -1 : up[b-1][p];
}
long sum=0;
for (int[] q:queries) {
    int v=q[0], k=q[1];
    if (k>=n) v=-1;
    for (int b=0; b<levels && v>=0; b++)
        if ((k & (1<<b))!=0) v=up[b][v];
    sum+=v;
}
return sum;`],
  revenue:['Profitable maintenance','long solve(int[][] jobs)','Each job is [start,end,reward]. Choose any subset of nonoverlapping jobs on one machine, maximizing the sum of rewards. A job may start when the previous one ends. Zero to 200,000 jobs in any order. Times and rewards are nonnegative up to 10⁹ with start < end.',
    [[[[1,3,4],[3,5,6],[1,5,9]]],[[[2,7,12],[1,3,5],[4,6,5]]]],
    'Weighted interval scheduling','Sort by end time. For the first i jobs, either skip job i, or take it and add the best reward among jobs ending at or before its start. Binary search for the number of compatible earlier jobs. In the first example 4 + 6 beats 9. In the second, taking two short jobs loses to one long job.','O(n log n) time and O(n) extra space. This version sorts the input.','If a fixed rest period is required, compare the earlier end plus the rest time against the new start. Promote the sum to long.','java/schedule',
    `Arrays.sort(jobs,Comparator.comparingInt(a -> a[1]));
long[] dp=new long[jobs.length+1];
for (int i=0; i<jobs.length; i++) {
    int lo=0, hi=i;
    while (lo<hi) {
        int mid=(lo+hi)>>>1;
        if (jobs[mid][1]<=jobs[i][0]) lo=mid+1;
        else hi=mid;
    }
    dp[i+1]=Math.max(dp[i],dp[lo]+jobs[i][2]);
}
return dp[jobs.length];`]
};
function screenTask(id){
  const [title,signature,prompt,examples,topic,why,cost,variation,lesson,code]=SCREEN_PROBLEMS[id];
  return {id,title,signature,prompt,examples,topic,why,cost,variation,lesson,code};
}

// Paired traces are visible in review and in the untimed room, never on a live clock.
const SCREEN_TRACES={
  runs:['Think in transitions between adjacent readings.','Reading   4  4  1  1  4\nStored    1  1  2  2  3','A set counts IDs and would return 2. The last 4 begins a third run.'],
  pivot:['Which edge becomes the last-to-first edge after a successful rotation?','3 → 3    equal\n3 → 1    drop, cut at index 2\n1 → 2    rising\n2 → 3    rising at wrap','Only counting internal edges accepts [2,1,3]. Its final 3 is larger than its initial 2, creating a second drop.'],
  volume:['Count ranges with at most k distinct IDs before trying exactly k.','Right index    0  1  2  3\nAt most 2      1  2  3  2\nAt most 1      1  1  1  1\nDifference     0  1  2  1','At index 2 the valid ranges are [1,2,1] and [2,1]. The one-element range [1] is not eligible.'],
  summits:['Start on the bottom row. What is the largest triangle each cell can support?','Bottom heights    1  1  1  1  1\nMiddle heights    0  2  2  2  0\nTop heights       0  0  3  0  0\nContributions     0 + 3 + 2 = 5','Two side cells alone are insufficient. In the row [1,0,1] the missing middle makes a filled triangle impossible.'],
  bits:['Write the two numbers aligned in binary.','10 = 1010\n 7 = 0111\nXOR  1101','There are three different positions. The decimal value 13 of the XOR mask is not the number of changes.'],
  braces:['Count how many opening brackets are still available.','Input      (  )  )  (\nOpen       1  0  0  1\nInserted   0  0  1  1\nAt end add one closing bracket.','The input has equal totals of opening and closing brackets, but the prefix ()) is already invalid.'],
  rooms:['Track when the next occupied room becomes free.','At 1  busy until [4]\nAt 3  busy until [4,6]\nAt 4  remove 4, insert 5, leaving [5,6]','Free rooms ending exactly at the arrival time before you book the next one. The required capacity is the peak.'],
  match:['After a full match, ask which suffix is also the start of the next match.','Token aaa. Border lengths [0,1,2].\nEnds at index 2   match, keep 2\nEnds at index 3   match, keep 2\nEnds at index 4   match, keep 2','Restarting at zero on a match misses overlapping occurrences. Rechecking every starting position can take quadratic time.'],
  first:['Which array index could act as a home for value v?','[3,4,-1,1]\n[-1,4,3,1]\n[-1,1,3,4]\n[1,-1,3,4]   position 1 needs 2','A pair of identical entries can swap forever unless you stop when the destination already contains its correct value.'],
  tiles:['A square ending here needs support above, left and diagonally above-left.','Cells     1 1 0    Sides   1 1 0\n          1 1 1            1 2 1\nLargest side = 2. Area = 4.','Save the old value before overwriting a DP cell. That value is the next column’s old diagonal.'],
  prefixes:['Count words ending along each path before inserting the current ending.','a    adds 0, ends(a) becomes 1\nab   adds 1, ends(ab) becomes 1\na    adds 1, ends(a) becomes 2\nabc  adds 2 + 1 = 3','Marking a node with a boolean loses duplicates. Equal words with different indices form valid pairs.'],
  walls:['Ask what can differ between two visits to the very same cell.','Start (0,0) with pass\nRight (0,1) spend pass\nRight (0,2), down (1,2), down (2,2)\n4 moves, equal to the Manhattan lower bound','A slightly longer route to an intermediate cell may still have a pass. Keep both possibilities so you can open a later door.'],
  swaps:['If every exchange is reversible, which vertices belong to the same group?','Group A   0, 1, 4\nGroup B   2\nGroup C   3\n4→0 yes, 3→3 yes, 2→1 no','An isolated vertex reaches itself. Rebuilding its component for every query would waste work.'],
  threshold:['Try the running sums, including the empty prefix. Which older starts are dominated?','Changes  [1, -3, 5], target 5\nPrefixes [0, 1, -2, 3]\nAt -2 drop both earlier starts.\n3 − (-2) = 5, length 1.','The entire array sums to 3. A window that shrinks only when it reaches 5 never considers the last value on its own.'],
  ancestor:['Represent a jump count by powers of two.','Parent       [-1,0,1,1]\nTwo hops     [-1,-1,0,0]\n3 up 1 = 1, 3 up 2 = 0\n0 up 1 = -1, 2 up 0 = 2','Check for the root sentinel before indexing an array. An answer of −1 contributes to the sum.'],
  revenue:['Sort by finishing time. Compare the best total with and without the last job.','[1,3] gives 4\n[1,5] gives 9\n[3,5] gives 6 + 4 from [1,3]\nBest of 9 and 10 is 10.','Choosing the earliest end maximizes the number of compatible jobs in the unweighted problem. It can lose money when one long job pays more than two short ones.']
};
