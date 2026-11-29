/* 知识点 · 堆排序 / 下限分析 / 补充章节 / 附录 */
window.KNOWLEDGE = (window.KNOWLEDGE || []).concat([

{
  id: 'ch7', num: '07', title: '第7章 堆与排序下限',
  subtitle: '堆排序 + 比较排序下界 + 线性时间排序',
  exam: '必考：建堆 O(n) 的推导、堆排序过程、Ω(nlogn) 证明、计数/基数排序。',
  sections: [
    {
      title: '7.1 完全二叉树与堆的数组表示',
      star: 3,
      html: `
        <p><b>完全二叉树</b>：除最后一层外每层都满，最后一层结点靠左连续。</p>
        <p><b>大根堆</b>：每个结点的值 ≥ 其孩子结点的值（小根堆相反）。</p>
        <p>用数组 H[0..n−1] 存储，下标关系（<b>从 0 开始</b>）：</p>
        <ul>
          <li>结点 H[h] 的左孩子：H[2h+1]，右孩子：H[2h+2]</li>
          <li>结点 H[h] 的父结点：H[⌊(h−1)/2⌋]</li>
          <li>最后一个非叶结点（最后一个父结点）：⌊(n−2)/2⌋ = ⌊n/2⌋−1</li>
          <li>堆的高度 h ≤ ⌊log₂n⌋（n 个结点，高度为从根到叶的边数）</li>
        </ul>
        <p>若下标从 1 开始：孩子 2h、2h+1，父 ⌊h/2⌋，最后一个父结点 ⌊n/2⌋。</p>`,
      tip: '考试两种下标都可能出现，先看题目从 0 还是从 1 开始，再套公式。'
    },
    {
      title: '7.2 向下调整 FixHeapD',
      star: 3,
      html: `
        <p>前提：H[i] 的左右子树都已是堆，只有 H[i] 可能违反堆性质。</p>
        <p>做法：每次和<b>较大的孩子</b>比较，若小于它就交换，继续向下，直到满足或到叶子。</p>
        <p>复杂度 O(log n)（沿一条根—叶路径走）。</p>`,
      code: `FixHeapD(H, t, i)          // 堆为 H[0..t]
1  h ← i
2  while 2h+1 ≤ t do
3      g ← 2h+1                          // 左孩子
4      if 2h+2 ≤ t and H[2h+2] > H[g] then
5          g ← 2h+2                      // g为较大孩子
6      if H[h] < H[g] then
7          swap(H[h], H[g])
8          h ← g
9      else break
10 return`,
      tip: '为什么和"较大孩子"换：换到较小孩子下面，仍会小于较大孩子，还得再换一次。'
    },
    {
      title: '7.3 建堆 MakeHeap：为什么是 O(n)',
      star: 3,
      html: `
        <p>从<b>最后一个父结点</b>开始，逐个向前对每个结点做向下调整。</p>
        <p>为什么不是 O(n log n)：高度为 k 的结点约有 n/2<sup>k+1</sup> 个，调整代价 ≤ k，总和<br>
        Σ (n/2<sup>k+1</sup>)·k = O(n)（级数收敛）。<b>大部分结点在底层，调整路径很短。</b></p>
        <p>对比：如果从根开始一个个插入（向上调整）建堆，才是 O(n log n)。</p>`,
      code: `MakeHeap(H, n)             // H[0..n-1]
1  for i ← ⌊(n-2)/2⌋ down to 0 do
2      FixHeapD(H, n-1, i)`,
      tip: 'PPT 里 for 的起点写空了，正确起点是 ⌊(n−2)/2⌋（从 0 开始的下标）。'
    },
    {
      title: '7.4 堆排序 SortHeap',
      star: 3,
      html: `
        <p>思路：堆顶是最大值 → 与末尾交换 → 堆大小减 1 → 对新堆顶向下调整。重复 n−1 次，数组就升序了。</p>
        <p>每次 FixHeapD 是 O(log n)，共 n−1 次 ⇒ <b>O(n log n)</b>。</p>
        <p>总复杂度：建堆 O(n) + 排序 O(n log n) = <b>O(n log n)</b>；空间 O(1)；<b>不稳定</b>。</p>`,
      code: `SortHeap(H, n)
1  t ← n - 1
2  while t > 0 do
3      swap(H[0], H[t])
4      t ← t - 1
5      FixHeapD(H, t, 0)

HeapSort(H, n)
1  MakeHeap(H, n)
2  SortHeap(H, n)`,
      tip: '注意 SortHeap 里先交换、再 t←t−1、再调整，顺序不能颠倒。'
    },
    {
      title: '7.5 基于比较的排序下界 Ω(n log n)',
      star: 3,
      html: `
        <p><b>决策树模型</b>：每次比较是一个内部结点，叶子是 n 个元素的一种排列。</p>
        <ul>
          <li>n 个不同元素共有 <b>n!</b> 种排列，每种必须到达不同的叶子（否则两种输入会得到同一输出，必有一种错）。</li>
          <li>高度为 h 的二叉树最多 2<sup>h</sup> 个叶子 ⇒ n! ≤ 2<sup>h</sup> ⇒ h ≥ log₂(n!)。</li>
          <li>log₂(n!) ≥ log₂((n/2)<sup>n/2</sup>) = (n/2)log₂(n/2) = Ω(n log n)。</li>
        </ul>
        <p>结论：任何基于比较的排序，最坏情况至少 Ω(n log n)。归并排序、堆排序达到这个下界，是<b>最优</b>的比较排序。</p>
        <p>同理，基于比较的查找下界是 <b>Ω(log n)</b>，二分查找达到下界。</p>`,
      tip: '证明题四步：建模决策树 → 数叶子 n! → 高度 ≥ log(n!) → 化简为 Ω(nlogn)。'
    },
    {
      title: '7.6 计数排序 CountingSort',
      star: 3,
      html: `
        <p>前提：元素是 [0,k−1] 的整数，k 不太大。非比较排序，时间 <b>O(n+k)</b>，空间 O(n+k)。</p>
        <p>三步：① 统计每个值出现次数 ② 前缀和得到"≤该值的个数" ③ 从后往前放，保证<b>稳定</b>。</p>
        <p>稳定性关键：第三步必须<b>倒序</b>遍历原数组。正序会破坏相同元素的相对次序。</p>`,
      code: `CountingSort(A, n, k)
1  for i ← 0 to k-1 do C[i] ← 0
2  for i ← 0 to n-1 do C[A[i]] ← C[A[i]] + 1
3  for i ← 1 to k-1 do C[i] ← C[i] + C[i-1]
4  for i ← n-1 down to 0 do
5      B[C[A[i]]-1] ← A[i]
6      C[A[i]] ← C[A[i]] - 1
7  return B`,
      tip: 'C 数组做完前缀和后存的是"≤该值的位置上界"，所以放的位置是 C[A[i]]−1，放完再减 1。'
    },
    {
      title: '7.7 基数排序 RadixSort',
      star: 2,
      html: `
        <p>从<b>最低位</b>到最高位，每一位用<b>稳定</b>排序（通常计数排序）。</p>
        <p>复杂度 <b>O(d·n)</b>，d 为位数；d 为常数时线性。</p>
        <p>为什么必须稳定：低位排好的相对次序要被高位保留，否则前功尽弃。</p>
        <p>取第 k 位：先整除 10<sup>k−1</sup>，再对 10 取余。</p>`,
      code: `RadixSort(A, n, d)
1  for i ← 1 to d do                 // 第i位，从低位开始
2      用稳定排序按 A 中元素的第 i 位数字排序
3  return A`,
      tip: '基数排序不要求元素是整数，字符串也可以（按字符位排序）。'
    },
    {
      title: '7.8 排序算法总表（必背）',
      star: 3,
      table: {
        head: ['算法', '最好', '平均', '最坏', '空间', '稳定', '方法'],
        rows: [
          ['直接插入', 'O(n)', 'O(n²)', 'O(n²)', 'O(1)', '稳定', '插入'],
          ['冒泡', 'O(n)', 'O(n²)', 'O(n²)', 'O(1)', '稳定', '交换'],
          ['简单选择', 'O(n²)', 'O(n²)', 'O(n²)', 'O(1)', '不稳定', '选择'],
          ['归并', 'O(nlogn)', 'O(nlogn)', 'O(nlogn)', 'O(n)', '稳定', '分治'],
          ['快速', 'O(nlogn)', 'O(nlogn)', 'O(n²)', 'O(logn)~O(n)', '不稳定', '分治'],
          ['堆', 'O(nlogn)', 'O(nlogn)', 'O(nlogn)', 'O(1)', '不稳定', '选择/交换'],
          ['计数', 'O(n+k)', 'O(n+k)', 'O(n+k)', 'O(n+k)', '稳定', '非比较'],
          ['基数', 'O(dn)', 'O(dn)', 'O(dn)', 'O(n+k)', '稳定', '非比较']
        ]
      },
      tip: '记忆：不稳定的只有"快、选、堆、希"（快速、选择、堆、希尔）。其余比较排序稳定。'
    }
  ]
},

{
  id: 'ch8', num: '补', title: '补充：回溯与分支限界',
  subtitle: 'PPT 中缺失，但教学大纲包含（各 6 学时）',
  supplement: true,
  exam: '若考到，基础题一般是：解空间树规模、剪枝、N 皇后、0-1 背包回溯框架。',
  sections: [
    {
      title: '8.1 回溯法的基本思想',
      star: 3,
      html: `
        <p>回溯法 = <b>深度优先搜索解空间树 + 剪枝</b>。从根出发，逐步构造解；若当前部分解不可能成为完整解，就<b>回溯</b>到上一层换分支。</p>
        <p>三个要素：</p>
        <ul>
          <li><b>解空间</b>：所有可能解的集合，组织成一棵树。</li>
          <li><b>约束函数</b>：判断部分解是否满足约束（剪掉不可行分支）。</li>
          <li><b>限界函数</b>：判断部分解是否可能优于当前最优解（剪掉不优分支）。</li>
        </ul>
        <p>两类典型解空间树：</p>
        <ul>
          <li><b>子集树</b>：每个物品选/不选，叶子 2<sup>n</sup> 个，如 0-1 背包、子集和。</li>
          <li><b>排列树</b>：n 个元素的排列，叶子 n! 个，如 TSP、N 皇后（按行放列）。</li>
        </ul>`,
      code: `Backtrack(t)                   // 已确定 x[1..t-1]
1  if t > n then
2      Output(x)                  // 得到一个完整解
3  else
4      for i ← 1 to m do          // 当前结点的m个分支
5          x[t] ← h(i)
6          if Constraint(t) and Bound(t) then
7              Backtrack(t + 1)`,
      tip: '默写框架得分点：递归边界、循环枚举分支、约束/限界判断、递归下一层。四样齐全即满分。'
    },
    {
      title: '8.2 N 皇后',
      star: 3,
      html: `
        <p>在 n×n 棋盘放 n 个皇后，任意两个不同行、不同列、不同斜线。</p>
        <p>用 x[t] 表示第 t 行皇后所在列，则解空间是排列树（n! 叶子）。</p>
        <p>约束：对任意 j &lt; t，<code>x[j] ≠ x[t]</code> 且 <code>|x[j] − x[t]| ≠ |j − t|</code>（同列、同对角线）。</p>
        <p>复杂度上界 O(n!)，实际因剪枝远小于此。</p>`,
      code: `NQueens(t)
1  if t > n then
2      Output(x)
3  else
4      for j ← 1 to n do
5          x[t] ← j
6          if Place(t) then
7              NQueens(t + 1)

Place(t)                       // 检查第t行放第x[t]列是否可行
1  for j ← 1 to t-1 do
2      if x[j] = x[t] or |x[j]-x[t]| = |j-t| then
3          return false
4  return true`,
      tip: '对角线判断用 |列差| = |行差|，这一条最容易漏。'
    },
    {
      title: '8.3 0-1 背包的回溯解法',
      star: 2,
      html: `
        <p>解空间是子集树，x[i]∈{0,1}。</p>
        <p>约束：当前重量 cw + w[i] ≤ C。限界：当前价值 cp + 剩余物品<b>按单位价值</b>装满的<b>上界</b> ≤ bestp 则剪枝。</p>
        <p>上界函数 bound(i)：把剩余物品按 v/w 降序，能整取就整取，最后一个取一部分。</p>`,
      code: `Backtrack(i)                   // 第i层
1  if i > n then
2      bestp ← max(bestp, cp)
3      return
4  if cw + w[i] ≤ C then         // 左分支：选
5      cw ← cw + w[i], cp ← cp + v[i]
6      Backtrack(i + 1)
7      cw ← cw - w[i], cp ← cp - v[i]
8  if Bound(i+1) > bestp then    // 右分支：不选
9      Backtrack(i + 1)`,
      tip: '左分支是"选"，右分支是"不选"；限界函数只用于右分支（左分支已经选到底）。'
    },
    {
      title: '8.4 分支限界法',
      star: 2,
      html: `
        <p>与回溯的区别：</p>
        <ul>
          <li>回溯：<b>深度优先</b>，求所有解或一个解；不满足就回退。</li>
          <li>分支限界：<b>广度优先 / 优先队列</b>，通常只求<b>一个最优解</b>；用限界函数杀死不可能更优的结点。</li>
        </ul>
        <p>两种组织方式：</p>
        <ul>
          <li><b>队列式（FIFO）分支限界</b>：活结点按入队顺序扩展。</li>
          <li><b>优先队列式分支限界</b>：按限界函数值（如当前上界）取最优的活结点扩展。</li>
        </ul>
        <p>典型问题：0-1 背包、TSP、装载问题、单源最短路径（Dijkstra 本质是优先队列分支限界）。</p>`,
      code: `BranchAndBound()
1  Q ← {root}                    // 活结点表
2  best ← -∞
3  while Q 非空 do
4      从 Q 中取出一个活结点 x（FIFO 或按界优先）
5      if x 是叶子 then
6          best ← max(best, x.value)
7      else
8          for each 子结点 y of x do
9              if Bound(y) > best then
10                 Q ← Q ∪ {y}
11 return best`,
      tip: '概念题常考："回溯与分支限界的区别"——搜索方式（DFS vs BFS/优先队列）、求解目标（所有解 vs 一个最优解）、存储（栈 vs 活结点表）。'
    }
  ]
},

{
  id: 'appendix', num: '附', title: '附录：PPT 笔误纠错 + 应试技巧',
  subtitle: '照抄 PPT 会丢分的地方，这里逐条纠正',
  exam: '这些是课件里的真实笔误，考试请按本页写法。',
  sections: [
    {
      title: 'A.1 课件中的常见笔误',
      star: 3,
      table: {
        head: ['位置', '课件写法', '正确写法', '后果'],
        rows: [
          ['BFS 初始化', 'color[v] ← gray', 'color[s] ← gray', '起点标错，未定义变量'],
          ['BFS 收尾', 'color[w] ← black 在 for 内', 'for 结束后 color[w] ← black', '邻点被提前涂黑'],
          ['DFS 收尾', 'color[w] ← black', 'color[v] ← black', '当前点没涂黑，会重复访问'],
          ['拓扑排序', 'elif color[v] = gray', 'elif color[w] = gray', '判圈对象错'],
          ['二分查找(递归)', 'if l < r', 'if l ≤ r', '漏掉最后一个元素'],
          ['LCS 回溯', 'while (i>0 and j<0)', 'while (i>0 and j>0)', '循环一次都不执行'],
          ['LCS 回溯', 'Print-LCS 里未判断相等', '先 if X[i]=Y[j] 再比 c 表', '输出多余字符'],
          ['Fibonacci 边界', '一页写 return 1，一页写 return N', '先声明 F(0)=0,F(1)=1 再写 return N', '两页定义不一致，答题要统一'],
          ['MakeHeap', 'range( , , -1) 缺起点', 'range(⌊(n-2)/2⌋, -1, -1)', '无法运行'],
          ['Dijkstra 松弛', 'elif 只写 status[w]=fringe', '还要判断新距离更短', '距离可能变大'],
          ['矩阵连乘', '此 dp = M[i][k]+...', 'dp[i][k]+dp[k+1][j]+...', '下标写错'],
          ['SCC 第二遍', 'DFSr(T[1]) 只跑一次', '按 T[1..n] 顺序对白点跑', '漏掉其它分量']
        ]
      },
      tip: '这份表建议考前看一遍。答题时以"逻辑正确"为准，不要因为和课件不一样就改错。'
    },
    {
      title: 'A.2 闭卷默写伪代码的得分策略',
      star: 3,
      html: `
        <ol>
          <li><b>先写函数签名和参数含义</b>：算法名(输入) → 输出。阅卷先看这个。</li>
          <li><b>先写边界/终止条件</b>：递归必有 if 边界；循环必有终止条件。</li>
          <li><b>写主干三步</b>：初始化 → 循环/递归 → 返回。不要一上来抠细节。</li>
          <li><b>关键更新语句不能省</b>：i←i+1、t←t−1、dist 松弛、dp 赋值。</li>
          <li><b>下标从 0 还是 1 要统一</b>：全篇一致即可，但要和题目给的数组范围一致。</li>
          <li><b>最后补复杂度</b>：时间、空间各一句，通常是送分点。</li>
        </ol>`,
      tip: '默写时先在心里过一遍"这个算法靠什么保证正确"，写的时候就不容易漏关键条件。'
    },
    {
      title: 'A.3 高频考点排序（按出题概率）',
      star: 3,
      html: `
        <p><b>第一梯队（几乎必考）</b>：归并/快排/二分伪代码、LCS 递归式与填表、0-1 背包转移方程、Dijkstra/Bellman-Ford、BFS/DFS、堆的建堆与排序、主定理、复杂度计算。</p>
        <p><b>第二梯队（常考）</b>：贪心活动选择、单机调度、Hanoi、Fibonacci 三版本、矩阵连乘、拓扑排序、Floyd、计数排序、比较排序下界。</p>
        <p><b>第三梯队（概念题）</b>：NP 完全性、P/NP、SCC、最近点对、Karatsuba/Strassen、装箱近似比、回溯/分支限界概念。</p>`,
      tip: '时间不够时，按这个顺序复习，第一梯队必须能闭卷默写。'
    }
  ]
}

]);
