// Independent in-site exercises. Each case pairs a Java argument list and a numeric result.
// The associated CSES task is an optional extension with its own statement and constraints.
const LOCAL_PRACTICE={
1621:['A scanner logs repeated badge IDs. Count how many different badges appeared.',
 'Only the first appearance of each number adds a distinct value. In A the set grows on 8, 3 and 5. In B a single repeated badge still gives one.',
 'Expected O(n) time and O(n) space.',[['new int[]{8,3,8,5,3}',3],['new int[]{7,7,7}',1]],
 `static int solve(int[] ids) {
    Set<Integer> seen = new HashSet<>();
    for (int id : ids) seen.add(id);
    return seen.size();
}`],
1640:['Two different entries must reach the target. Return the earliest zero-based index at which a pair ends, or −1 if no pair exists. Values and target are within ±10⁶.',
 'In A the second 6 at index 2 completes the pair. In B a single 6 cannot be its own partner. Check the complement before inserting.',
 'Expected O(n) time and O(n) space.',[['new int[]{6,2,6,1}, 12',2],['new int[]{6,1}, 12',-1]],
 `static int solve(int[] a, int target) {
    Set<Integer> seen = new HashSet<>();
    for (int i = 0; i < a.length; i++) {
        if (seen.contains(target - a[i])) return i;
        seen.add(a[i]);
    }
    return -1;
}`],
1069:['A string records machine states with uppercase letters. How many readings are in the longest consecutive run of one state? An empty log has length zero.',
 'The longest stretch in A is BBB. Keep the length of the current stretch and the best length anywhere. Starting both at zero handles B.',
 'O(n) time and O(1) extra space.',[['"AABBBACC"',3],['""',0]],
 `static int solve(String s) {
    int best = 0, run = 0;
    for (int i = 0; i < s.length(); i++) {
        boolean same = i > 0 && s.charAt(i) == s.charAt(i-1);
        run = same ? run + 1 : 1;
        best = Math.max(best, run);
    }
    return best;
}`],
1755:['Rearrange uppercase letters freely. What is the minimum number of letters you must delete to form a palindrome?',
 'Mirrored positions use pairs. A has three odd counts, B, C and D. Keep one for the center and delete two. B already has just one odd count.',
 'O(n) time and O(1) space for a fixed alphabet.',[['"AABCD"',2],['"RRQTT"',0]],
 `static int solve(String s) {
    int[] freq = new int[26];
    for (int i = 0; i < s.length(); i++) freq[s.charAt(i)-'A']++;
    int odds = 0;
    for (int count : freq) odds += count % 2;
    return Math.max(0, odds - 1);
}`],
1094:['Increase individual readings by one per operation. Find the fewest operations to make the readings nondecreasing.',
 'A becomes [5,5,5,8,8]. The increments cost 3 + 1 + 0 + 1. Increasing an earlier value further could only tighten the next bound.',
 'O(n) time, O(1) extra space.',[['new int[]{5,2,4,8,7}',5],['new int[]{1,1,2}',0]],
 `static long solve(int[] a) {
    long cost = 0;
    int floor = Integer.MIN_VALUE;
    for (int x : a) {
        floor = Math.max(floor, x);
        cost += (long) floor - x;
    }
    return cost;
}`],
1646:['A dashboard sums readings in the inclusive zero-based interval [l,r]. Prepare a prefix table and return that interval’s sum. The bounds are valid.',
 'A includes −2, 7 and 1. Use the prefix ending after r and remove the prefix before l. B contains a single reading.',
 'O(n) preprocessing and space, O(1) per query on the prepared table.',[['new int[]{9,-2,7,1}, 1, 3',6],['new int[]{8,9}, 0, 0',8]],
 `static long solve(int[] a, int l, int r) {
    long[] prefix = new long[a.length + 1];
    for (int i = 0; i < a.length; i++)
        prefix[i+1] = prefix[i] + a[i];
    return prefix[r+1] - prefix[l];
}`],
1090:['A cart carries at most two boxes with a fixed total weight limit. Each positive box fits individually. What is the fewest trips?',
 'Pair the heaviest box with the lightest when feasible. Otherwise even the lightest partner is too heavy. A pairs 2 with 8 and 3 with 6. B needs three separate trips.',
 'O(n log n) time and O(n) space for the sorted copy.',[['new int[]{3,8,2,6}, 10',2],['new int[]{6,6,6}, 10',3]],
 `static int solve(int[] weights, int limit) {
    int[] a = weights.clone();
    Arrays.sort(a);
    int i = 0, j = a.length-1, trips = 0;
    while (i <= j) {
        if (i < j && (long)a[i] + a[j] <= limit) i++;
        j--;
        trips++;
    }
    return trips;
}`],
1141:['Find the longest consecutive part of a badge log containing no repeated ID. Return its length.',
 'A permits [2,1,3,4]. In B the second 2 moves the left edge past the first 2, and the final 1 must not move the edge backwards.',
 'Expected O(n) time, O(n) space.',[['new int[]{1,2,1,3,4}',4],['new int[]{1,2,2,1}',2]],
 `static int solve(int[] a) {
    Map<Integer,Integer> last = new HashMap<>();
    int left = 0, best = 0;
    for (int r = 0; r < a.length; r++) {
        left = Math.max(left, 1 + last.getOrDefault(a[r], -1));
        last.put(a[r], r);
        best = Math.max(best, r-left+1);
    }
    return best;
}`],
1661:['Count nonempty consecutive sections whose sum equals the target. Negative readings are allowed.',
 'A has two single 2s and the entire array. B has two single zeros and one two-element section. Count earlier matching prefixes before adding the new prefix.',
 'Expected O(n) time and O(n) space.',[['new int[]{2,-2,2}, 2',3],['new int[]{0,0}, 0',3]],
 `static long solve(int[] a, int target) {
    Map<Long,Long> freq = new HashMap<>();
    long prefix = 0, ways = 0;
    freq.put(0L, 1L);
    for (int x : a) {
        prefix += x;
        ways += freq.getOrDefault(prefix - target, 0L);
        freq.merge(prefix, 1L, Long::sum);
    }
    return ways;
}`],
1620:['Machines start together. Each positive number gives seconds per finished item on one machine. Return the earliest second at which a positive target is reached. At least one machine exists.',
 'By second 5 in A the machines finish 2 + 1 items. At 6 they finish 3 + 2. The first machine alone provides a safe upper bound for binary search.',
 'O(n log U) time for upper bound U and O(1) space.',[['new int[]{2,3}, 5',6],['new int[]{5,5}, 3',10]],
 `static long solve(int[] seconds, int target) {
    long lo = 0, hi = (long) seconds[0] * target;
    while (lo < hi) {
        long mid = lo + (hi-lo) / 2, count = 0;
        for (int t : seconds) {
            count += mid / t;
            if (count >= target) break;
        }
        if (count >= target) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}`],
1619:['Meetings use half-open intervals [start,end). Each start is strictly earlier than its end. Find the peak number of occupied rooms.',
 'At time 3 in A one meeting ends and another starts. Aggregate changes at a shared instant before counting occupants. In B all three overlap at time 3.',
 'O(n log n) time and O(n) space.',[['new int[][]{{1,3},{2,5},{3,4}}',2],['new int[][]{{1,4},{2,5},{3,6}}',3]],
 `static int solve(int[][] meetings) {
    TreeMap<Integer,Integer> changes = new TreeMap<>();
    for (int[] m : meetings) {
        changes.merge(m[0], 1, Integer::sum);
        changes.merge(m[1], -1, Integer::sum);
    }
    int active = 0, best = 0;
    for (int delta : changes.values()) {
        active += delta;
        best = Math.max(best, active);
    }
    return best;
}`],
1645:['For the final reading in a nonempty array, return the closest earlier index with a strictly smaller reading. Use zero-based indices and return −1 when absent. Build the candidate stack as the readings arrive.',
 'In A the final 4 discards 5 and the earlier equal 4. The surviving 2 at index 1 is nearest. In B neither earlier 3 is smaller.',
 'O(n) time and O(n) space for the streaming stack. A single final query could also scan backwards.',[['new int[]{8,2,4,5,4}',1],['new int[]{3,3,3}',-1]],
 `static int solve(int[] a) {
    Deque<Integer> stack = new ArrayDeque<>();
    int ans = -1;
    for (int i = 0; i < a.length; i++) {
        while (!stack.isEmpty() && a[stack.peek()] >= a[i]) stack.pop();
        ans = stack.isEmpty() ? -1 : stack.peek();
        stack.push(i);
    }
    return ans;
}`],
1623:['Distribute at most 20 positive task durations between two workers. Minimize the absolute difference between their total workloads.',
 'Try assigning each task to either side. Add its duration for worker A and subtract for B. In the first example 8 and 5+2 differ by one. The second example splits evenly.',
 'O(2ⁿ) time and O(n) recursive stack space.',[['new int[]{8,5,2}',1],['new int[]{3,1,2}',0]],
 `static long solve(int[] a) { return split(a, 0, 0); }
static long split(int[] a, int i, long diff) {
    if (i == a.length) return Math.abs(diff);
    return Math.min(split(a, i+1, diff+a[i]),
                    split(a, i+1, diff-a[i]));
}`],
1091:['Each buyer in arrival order takes the most expensive available ticket at or below their budget, if one exists. Return the total revenue. Duplicate prices are separate tickets.',
 'A sells one 5, then another 5, then the 7. In B the first buyer cannot pay 8 and the second can. Decrease just one copy when a ticket sells.',
 'O((n + m) log(n+1)) time, O(n) space for n tickets and m buyers.',[['new int[]{5,5,7}, new int[]{6,6,8}',17],['new int[]{8}, new int[]{7,8}',8]],
 `static long solve(int[] prices, int[] buyers) {
    TreeMap<Integer,Integer> stock = new TreeMap<>();
    for (int p : prices) stock.merge(p, 1, Integer::sum);
    long total = 0;
    for (int b : buyers) {
        Integer p = stock.floorKey(b);
        if (p == null) continue;
        total += p;
        if (stock.merge(p, -1, Integer::sum) == 0) stock.remove(p);
    }
    return total;
}`],


1192:['In a rectangular map a dot is open and # is blocked. Count groups of open cells connected by up, down, left and right steps. Rows are nonempty.',
 'The first map has two open columns separated by walls. Each new unvisited floor starts a component. In the second map the two dots touch only diagonally.',
 'O(rows × columns) time and space.',[['new String[]{".#.",".#."}',2],['new String[]{".#","#."}',2],['new String[]{"...","..#"}',1]],
 `static int solve(String[] g) {
    int h=g.length, w=g[0].length(), groups=0;
    boolean[][] used = new boolean[h][w];
    int[] d={-1,0,1,0,-1};
    for (int i=0;i<h;i++) for (int j=0;j<w;j++) {
        if (g[i].charAt(j)!='.' || used[i][j]) continue;
        groups++;
        Deque<int[]> q=new ArrayDeque<>();
        q.add(new int[]{i,j});
        used[i][j]=true;
        while (!q.isEmpty()) {
            int[] p=q.remove();
            for (int k=0;k<4;k++) {
                int r=p[0]+d[k], c=p[1]+d[k+1];
                if (r<0 || c<0 || r>=h || c>=w) continue;
                if (g[r].charAt(c)=='.' && !used[r][c]) {
                    used[r][c]=true;
                    q.add(new int[]{r,c});
                }
            }
        }
    }
    return groups;
}`],
1193:['Start at the top-left dot of a rectangular map. Reach the bottom-right dot in the fewest horizontal or vertical steps. Walls are #. Return −1 for no route.',
 'In A, go down once and right twice. In B both possible first moves are blocked. A queue processes every cell at a given distance before more distant cells.',
 'O(rows × columns) time and space.',[['new String[]{".#.","..."}',3],['new String[]{".#","#."}',-1]],
 `static int solve(String[] g) {
    int h=g.length, w=g[0].length();
    int[][] dist=new int[h][w];
    for (int[] row:dist) Arrays.fill(row,-1);
    Deque<int[]> q=new ArrayDeque<>();
    q.add(new int[]{0,0});
    dist[0][0]=0;
    int[] d={-1,0,1,0,-1};
    while (!q.isEmpty()) {
        int[] p=q.remove();
        for (int k=0;k<4;k++) {
            int r=p[0]+d[k], c=p[1]+d[k+1];
            if (r<0 || c<0 || r>=h || c>=w) continue;
            if (dist[r][c]==-1 && g[r].charAt(c)=='.') {
                dist[r][c]=dist[p[0]][p[1]]+1;
                q.add(new int[]{r,c});
            }
        }
    }
    return dist[h-1][w-1];
}`],
1667:['A network of n machines numbered 0 to n−1 has the listed undirected links. Count machines on a shortest route from 0 to n−1, including both endpoints. Return 0 if unreachable.',
 'A travels 0 → 2 → 4. This uses two links but three machines. In B the destination has no path from the starting component.',
 'O(n + m) time and space for m links.',[['5, new int[][]{{0,1},{0,2},{2,4},{1,3},{3,4}}',3],['3, new int[][]{{0,1}}',0]],
 `static int solve(int n, int[][] links) {
    List<List<Integer>> g=new ArrayList<>();
    for (int i=0;i<n;i++) g.add(new ArrayList<>());
    for (int[] e:links) {
        g.get(e[0]).add(e[1]);
        g.get(e[1]).add(e[0]);
    }
    int[] count=new int[n];
    count[0]=1;
    Deque<Integer> q=new ArrayDeque<>();
    q.add(0);
    while (!q.isEmpty()) {
        int u=q.remove();
        for (int v:g.get(u)) if (count[v]==0) {
            count[v]=count[u]+1;
            q.add(v);
        }
    }
    return count[n-1];
}`],
1679:['There are n tasks numbered from 0. An edge [a,b] means a must finish before b. Return how many tasks can complete before a cycle blocks further work.',
 'A finishes 0 then 1. Tasks 2 and 3 require each other. In B every prerequisite can be removed. Each finished task unlocks its outgoing edges once.',
 'O(n + m) time and space for m dependencies.',[['4, new int[][]{{0,1},{2,3},{3,2}}',2],['3, new int[][]{{0,1},{1,2}}',3]],
 `static int solve(int n, int[][] edges) {
    List<List<Integer>> next=new ArrayList<>();
    int[] before=new int[n];
    for (int i=0;i<n;i++) next.add(new ArrayList<>());
    for (int[] e:edges) {
        next.get(e[0]).add(e[1]);
        before[e[1]]++;
    }
    Deque<Integer> ready=new ArrayDeque<>();
    for (int i=0;i<n;i++) if (before[i]==0) ready.add(i);
    int done=0;
    while (!ready.isEmpty()) {
        int u=ready.remove();
        done++;
        for (int v:next.get(u)) if (--before[v]==0) ready.add(v);
    }
    return done;
}`],
1634:['An online store has unlimited vouchers of the given positive values. Find the fewest vouchers totaling a nonnegative target up to 100,000 exactly. Return −1 if impossible.',
 'For A take two vouchers of 3. Choosing 4 first would need two more vouchers of 1. In B every reachable total is even.',
 'O(n × target) time and O(target) space.',[['new int[]{1,3,4}, 6',2],['new int[]{2,6}, 7',-1]],
 `static int solve(int[] coins, int target) {
    int[] dp=new int[target+1];
    Arrays.fill(dp,target+1);
    dp[0]=0;
    for (int s=1;s<=target;s++)
        for (int c:coins) if (c<=s)
            dp[s]=Math.min(dp[s],1+dp[s-c]);
    return dp[target]>target ? -1 : dp[target];
}`],
1158:['An array lists project costs and another lists corresponding points. Select each project at most once to maximize total points within the budget. Costs are positive. Budget ≤ 100,000 and total points fit an int.',
 'In A the first two projects cost 7 and earn 13. In B you cannot take the only project twice. Descending budget iteration reads the previous project layer.',
 'O(n × budget) time and O(budget) space.',[['new int[]{3,4,6}, new int[]{5,8,9}, 7',13],['new int[]{3}, new int[]{5}, 6',5]],
 `static int solve(int[] cost, int[] points, int budget) {
    int[] dp=new int[budget+1];
    for (int i=0;i<cost.length;i++)
        for (int b=budget;b>=cost[i];b--)
            dp[b]=Math.max(dp[b],dp[b-cost[i]]+points[i]);
    return dp[budget];
}`],
1629:['Attend as many talks as possible. The given intervals have start < end. You may attend the next talk exactly when the last one ends.',
 'A permits [1,3), [3,5), [5,7). Choosing the earliest finishing available talk leaves at least as much time as any other first choice. In B all talks overlap.',
 'O(n log n) time and O(n) auxiliary space for sorting the reference array.',[['new int[][]{{1,6},{1,3},{3,5},{5,7}}',3],['new int[][]{{1,5},{2,4},{3,6}}',1]],
 `static int solve(int[][] talks) {
    Arrays.sort(talks, Comparator.comparingInt(t -> t[1]));
    int last=Integer.MIN_VALUE, count=0;
    for (int[] t:talks) if (t[0]>=last) {
        count++;
        last=t[1];
    }
    return count;
}`],
1676:['Initially n numbered computers, starting at zero, are separate. After adding all undirected links, return the number of connected groups, including isolated computers.',
 'In A the third link is redundant. The final groups are {0,1,2}, {3}, {4}. In B the two joined pairs become one component.',
 'Near-linear time with path compression and union by size, O(n) extra space.',[['5, new int[][]{{0,1},{1,2},{0,2}}',3],['4, new int[][]{{0,1},{2,3},{0,3}}',1]],
 `static int find(int[] p,int x) {
    while (p[x]!=x) { p[x]=p[p[x]]; x=p[x]; }
    return x;
}
static int solve(int n,int[][] links) {
    int[] p=new int[n], size=new int[n];
    Arrays.fill(size,1);
    for (int i=0;i<n;i++) p[i]=i;
    int count=n;
    for (int[] e:links) {
        int a=find(p,e[0]), b=find(p,e[1]);
        if (a==b) continue;
        if (size[a]<size[b]) { int tmp=a; a=b; b=tmp; }
        p[b]=a;
        size[a]+=size[b];
        count--;
    }
    return count;
}`],
1671:['Directed routes are [from,to,cost] for n hubs numbered from zero. Nonnegative costs are at most a million and n ≤ 500. Find the minimum cost from 0 to n−1, returning −1 if unreachable.',
 'A takes 0 → 1 → 2 for 7 instead of the direct 12. B has only the reverse link. Settle the cheapest unvisited hub before relaxing its outgoing routes.',
 'O(n² + m) time using a matrix over m routes, O(n²) space. A heap is useful on large sparse graphs.',[['3, new int[][]{{0,2,12},{0,1,3},{1,2,4}}',7],['2, new int[][]{{1,0,4}}',-1]],
 `static int solve(int n,int[][] edges) {
    int inf=1_000_000_000;
    int[][] g=new int[n][n];
    for (int[] row:g) Arrays.fill(row,inf);
    for (int[] e:edges) g[e[0]][e[1]]=Math.min(g[e[0]][e[1]],e[2]);
    int[] d=new int[n];
    Arrays.fill(d,inf);
    d[0]=0;
    boolean[] used=new boolean[n];
    for (int t=0;t<n;t++) {
        int u=-1;
        for (int i=0;i<n;i++)
            if (!used[i] && (u<0 || d[i]<d[u])) u=i;
        if (u<0 || d[u]==inf) break;
        used[u]=true;
        for (int v=0;v<n;v++) d[v]=Math.min(d[v],d[u]+g[u][v]);
    }
    return d[n-1]==inf ? -1 : d[n-1];
}`],
1662:['For a nonempty array of n readings, count nonempty contiguous sections whose sum is divisible by n. Values can be negative.',
 'A has sums 3, 3 and 6 from [1,2], [3] and [1,2,3]. In B the whole pair sums to zero. Equal prefix remainders identify divisible differences.',
 'O(n) time and O(n) space.',[['new int[]{1,2,3}',3],['new int[]{-1,1}',1]],
 `static long solve(int[] a) {
    long[] freq=new long[a.length];
    freq[0]=1;
    long prefix=0, count=0;
    for (int x:a) {
        prefix+=x;
        int r=Math.floorMod(prefix,a.length);
        count+=freq[r]++;
    }
    return count;
}`],

1668:['Assign each of n students, numbered from 0, to one of two rooms. Each listed pair must be separated. Return 1 if possible and 0 otherwise.',
 'An odd cycle such as the triangle in A forces neighbors to share a color. B alternates along a path. Start a new traversal for each uncolored component.',
 'O(n + m) time and space for m pairs.',[['3, new int[][]{{0,1},{1,2},{2,0}}',0],['4, new int[][]{{0,1},{1,2},{2,3}}',1]],
 `static int solve(int n,int[][] pairs) {
    List<List<Integer>> g=new ArrayList<>();
    for (int i=0;i<n;i++) g.add(new ArrayList<>());
    for (int[] e:pairs) {
        g.get(e[0]).add(e[1]);
        g.get(e[1]).add(e[0]);
    }
    int[] color=new int[n];
    Deque<Integer> q=new ArrayDeque<>();
    for (int i=0;i<n;i++) if (color[i]==0) {
        color[i]=1;
        q.add(i);
        while (!q.isEmpty()) {
            int u=q.remove();
            for (int v:g.get(u)) {
                if (color[v]==color[u]) return 0;
                if (color[v]==0) { color[v]=-color[u]; q.add(v); }
            }
        }
    }
    return 1;
}`],
1639:['Convert one lowercase English word to another with single-character insertions, deletions and replacements. Each costs one. Find the minimum total.',
 'In A replace the first character and append s. In B insert both letters. A table cell holds the cheapest conversion between two prefixes.',
 'O(nm) time and O((n+1)(m+1)) space for input lengths n and m.',[['"cat", "bats"',2],['"", "go"',2],['"kite", "kite"',0]],
 `static int solve(String s,String t) {
    int n=s.length(), m=t.length();
    int[][] d=new int[n+1][m+1];
    for (int i=0;i<=n;i++) d[i][0]=i;
    for (int j=0;j<=m;j++) d[0][j]=j;
    for (int i=1;i<=n;i++) for (int j=1;j<=m;j++) {
        int change=s.charAt(i-1)==t.charAt(j-1)?0:1;
        d[i][j]=Math.min(d[i-1][j-1]+change,
                         1+Math.min(d[i-1][j],d[i][j-1]));
    }
    return d[n][m];
}`],
1085:['Split a positive array of n workloads into exactly k nonempty consecutive groups, where 1 ≤ k ≤ n. Minimize the largest group sum.',
 'A splits into [7,2,5] and [10,8]. A limit of 17 needs three groups. B puts each job in its own group. Splitting further never increases the maximum for positive work.',
 'O(n log S) time for total work S and O(1) space.',[['new int[]{7,2,5,10,8}, 2',18],['new int[]{2,9,3}, 3',9]],
 `static long solve(int[] a,int k) {
    long lo=0, hi=0;
    for (int x:a) { lo=Math.max(lo,x); hi+=x; }
    while (lo<hi) {
        long cap=lo+(hi-lo)/2, sum=0;
        int groups=1;
        for (int x:a) {
            if (sum+x>cap) { groups++; sum=0; }
            sum+=x;
        }
        if (groups<=k) hi=cap;
        else lo=cap+1;
    }
    return lo;
}`],
1675:['Connect n locations numbered from 0 with the least total construction cost. Each candidate [u,v,cost] is undirected and has positive cost. Return −1 if impossible.',
 'A uses edges costing 3 and 4. Buying the extra edge would make a cycle. B leaves one location isolated. At each step join the cheapest edge between distinct components.',
 'O(m log m + n) time and O(n + m) auxiliary space with sorting and union by size.',[['3, new int[][]{{0,1,3},{1,2,4},{0,2,10}}',7],['3, new int[][]{{0,1,2}}',-1]],
 `static int root(int[] p,int x) {
    return p[x]==x ? x : (p[x]=root(p,p[x]));
}
static long solve(int n,int[][] edges) {
    int[] p=new int[n], size=new int[n];
    for (int i=0;i<n;i++) { p[i]=i; size[i]=1; }
    Arrays.sort(edges,Comparator.comparingInt(e->e[2]));
    int groups=n;
    long total=0;
    for (int[] e:edges) {
        int a=root(p,e[0]), b=root(p,e[1]);
        if (a==b) continue;
        if (size[a]<size[b]) { int t=a; a=b; b=t; }
        size[a]+=size[b]; p[b]=a;
        groups--; total+=e[2];
    }
    return groups==1?total:-1;
}`],
1145:['Delete any readings while retaining order. What is the maximum length of a strictly increasing remaining sequence?',
 'A can keep 1,2,4,6. B can keep just one equal number. For each length, store the smallest possible ending value. Replace the first tail at least as large as the new value.',
 'O(n log n) time and O(n) extra space.',[['new int[]{5,1,3,2,4,6}',4],['new int[]{7,7,7}',1]],
 `static int solve(int[] a) {
    int[] tails=new int[a.length];
    int length=0;
    for (int x:a) {
        int l=0, r=length;
        while (l<r) {
            int mid=l+(r-l)/2;
            if (tails[mid]<x) l=mid+1;
            else r=mid;
        }
        tails[l]=x;
        if (l==length) length++;
    }
    return length;
}`],
1140:['A contract is [start day, end day, reward]. Both days are occupied and rewards are positive. Pick nonoverlapping contracts with maximum total reward.',
 'In A days 1–2 plus 3–4 earn 12. In B day 3 belongs to both contracts, so take only the second. For each project, compare skipping it with adding it to the best strictly earlier schedule.',
 'O(n log n) time and O(n) extra space.',[['new int[][]{{1,2,5},{3,4,7},{1,4,10}}',12],['new int[][]{{1,3,8},{3,4,9}}',9]],
 `static long solve(int[][] jobs) {
    Arrays.sort(jobs,Comparator.comparingInt(j->j[1]));
    long[] dp=new long[jobs.length+1];
    for (int i=0;i<jobs.length;i++) {
        int l=0,r=i;
        while (l<r) {
            int m=l+(r-l)/2;
            if (jobs[m][1]<jobs[i][0]) l=m+1;
            else r=m;
        }
        dp[i+1]=Math.max(dp[i],dp[l]+jobs[i][2]);
    }
    return dp[jobs.length];
}`],
1194:['A robot at R must reach any boundary square in a rectangular grid. Coolant spreads from every C. Each second both move one horizontal or vertical step through non-wall squares. A tie is unsafe. A dot is open and # is a wall. Return minimum escape time, zero if already on the edge, or −1 if trapped.',
 'A can exit downwards in one move. In B the only exit is reached by coolant at the same instant, so it is unsafe. Compute earliest coolant arrival from all sources before checking robot moves.',
 'O(rows × columns) time and space.',[['new String[]{"C..",".R.","..."}',1],['new String[]{"C.#","#R#","###"}',-1],['new String[]{"R.C"}',0]],
 `static int solve(String[] g) {
    int h=g.length,w=g[0].length();
    int[][] wet=new int[h][w], steps=new int[h][w];
    Deque<int[]> water=new ArrayDeque<>(), robot=new ArrayDeque<>();
    for (int i=0;i<h;i++) {
        Arrays.fill(wet[i],Integer.MAX_VALUE);
        Arrays.fill(steps[i],-1);
        for (int j=0;j<w;j++) {
            char ch=g[i].charAt(j);
            if (ch=='C') { wet[i][j]=0; water.add(new int[]{i,j}); }
            if (ch=='R') { steps[i][j]=0; robot.add(new int[]{i,j}); }
        }
    }
    int[] d={-1,0,1,0,-1};
    for (int pass=0;pass<2;pass++) {
        Deque<int[]> q=pass==0?water:robot;
        while (!q.isEmpty()) {
            int[] p=q.remove();
            int i=p[0],j=p[1];
            if (pass==1 && (i==0 || j==0 || i==h-1 || j==w-1)) return steps[i][j];
            for (int k=0;k<4;k++) {
                int x=i+d[k],y=j+d[k+1];
                if (x<0 || x>=h || y<0 || y>=w || g[x].charAt(y)=='#') continue;
                if (pass==0 && wet[x][y]==Integer.MAX_VALUE) wet[x][y]=wet[i][j]+1;
                else if (pass==1 && steps[x][y]<0 && steps[i][j]+1<wet[x][y])
                    steps[x][y]=steps[i][j]+1;
                else continue;
                q.add(new int[]{x,y});
            }
        }
    }
    return -1;
}`],
1195:['A delivery route has directed edges [from,to,price]. You can halve one price, rounding down. Prices are positive and at most one million. For 2 to 300 nodes numbered from zero, return the least cost from 0 to n−1 or −1 if unreachable.',
 'A pays 4 for the first leg with the discount and 3 for the second, beating the discounted direct price of 8. B rounds 9 divided by two down to 4. Keep a separate distance for each discount state.',
 'O(nm) time and O(n) extra space for this small Bellman-Ford variant. For larger graphs use a priority queue over the same two states.',[['3, new int[][]{{0,1,8},{1,2,3},{0,2,16}}',7],['2, new int[][]{{0,1,9}}',4],['2, new int[][]{}',-1]],
 `static int solve(int n,int[][] edges) {
    int inf=1_000_000_000;
    int[] full=new int[n], used=new int[n];
    Arrays.fill(full,inf); Arrays.fill(used,inf);
    full[0]=0;
    for (int pass=1;pass<n;pass++) for (int[] e:edges) {
        int a=e[0], b=e[1], w=e[2];
        used[b]=Math.min(used[b],Math.min(used[a]+w,full[a]+w/2));
        full[b]=Math.min(full[b],full[a]+w);
    }
    return used[n-1]>=inf?-1:used[n-1];
}`]
};
function localJava(problem,body=problem[4]){
  const tests=problem[3].map(([args,expected],i)=>`        check(${i+1}, solve(${args}), ${expected}L);`);
  return `import java.util.*;

public class Practice {
    ${body.split('\n').join('\n    ')}

    static void check(int test, long actual, long expected) {
        if (actual != expected)
            throw new AssertionError("Case " + test + " expected " + expected + ", got " + actual);
        System.out.println("Case " + test + " passed");
    }

    public static void main(String[] args) {
${tests.join('\n')}
    }
}
`;
}
