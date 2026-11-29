/* 知识点 · 图算法 I / II */
window.KNOWLEDGE = (window.KNOWLEDGE || []).concat([

{
  id: 'ch5', num: '05', title: '第5章 图算法 I',
  subtitle: '图的概念 + BFS/DFS + 拓扑排序 + SCC',
  exam: '必考：BFS/DFS 伪代码与复杂度、三色标记、拓扑排序、连通分量。',
  sections: [
    {
      title: '5.1 图的基本术语',
      star: 2,
      html: `
        <ul>
          <li>G=(V,E)：顶点集 V、边集 E，n=|V|，m=|E|。</li>
          <li>有向图边是有序对 [u,v]（弧），无向图是无序对 {u,v}。</li>
          <li>路径长度 = 边的条数；简单路径：顶点不重复；圈：起点=终点。</li>
          <li><b>连通</b>（无向）；有向图分<b>强连通</b>（互相可达）、<b>弱连通</b>（忽略方向后连通）。</li>
          <li>森林：无圈图；树：连通无圈图，n 个顶点恰有 n−1 条边。</li>
          <li>二分图：顶点可分成两个集合，每条边两端分属不同集合 ⇔ 可二着色（无奇圈）。</li>
          <li>团：任意两点都相邻的顶点子集，其导出子图是完全图。</li>
        </ul>`,
      tip: '树的性质 n−1 条边是高频判断：n 个点 n−1 条边 + 连通 ⇔ 树；n 个点 n−1 条边但不连通 ⇒ 有圈。'
    },
    {
      title: '5.2 图的两种表示与复杂度对比',
      star: 3,
      html: `
        <p><b>邻接矩阵</b>：n×n 数组，A[i][j]=1 表示有边（带权存权值）。空间 O(n²)。</p>
        <p><b>邻接表</b>：每个顶点一个链表，存所有邻接点。空间 O(n+m)。</p>`,
      table: {
        head: ['操作', '邻接矩阵', '邻接表'],
        rows: [
          ['空间', 'O(n²)', 'O(n+m)'],
          ['判断 (vi,vj) 是否有边', 'O(1)', 'O(deg(v))'],
          ['遍历 v 的所有邻边', 'O(n)', 'O(deg(v))'],
          ['适用', '稠密图 m≈n²', '稀疏图 m≪n²']
        ]
      },
      tip: 'BFS/DFS 遍历整张图：矩阵 O(n²)，邻接表 O(n+m)。这是复杂度题的固定答案。'
    },
    {
      title: '5.3 广度优先搜索 BFS',
      star: 3,
      html: `
        <p>用<b>队列</b>，一层一层扩展。三色标记：白=未发现，灰=已入队，黑=已处理完。</p>
        <ul>
          <li>时间 <b>O(n+m)</b>：每个点入队/出队各一次，每条边检查两次（无向）。</li>
          <li>得到 BFS 树；非树边的两端要么同层要么相邻层。</li>
          <li>无权图最短路径（按边数）、连通性、二分性判定都用 BFS。</li>
        </ul>`,
      code: `BFS(G, s)
1  for each v ∈ V do color[v] ← WHITE
2  color[s] ← GRAY
3  enqueue(Q, s)
4  while Q 非空 do
5      w ← dequeue(Q)
6      for each v ∈ Adj[w] do
7          if color[v] = WHITE then
8              color[v] ← GRAY
9              dad[v] ← w
10             enqueue(Q, v)
11     color[w] ← BLACK`,
      tip: 'PPT 第2步写成 color[v] 是笔误，应为 color[s]。第11步是 color[w] ← BLACK（当前出队的点），不是 color[v]。'
    },
    {
      title: '5.4 深度优先搜索 DFS',
      star: 3,
      html: `
        <p>用<b>栈</b>（或递归），一条路走到底再回头。同样三色标记。</p>
        <ul>
          <li>时间 <b>O(n+m)</b>：每个点只调用一次 DFS，每条边检查一次/两次。</li>
          <li>得到 DFS 树；非树边通常是祖先—后代关系（无向图）。</li>
          <li>应用：连通分量、拓扑排序、SCC、判圈、二分图。</li>
        </ul>`,
      code: `DFS(v)
1  color[v] ← GRAY
2  for each w ∈ Adj[v] do
3      if color[w] = WHITE then
4          dad[w] ← v
5          DFS(w)
6  color[v] ← BLACK

Main
1  for each v ∈ V do color[v] ← WHITE
2  for each v ∈ V do
3      if color[v] = WHITE then DFS(v)`,
      tip: 'PPT 第6步写成 color[w]=black 是笔误，应为 color[v]=black（当前点处理完，回溯前涂黑）。'
    },
    {
      title: '5.5 连通分量 / 二分图判定',
      star: 2,
      html: `
        <p><b>连通分量（CC）</b>：外层对每个白点启动一次 DFS，同一个 cc 编号标记。</p>
        <p><b>二分图判定</b>：BFS/DFS 时给点染 0/1 两色，若遇到一条边两端同色 ⇒ 不是二分图。O(n+m)。</p>
        <p>定理：图是二分图 ⇔ 不含长度为奇数的圈。</p>`,
      code: `CC(G)
1  for each v do color[v] ← WHITE
2  cc ← 0
3  for each v do
4      if color[v] = WHITE then
5          cc ← cc + 1
6          DFS_CC(v, cc)        // DFS中标 CC[v] ← cc`,
      tip: '连通分量个数 = 外层启动 DFS 的次数。'
    },
    {
      title: '5.6 拓扑排序',
      star: 3,
      html: `
        <p>对 DAG（有向无环图）的顶点排成线性序列，使每条边 [u,v] 中 u 排在 v 前。</p>
        <p><b>DFS 法</b>：后序遍历，顶点变黑时把它放到数组 T 的<b>末尾往前</b>填（逆后序）。若 DFS 中遇到灰色点 ⇒ 有圈，无拓扑序。</p>
        <p><b>Kahn 法（入度法）</b>：反复取入度为 0 的点输出，并删除其出边。若输出点数 &lt; n ⇒ 有圈。</p>
        <p>时间 O(n+m)。</p>`,
      code: `TopoSort(G)
1  for each v do color[v] ← WHITE
2  t ← n
3  for each v do
4      if color[v] = WHITE then DFS_Topo(v)

DFS_Topo(v)
1  color[v] ← GRAY
2  for each arc [v,w] do
3      if color[w] = WHITE then DFS_Topo(w)
4      else if color[w] = GRAY then
5          return "图中有圈，无拓扑序"
6  color[v] ← BLACK
7  T[t] ← v, t ← t - 1`,
      tip: '为什么逆后序正确：边 [v,w] 中 w 一定比 v 先变黑（或同色成圈），所以 w 被填到更靠后的位置。'
    },
    {
      title: '5.7 强连通分量 SCC（Kosaraju）',
      star: 2,
      html: `
        <p>强连通分量：块内任意两点互相可达。把每个 SCC 缩成一个点后得到 DAG。</p>
        <p><b>Kosaraju 两步</b>：</p>
        <ol>
          <li>对原图 G 做 DFS，记录每个点变黑的顺序，得到逆后序数组 T[1..n]（最后变黑的在前）。</li>
          <li>把 G 的边全部反向得到 G<sup>R</sup>，按 T[1..n] 的顺序，对每个未访问点做 DFS，每棵树就是一个 SCC。</li>
        </ol>
        <p>时间 O(n+m)，空间 O(n+m)。</p>`,
      tip: '记法："正图跑一遍记顺序，反图按逆序染色"。第二遍每棵 DFS 树 = 一个 SCC。'
    },
    {
      title: '5.8 BFS/DFS 应用一览',
      star: 2,
      html: `
        <ul>
          <li>连通性 / 连通分量：DFS 或 BFS。</li>
          <li>判是否有圈：无向图 DFS 遇到已访问的非父节点；有向图 DFS 遇到灰色点。</li>
          <li>判是否为树：连通且 m = n−1。</li>
          <li>无权图最短路：BFS。</li>
          <li>二分性：BFS/DFS 二着色。</li>
          <li>拓扑排序、SCC：DFS。</li>
        </ul>`,
      tip: '看到"无权图最短路径"条件反射选 BFS；看到"所有可达/连通块"选 DFS 或 BFS 都行。'
    }
  ]
},

{
  id: 'ch6', num: '06', title: '第6章 图算法 II',
  subtitle: '最短路径三巨头 + 最小生成树',
  exam: '必考：Dijkstra 伪码与限制、Bellman-Ford 为什么能处理负权、Floyd 三重循环顺序。',
  sections: [
    {
      title: '6.1 最短路径问题分类',
      star: 3,
      html: `
        <p>路径长度=边数；路径权值=边权之和。最短路径一般指权值最小。</p>
        <ul>
          <li><b>Dijkstra</b>：单源，边权<b>非负</b>，贪心。O(n²) 或 O(m log n)。</li>
          <li><b>Bellman-Ford</b>：单源，可有<b>负权</b>，能检测负圈。O(nm)。</li>
          <li><b>Floyd-Warshall</b>：全源，可有负权但<b>不能有负圈</b>，DP。O(n³)。</li>
        </ul>
        <p>重要结论：无向图有负边 ⇒ 最短路无意义（来回走负边可无限小）；有向图有负圈 ⇒ 最短路无意义。所以最短路只在"有向图无负圈"时有意义，只需考虑简单路径。</p>`,
      table: {
        head: ['算法', '类型', '负权', '负圈', '时间'],
        rows: [
          ['Dijkstra', '单源', '不允许', '—', 'O(n²) / O(m log n)'],
          ['Bellman-Ford', '单源', '允许', '可检测', 'O(nm)'],
          ['Floyd', '全源', '允许', '对角负值可判', 'O(n³)'],
          ['BFS', '单源无权', '—', '—', 'O(n+m)']
        ]
      }
    },
    {
      title: '6.2 Dijkstra 算法',
      star: 3,
      html: `
        <p>维护三个数组：<b>status</b>（unseen / fringe / in-tree）、<b>dist</b>（当前最短距离）、<b>dad</b>（父节点）。</p>
        <p>每轮从 fringe 中取 dist 最小的点加入树，松弛它的邻边。</p>
        <ul>
          <li>不用堆：每轮 O(n) 找最小 + O(n) 松弛，共 n 轮 ⇒ <b>O(n²)</b>。</li>
          <li>小根堆：取最小 O(log n)，每条边最多一次插入/删除 ⇒ <b>O(m log n)</b>。</li>
          <li>路径还原：从终点沿 dad 数组往回走。</li>
        </ul>
        <p><b>正确性前提：边权非负</b>。反例：s→t 权 10，s→v 权 5，v→t 权 −8。Dijkstra 先选 t（10），不会再用 v 更新，但真正最短路是 5−8=−3。</p>`,
      code: `Dijkstra(G, s)
1  for each v do status[v] ← UNSEEN
2  status[s] ← IN-TREE, dist[s] ← 0
3  for each edge (s,w) do
4      status[w] ← FRINGE, dad[w] ← s
5      dist[w] ← wt(s,w)
6  while 存在 FRINGE 点 do
7      v ← FRINGE 中 dist 最小的点
8      status[v] ← IN-TREE
9      for each edge (v,w) do
10         if w 是 UNSEEN then
11             status[w] ← FRINGE, dad[w] ← v
12             dist[w] ← dist[v] + wt(v,w)
13         else if w 是 FRINGE and dist[v]+wt(v,w) < dist[w] then
14             dad[w] ← v
15             dist[w] ← dist[v] + wt(v,w)
16 return dist, dad`,
      tip: '第13行的"更短才更新"是松弛操作的核心。PPT 里缺了这一条件，照抄会出错。'
    },
    {
      title: '6.3 Bellman-Ford 算法',
      star: 3,
      html: `
        <p>核心：把所有边松弛 <b>n−1 轮</b>。因为最短路最多 n−1 条边，每轮至少确定一条边的"正确前缀"。</p>
        <p>为什么能处理负权：Dijkstra 一旦把点加入树就不再更新；Bellman-Ford 允许反复更新，没有 status 数组。</p>
        <p><b>负圈检测</b>：第 n 轮如果还能松弛，说明存在负圈。总时间 <b>O(nm)</b>。</p>`,
      code: `BellmanFord(G, s)
1  for each v do dist[v] ← ∞, dad[v] ← NIL
2  dist[s] ← 0
3  for i ← 1 to n-1 do
4      for each edge (v,w) do
5          if dist[v] + wt(v,w) < dist[w] then
6              dad[w] ← v
7              dist[w] ← dist[v] + wt(v,w)
8  for each edge (v,w) do
9      if dist[v] + wt(v,w) < dist[w] then
10         return "存在负圈"
11 return dist, dad`,
      tip: '为什么 n−1 轮：简单路径最多 n−1 条边。第 n 轮还有更新 ⇔ 负圈。'
    },
    {
      title: '6.4 Floyd-Warshall 算法',
      star: 3,
      html: `
        <p>全源最短路。d[i][j] 表示只允许经过 {1..k} 中的点作为中间点时 i→j 的最短距离。</p>
        <p>转移：<b>d[i][j] = min(d[i][j], d[i][k] + d[k][j])</b>，k 从 1 到 n 在外层。</p>
        <p>时间 O(n³)，空间 O(n²)。</p>
        <ul>
          <li><b>k 必须在最外层</b>，这是选择题高频陷阱。</li>
          <li>负圈判断：结束后存在 d[i][i] &lt; 0。</li>
          <li>路径还原：用 P[i][j] 记录 j 的前驱，或直接递推。</li>
        </ul>`,
      code: `Floyd(M, n)                    // M是邻接矩阵
1  for k ← 1 to n do
2      for i ← 1 to n do
3          for j ← 1 to n do
4              if M[i][k] + M[k][j] < M[i][j] then
5                  M[i][j] ← M[i][k] + M[k][j]
6  return M`,
      tip: '初始值：M[i][i]=0，有边填权值，无边填 ∞。三重循环的顺序 k,i,j 不能换。'
    },
    {
      title: '6.5 最小生成树 MST（补充）',
      star: 2,
      html: `
        <p>连通无向带权图，选 n−1 条边连通所有点且总权最小。</p>
        <ul>
          <li><b>Prim</b>：从一个点出发，每次选连接"树内—树外"的最小边，扩展一个点。O(n²)，堆优化 O(m log n)。适合稠密图。</li>
          <li><b>Kruskal</b>：所有边按权升序，用并查集判断是否成圈，不成圈就加入。O(m log m)。适合稀疏图。</li>
        </ul>
        <p>两者都是贪心，正确性由"切割性质"保证：跨任意切割的最小边一定属于某棵 MST。</p>`,
      code: `Kruskal(G)
1  A ← ∅
2  对 E 按权值升序排序
3  for each edge (u,v) ∈ E（升序） do
4      if Find(u) ≠ Find(v) then
5          A ← A ∪ {(u,v)}
6          Union(u, v)
7  return A`,
      tip: 'Kruskal 的判圈就是并查集 Find 是否相同；Prim 的判圈靠 in-tree 标记。'
    },
    {
      title: '6.6 算法选择速查',
      star: 3,
      html: `
        <ul>
          <li>无权图最短路 → BFS。</li>
          <li>单源、非负权 → Dijkstra。</li>
          <li>单源、有负权 → Bellman-Ford（顺便判负圈）。</li>
          <li>全源、n 不大、有负权 → Floyd。</li>
          <li>稀疏图单源非负权 → Dijkstra + 堆。</li>
          <li>最小生成树稠密 → Prim；稀疏 → Kruskal。</li>
        </ul>`,
      tip: '题干出现"负权"两个字，Dijkstra 立刻排除。'
    }
  ]
}

]);
