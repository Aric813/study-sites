/* 伪代码默写题库 · 第2-4章 */
window.PSEUDO = (window.PSEUDO || []).concat([

/* ========== 第2章 递归与分治 ========== */
{
  id: 'p-gcd', ch: 'ch2', level: 1, tags: ['欧几里得', '迭代'],
  title: '最大公约数 gcd(m, n)',
  problem: '求非负整数 m、n 的最大公约数（m、n 不全为 0）。',
  hint: '辗转相除：n 和 m 换位，余数顶上。循环条件是 m > 0。',
  keypoints: ['while m > 0', 'r ← n mod m', '交换式更新 n ← m, m ← r', 'return n'],
  code: `GCD(m, n)
while m > 0 do
    r ← n mod m
    n ← m
    m ← r
return n`,
  explain: '循环结束时 m = 0，此时 n 就是最大公约数。注意更新顺序：必须先算 r，再 n←m，最后 m←r；顺序颠倒会丢失原 m。'
},
{
  id: 'p-fact', ch: 'ch2', level: 1, tags: ['递归', '边界'],
  title: '阶乘 Factorial(n)',
  problem: '用递归求 n!（n ≥ 0），约定 0! = 1。',
  hint: '两件事：边界 n=0 返回 1；否则 n × Factorial(n−1)。',
  keypoints: ['if n = 0 then return 1', 'return n * Factorial(n - 1)'],
  code: `Factorial(n)
if n = 0 then
    return 1
else
    return n * Factorial(n - 1)`,
  explain: '递归算法的标准结构：先写边界（初始值），再写递归体。漏掉边界会导致无限递归。若题目允许 n=1 为边界也可，但 0! 必须返回 1。'
},
{
  id: 'p-fib-iter', ch: 'ch2', level: 2, tags: ['迭代', '滚动变量'],
  title: 'Fibonacci 数列（迭代版）',
  problem: '求 F(n)，F(0)=0，F(1)=1，F(n)=F(n−1)+F(n−2)。要求时间 O(n)、空间 O(1)。',
  hint: '三个变量：prev、cur、next。每次先算 next，再整体前移。',
  keypoints: ['边界 return n（n≤1）', 'prev ← 0, cur ← 1', '循环里先算 next', '更新 prev ← cur, cur ← next'],
  code: `Fibonacci(n)
if n ≤ 1 then
    return n
prev ← 0
cur ← 1
for i ← 2 to n do
    next ← prev + cur
    prev ← cur
    cur ← next
return cur`,
  explain: '关键在更新顺序：next 必须先算出来，否则 prev←cur 会把 cur 覆盖掉。这是"滚动变量"消除重复计算的典型写法，对应 DP 的空间优化。'
},
{
  id: 'p-hanoi', ch: 'ch2', level: 2, tags: ['递归', '经典'],
  title: 'Hanoi 塔',
  problem: '把 n 个圆盘从柱 A 借助柱 B 移到柱 C，每次只能移一个，大盘不能压小盘。',
  hint: '三步：n−1 个 A→B（借助 C）；第 n 个 A→C；n−1 个 B→C（借助 A）。',
  keypoints: ['if n = 1 直接 move(A,C)', '第一次递归参数 A,C,B', '第二次递归参数 B,A,C'],
  code: `Hanoi(n, A, B, C)
if n = 1 then
    move(A, C)
else
    Hanoi(n - 1, A, C, B)
    move(A, C)
    Hanoi(n - 1, B, A, C)`,
  explain: '递归参数顺序是最容易错的地方：第一次把 n−1 个从 A 移到 B，所以"目标"是 B、"辅助"是 C，写作 Hanoi(n−1, A, C, B)。总移动次数 2ⁿ−1。'
},
{
  id: 'p-bs-iter', ch: 'ch2', level: 2, tags: ['分治', '查找'],
  title: '二分查找（非递归）',
  problem: '在升序数组 A[0..n−1] 中查找 x，返回下标，找不到返回 −1。',
  hint: 'low/high 夹逼，循环条件 low ≤ high，mid 向下取整。',
  keypoints: ['low ← 0, high ← n-1', 'while low ≤ high', 'mid ← ⌊(low+high)/2⌋', '三种情况：等、小于、大于', 'return -1'],
  code: `BinarySearch(A, n, x)
low ← 0
high ← n - 1
while low ≤ high do
    mid ← ⌊(low + high) / 2⌋
    if A[mid] = x then
        return mid
    else if A[mid] < x then
        low ← mid + 1
    else
        high ← mid - 1
return -1`,
  explain: '三个易错点：①循环条件必须是 low ≤ high（写 < 会漏掉最后一个元素，PPT 递归版就写错了）；②更新是 mid±1，不是 mid；③循环外 return −1。复杂度 O(log n)。'
},
{
  id: 'p-bs-rec', ch: 'ch2', level: 2, tags: ['递归', '分治'],
  title: '二分查找（递归）',
  problem: '用递归实现在升序数组 A[low..high] 中查找 x。',
  hint: '边界是 low > high 返回 −1；否则算 mid，三种情况分别 return。',
  keypoints: ['if low > high then return -1', 'mid 取整', '递归时区间收缩到 mid±1'],
  code: `BinarySearch(A, low, high, x)
if low > high then
    return -1
mid ← ⌊(low + high) / 2⌋
if A[mid] = x then
    return mid
else if A[mid] < x then
    return BinarySearch(A, mid + 1, high, x)
else
    return BinarySearch(A, low, mid - 1, x)`,
  explain: '递归版和循环版等价，空间复杂度变成 O(log n)（递归栈）。边界写法有两种等价形式：low > high 返回 −1，或 low = high 时单独判断。'
},
{
  id: 'p-merge', ch: 'ch2', level: 3, tags: ['分治', '排序', '重点'],
  title: '归并排序 MergeSort + Merge',
  problem: '对数组 A[l..r] 归并排序。要求写出排序过程和合并过程。',
  hint: '分治三段：算 mid → 递归左右 → Merge。合并用 i、j 双指针 + 临时数组 B。',
  keypoints: ['if l < r', 'm ← ⌊(l+r)/2⌋', '递归 (l,m) 和 (m+1,r)', 'Merge 的双指针', '两个 while 收尾', '最后拷回 A'],
  code: `MergeSort(A, l, r)
if l < r then
    m ← ⌊(l + r) / 2⌋
    MergeSort(A, l, m)
    MergeSort(A, m + 1, r)
    Merge(A, l, m, r)

Merge(A, l, m, r)
i ← l
j ← m + 1
k ← l
while i ≤ m and j ≤ r do
    if A[i] ≤ A[j] then
        B[k] ← A[i]
        i ← i + 1
    else
        B[k] ← A[j]
        j ← j + 1
    k ← k + 1
while i ≤ m do
    B[k] ← A[i]
    i ← i + 1
    k ← k + 1
while j ≤ r do
    B[k] ← A[j]
    j ← j + 1
    k ← k + 1
for t ← l to r do
    A[t] ← B[t]`,
  explain: '得分点密集：①边界 l < r；②mid 与两个递归区间；③合并时用 ≤ 保证稳定；④两段剩余必须收尾；⑤最后拷回原数组（最容易漏）。T(n)=2T(n/2)+O(n) ⇒ O(nlogn)，空间 O(n)。'
},
{
  id: 'p-quick', ch: 'ch2', level: 3, tags: ['分治', '排序', '重点'],
  title: '快速排序 QuickSort + Partition',
  problem: '对 A[low..high] 快速排序，以 A[high] 为基准。写出划分过程。',
  hint: 'Partition：i 指向"≤区"末尾（初值 low−1），j 扫描；最后把基准换到 i+1。',
  keypoints: ['if low < high', 'p ← Partition', '递归 [low,p-1] 与 [p+1,high]', 'i ← low - 1', 'A[j] ≤ pivot 时 i++ 并交换', '基准归位 return i+1'],
  code: `QuickSort(A, low, high)
if low < high then
    p ← Partition(A, low, high)
    QuickSort(A, low, p - 1)
    QuickSort(A, p + 1, high)

Partition(A, low, high)
pivot ← A[high]
i ← low - 1
for j ← low to high - 1 do
    if A[j] ≤ pivot then
        i ← i + 1
        swap(A[i], A[j])
swap(A[i + 1], A[high])
return i + 1`,
  explain: 'Partition 的不变量：A[low..i] 都 ≤ pivot，A[i+1..j−1] 都 > pivot。最后 A[i+1] 与基准交换，基准到达最终位置。平均 O(nlogn)，最坏 O(n²)（已有序时），不稳定。'
},
{
  id: 'p-qselect', ch: 'ch2', level: 3, tags: ['分治', '选择'],
  title: '快速选择（第 k 小）',
  problem: '在 A[low..high] 中找第 k 小的元素（k 从 1 计），平均 O(n)。',
  hint: '划分后看基准排名 rank = p−low+1，只递归一边。右边递归时 k 要减 rank。',
  keypoints: ['if low = high 返回', 'rank ← p - low + 1', 'k = rank 返回 A[p]', '左边 k < rank', '右边 k - rank'],
  code: `QuickSelect(A, low, high, k)
if low = high then
    return A[low]
p ← Partition(A, low, high)
rank ← p - low + 1
if k = rank then
    return A[p]
else if k < rank then
    return QuickSelect(A, low, p - 1, k)
else
    return QuickSelect(A, p + 1, high, k - rank)`,
  explain: '与快排的唯一区别：只递归包含第 k 小的一半，所以 T(n)=T(n/2)+O(n)=O(n)。注意 rank 是本段内的排名，右边递归要减去左边元素个数。'
},

/* ========== 第3章 动态规划 ========== */
{
  id: 'p-fib-dp', ch: 'ch3', level: 1, tags: ['DP', '入门'],
  title: 'Fibonacci（DP 填表）',
  problem: '用自底向上的表格法求 F(n)，F(0)=0，F(1)=1。',
  hint: '先开数组、填边界，再从小到大填表。',
  keypoints: ['dp[0] ← 0, dp[1] ← 1', 'for i ← 2 to n', 'dp[i] ← dp[i-1] + dp[i-2]'],
  code: `FibonacciDP(n)
dp ← array[0..n]
dp[0] ← 0
if n ≥ 1 then
    dp[1] ← 1
for i ← 2 to n do
    dp[i] ← dp[i - 1] + dp[i - 2]
return dp[n]`,
  explain: '这就是"表格法"：把递归树上的每个子问题只算一次存进数组。时间 O(n)，空间 O(n)（滚动变量可降到 O(1)）。'
},
{
  id: 'p-stairs', ch: 'ch3', level: 1, tags: ['DP', '计数'],
  title: '爬楼梯',
  problem: 'n 级台阶，每次上 1 或 2 级，求不同上法总数。',
  hint: '最后一步要么从 i−1 来，要么从 i−2 来。dp[0]=1 表示"不上"这一种。',
  keypoints: ['dp[0] ← 1, dp[1] ← 1', 'dp[i] ← dp[i-1] + dp[i-2]', 'return dp[n]'],
  code: `ClimbStairs(n)
dp ← array[0..n]
dp[0] ← 1
if n ≥ 1 then
    dp[1] ← 1
for i ← 2 to n do
    dp[i] ← dp[i - 1] + dp[i - 2]
return dp[n]`,
  explain: 'dp[0]=1 是关键边界（空台阶算一种方案），这样 dp[2]=dp[1]+dp[0]=2 才对。若改成每次 1/2/3 级，就是 dp[i]=dp[i-1]+dp[i-2]+dp[i-3]。'
},
{
  id: 'p-kadane', ch: 'ch3', level: 2, tags: ['DP', '最大子段和'],
  title: '最大子段和（Kadane）',
  problem: '求数组 A[1..n] 的最大连续子段和；全为负数时按定义返回 0。',
  hint: 'cur 表示"以当前元素结尾的最大和"，一旦 cur<0 就丢掉重开。',
  keypoints: ['cur 和 ans 都初始化为 A[1]', 'for i ← 2 to n', 'if cur < 0 then cur ← A[i]', '否则 cur ← cur + A[i]', '更新 ans', 'return max(ans,0)'],
  code: `MaxSubArray(A, n)
cur ← A[1]
ans ← A[1]
for i ← 2 to n do
    if cur < 0 then
        cur ← A[i]
    else
        cur ← cur + A[i]
    if cur > ans then
        ans ← cur
return max(ans, 0)`,
  explain: '等价写法：cur ← max(A[i], cur + A[i])。为什么负数要丢：负的前缀只会让后面的和更小。复杂度 O(n)，是最大子段和的最优解法（枚举 O(n²)、分治 O(nlogn)）。'
},
{
  id: 'p-lis', ch: 'ch3', level: 2, tags: ['DP', '子序列'],
  title: '最长递增子序列 LIS',
  problem: '求序列 A[1..n] 的最长严格递增子序列长度（不要求连续）。',
  hint: 'dp[i] = 以 A[i] 结尾的 LIS 长度 = 1 + max(dp[j])，j<i 且 A[j]<A[i]。',
  keypoints: ['dp 全部初始化为 1', '双重循环 j < i', '条件 A[j] < A[i]', 'dp[i] ← dp[j] + 1', '答案是 max(dp)'],
  code: `LIS(A, n)
for i ← 1 to n do
    dp[i] ← 1
for i ← 2 to n do
    for j ← 1 to i - 1 do
        if A[j] < A[i] and dp[j] + 1 > dp[i] then
            dp[i] ← dp[j] + 1
ans ← 0
for i ← 1 to n do
    if dp[i] > ans then
        ans ← dp[i]
return ans`,
  explain: '状态定义是"以 i 结尾"，所以答案是 max(dp) 而不是 dp[n]。O(n²)；用贪心+二分可降到 O(nlogn)。'
},
{
  id: 'p-lcs', ch: 'ch3', level: 3, tags: ['DP', 'LCS', '重点'],
  title: '最长公共子序列长度 LCS',
  problem: '求序列 X[1..n] 与 Y[1..m] 的 LCS 长度。写出填表过程。',
  hint: '相等取左上+1；不等取左、上较大者。第 0 行第 0 列全为 0。',
  keypoints: ['c[i][0]=0, c[0][j]=0', 'X[i]=Y[j] 时 c[i-1][j-1]+1', '否则 max(c[i-1][j], c[i][j-1])', '答案 c[n][m]'],
  code: `LCSLength(X, Y, n, m)
for i ← 0 to n do
    c[i][0] ← 0
for j ← 0 to m do
    c[0][j] ← 0
for i ← 1 to n do
    for j ← 1 to m do
        if X[i] = Y[j] then
            c[i][j] ← c[i - 1][j - 1] + 1
        else if c[i - 1][j] ≥ c[i][j - 1] then
            c[i][j] ← c[i - 1][j]
        else
            c[i][j] ← c[i][j - 1]
return c[n][m]`,
  explain: '三个依赖方向：左上（匹配）、上、左。填表顺序从左到右、从上到下。时间 O(nm)，空间 O(nm)。注意下标 i、j 从 1 开始，所以 X、Y 要按 1 开始存。'
},
{
  id: 'p-lcs-print', ch: 'ch3', level: 3, tags: ['DP', 'LCS', '回溯'],
  title: '输出 LCS 的具体序列',
  problem: '在已填好的 c 表上，从 c[n][m] 回溯输出一条 LCS。',
  hint: '相等就往左上走并输出；否则往数值大的方向走（上是 i−1，左是 j−1）。',
  keypoints: ['i ← n, j ← m', 'while i>0 and j>0（不是 j<0）', '相等输出并双指针左上', '否则比较 c[i-1][j] 与 c[i][j-1]'],
  code: `PrintLCS(X, Y, c, n, m)
i ← n
j ← m
while i > 0 and j > 0 do
    if X[i] = Y[j] then
        print X[i]
        i ← i - 1
        j ← j - 1
    else if c[i - 1][j] ≥ c[i][j - 1] then
        i ← i - 1
    else
        j ← j - 1`,
  explain: '输出是逆序的（从后往前），需要 reverse。PPT 写成 while (i>0 and j<0) 是笔误，j<0 一次都不会循环。不同的回溯选择可能得到不同的 LCS，但长度相同。'
},
{
  id: 'p-knapsack', ch: 'ch3', level: 3, tags: ['DP', '背包', '重点'],
  title: '0-1 背包（二维）',
  problem: 'n 件物品，重量 w[i]、价值 v[i]，背包容量 C，每件最多取一次，求最大总价值。',
  hint: 'dp[i][j] = 前 i 件、容量 j 的最大价值。放不下就继承上一行，放得下就比较。',
  keypoints: ['dp[0][j]=0', 'dp[i][0]=0', 'j < w[i] 时 dp[i-1][j]', '否则 max(不拿, 拿)'],
  code: `Knapsack01(w, v, n, C)
for j ← 0 to C do
    dp[0][j] ← 0
for i ← 1 to n do
    dp[i][0] ← 0
    for j ← 1 to C do
        if j < w[i] then
            dp[i][j] ← dp[i - 1][j]
        else
            dp[i][j] ← max(dp[i - 1][j], dp[i - 1][j - w[i]] + v[i])
return dp[n][C]`,
  explain: '转移的两个来源都是 i−1 行：不拿=dp[i−1][j]，拿=dp[i−1][j−w[i]]+v[i]。时间 O(nC)，空间 O(nC)。注意"0-1"意味着每件只能取一次，所以取的时候从 i−1 行转移。'
},
{
  id: 'p-knapsack1d', ch: 'ch3', level: 3, tags: ['DP', '背包', '优化'],
  title: '0-1 背包（一维滚动数组）',
  problem: '把 0-1 背包的空间优化到 O(C)，要求容量维度倒序遍历。',
  hint: '一维后 dp[j] 的含义变成"容量 j 的最大价值"，倒序保证每件只取一次。',
  keypoints: ['dp 初始化为 0', 'for j ← C down to w[i]', 'dp[j] ← max(dp[j], dp[j-w[i]]+v[i])'],
  code: `Knapsack01_1D(w, v, n, C)
for j ← 0 to C do
    dp[j] ← 0
for i ← 1 to n do
    for j ← C down to w[i] do
        dp[j] ← max(dp[j], dp[j - w[i]] + v[i])
return dp[C]`,
  explain: '必须倒序！正序时 dp[j−w[i]] 可能已经被本轮（第 i 件）更新过，等于同一件物品拿了多次，变成完全背包。这是选择题和默写题的双重高频考点。'
},
{
  id: 'p-matrix', ch: 'ch3', level: 3, tags: ['DP', '矩阵连乘', '重点'],
  title: '矩阵连乘（最少乘法次数）',
  problem: 'n 个矩阵连乘，A_i 的维度为 r[i−1]×r[i]，求最少标量乘法次数。',
  hint: '按链长 L 从小到大填表；dp[i][j] 枚举分割点 k，加上三段代价。',
  keypoints: ['dp[i][i] ← 0', '外层按链长 L', 'j ← i+L-1', '内层 k ← i to j-1', '代价 r[i-1]*r[k]*r[j]', '记录 s[i][j] ← k'],
  code: `MatrixChain(r, n)
for i ← 1 to n do
    dp[i][i] ← 0
for L ← 2 to n do
    for i ← 1 to n - L + 1 do
        j ← i + L - 1
        dp[i][j] ← ∞
        for k ← i to j - 1 do
            q ← dp[i][k] + dp[k + 1][j] + r[i - 1] * r[k] * r[j]
            if q < dp[i][j] then
                dp[i][j] ← q
                s[i][j] ← k
return dp[1][n]`,
  explain: '填表必须按链长递增，因为 dp[i][j] 依赖更短的链。合并代价 r[i−1]·r[k]·r[j]：左半结果是 r[i−1]×r[k]，右半是 r[k]×r[j]。时间 O(n³)，空间 O(n²)。s 数组用于输出括号方案。'
},

/* ========== 第4章 贪心 ========== */
{
  id: 'p-activity', ch: 'ch4', level: 2, tags: ['贪心', '活动选择', '重点'],
  title: '活动选择（最多不冲突活动）',
  problem: 'n 个活动，开始时间 s[i]、结束时间 f[i]，已按结束时间升序。选最多两两不冲突的活动。',
  hint: '先选第 1 个，之后只要开始时间 ≥ 上一个的结束时间就选。',
  keypoints: ['A ← {1}, last ← 1', 'for i ← 2 to n', 'if s[i] ≥ f[last]', '更新 last'],
  code: `ActivitySelection(s, f, n)
A ← {1}
last ← 1
for i ← 2 to n do
    if s[i] ≥ f[last] then
        A ← A ∪ {i}
        last ← i
return A`,
  explain: '前提是已按结束时间排序（题目一般会给，或写一句 sort by f）。判断用 ≥（开始不早于上一个结束）。贪心正确性：最早结束的活动一定包含在某个最优解中（交换论证）。'
},
{
  id: 'p-spt', ch: 'ch4', level: 2, tags: ['贪心', '调度'],
  title: '单机调度（最短平均完成时间）',
  problem: 'n 个作业，处理时间 t[1..n]，一台机器，求平均完成时间最小的调度。',
  hint: '按处理时间升序（SPT），累加当前时间与总完成时间。',
  keypoints: ['升序排序', 'time ← time + t[i]', 'total ← total + time', '返回 total/n'],
  code: `JobSchedule(t, n)
sort t[1..n] in ascending order
time ← 0
total ← 0
for i ← 1 to n do
    time ← time + t[i]
    total ← total + time
return total / n`,
  explain: '为什么短的优先：排在前面的作业会被后面每个作业"等待"一次，所以短作业应放前面。相邻交换证明：若 p_A>p_B 而 A 在 B 前，交换后总完成时间减少 p_A−p_B。'
},
{
  id: 'p-load', ch: 'ch4', level: 1, tags: ['贪心', '装载'],
  title: '最优装载（数量最多）',
  problem: '轮船载重 c，集装箱重量 w[1..n]，体积不限，求最多能装多少个。',
  hint: '按重量升序，能装就装，装不下就停。',
  keypoints: ['升序排序', 'for i ← 1 to n', 'if total + w[i] ≤ c', 'count++'],
  code: `OptimalLoad(w, n, c)
sort w[1..n] in ascending order
total ← 0
count ← 0
for i ← 1 to n do
    if total + w[i] ≤ c then
        total ← total + w[i]
        count ← count + 1
    else
        break
return count`,
  explain: '目标是"个数最多"，所以选最轻的；装不下当前这个，后面更重也装不下，可以 break。这是贪心选择性质 + 最优子结构的典型例子。'
},
{
  id: 'p-gas', ch: 'ch4', level: 2, tags: ['贪心', '环形'],
  title: '加油站（环形一周）',
  problem: 'n 个加油站，gas[i] 升油，从 i 到 i+1 耗 cost[i] 升，油箱无限。若存在唯一解，返回起点，否则返回 −1。',
  hint: 'total 判断整体有没有解；cur 判断当前起点行不行。cur<0 就换起点。',
  keypoints: ['total, cur, start 初始化为 0', 'd ← gas[i] - cost[i]', '两个累加', 'cur<0 时 start ← i+1, cur ← 0', '最后 total ≥ 0'],
  code: `CanCompleteCircuit(gas, cost, n)
total ← 0
cur ← 0
start ← 0
for i ← 0 to n - 1 do
    d ← gas[i] - cost[i]
    total ← total + d
    cur ← cur + d
    if cur < 0 then
        start ← i + 1
        cur ← 0
if total ≥ 0 then
    return start
else
    return -1`,
  explain: '为什么可以跳过：若从 start 出发到 i 时 cur<0，则 start..i 之间任何一点出发都到不了 i+1（前缀和论证）。total 是全程净油量，<0 必无解。O(n)。'
},
{
  id: 'p-tree-is', ch: 'ch4', level: 3, tags: ['树形DP', '独立集'],
  title: '树的最大权独立集',
  problem: '树上每个点有权 w[u]，选一个两两不相邻的点集使权和最大。写出递归求解。',
  hint: '两个状态：选 u（孩子都不能选）、不选 u（孩子可选可不选）。',
  keypoints: ['in[u] ← w[u], out[u] ← 0', '对每个孩子先递归', 'in[u] += out[v]', 'out[u] += max(in[v],out[v])', '答案 max(in[root],out[root])'],
  code: `TreeDP(u)
in[u] ← w[u]
out[u] ← 0
for each child v of u do
    TreeDP(v)
    in[u] ← in[u] + out[v]
    out[u] ← out[u] + max(in[v], out[v])`,
  explain: 'in[u]=选 u，则孩子一律不能选，只能加 out[v]；out[u]=不选 u，孩子可选可不选，取较大值。后序遍历（先算孩子）保证自底向上。时间 O(n)。'
}

]);
