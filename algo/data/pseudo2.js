/* 伪代码默写题库 · 第5-8章 */
window.PSEUDO = (window.PSEUDO || []).concat([

/* ========== 第5章 图算法 I ========== */
{
  id: 'p-bfs', ch: 'ch5', level: 2, tags: ['BFS', '队列', '重点'],
  title: '广度优先搜索 BFS',
  problem: '从源点 s 出发对图 G 做 BFS，用三色标记与队列，并记录父节点。',
  hint: '初始化全白 → 源点灰 + 入队 → 循环出队、扫邻点、白点入队 → 出队的点涂黑。',
  keypoints: ['color[s] ← GRAY（不是 v）', 'enqueue(Q,s)', 'while Q is not empty', 'w ← dequeue(Q)', '白邻居入队并记 dad', 'for 结束后 color[w] ← BLACK'],
  code: `BFS(G, s)
for each v in V do
    color[v] ← WHITE
color[s] ← GRAY
enqueue(Q, s)
while Q is not empty do
    w ← dequeue(Q)
    for each v in Adj[w] do
        if color[v] = WHITE then
            color[v] ← GRAY
            dad[v] ← w
            enqueue(Q, v)
    color[w] ← BLACK`,
  explain: '复杂度 O(n+m)。三色作用：白=未发现，灰=已入队未处理完，黑=处理完。PPT 把第 2 步写成 color[v] 是笔误；把 color[w]←BLACK 缩进进 for 里也是笔误。'
},
{
  id: 'p-dfs', ch: 'ch5', level: 2, tags: ['DFS', '递归', '重点'],
  title: '深度优先搜索 DFS（递归）',
  problem: '写出 DFS 的递归过程以及外层主过程（用于处理非连通图）。',
  hint: '进入涂灰 → 递归所有白邻居 → 回溯前涂黑。外层对每个白点启动。',
  keypoints: ['color[v] ← GRAY', 'for each w in Adj[v]', 'if color[w]=WHITE then DFS(w)', 'color[v] ← BLACK', '主过程双重 for'],
  code: `DFS(v)
color[v] ← GRAY
for each w in Adj[v] do
    if color[w] = WHITE then
        dad[w] ← v
        DFS(w)
color[v] ← BLACK

DFS_Main(G)
for each v in V do
    color[v] ← WHITE
for each v in V do
    if color[v] = WHITE then
        DFS(v)`,
  explain: '复杂度 O(n+m)。易错：最后涂黑的是 color[v]（当前点），PPT 写成 color[w] 是笔误。外层循环不能省，否则非连通图会漏点。'
},
{
  id: 'p-cc', ch: 'ch5', level: 2, tags: ['连通分量', 'DFS'],
  title: '连通分量 CC',
  problem: '求无向图 G 的所有连通分量，给同一分量的点标相同编号。',
  hint: '在 DFS 里多一句 CC[v] ← cc；外层每启动一次 DFS 就把 cc 加 1。',
  keypoints: ['cc ← 0', '外层遇到白点 cc++', 'DFS 内 CC[v] ← cc'],
  code: `CC(G)
for each v in V do
    color[v] ← WHITE
cc ← 0
for each v in V do
    if color[v] = WHITE then
        cc ← cc + 1
        DFS_CC(v, cc)

DFS_CC(v, cc)
color[v] ← GRAY
CC[v] ← cc
for each w in Adj[v] do
    if color[w] = WHITE then
        DFS_CC(w, cc)
color[v] ← BLACK`,
  explain: '连通分量个数 = 外层启动 DFS 的次数 = 最后的 cc 值。有向图对应的是强连通分量 SCC，要用两遍 DFS。'
},
{
  id: 'p-topo', ch: 'ch5', level: 3, tags: ['拓扑排序', 'DAG', '重点'],
  title: '拓扑排序（DFS 逆后序）',
  problem: '对 DAG 求拓扑序；若有圈则报告无解。用 DFS 完成后把点填入 T 的尾部。',
  hint: '变黑时填写 T[t]，t 从 n 递减；遇到灰色邻居就是有圈。',
  keypoints: ['t ← n', 'color[v] ← GRAY', '灰色邻居 ⇒ 有圈', 'color[v] ← BLACK', 'T[t] ← v, t ← t-1'],
  code: `TopoSort(G)
for each v in V do
    color[v] ← WHITE
t ← n
for each v in V do
    if color[v] = WHITE then
        if DFS_Topo(v) = false then
            return "cycle"
return T

DFS_Topo(v)
color[v] ← GRAY
for each w in Adj[v] do
    if color[w] = WHITE then
        if DFS_Topo(w) = false then
            return false
    else if color[w] = GRAY then
        return false
color[v] ← BLACK
T[t] ← v
t ← t - 1
return true`,
  explain: '为什么逆后序正确：对边 [v,w]，w 一定先于 v 变黑，所以 w 先被填、位置更靠后，v 更靠前。遇到灰色（正在递归栈中）说明有回边 ⇒ 有圈。O(n+m)。'
},
{
  id: 'p-scc', ch: 'ch5', level: 3, tags: ['SCC', 'Kosaraju', '挑战'],
  title: '强连通分量 SCC（Kosaraju）',
  problem: '求有向图的所有强连通分量：第一遍 DFS 记录逆后序，第二遍在反图上按逆序染色。',
  hint: '正图跑 DFS 记 T；反图 AdjR 按 T[1..n] 顺序对白点 DFS，每棵树一个 SCC。',
  keypoints: ['第一遍 DFS 填 T 和 t', 'AdjR ← reverseAdj(G)', '第二遍按 i ← 1 to n', 'color[T[i]] 为白才启动', 'DFS2 中标 SCC[v]'],
  code: `SCC(G)
for each v in V do
    color[v] ← WHITE
T ← array[1..n]
t ← n
for each v in V do
    if color[v] = WHITE then
        DFS1(v)
AdjR ← reverseAdj(G)
for each v in V do
    color[v] ← WHITE
scc ← 0
for i ← 1 to n do
    if color[T[i]] = WHITE then
        scc ← scc + 1
        DFS2(T[i], scc)
return SCC

DFS1(v)
color[v] ← GRAY
for each w in Adj[v] do
    if color[w] = WHITE then
        DFS1(w)
color[v] ← BLACK
T[t] ← v
t ← t - 1

DFS2(v, scc)
color[v] ← GRAY
SCC[v] ← scc
for each w in AdjR[v] do
    if color[w] = WHITE then
        DFS2(w, scc)
color[v] ← BLACK`,
  explain: 'Kosaraju 的关键：第二遍必须在反图上、按第一遍的逆后序进行。时间 O(n+m)（建反图 O(n+m)）。第二遍每棵 DFS 树恰好是一个 SCC。'
},

/* ========== 第6章 图算法 II ========== */
{
  id: 'p-dijkstra', ch: 'ch6', level: 3, tags: ['最短路', '贪心', '重点'],
  title: 'Dijkstra 单源最短路',
  problem: '非负权图，求源点 s 到所有点的最短距离与父节点。',
  hint: '三数组 status/dist/dad；每轮取 fringe 中 dist 最小者入树，松弛邻边。',
  keypoints: ['status 全 UNSEEN', '源点 IN_TREE, dist=0', '初始化 s 的邻居为 FRINGE', 'while 存在 FRINGE', '取最小 dist 入树', '两种松弛：UNSEEN 与 FRINGE 更短'],
  code: `Dijkstra(G, s)
for each v in V do
    status[v] ← UNSEEN
    dist[v] ← ∞
    dad[v] ← NIL
status[s] ← IN_TREE
dist[s] ← 0
for each w in Adj[s] do
    status[w] ← FRINGE
    dad[w] ← s
    dist[w] ← wt(s, w)
while exists v with status[v] = FRINGE do
    v ← FRINGE vertex with minimum dist
    status[v] ← IN_TREE
    for each w in Adj[v] do
        if status[w] = UNSEEN then
            status[w] ← FRINGE
            dad[w] ← v
            dist[w] ← dist[v] + wt(v, w)
        else if status[w] = FRINGE and dist[v] + wt(v, w) < dist[w] then
            dad[w] ← v
            dist[w] ← dist[v] + wt(v, w)
return dist, dad`,
  explain: '两个分支缺一不可：UNSEEN 邻居首次发现；FRINGE 邻居要比当前更短才更新（PPT 漏了这个比较）。O(n²)；用小根堆 O(m log n)。边权必须非负，否则结果错误。'
},
{
  id: 'p-bellman', ch: 'ch6', level: 3, tags: ['最短路', '负权', '重点'],
  title: 'Bellman-Ford 单源最短路',
  problem: '可有负权（无负圈）的图，求源点 s 到所有点的最短距离，并能检测负圈。',
  hint: '松弛 n−1 轮，每轮遍历所有边；第 n 轮还能松弛就是负圈。',
  keypoints: ['dist 全 ∞, dist[s]=0', 'for i ← 1 to n-1', '遍历所有边松弛', '再做一轮检测负圈'],
  code: `BellmanFord(G, s)
for each v in V do
    dist[v] ← ∞
    dad[v] ← NIL
dist[s] ← 0
for i ← 1 to n - 1 do
    for each edge (v, w) in E do
        if dist[v] + wt(v, w) < dist[w] then
            dad[w] ← v
            dist[w] ← dist[v] + wt(v, w)
for each edge (v, w) in E do
    if dist[v] + wt(v, w) < dist[w] then
        return "negative cycle"
return dist, dad`,
  explain: '为什么是 n−1 轮：简单路径最多 n−1 条边，每轮至少让一条边的"前缀"正确。第 n 轮仍能松弛说明存在负圈（可以无限绕圈变小）。时间 O(nm)。'
},
{
  id: 'p-floyd', ch: 'ch6', level: 3, tags: ['最短路', '全源', '重点'],
  title: 'Floyd-Warshall 全源最短路',
  problem: '给定邻接矩阵 M（M[i][i]=0，无边为 ∞），求任意两点间最短距离。',
  hint: '三重循环：k 在最外层，i、j 在内层；能借道 k 更短就更新。',
  keypoints: ['for k ← 1 to n 在最外层', 'for i', 'for j', 'M[i][k]+M[k][j] < M[i][j] 才更新'],
  code: `Floyd(M, n)
for k ← 1 to n do
    for i ← 1 to n do
        for j ← 1 to n do
            if M[i][k] + M[k][j] < M[i][j] then
                M[i][j] ← M[i][k] + M[k][j]
return M`,
  explain: 'k 必须在最外层，表示"允许经过前 k 个点中转"。若把 k 放内层就错了。O(n³)，空间 O(n²)。结束后若 M[i][i]<0 则有负圈。'
},
{
  id: 'p-kruskal', ch: 'ch6', level: 3, tags: ['MST', '并查集', '补充'],
  title: 'Kruskal 最小生成树',
  problem: '求连通无向带权图的最小生成树（选 n−1 条不成圈的边）。',
  hint: '边按权升序，用并查集判圈：不同集合才加入并合并。',
  keypoints: ['A ← ∅', '边升序排序', 'Find(u) ≠ Find(v)', '加入并 Union', '返回 A'],
  code: `Kruskal(G)
A ← ∅
sort E in ascending order of weight
for each edge (u, v) in E do
    if Find(u) ≠ Find(v) then
        A ← A ∪ {(u, v)}
        Union(u, v)
        if |A| = n - 1 then
            break
return A`,
  explain: '贪心 + 并查集，O(m log m)（排序主导）。判圈条件是 Find(u) ≠ Find(v)。选够 n−1 条边即可提前结束。Prim 则是每次选连接树内外的最小边，适合稠密图。'
},

/* ========== 第7章 堆与线性排序 ========== */
{
  id: 'p-fixheap', ch: 'ch7', level: 3, tags: ['堆', '向下调整', '重点'],
  title: '向下调整 FixHeapD',
  problem: '大根堆 H[0..t] 中，只有 H[i] 可能违反堆性质（左右子树已是堆），调整使其恢复堆。',
  hint: '和较大的孩子比，小了就交换并往下走，否则停。',
  keypoints: ['h ← i', 'while 2h+1 ≤ t', 'g ← 较大孩子（先取左，再和右比）', 'H[h] < H[g] 才交换', 'h ← g'],
  code: `FixHeapD(H, t, i)
h ← i
while 2h + 1 ≤ t do
    g ← 2h + 1
    if 2h + 2 ≤ t and H[2h + 2] > H[g] then
        g ← 2h + 2
    if H[h] < H[g] then
        swap(H[h], H[g])
        h ← g
    else
        break`,
  explain: '两个边界：2h+1 ≤ t 说明有左孩子；2h+2 ≤ t 才能看右孩子。必须和"较大孩子"换，否则换完仍违反堆性质。复杂度 O(log n)。'
},
{
  id: 'p-makeheap', ch: 'ch7', level: 2, tags: ['堆', '建堆', '重点'],
  title: '建堆 MakeHeap',
  problem: '把任意数组 H[0..n−1] 调整成大根堆。',
  hint: '从最后一个父结点 ⌊(n−2)/2⌋ 开始，倒着对每个点向下调整。',
  keypoints: ['起点 ⌊(n-2)/2⌋', 'down to 0', '对每个 i 调 FixHeapD(H, n-1, i)'],
  code: `MakeHeap(H, n)
for i ← ⌊(n - 2) / 2⌋ down to 0 do
    FixHeapD(H, n - 1, i)`,
  explain: '为什么是 O(n) 不是 O(nlogn)：越靠下的结点越多但调整路径越短，总代价是收敛级数 Σ(n/2ᵏ)·k = O(n)。起点 ⌊(n−2)/2⌋ 是最后一个非叶结点。'
},
{
  id: 'p-sortheap', ch: 'ch7', level: 2, tags: ['堆排序', '重点'],
  title: '堆排序 SortHeap / HeapSort',
  problem: '对已是大根堆的 H[0..n−1] 原地升序排序，并给出完整堆排序入口。',
  hint: '堆顶（最大）与末尾交换 → 堆缩小 → 对新堆顶向下调整。',
  keypoints: ['t ← n-1', 'while t > 0', 'swap(H[0],H[t])', 't ← t-1', 'FixHeapD(H,t,0)', 'HeapSort 先建堆再排序'],
  code: `SortHeap(H, n)
t ← n - 1
while t > 0 do
    swap(H[0], H[t])
    t ← t - 1
    FixHeapD(H, t, 0)

HeapSort(H, n)
MakeHeap(H, n)
SortHeap(H, n)`,
  explain: '三步顺序不能乱：交换、缩小、调整。共 n−1 次，每次 O(logn) ⇒ O(nlogn)。加上建堆 O(n)，总 O(nlogn)，空间 O(1)，不稳定。'
},
{
  id: 'p-counting', ch: 'ch7', level: 3, tags: ['线性排序', '计数排序', '重点'],
  title: '计数排序 CountingSort',
  problem: 'A[0..n−1] 中元素为 [0,k−1] 的整数，用计数排序使其有序且稳定。',
  hint: '统计次数 → 前缀和 → 从后往前放到 B 的正确位置。',
  keypoints: ['C 清零', '统计频次', '前缀和 C[i] += C[i-1]', 'i 从 n-1 down to 0', 'B[C[A[i]]-1] ← A[i]', 'C[A[i]] 减 1'],
  code: `CountingSort(A, n, k)
for i ← 0 to k - 1 do
    C[i] ← 0
for i ← 0 to n - 1 do
    C[A[i]] ← C[A[i]] + 1
for i ← 1 to k - 1 do
    C[i] ← C[i] + C[i - 1]
for i ← n - 1 down to 0 do
    B[C[A[i]] - 1] ← A[i]
    C[A[i]] ← C[A[i]] - 1
return B`,
  explain: '时间 O(n+k)，空间 O(n+k)。第三步倒序是稳定性的关键：正序会让相同元素反序。C[A[i]] 前缀和表示"≤A[i] 的元素个数"，所以放 C[A[i]]−1 的位置。'
},
{
  id: 'p-radix', ch: 'ch7', level: 2, tags: ['线性排序', '基数排序'],
  title: '基数排序 RadixSort',
  problem: '对至多 d 位的整数数组排序，要求线性时间。',
  hint: '从最低位到最高位，每一位用稳定排序。',
  keypoints: ['for i ← 1 to d', '第 i 位从右往左数', '必须用稳定排序'],
  code: `RadixSort(A, n, d)
for i ← 1 to d do
    stable sort A by the i-th digit from the right
return A`,
  explain: 'O(d·n)，d 为常数时是线性。为什么必须稳定：高位的排序不能打乱低位已排好的次序。取第 i 位：(A[j] / 10^(i-1)) mod 10。'
},

/* ========== 第8章 补充：回溯 ========== */
{
  id: 'p-backtrack', ch: 'ch8', level: 2, tags: ['回溯', '框架', '补充'],
  title: '回溯法通用框架',
  problem: '写出回溯法的递归框架：在第 t 层枚举 m 个分支，满足约束与限界才进入下一层。',
  hint: '先写边界（t>n 输出），再 for 枚举分支，约束+限界通过才递归。',
  keypoints: ['if t > n then Output(x)', 'for i ← 1 to m', 'x[t] ← h(i)', 'Constraint(t) and Bound(t)', 'Backtrack(t+1)'],
  code: `Backtrack(t)
if t > n then
    Output(x)
else
    for i ← 1 to m do
        x[t] ← h(i)
        if Constraint(t) and Bound(t) then
            Backtrack(t + 1)`,
  explain: '这是所有回溯题（N 皇后、0-1 背包、子集和、TSP）的骨架。Constraint 剪掉不可行解，Bound 剪掉不可能更优的解。解空间树：子集树 2ⁿ 叶、排列树 n! 叶。'
},
{
  id: 'p-nqueen', ch: 'ch8', level: 2, tags: ['回溯', 'N皇后', '补充'],
  title: 'N 皇后',
  problem: '在 n×n 棋盘放 n 个皇后，任意两个不同行、不同列、不同对角线。写出回溯算法与约束检查。',
  hint: 'x[t] 表示第 t 行皇后放的列；约束：同列或同对角线（列差=行差）。',
  keypoints: ['x[t] ← j 枚举列', 'Place(t) 检查', 'x[j] = x[t] 同列', '|x[j]-x[t]| = |j-t| 同对角线'],
  code: `NQueens(t)
if t > n then
    Output(x)
else
    for j ← 1 to n do
        x[t] ← j
        if Place(t) then
            NQueens(t + 1)

Place(t)
for j ← 1 to t - 1 do
    if x[j] = x[t] or |x[j] - x[t]| = |j - t| then
        return false
return true`,
  explain: '只需要检查前面的行（j<t），因为后面的行还没放。对角线条件写成绝对值相等，两种斜方向一并覆盖。解空间是排列树，n=8 时共 92 个解。'
}

]);
