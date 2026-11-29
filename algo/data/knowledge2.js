/* 知识点 · 第3-4章 */
window.KNOWLEDGE = (window.KNOWLEDGE || []).concat([

{
  id: 'ch3', num: '03', title: '第3章 动态规划',
  subtitle: '最优子结构 + 重叠子问题 + 状态转移',
  exam: '必考：LCS 递归式与填表、0-1 背包状态转移、矩阵连乘、最大子段和。',
  sections: [
    {
      title: '3.1 基本思想与两大要素',
      star: 3,
      html: `
        <p>把问题分解成若干子问题，先求子问题，再由子问题的解得到原问题的解。与分治不同：<b>子问题不独立、有重叠</b>。</p>
        <p>两大要素（判断能否用 DP 的标准）：</p>
        <ul>
          <li><b>最优子结构</b>：问题的最优解包含其子问题的最优解。</li>
          <li><b>重叠子问题</b>：递归求解时同一子问题被反复计算；不同子问题数量是输入规模的多项式。</li>
        </ul>
        <p>设计四步：① 刻画最优解结构 ② 递归定义最优值（状态转移方程）③ 自底向上计算最优值 ④ 根据记录的信息构造最优解。</p>
        <p>两种实现：<b>备忘录法</b>（自顶向下 + 缓存）与<b>表格法</b>（自底向上 + 数组）。</p>`,
      tip: '口诀：最优子结构决定"能不能用"，重叠子问题决定"值不值得用"。'
    },
    {
      title: '3.2 入门：爬楼梯 / 位串 / Fibonacci',
      star: 2,
      html: `
        <ul>
          <li><b>爬楼梯</b>：每次 1 或 2 级，dp[i]=dp[i-1]+dp[i-2]，dp[0]=1, dp[1]=1。改成 1/2/3 级则 dp[i]=dp[i-1]+dp[i-2]+dp[i-3]。</li>
          <li><b>不含连续两个 0 的 n 位串</b>：设 A[n] 以 1 结尾、B[n] 以 0 结尾，则 A[n]=A[n-1]+B[n-1]，B[n]=A[n-1]，总数也是 Fibonacci 型。</li>
          <li><b>Fibonacci</b>：递归 O(2ⁿ) → DP/迭代 O(n)。</li>
        </ul>`,
      tip: '这类题的得分点：状态定义 + 边界 + 转移方程，三样缺一不可。'
    },
    {
      title: '3.3 最大子段和（四种解法对比）',
      star: 3,
      html: `
        <p>求连续子数组的最大和；全为负数时定义为 0。</p>
        <ul>
          <li><b>枚举</b>：三重循环 O(n³)；优化成两重 O(n²)。</li>
          <li><b>分治</b>：左半、右半、跨中点三种情况，T(n)=2T(n/2)+O(n) ⇒ <b>O(n log n)</b>。</li>
          <li><b>Kadane（DP）</b>：<b>O(n)</b>。cur = max(a[i], cur + a[i])，ans = max(ans, cur)。</li>
        </ul>
        <p>DP 状态：f[i] = 以 a[i] 结尾的最大子段和；f[i] = max(f[i-1]+a[i], a[i])。</p>`,
      code: `MaxSubArray(A, n)
1  cur ← A[1], ans ← A[1]
2  for i ← 2 to n do
3      if cur < 0 then cur ← A[i]
4      else cur ← cur + A[i]
5      if cur > ans then ans ← cur
6  return ans                     // 全负时按定义返回0可改为 max(ans,0)`,
      tip: 'Kadane 的"当前和 < 0 就丢弃"是核心；如果题目要求返回 0（全负），最后取 max(ans,0)。'
    },
    {
      title: '3.4 最长递增子序列 LIS',
      star: 3,
      html: `
        <p>子序列不要求连续，但顺序不变。</p>
        <ul>
          <li>枚举所有子序列：O(n·2ⁿ)。</li>
          <li>DP：dp[i] = 以 a[i] 结尾的 LIS 长度；dp[i] = 1 + max{dp[j] | j&lt;i 且 a[j]&lt;a[i]}。答案 = max dp[i]。<b>O(n²)</b>。</li>
          <li>进阶：贪心 + 二分（维护 tails 数组）O(n log n)。</li>
        </ul>`,
      code: `LIS(A, n)
1  for i ← 1 to n do dp[i] ← 1
2  for i ← 1 to n do
3      for j ← 1 to i-1 do
4          if A[j] < A[i] and dp[j] + 1 > dp[i] then
5              dp[i] ← dp[j] + 1
6  return max(dp[1..n])`,
      tip: '易错：内层是"所有 j<i"，不是相邻；比较是 A[j] < A[i] 严格递增。'
    },
    {
      title: '3.5 最长公共子序列 LCS（重点）',
      star: 3,
      html: `
        <p>子序列：删除若干项后剩下的序列（不要求连续）；长度 n 的序列有 2ⁿ 个子序列。</p>
        <p>最优子结构：</p>
        <ul>
          <li>若 X[i] = Y[j]，则 LCS(X[1..i], Y[1..j]) = LCS(X[1..i-1], Y[1..j-1]) 后接 X[i]。</li>
          <li>若不等，则为 LCS(i-1,j) 与 LCS(i,j-1) 中较长者。</li>
        </ul>
        <p>递归式（必背）：</p>
        <p><code>c[i][j] = 0</code> 若 i=0 或 j=0；<br>
           <code>c[i][j] = c[i-1][j-1] + 1</code> 若 x<sub>i</sub>=y<sub>j</sub>；<br>
           <code>c[i][j] = max(c[i-1][j], c[i][j-1])</code> 否则。</p>
        <p>时间 O(nm)，空间 O(nm)。回溯输出时从 c[n][m] 或箭头矩阵 B 往回走，结果逆序。</p>`,
      code: `LCS_Length(X, Y, n, m)
1  for i ← 0 to n do c[i][0] ← 0
2  for j ← 0 to m do c[0][j] ← 0
3  for i ← 1 to n do
4      for j ← 1 to m do
5          if X[i] = Y[j] then
6              c[i][j] ← c[i-1][j-1] + 1
7          else if c[i-1][j] ≥ c[i][j-1] then
8              c[i][j] ← c[i-1][j]
9          else
10             c[i][j] ← c[i][j-1]
11 return c[n][m]`,
      tip: '填表方向：从左到右、从上到下，每个格子只依赖左、上、左上。PPT 回溯循环写成 j<0 是笔误，应为 j>0。'
    },
    {
      title: '3.6 最长公共子串',
      star: 2,
      html: `
        <p>子串<b>必须连续</b>。dp[i][j] = 以 X[i]、Y[j] 结尾的最长公共子串长度。</p>
        <p>若 X[i]=Y[j]：dp[i][j]=dp[i-1][j-1]+1；否则 <b>dp[i][j]=0</b>（不能继承）。答案取全表最大值。</p>
        <p>时间 O(nm)。与 LCS 的唯一区别就是"不等时清零"，是选择题常考点。</p>`,
      tip: '一句话：LCS 不等时取 max(左,上)，最长公共子串不等时取 0。'
    },
    {
      title: '3.7 0-1 背包（核心）',
      star: 3,
      html: `
        <p>n 件物品，重量 w[i]，价值 v[i]，容量 C。每件要么全拿要么不拿。</p>
        <p><b>状态</b>：dp[i][j] = 前 i 件物品、容量 j 时的最大价值。</p>
        <p><b>转移</b>：</p>
        <ul>
          <li>j &lt; w[i]：dp[i][j] = dp[i-1][j]（放不下）</li>
          <li>j ≥ w[i]：dp[i][j] = max(dp[i-1][j], dp[i-1][j-w[i]] + v[i])（不拿 vs 拿）</li>
        </ul>
        <p>初始化：dp[0][j]=0，dp[i][0]=0。答案 dp[n][C]。时间 O(nC)，空间 O(nC)，可滚动为一维 O(C)。</p>
        <p><b>一维写法必须倒序</b>：for j ← C down to w[i] do dp[j] = max(dp[j], dp[j-w[i]]+v[i])。正序会变成"完全背包"（同一物品可用多次）。</p>`,
      code: `Knapsack01(w, v, n, C)
1  for j ← 0 to C do dp[0][j] ← 0
2  for i ← 1 to n do
3      dp[i][0] ← 0
4      for j ← 1 to C do
5          if j < w[i] then
6              dp[i][j] ← dp[i-1][j]
7          else
8              dp[i][j] ← max(dp[i-1][j], dp[i-1][j-w[i]] + v[i])
9  return dp[n][C]`,
      tip: '回溯求选了哪些物品：从 dp[n][C] 开始，若 dp[i][j] ≠ dp[i-1][j] 说明第 i 件被选，j ← j-w[i]，i ← i-1。'
    },
    {
      title: '3.8 矩阵连乘',
      star: 3,
      html: `
        <p>A<sub>i</sub> 是 r<sub>i-1</sub>×r<sub>i</sub> 矩阵。不同加括号顺序乘法次数差别巨大。</p>
        <p><b>状态</b>：dp[i][j] = 计算 A<sub>i</sub>…A<sub>j</sub> 的最少乘法次数。</p>
        <p><b>转移</b>：dp[i][j] = min<sub>i≤k&lt;j</sub>{ dp[i][k] + dp[k+1][j] + r<sub>i-1</sub>·r<sub>k</sub>·r<sub>j</sub> }，dp[i][i]=0。</p>
        <p><b>填表顺序</b>：按链长 L 从 2 到 n，再枚举起点 i，j=i+L-1。时间 O(n³)，空间 O(n²)。</p>
        <p>用 s[i][j] 记录最优分割点 k，递归输出括号。</p>
        <p>例：r=[10,30,5,60,20]，A1 10×30、A2 30×5、A3 5×60、A4 60×20，最优 ((A1A2)(A3A4)) = 8500 次。</p>`,
      code: `MatrixChain(r, n)              // r[0..n]，n个矩阵
1  for i ← 1 to n do dp[i][i] ← 0
2  for L ← 2 to n do
3      for i ← 1 to n-L+1 do
4          j ← i + L - 1
5          dp[i][j] ← ∞
6          for k ← i to j-1 do
7              q ← dp[i][k] + dp[k+1][j] + r[i-1]*r[k]*r[j]
8              if q < dp[i][j] then
9                  dp[i][j] ← q, s[i][j] ← k
10 return dp[1][n]`,
      tip: '下标陷阱：A_i 的维度是 r[i-1]×r[i]，所以合并代价是 r[i-1]*r[k]*r[j]。'
    },
    {
      title: '3.9 装配线调度',
      star: 2,
      html: `
        <p>两条装配线各 n 站。f<sub>i</sub>[j] = 底盘到达第 i 条线第 j 站的最快时间。</p>
        <p>转移：要么同线过来，要么从另一条线跨过来：<br>
        f<sub>1</sub>[j] = min(f<sub>1</sub>[j-1], f<sub>2</sub>[j-1]+t<sub>2,j-1</sub>) + a<sub>1,j</sub>。</p>
        <p>朴素递归 <b>O(2ⁿ)</b>（重复计算）；自底向上填表 <b>O(n)</b>，空间 O(n)。答案 = min(f<sub>1</sub>[n]+x<sub>1</sub>, f<sub>2</sub>[n]+x<sub>2</sub>)。</p>`,
      tip: '这题最能说明"DP 与分治的区别"：递归式一样，但填表后从指数降到线性。'
    },
    {
      title: '3.10 最优二叉搜索树',
      star: 2,
      html: `
        <p>给定 n 个有序关键字及访问概率，构造 BST 使期望查找代价最小。</p>
        <p>e[i][j]：k<sub>i</sub>…k<sub>j</sub> 的最优代价；w[i][j]：这些关键字概率之和。</p>
        <p>e[i][j] = min<sub>i≤r≤j</sub>{ e[i][r-1] + e[r+1][j] + w[i][j] }，空区间 e[i][i-1]=0。</p>
        <p>时间 O(n³)，空间 O(n²)。</p>`,
      tip: '加的是整段概率和 w[i][j]，因为选了根以后下面所有节点的深度都 +1。'
    },
    {
      title: '3.11 DP 易错点清单',
      star: 3,
      html: `
        <ul>
          <li>状态定义没写清楚（"dp[i] 表示什么"必须先写）。</li>
          <li>边界漏写或写错（i=0、j=0 那一行/列）。</li>
          <li>填表顺序错：依赖的格子必须先算出来（LCS 按行、矩阵连乘按链长）。</li>
          <li>求最优解的值 vs 求方案：后者要额外数组记录选择。</li>
          <li>0-1 背包一维优化要倒序，完全背包才正序。</li>
          <li>答案是 dp[n][C] 还是 max(dp[...]) 要看状态定义。</li>
        </ul>`,
      tip: '默写 DP 题的标准模板：状态定义 → 边界 → 转移 → 填表顺序 → 答案 → 复杂度，六句话。'
    }
  ]
},

{
  id: 'ch4', num: '04', title: '第4章 贪心算法',
  subtitle: '局部最优 + 正确性证明 + 经典模型',
  exam: '必考：活动选择、调度、装载、装箱界、贪心 vs DP 区分。',
  sections: [
    {
      title: '4.1 贪心的定义与两要素',
      star: 3,
      html: `
        <p>每一步都做<b>当前状态下的局部最优选择</b>，希望得到全局最优。特点：<b>自顶向下、迭代、不回溯</b>。</p>
        <p>两个基本要素：</p>
        <ul>
          <li><b>贪心选择性质</b>：整体最优解可以通过一系列局部最优选择达到。（与 DP 的主要区别）</li>
          <li><b>最优子结构</b>：问题最优解包含子问题最优解。</li>
        </ul>
        <p>注意：满足最优子结构<b>不一定</b>能贪心；贪心也不保证最优，必须证明。</p>`,
      tip: '反例必背：硬币 {1,3,4} 凑 6。贪心 4+1+1=3 枚，最优 3+3=2 枚。'
    },
    {
      title: '4.2 贪心正确性证明的两种方法',
      star: 3,
      html: `
        <p><b>方法一：交换论证（相邻交换）</b>——假设最优解与贪心解不同，把最优解一步步交换成贪心解，证明不劣。</p>
        <p>例（单机调度 SPT）：若最优解中有相邻 A、B 且 p<sub>A</sub> &gt; p<sub>B</sub>，交换后：<br>
        AB 贡献 (S+p<sub>A</sub>)+(S+p<sub>A</sub>+p<sub>B</sub>)；BA 贡献 (S+p<sub>B</sub>)+(S+p<sub>B</sub>+p<sub>A</sub>)；差 = p<sub>A</sub>−p<sub>B</sub> &gt; 0，交换后总完成时间减少，矛盾。</p>
        <p><b>方法二：数学归纳法</b>——证明第一步贪心选择包含在某个最优解中，再对剩余子问题归纳。</p>`,
      tip: '考试写证明就套这两段话，先写"假设存在最优解不含贪心选择"，再交换/归纳导出矛盾。'
    },
    {
      title: '4.3 活动选择问题',
      star: 3,
      html: `
        <p>n 个活动有开始 s[i]、结束 f[i]，选最多两两不冲突的活动。</p>
        <p><b>正确贪心：按结束时间升序</b>，每次选结束最早且与已选不冲突的。</p>
        <p>错误策略：按开始时间最早、按持续时间最短（可构造反例）。</p>
        <p>复杂度：排序 O(nlog n) + 扫描 O(n) = <b>O(nlog n)</b>。</p>
        <p><b>加权活动选择</b>：每个活动有权值，贪心失效（可能为了一个大权值放弃多个小权值），必须 DP：<br>
        OPT(j) = max(OPT(j-1), v<sub>j</sub> + OPT(p(j)))，p(j) 是 j 之前最后一个不冲突的活动。O(nlog n)。</p>`,
      code: `GreedyActivity(s, f, n)        // f已按升序排列
1  A ← {1}
2  last ← 1
3  for i ← 2 to n do
4      if s[i] ≥ f[last] then
5          A ← A ∪ {i}
6          last ← i
7  return A`,
      tip: '判断条件是 s[i] ≥ f[last]（开始不早于上一个的结束）。先排序再贪心，别漏排序。'
    },
    {
      title: '4.4 作业调度（单机 / 多机）',
      star: 3,
      html: `
        <p><b>单机、最小平均完成时间</b>：按加工时间<b>升序（SPT，短作业优先）</b>，最优。可由相邻交换证明。</p>
        <p>总完成时间 = Σ(n−i+1)·t<sub>(i)</sub>，即排在前面的作业被重复计算更多次，所以短的往前放。</p>
        <p><b>多机（P 台）、最小最大完工时间</b>：NP 难，没有最优贪心。常用近似：<b>LPT（最长任务优先）</b>——按时间降序，每次分给当前负载最小的机器。近似比 4/3−1/(3P)。</p>`,
      tip: '单机考计算：给几个作业算平均完成时间。多机考概念：为什么贪心只能近似（NP 难）。'
    },
    {
      title: '4.5 最优装载',
      star: 2,
      html: `
        <p>轮船载重 c，集装箱重量 w[i]，体积不限，求装<b>数量最多</b>。</p>
        <p>贪心：按重量<b>升序</b>，能装就装，装不下就停（后面的更重，也装不下）。</p>
        <p>复杂度：排序 O(nlog n) + 扫描 O(n)。</p>`,
      tip: '目标是"个数最多"不是"总重量最大"，所以选最轻的。若目标改成总价值最大且不可分割，就是分数背包。'
    },
    {
      title: '4.6 加油站问题',
      star: 2,
      html: `
        <p>环形路上 n 个加油站，gas[i] 升，从 i 到 i+1 耗 cost[i]。若存在唯一解，求起点。</p>
        <p>贪心：维护总剩余 total 与当前段剩余 cur。cur &lt; 0 说明从 start 到 i 都不可能是起点，令 start = i+1，cur 清零。最后 total ≥ 0 才有解。</p>
        <p>时间 <b>O(n)</b>，空间 O(1)。</p>`,
      code: `CanCompleteCircuit(gas, cost)
1  total ← 0, cur ← 0, start ← 0
2  for i ← 0 to n-1 do
3      d ← gas[i] - cost[i]
4      total ← total + d
5      cur ← cur + d
6      if cur < 0 then
7          start ← i + 1
8          cur ← 0
9  if total ≥ 0 then return start
10 else return -1`,
      tip: '两个变量作用不同：total 判断"整体有没有解"，cur 判断"当前起点行不行"。'
    },
    {
      title: '4.7 装箱问题与近似比',
      star: 2,
      html: `
        <p>物品大小 ∈(0,1]，箱子容量 1，用最少箱子装完。NP 难。</p>
        <p><b>联机</b>（物品逐个到来，不能预知）：</p>
        <ul>
          <li>NextFit：只看当前箱，装不下就开新箱，≤ 2M。</li>
          <li>FirstFit：放进第一个装得下的箱，≤ 1.7M。</li>
          <li>BestFit：放进装得下且最满的箱，≈1.7M。</li>
          <li>定理：任何联机算法至少需要 4/3 倍最优箱数（不存在更好的保证）。</li>
        </ul>
        <p><b>脱机</b>（先看全部物品）：先降序排序再 FirstFit/BestFit，即 FFD/BFD，≤ 11/9·M + 4。</p>`,
      tip: '记数字：联机下界 4/3；NextFit 上界 2；FirstFit 1.7；FFD 11/9≈1.22。'
    },
    {
      title: '4.8 树的最大独立集（贪心 + DP）',
      star: 2,
      html: `
        <p>独立集：任两点不相邻的顶点子集。</p>
        <p><b>树上的贪心</b>：取叶子 v，把它加入解，删去 v 和它的父节点，重复。（定理：存在包含叶子的最大独立集。）</p>
        <p><b>树上 DP（更通用，可带权）</b>：</p>
        <ul>
          <li>OPTin[v]：选 v 时子树最大独立集；OPTout[v]：不选 v 时。</li>
          <li>OPTin[v] = w[v] + Σ OPTout[u]；OPTout[v] = Σ max(OPTin[u], OPTout[u])。</li>
          <li>答案 max(OPTin[root], OPTout[root])，自底向上，O(n)。</li>
        </ul>`,
      tip: '树形 DP 的固定套路：两次 DFS 或后序遍历，先算孩子再算自己。'
    },
    {
      title: '4.9 贪心 vs 动态规划（必考辨析）',
      star: 3,
      html: `
        <p><b>能用贪心</b>：活动选择（无权）、单机 SPT、装载、Huffman、最小生成树、分数背包。</p>
        <p><b>贪心失效、必须 DP</b>：</p>
        <ul>
          <li>0-1 背包（贪心按性价比会剩空间浪费）</li>
          <li>加权活动选择</li>
          <li>最长公共子序列、最长递增子序列</li>
          <li>矩阵连乘</li>
          <li>多机调度（NP 难，只能近似）</li>
        </ul>
        <p>区别：贪心每步做一次不可撤销的选择；DP 每步比较所有选择并保存子问题解。</p>`,
      table: {
        head: ['维度', '贪心', '动态规划'],
        rows: [
          ['决策方式', '每步选局部最优，不回溯', '比较所有选择，保留子问题解'],
          ['子问题', '只解一个子问题', '解多个重叠子问题'],
          ['方向', '自顶向下（迭代）', '自底向上（或备忘录）'],
          ['正确性', '需证明贪心选择性质', '需最优子结构 + 重叠子问题'],
          ['典型', '活动选择、MST', '背包、LCS、矩阵连乘']
        ]
      }
    }
  ]
}

]);
