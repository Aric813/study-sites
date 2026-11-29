/* 知识点 · 第1-2章 */
window.KNOWLEDGE = (window.KNOWLEDGE || []).concat([

{
  id: 'ch1', num: '01', title: '第1章 算法概述',
  subtitle: '概念 + 复杂度分析 + NP 完全性',
  exam: '本章几乎必出：渐近记号判断、复杂度计算、P/NP 概念。',
  sections: [
    {
      title: '1.1 算法的定义与五大特性',
      star: 3,
      html: `
        <p><b>算法</b>：对特定问题求解步骤的一种描述，是若干条指令的<b>有穷序列</b>。</p>
        <p>五大特性（考试标准答案，顺序可换但不能少）：</p>
        <ul>
          <li><b>输入</b>：有零个或多个输入（可以没有输入，如打印一行字）。</li>
          <li><b>输出</b>：有一个或多个输出（<b>必须有</b>，没有输出的算法没有意义）。</li>
          <li><b>确定性</b>：每条指令含义明确、无二义性。</li>
          <li><b>有限性（有穷性）</b>：必须在执行有限步后终止。</li>
          <li><b>可行性（有效性）</b>：每一步都能用已实现的基本运算执行有限次完成。</li>
        </ul>
        <p>口诀：<b>入、出、确、有、可</b>（输入、输出、确定性、有穷性、可行性）。</p>`,
      tip: '易错：①"输入"不是必须的，"输出"是必须的；②"确定性"和"可行性"别混：确定性=不二义，可行性=做得到。'
    },
    {
      title: '1.2 算法与程序的区别',
      star: 2,
      html: `
        <ul>
          <li><b>算法必须有限</b>；<b>程序可以不满足有限性</b>（操作系统、服务器程序持续运行）。</li>
          <li>算法是解决问题的思路/步骤，程序是算法用某种语言的具体实现。</li>
          <li>程序 = 数据结构 + 算法。</li>
        </ul>`,
      tip: '简答题高频："算法与程序的区别？" 答：算法必须终止，程序可以不终止；算法独立于语言，程序依赖语言。'
    },
    {
      title: '1.3 算法的描述方式与伪代码规范',
      star: 3,
      html: `
        <p>四种描述方式：<b>自然语言、程序流程图、伪代码、程序设计语言</b>。</p>
        <p>本课程伪代码约定（默写时按这个写，阅卷最认）：</p>
        <ul>
          <li>赋值：<code>←</code>（如 <code>x ← 0</code>）</li>
          <li>分支：<code>if 条件 then ... [else ...]</code></li>
          <li>循环：<code>while 条件 do</code>、<code>for i ← 1 to n do</code>、<code>repeat ... until 条件</code></li>
          <li>返回：<code>return 值</code>；调用：直接写过程名</li>
          <li>注释：<code>//</code></li>
          <li>数组：<code>A[1..n]</code>；除法取整要写清楚（<code>⌊(low+high)/2⌋</code>）</li>
        </ul>`,
      code: `算法名(参数)
1  x ← 0
2  while x < n do
3      if A[x] = key then return x
4      else x ← x + 1
5  return -1`,
      tip: '默写得分点：①函数头和参数 ②初始化 ③循环/递归终止条件 ④每步更新 ⑤return。缺终止条件必扣分。'
    },
    {
      title: '1.4 算法的性质（评价指标）',
      star: 2,
      html: `
        <ul>
          <li><b>正确性</b>：部分正确（若终止则结果对）+ 终止 ⇒ 完全正确。</li>
          <li><b>健壮性</b>：非法输入不崩溃、能报错。</li>
          <li><b>可读性</b>、<b>可维护性/可复用性</b>。</li>
          <li><b>最优性</b>：问题最优（得到最优解）/ 算法最优（达到理论下界）。</li>
          <li><b>稳定性</b>（排序）：相等关键字元素相对次序不变。归并稳定；快排、堆排不稳定。</li>
          <li><b>在线/离线</b>：在线算法输入逐个到来、不能预知未来，用竞争比衡量。</li>
          <li><b>随机性</b>：Monte-Carlo 时间确定、结果可能小概率错；Las-Vegas 结果一定对、时间是随机变量。</li>
        </ul>`
    },
    {
      title: '1.5 复杂度分析的基本框架',
      star: 3,
      html: `
        <p>算法复杂性 = 运行所需计算机资源的量，分<b>时间复杂性</b>与<b>空间复杂性</b>。</p>
        <p>记 <b>T(N, I)</b>：N 是问题规模，I 是输入实例。同一规模不同实例耗时不同，所以分三种：</p>
        <ul>
          <li><b>最坏情况</b> T<sub>max</sub>(N) = max<sub>I</sub> T(N,I) —— 最有实际意义，考试默认问最坏。</li>
          <li><b>最好情况</b> T<sub>min</sub>(N) = min<sub>I</sub> T(N,I) —— 参考价值小。</li>
          <li><b>平均情况</b> T<sub>avg</sub>(N) = Σ P(I)·T(N,I) —— 最贴近实际，但要假设输入分布。</li>
        </ul>
        <p>影响时间复杂性的因素：<b>问题规模 N、输入实例 I、算法本身 A</b>。</p>
        <p>空间复杂度 = 辅助空间（不算输入本身）。例：顺序查找 O(1)，归并排序 O(n)，快排 O(log n)~O(n)。</p>`,
      table: {
        head: ['算法', '最好', '最坏', '平均', '空间'],
        rows: [
          ['顺序查找', '1', 'n', '(n+1)/2', 'O(1)'],
          ['折半查找', '1', '⌊log₂n⌋+1', '≈log₂n', 'O(1)'],
          ['归并排序', 'O(nlogn)', 'O(nlogn)', 'O(nlogn)', 'O(n)'],
          ['快速排序', 'O(nlogn)', 'O(n²)', 'O(nlogn)', 'O(logn)~O(n)'],
          ['堆排序', 'O(nlogn)', 'O(nlogn)', 'O(nlogn)', 'O(1)']
        ]
      },
      tip: '顺序查找平均比较次数 = (n+1)/2，是必考填空。'
    },
    {
      title: '1.6 渐近记号 O / Ω / Θ / o',
      star: 3,
      html: `
        <p>当 N→∞ 时只保留增长最快的项、去掉常数因子，得到<b>渐近性态</b>：如 T(n)=30n⁴+20n³+46n+100 ≈ n⁴。</p>
        <ul>
          <li><b>O（大 O，上界）</b>：存在常数 c>0 和 n₀，使 n≥n₀ 时 f(n) ≤ c·g(n)。记 f(n)=O(g(n))。</li>
          <li><b>Ω（下界）</b>：存在 c>0，使 f(n) ≥ c·g(n)。</li>
          <li><b>Θ（紧确界）</b>：f(n)=O(g(n)) 且 f(n)=Ω(g(n))。</li>
          <li><b>o（严格上界）</b>：f(n)/g(n) → 0，即 f 增长严格慢于 g。例：n = o(n²)，但 n² ≠ o(n²)。</li>
        </ul>
        <p>O 的性质（常考）：</p>
        <ul>
          <li>O(f)+O(g) = O(max(f,g)) = O(f+g)</li>
          <li>O(f)·O(g) = O(f·g)</li>
          <li>O(C·f) = O(f)（C 为正常数）</li>
          <li>f = O(f)</li>
        </ul>`,
      tip: '方向别写反：O 是"不超过"（上界），Ω 是"不低于"（下界）。写 f(n)=O(g(n)) 表示 f 被 g 压住。'
    },
    {
      title: '1.7 常见复杂度阶与比较',
      star: 3,
      html: `
        <p>由小到大：<b>O(1) &lt; O(log n) &lt; O(n) &lt; O(n log n) &lt; O(n²) &lt; O(n³) &lt; O(2ⁿ) &lt; O(n!)</b></p>
        <ul>
          <li>O(1)：常数，与 n 无关（如取数组首元素）。</li>
          <li>O(log n)：每步问题规模减半（折半查找）。</li>
          <li>O(n log n)：分治排序的下界/归并、堆排序。</li>
          <li>O(2ⁿ)、O(n!)：枚举所有子集/排列，指数爆炸。</li>
        </ul>
        <p>比较大小要会算极限：n log n = o(n<sup>1+ε</sup>) 对任意 ε>0 成立。</p>`,
      table: {
        head: ['n', 'log₂n', 'n log₂n', 'n²', '2ⁿ'],
        rows: [
          ['10', '≈3.3', '≈33', '100', '1024'],
          ['100', '≈6.6', '≈664', '10⁴', '≈1.27×10³⁰'],
          ['1000', '≈10', '≈10⁴', '10⁶', '天文数字']
        ]
      },
      tip: '常考：把 T(n)=3n²+100n+log n 化简为 Θ(n²)；把 1000n³ 与 30n⁴ 比较，n 大时 n⁴ 更大。'
    },
    {
      title: '1.8 NP 完全性理论（概念题）',
      star: 2,
      html: `
        <ul>
          <li><b>P 类</b>：多项式时间<b>可解</b>的判定问题（排序、最短路）。</li>
          <li><b>NP 类</b>：多项式时间<b>可验证</b>的判定问题（给定解，能在多项式时间检验对错）。P ⊆ NP。</li>
          <li><b>P = NP ?</b> 未解，普遍认为 P ≠ NP。</li>
          <li><b>多项式时间归约</b> Q₁ ≤<sub>p</sub> Q₂：存在多项式算法 R，使 x 是 Q₁ 的 YES 实例 ⇔ R(x) 是 Q₂ 的 YES 实例。含义：Q₂ 不难于 Q₁（Q₂ 能解则 Q₁ 能解）。</li>
          <li><b>NP-hard</b>：NP 中每个问题都能多项式归约到它（至少和 NP 中最难的一样难，不一定属于 NP）。</li>
          <li><b>NP-complete (NPC)</b>：Q ∈ NP 且 Q 是 NP-hard。</li>
          <li><b>Cook 定理</b>：SAT（合取范式可满足性）是第一个 NP 完全问题。</li>
          <li>典型 NPC：SAT、3-SAT、独立集 IS、团、哈密顿回路、旅行售货员（判定版）、顶点覆盖。</li>
        </ul>
        <p>证明某问题 Q 是 NP 完全的套路：① 证明 Q ∈ NP（解可多项式验证）；② 选一个已知 NPC 问题 Q'，证明 Q' ≤<sub>p</sub> Q。</p>`,
      tip: '易错：NP 不是"非多项式"，是 Nondeterministic Polynomial（非确定性多项式）。P⊆NP，NPC⊆NP，NP-hard 不一定在 NP 里。'
    },
    {
      title: '1.9 五大算法策略一页速览',
      star: 2,
      html: `
        <ul>
          <li><b>分治</b>：分解 → 递归求解 → 合并。子问题<b>相互独立</b>。典型：归并/快排/二分/最近点对。</li>
          <li><b>动态规划</b>：子问题<b>重叠</b>，保存子问题解，自底向上。典型：背包、LCS、矩阵连乘。</li>
          <li><b>贪心</b>：每步取局部最优，<b>不回溯</b>。需贪心选择性质 + 最优子结构。典型：活动选择、Huffman、最小生成树。</li>
          <li><b>回溯</b>：深度优先搜索解空间树 + 剪枝，能回退。典型：N 皇后、0-1 背包、TSP。</li>
          <li><b>分支限界</b>：广度优先/优先队列搜索解空间树 + 限界函数剪枝，求一个最优解。典型：0-1 背包、TSP。</li>
        </ul>
        <p>算法设计一般过程：理解问题 → 建模（输入、约束、目标）→ 选策略 → 描述算法 → 正确性验证 → 复杂性分析 → 编码。</p>`,
      tip: '一句话区分：分治子问题独立；DP 子问题重叠；贪心不回头；回溯能回头；分支限界按界剪枝。'
    }
  ]
},

{
  id: 'ch2', num: '02', title: '第2章 递归与分治',
  subtitle: '递归 + 分治 + 主定理',
  exam: '必考：归并/快排/二分的伪代码与复杂度、主定理套公式、递归式求解。',
  sections: [
    {
      title: '2.1 递归的定义与要素',
      star: 3,
      html: `
        <ul>
          <li><b>递归函数</b>：用函数自身定义的函数（Fibonacci）。</li>
          <li><b>递归算法</b>：直接或间接调用自身的算法（阶乘）。</li>
          <li><b>双递归函数</b>：函数及其一个变量由自身定义（Ackerman 函数）。</li>
        </ul>
        <p>递归两要素：</p>
        <ul>
          <li><b>递归关系</b>：用较小规模的解表示较大规模的解，如 n! = n × (n-1)!</li>
          <li><b>初始值（边界条件）</b>：必须存在，否则无法终止，如 0! = 1、F(0)=0、F(1)=1。</li>
        </ul>`,
      tip: '写任何递归伪代码，先写边界再写递归体，顺序错了必扣分。'
    },
    {
      title: '2.2 递归的执行：工作栈与层次',
      star: 2,
      html: `
        <p>递归调用由系统用<b>递归工作栈</b>实现：</p>
        <ul>
          <li>调用前：传递实参、分配局部变量区、保存返回地址、转控制。</li>
          <li>返回时：保存结果、释放存储区、恢复现场、转控制。</li>
          <li>主算法为第 0 层，每进入一层生成新工作记录<b>压栈</b>，退出一层<b>弹出</b>栈顶。</li>
        </ul>
        <p>优点：结构清晰、可读性强、易用数学归纳法证明正确性。<br>
           缺点：时间/空间开销大，可能出现重复计算（Fibonacci）、栈溢出（Hanoi）。</p>
        <p>优化：用自定义栈把递归改成非递归；或记忆化（DP）消除重复计算。</p>`
    },
    {
      title: '2.3 经典递归：阶乘、Fibonacci、Hanoi',
      star: 3,
      html: `
        <p><b>Fibonacci 的三种写法</b>（考试爱对比）：</p>
        <ul>
          <li>直接递归：T(n)=T(n-1)+T(n-2) ⇒ <b>O(2ⁿ)</b>，指数级，存在大量重复计算。</li>
          <li>迭代/滚动变量：时间 <b>O(n)</b>，空间 <b>O(1)</b>。</li>
          <li>DP 数组：时间 O(n)，空间 O(n)。</li>
        </ul>
        <p><b>Hanoi 塔</b>：n 个盘从 A 经 B 移到 C。</p>
        <ul>
          <li>H(n) = 2H(n-1) + 1，H(1)=1 ⇒ <b>H(n) = 2ⁿ − 1</b>，T(n)=O(2ⁿ)。</li>
          <li>三步：n-1 个 A→B；第 n 个 A→C；n-1 个 B→C。</li>
        </ul>`,
      code: `Hanoi(n, A, B, C)          // n个盘从A借助B移到C
1  if n = 1 then
2      move(A, C)
3  else
4      Hanoi(n-1, A, C, B)
5      move(A, C)
6      Hanoi(n-1, B, A, C)`,
      tip: '递归调用里参数顺序是得分点：第一次借助 C 把 n-1 个移到 B；第二次借助 A 把 n-1 个从 B 移到 C。'
    },
    {
      title: '2.4 分治的基本思想与适用条件',
      star: 3,
      html: `
        <p>三步骤：</p>
        <ul>
          <li><b>分解 Divide</b>：把原问题分成若干规模较小、相互独立、与原问题形式相同的子问题。</li>
          <li><b>解决 Conquer</b>：递归求解子问题；足够小时直接求解。</li>
          <li><b>合并 Combine</b>：把子问题的解合并成原问题的解。</li>
        </ul>
        <p>适用条件：① 问题可缩小到一定规模容易解决；② 具有<b>最优子结构</b>；③ 子问题<b>相互独立</b>（不独立则用 DP）；④ 子问题的解可合并。</p>
        <p>时间复杂度递归式：T(n) = a·T(n/b) + f(n)，其中 a 个子问题、每个规模 n/b、分解合并代价 f(n)。</p>`,
      tip: '分治 vs DP 的唯一关键区别：子问题是否重叠。独立→分治；重叠→DP。'
    },
    {
      title: '2.5 归并排序 MergeSort',
      star: 3,
      html: `
        <p>分：从中间一分为二；治：递归排序左右；合：把两个有序段合并。</p>
        <p>T(n) = 2T(n/2) + O(n) ⇒ <b>O(n log n)</b>，最好/最坏/平均都是 O(nlogn)，<b>稳定</b>，空间 O(n)。</p>
        <p>合并过程：两个指针 i、j 分别指向左右段首，谁小取谁；某段取完后把另一段剩余全部搬过来。</p>`,
      code: `MergeSort(A, l, r)
1  if l < r then
2      m ← ⌊(l+r)/2⌋
3      MergeSort(A, l, m)
4      MergeSort(A, m+1, r)
5      Merge(A, l, m, r)

Merge(A, l, m, r)
1  i ← l, j ← m+1, k ← l
2  while i ≤ m and j ≤ r do
3      if A[i] ≤ A[j] then B[k] ← A[i], i ← i+1
4      else B[k] ← A[j], j ← j+1
5      k ← k+1
6  while i ≤ m do B[k] ← A[i], i ← i+1, k ← k+1
7  while j ≤ r do B[k] ← A[j], j ← j+1, k ← k+1
8  for t ← l to r do A[t] ← B[t]`,
      tip: '边界是 l < r（不是 l ≤ r）。合并时用 ≤ 才稳定。最后一定要把 B 拷回 A，漏这一步是常见错误。'
    },
    {
      title: '2.6 快速排序 QuickSort',
      star: 3,
      html: `
        <p>分：选基准 pivot，一趟划分成"≤pivot | pivot | ≥pivot"；治：左右递归。</p>
        <ul>
          <li>最好/平均：O(n log n)；<b>最坏 O(n²)</b>（数组已有序/逆序，每次划分极不均衡）。</li>
          <li>空间 O(log n)~O(n)（递归栈）；<b>不稳定</b>。</li>
          <li>划分的关键：i 指向"小于等于区的最后一个位置"，j 扫描。</li>
        </ul>`,
      code: `QuickSort(A, low, high)
1  if low < high then
2      p ← Partition(A, low, high)
3      QuickSort(A, low, p-1)
4      QuickSort(A, p+1, high)

Partition(A, low, high)          // 以 A[high] 为基准
1  pivot ← A[high]
2  i ← low - 1
3  for j ← low to high-1 do
4      if A[j] ≤ pivot then
5          i ← i + 1
6          swap(A[i], A[j])
7  swap(A[i+1], A[high])
8  return i + 1`,
      tip: 'Partition 返回的是基准最终位置 p。递归区间是 [low,p-1] 和 [p+1,high]，不包含 p。'
    },
    {
      title: '2.7 二分查找 BinarySearch',
      star: 3,
      html: `
        <p>前提：数组<b>有序</b>。每次比较把范围缩小一半。</p>
        <p>T(n) = T(n/2) + O(1) ⇒ <b>O(log n)</b>。循环版空间 O(1)，递归版空间 O(log n)。</p>
        <p>易错：循环条件是 <code>low ≤ high</code>；mid 取 <code>⌊(low+high)/2⌋</code>；更新是 mid±1。</p>`,
      code: `BinarySearch(A, n, x)
1  low ← 0, high ← n - 1
2  while low ≤ high do
3      mid ← ⌊(low + high) / 2⌋
4      if A[mid] = x then return mid
5      else if A[mid] < x then low ← mid + 1
6      else high ← mid - 1
7  return -1`,
      tip: 'PPT 里递归版写成 if l < r 是笔误，会漏掉 l = r 的最后一个元素，应为 l ≤ r。'
    },
    {
      title: '2.8 快速选择 QuickSelect（求第 k 小）',
      star: 3,
      html: `
        <p>利用 Partition：划分后基准位置 p，若 p = k 则找到；若 k < p 只在左半边找；否则在右半边找。<b>只递归一边</b>。</p>
        <p>T(n) = T(n/2) + O(n) ⇒ <b>O(n)</b>（平均）。</p>
        <p>与快排区别：快排两边都递归 O(nlogn)，快选只递归一边 O(n)。</p>`,
      code: `QuickSelect(A, low, high, k)     // 找第k小，k从1计
1  if low = high then return A[low]
2  p ← Partition(A, low, high)
3  rank ← p - low + 1             // 基准在本段的排名
4  if k = rank then return A[p]
5  else if k < rank then
6      return QuickSelect(A, low, p-1, k)
7  else
8      return QuickSelect(A, p+1, high, k - rank)`,
      tip: '注意右边递归时 k 要减去 rank，因为左半段已被排除。'
    },
    {
      title: '2.9 最近点对（分治进阶）',
      star: 2,
      html: `
        <p>思路：按 x 排序后从中线分成左右两半，递归求 dL、dR，令 d = min(dL,dR)；再检查"跨中线、横向距离 < d"的条带，按 y 排序后每个点只需和后面至多 7 个点比较。</p>
        <ul>
          <li>为什么只比 7 个：d×2d 的矩形内最多 8 个点，去掉自己最多 7 个。</li>
          <li>T(n) = 2T(n/2) + O(n) ⇒ <b>O(n log n)</b>；空间 O(n)。</li>
        </ul>`,
      tip: '简答常问"为什么合并能做到 O(n)"：条带内按 y 排序，每个点最多检查常数个后继点。'
    },
    {
      title: '2.10 整数相乘：Karatsuba 与矩阵 Strassen',
      star: 2,
      html: `
        <p><b>整数相乘</b>：把 N 位数分成两半，XY 展开需要 4 次 N/2 位乘法 ⇒ T(N)=4T(N/2)+O(N) ⇒ O(N²)。</p>
        <p>利用 XLYR + XRYL = (XL−XR)(YR−YL) + XLYL + XRYR，把 4 次乘法降为 <b>3 次</b>：T(N)=3T(N/2)+O(N) ⇒ <b>O(N<sup>log₂3</sup>) = O(N<sup>1.59</sup>)</b>。</p>
        <p><b>矩阵相乘</b>：分块需 8 次乘法 ⇒ T(N)=8T(N/2)+O(N²) ⇒ O(N³)。Strassen 用 7 次乘法 ⇒ T(N)=7T(N/2)+O(N²) ⇒ <b>O(N<sup>log₂7</sup>) = O(N<sup>2.81</sup>)</b>。</p>`,
      tip: '记数字：整数 4→3，指数 log₂3≈1.59；矩阵 8→7，指数 log₂7≈2.81。'
    },
    {
      title: '2.11 递归式求解：主定理（必背）',
      star: 3,
      html: `
        <p>对 T(n) = a·T(n/b) + Θ(n<sup>k</sup>)，a≥1, b&gt;1, k≥0，令 <b>d = log<sub>b</sub>a</b>：</p>
        <ul>
          <li><b>a &gt; b<sup>k</sup>（即 d &gt; k）</b>：T(n) = Θ(n<sup>log<sub>b</sub>a</sup>) —— 递归层代价占主导。</li>
          <li><b>a = b<sup>k</sup>（即 d = k）</b>：T(n) = Θ(n<sup>k</sup> log n) —— 每层代价相当。</li>
          <li><b>a &lt; b<sup>k</sup>（即 d &lt; k）</b>：T(n) = Θ(n<sup>k</sup>) —— 合并代价占主导。</li>
        </ul>
        <p>推广式 T(n) = aT(n/b) + Θ(n<sup>k</sup>log<sup>p</sup>n)，当 a=b<sup>k</sup> 时 T(n)=Θ(n<sup>k</sup>log<sup>p+1</sup>n)。</p>
        <p>定理 3：若 T(n) = ΣT(a<sub>i</sub>n) + O(n) 且 Σa<sub>i</sub> &lt; 1，则 T(n)=O(n)。</p>`,
      table: {
        head: ['递归式', 'a', 'b', 'k', '结果'],
        rows: [
          ['T(n)=2T(n/2)+O(n)', '2', '2', '1', 'O(n log n)（a=bᵏ）'],
          ['T(n)=4T(n/2)+O(n)', '4', '2', '1', 'O(n²)（a>bᵏ）'],
          ['T(n)=2T(n/2)+O(1)', '2', '2', '0', 'O(n)（a>bᵏ）'],
          ['T(n)=T(n/2)+O(1)', '1', '2', '0', 'O(log n)（a=bᵏ）'],
          ['T(n)=8T(n/2)+O(n²)', '8', '2', '2', 'O(n³)（a=bᵏ）'],
          ['T(n)=7T(n/2)+O(n²)', '7', '2', '2', 'O(n^2.81)（a>bᵏ）'],
          ['T(n)=T(n-1)+O(1)', '—', '—', '—', 'O(n)（不能用主定理，直接展开）']
        ]
      },
      tip: '套公式三步：①认出 a、b、k ②算 bᵏ 与 a 比大小 ③写结论。T(n-1) 形式主定理不适用，用迭代/累加。'
    },
    {
      title: '2.12 不用主定理怎么分析（迭代法 / 猜测验证法）',
      star: 2,
      html: `
        <p><b>迭代法</b>：把 T(n) 反复展开，找规律求和。</p>
        <p>例 T(n)=2T(n/2)+n：<br>
        T(n)=2[2T(n/4)+n/2]+n = 4T(n/4)+2n = ... = 2<sup>h</sup>T(n/2<sup>h</sup>) + h·n，取 h=log₂n 得 T(n)=n·T(1)+n log n = O(n log n)。</p>
        <p><b>猜测—验证法</b>：先猜 T(n)=O(n log n)，再用数学归纳法验证 n=1 成立、n&gt;1 时成立。</p>
        <p>递归树法：每层总代价 × 层数。</p>`,
      tip: '考试写"分析过程"时，三种方法任选一种写清楚即可，但结论必须对。'
    }
  ]
}

]);
