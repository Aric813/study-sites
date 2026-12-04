/* 练习题册 · 按桌面《算法分析与设计练习题》PPT 整理
   每题结构：描述问题 → 解决思路 → 算法设计分析（PDF 模板）→ 伪代码（逐行注释）→ Java 程序 → 运行结果
   说明：按用户要求省略 PDF 模板中的“画图”一步，其余步骤保留。 */
window.PRACTICE = [
  {
    "id": "ex01",
    "num": 1,
    "title": "田忌赛马",
    "source": "NowCoder BISHI9",
    "type": "贪心",
    "tags": [
      "排序",
      "双指针",
      "贪心"
    ],
    "problem": "田忌与齐王赛马，共三局，三局两胜。双方各出三匹马，每匹马只能出场一次，速度严格大于对方才算赢。已知齐王三匹马按出场顺序的速度 v1、v2、v3，以及田忌三匹马的速度 a1、a2、a3，田忌可以任意调整自己的出场顺序，问能否赢下比赛。",
    "input": "第一行三个整数 v1 v2 v3（1 ≤ vi ≤ 9），表示齐王按顺序出场的马速；第二行三个整数 a1 a2 a3（1 ≤ ai ≤ 9），表示田忌三匹马的速度，顺序可任意调整。",
    "output": "如果田忌可以获胜，输出 Yes，否则输出 No。",
    "sampleIn": "8 5 7\n6 9 4",
    "sampleOut": "Yes",
    "sampleNote": "贪心配对：9 对 8（赢）、4 对 7（牺牲）、6 对 5（赢），两胜一负。",
    "idea": "三局两胜，田忌只需要拿到 2 场胜利。把双方的马都按速度排序，用“最快对最快、最慢对最慢、实在赢不了就牺牲最慢”的贪心配对，能赢的场次一定最多。因为只有 3 匹马，双指针模拟 3 轮即可。",
    "designKind": "贪心",
    "steps": [
      {
        "t": "观察问题特征",
        "d": "每匹马只能用一次，胜场只取决于“本次配对谁更快”。目标是胜场数 ≥ 2，而不是总速度最大；因此要避免用快马去硬碰对方更快的马。"
      },
      {
        "t": "提出贪心策略",
        "d": "双方都升序排序，维护田忌剩余马匹区间 [i, j] 和齐王剩余区间 [p, q]。每一轮：① 田忌最快的马能赢齐王最快的马，就直接配对，赢一场；② 否则，若田忌最慢的马能赢齐王最慢的马，就用最慢的赢一场；③ 否则两头的便宜都占不到，就用田忌最慢的马去消耗齐王最快的马（输了也不心疼）。"
      },
      {
        "t": "证明策略正确性",
        "d": "交换论证：若田忌最快能赢齐王最快，让最快马去对别的马，最多也只是赢一场，还要另找一匹马对付齐王最快；直接配对不会减少可赢场次。若最快赢不了但最慢能赢对方最慢，用最慢马赢下这一场是最“便宜”的胜利，把快马留给更强的对手。若两头都赢不了，说明田忌当前最慢马赢不了对方任何一匹、最快马也赢不了对方最快，此时最慢马对谁都是浪费，拿去消耗对方最快马最优。"
      },
      {
        "t": "算法实现步骤",
        "d": "读入两组速度并排序；i=p=0，j=q=2，win=0；循环 3 次按上述三种情况移动指针并累计胜场；最后判断 win ≥ 2 输出 Yes，否则 No。时间 O(1)（只有 3 个数，排序也是常数），空间 O(1)。"
      }
    ],
    "pseudo": "TianJi(v[1..3], a[1..3])\n// 输入：v[1..3] 齐王三匹马的速度（按出场顺序）\n// 输出：Yes / No\n// 变量：i,j 是田忌剩余马匹的区间下标；p,q 是齐王剩余马匹的区间下标\n//       win 记录田忌已经赢下的场数\nsort(v)  ;  sort(a)              // 两边都按速度从小到大排好，方便用双指针\ni ← 1  ;  j ← 3                  // 田忌当前最慢马 i、最快马 j\np ← 1  ;  q ← 3                  // 齐王当前最慢马 p、最快马 q\nwin ← 0\n\nfor round ← 1 to 3 do            // 一共只比 3 场，每场消耗双方各一匹马\n    if a[j] > v[q] then          // 情况①：田忌最快马能赢齐王最快马\n        win ← win + 1            // 直接赢下这一场\n        j ← j - 1                // 田忌用掉最快马\n        q ← q - 1                // 齐王用掉最快马\n    else if a[i] > v[p] then     // 情况②：最快赢不了，但最慢能赢对方最慢\n        win ← win + 1            // 用最慢马拿下一场，最划算\n        i ← i + 1                // 田忌用掉最慢马\n        p ← p + 1                // 齐王用掉最慢马\n    else                         // 情况③：两头都占不到便宜\n        i ← i + 1                // 牺牲田忌最慢马\n        q ← q - 1                // 去消耗齐王最快马\n\nif win ≥ 2 then return \"Yes\" else return \"No\"   // 三局两胜：至少赢 2 场",
    "complexity": "时间 O(1)（固定 3 匹马，排序常数级；若推广到 n 匹则为 O(n log n)）· 空间 O(1)",
    "code": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int[] v = new int[3], a = new int[3];\n        for (int i = 0; i < 3; i++) v[i] = sc.nextInt(); // 齐王马速\n        for (int i = 0; i < 3; i++) a[i] = sc.nextInt(); // 田忌马速\n        Arrays.sort(v);\n        Arrays.sort(a);\n\n        int i = 0, j = 2;   // 田忌剩余马匹区间 [i, j]\n        int p = 0, q = 2;   // 齐王剩余马匹区间 [p, q]\n        int win = 0;        // 田忌胜场数\n\n        for (int round = 0; round < 3; round++) {\n            if (a[j] > v[q]) {          // 田忌最快 > 齐王最快\n                win++; j--; q--;\n            } else if (a[i] > v[p]) {   // 田忌最慢 > 齐王最慢\n                win++; i++; p++;\n            } else {                    // 牺牲最慢，消耗齐王最快\n                i++; q--;\n            }\n        }\n        System.out.println(win >= 2 ? \"Yes\" : \"No\");\n    }\n}",
    "result": "输入 `8 5 7` / `6 9 4`，程序输出：\nYes\n解释：排序后齐王 [5,7,8]、田忌 [4,6,9]；9 对 8 赢一场；最快的 6 赢不了对方最快的 7，于是用最慢的 4 牺牲、消耗 7；最后 6 对 5 再赢一场，共 2 胜。",
    "pitfalls": [
      "胜场判断必须是严格大于 a[j] > v[q]，速度相等不算赢。",
      "情况③牺牲的是“田忌最慢”对“齐王最快”，不要写成田忌最快对齐王最快。",
      "三局两胜的判定是 win ≥ 2，不是 win ≥ 3。"
    ]
  },
  {
    "id": "ex02",
    "num": 2,
    "title": "判断质数",
    "source": "NowCoder BISHI55",
    "type": "数学与证明",
    "tags": [
      "试除法",
      "边界",
      "long"
    ],
    "problem": "给定一个正整数 n，判断它是不是质数。质数的定义是：大于 1，且只能被 1 和自身整除的整数。如果 n 是质数输出 Yes，否则输出 No。注意 n 最大可以到 10^12，0 和 1 都不是质数。",
    "input": "一个正整数 n（1 ≤ n ≤ 10^12）。",
    "output": "如果 n 是质数输出 Yes，否则输出 No。",
    "sampleIn": "17",
    "sampleOut": "Yes",
    "sampleNote": "17 的因数只有 1 和 17，没有 2 到 16 之间的因子，所以是质数。",
    "idea": "最直接的做法是从 2 试到 n−1，看有没有能整除 n 的数，但 n 到 10^12 时这样会超时。关键观察：如果 n 有一个因子 a，那么一定还有一个配对的因子 b = n / a；a 和 b 中至少有一个不超过 √n。所以只需要试到 √n，一旦发现因子就立刻输出 No。",
    "designKind": "数学与证明",
    "steps": [
      {
        "t": "问题建模",
        "d": "把“是否质数”转化为“区间 [2, n−1] 内是否存在 n 的因子”。存在一个这样的因子，n 就是合数；一个都没有，n 就是质数。n < 2 时按定义直接判为 No。"
      },
      {
        "t": "关键观察",
        "d": "若 n 是合数，可写成 n = a × b，其中 1 < a ≤ b < n。因为 a ≤ b，所以 a × a ≤ a × b = n，即 a ≤ √n。也就是说，只要 n 有真因子，就一定能在 2 到 √n 之间找到一个，不需要试到 n−1。"
      },
      {
        "t": "算法步骤",
        "d": "先判断 n < 2 直接输出 No；令 i 从 2 开始，当 i × i ≤ n 时循环：若 n mod i = 0 说明找到真因子，立刻输出 No；否则 i 加 1。循环正常结束说明 2 到 √n 都没有因子，输出 Yes。"
      },
      {
        "t": "正确性说明",
        "d": "若算法输出 No，说明找到了 i 满足 2 ≤ i ≤ √n 且 i 整除 n，n 有 1 和自身以外的因子，确实不是质数。若算法输出 Yes，则 2 到 √n 的所有数都不整除 n；假设 n 是合数，由关键观察它必有一个 ≤ √n 的真因子，与“都试过且都不整除”矛盾，所以 n 只能是质数。"
      }
    ],
    "pseudo": "IsPrime(n)\n// 输入：一个正整数 n（1 ≤ n ≤ 10^12），程序中用 long 存储\n// 输出：n 是质数输出 Yes，否则输出 No\n// 变量说明：i 是当前的试除因子，从 2 枚举到 √n 为止\n// 核心依据：若 n = a × b 且 a ≤ b，则 a ≤ √n，真因子一定能在 √n 内找到\n\nif n < 2 then                        // 0 和 1 按定义不是质数，先挡掉边界\n    return \"No\"\n\ni ← 2                                // 从最小的质数 2 开始试除\nwhile i * i ≤ n do                   // 等价于 i ≤ √n；用乘法比较，避免 sqrt 的浮点误差\n    if n mod i = 0 then              // i 能整除 n，说明 n 有一个 1 < i < n 的真因子\n        return \"No\"                  // 一旦找到真因子就提前返回，后面的数不用再试\n    i ← i + 1                        // 当前因子不行，换下一个\n\nreturn \"Yes\"                         // 试遍 2..√n 都没有因子，n 只能被 1 和自身整除",
    "complexity": "时间 O(√n)（最多试 √n 个因子，每次取模 O(1)）· 空间 O(1)（只用一个循环变量 i）",
    "code": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        long n = sc.nextLong();              // n 最大 10^12，必须用 long，int 存不下\n        System.out.println(isPrime(n) ? \"Yes\" : \"No\");\n    }\n\n    // 试除法：只需试到 i*i > n\n    static boolean isPrime(long n) {\n        if (n < 2) return false;             // 0 和 1 不是质数\n        for (long i = 2; i * i <= n; i++) {  // i*i 用 long 计算，不会溢出\n            if (n % i == 0) return false;    // 找到真因子，n 是合数\n        }\n        return true;                         // 2..√n 都没有因子，n 是质数\n    }\n}",
    "result": "输入 `17`，程序输出：\nYes\n解释：i 从 2 试到 4，i × i 超过 17 后循环结束，2、3、4 都不能整除 17，所以 17 是质数。",
    "pitfalls": [
      "n 最大 10^12，必须用 long 读入；用 int 会直接读错。",
      "循环条件写 i * i <= n，不能写 i <= n，否则 10^12 量级必然超时；也不要用 sqrt 的浮点比较，边界容易出错。",
      "忘记处理 n < 2，导致输入 1 时也输出 Yes；1 既不是质数也不是合数，必须返回 No。",
      "比较写法要严谨：循环结束后才 return Yes，不能在循环里找到因子后还继续。"
    ]
  },
  {
    "id": "ex03",
    "num": 3,
    "title": "证明 n! = o(n^n)",
    "source": "PPT 证明题",
    "type": "数学与证明",
    "tags": [
      "渐近记号",
      "放缩法",
      "夹逼定理"
    ],
    "problem": "证明 n! = o(n^n)。按小 o 的定义，需要证明当 n 趋于无穷时，n! 与 n^n 的比值趋于 0，即 lim(n→∞) n! / n^n = 0。为配合 PPT 的「程序编写 / 运行结果」要求，这里再附一个数值验证程序，把 n!/n^n 算出来，直观看到它随 n 增大迅速变小；程序只用于验证，不能代替证明。",
    "input": "一个整数 n（1 ≤ n ≤ 20），仅用于数值演示。",
    "output": "输出 n! / n^n 的值，保留 10 位小数。",
    "sampleIn": "10",
    "sampleOut": "0.0003628800",
    "sampleNote": "10! = 3628800，10^10 = 10000000000，比值为 0.00036288，保留 10 位小数即 0.0003628800。",
    "idea": "证明的关键是把 n!/n^n 拆成 n 个因子相乘：(1/n)(2/n)…(n/n)。每个因子都不超过 1，而第一个因子恰好是 1/n，所以整个乘积不超过 1/n。又乘积非负，由夹逼定理，1/n 趋于 0 就逼着比值也趋于 0。程序只负责算数值、看趋势，不能代替证明。",
    "designKind": "数学证明",
    "steps": [
      {
        "t": "结论与定义",
        "d": "小 o 的定义：若 lim(n→∞) f(n)/g(n) = 0，则记 f(n) = o(g(n))。这里取 f(n) = n!、g(n) = n^n，所以任务就是证明极限 lim(n→∞) n!/n^n = 0。注意比值恒为正，只需给出上界。"
      },
      {
        "t": "关键放缩",
        "d": "把比值拆开：n!/n^n = (1/n) × (2/n) × … × (n/n)。对每个 i = 1..n 都有 i/n ≤ 1，并且第一个因子就是 1/n。于是 0 < n!/n^n ≤ (1/n) × 1 × … × 1 = 1/n。这一步是整个证明的核心，必须保留第一个因子 1/n。"
      },
      {
        "t": "取极限",
        "d": "由 0 < n!/n^n ≤ 1/n，且 lim(n→∞) 1/n = 0。根据夹逼定理，左右两端都趋于 0，中间的量也被迫趋于 0，即 lim(n→∞) n!/n^n = 0。"
      },
      {
        "t": "结论",
        "d": "按小 o 的定义，比值极限为 0，所以 n! = o(n^n)。这比 n! = O(n^n) 更强：O 只要求比值有界，o 要求比值趋于 0。反过来 n^n = o(n!) 不成立，因为 n^n/n! 趋于无穷。"
      }
    ],
    "pseudo": "Ratio(n)\n// 输入：整数 n（1 ≤ n ≤ 20），只用来观察比值随 n 的变化\n// 输出：n! / n^n 的近似值（double）\n// 变量说明：ratio 保存连乘结果；i 是当前乘进去的因子编号\n// 提醒：本程序只做数值验证，不能代替上面的数学证明\n\nratio ← 1.0                          // 连乘初值取 1.0，保证做的是浮点除法\nfor i ← 1 to n do                    // n!/n^n 可以拆成 n 个因子相乘\n    ratio ← ratio × (i ÷ n)          // 第 i 个因子是 i/n，依次累乘\n                                     // 因为 i ≤ n，每个因子都 ≤ 1\n\nreturn ratio                         // 返回 n!/n^n 的数值，n 越大越接近 0\n\n// 验证思路：把 Ratio(n) 与 1/n 对照，可以看到\n// Ratio(n) ≤ 1/n，并且随 n 增大迅速变小、最终趋于 0\n// 这与证明中的放缩 n!/n^n ≤ 1/n 完全一致",
    "complexity": "时间 O(n)（n 个因子连乘一次）· 空间 O(1)（只用一个 double 变量）",
    "code": "import java.util.*;\n\n/* 数值验证：计算 n! / n^n，观察它随 n 增大趋于 0。\n   注意：程序只能展示趋势，n! = o(n^n) 的严格证明靠数学放缩。 */\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();                  // 1 ≤ n ≤ 20\n        System.out.printf(\"%.10f%n\", ratio(n)); // 按样例要求保留 10 位小数\n    }\n\n    // 计算 n! / n^n = (1/n) × (2/n) × ... × (n/n)\n    static double ratio(int n) {\n        double r = 1.0;                        // 连乘初值\n        for (int i = 1; i <= n; i++) {\n            r *= (double) i / n;               // 第 i 个因子 i/n\n        }\n        return r;                              // n 越大，返回值越接近 0\n    }\n}",
    "result": "证明结论：由 0 < n!/n^n ≤ 1/n 且 1/n → 0，夹逼得 lim n!/n^n = 0，故 n! = o(n^n)。\n程序验证：输入 `10`，程序输出：\n0.0003628800\n解释：10! = 3628800，除以 10^10 得 0.00036288，与手算一致；这只是数值验证，证明本身靠上面的放缩。",
    "pitfalls": [
      "不能用斯特林公式 n! ≈ √(2πn)(n/e)^n 代替放缩来“证明”，考试要求按小 o 的定义用极限说明。",
      "小 o 与 O 不同：O 只要求比值有界，o 要求比值趋于 0；本题必须证到趋于 0。",
      "放缩时如果只说“每个因子 ≤ 1”，只能得到比值 ≤ 1，证不出趋于 0；必须保留第一个因子 1/n。",
      "n = 1 时比值是 1，不影响 n → ∞ 的极限；n = 0 时 0^0 无定义，不在本题讨论范围。"
    ]
  },
  {
    "id": "ex04",
    "num": 4,
    "title": "链表中倒数最后 k 个结点",
    "source": "NowCoder BM8",
    "type": "双指针与链表",
    "tags": [
      "双指针",
      "链表",
      "边界"
    ],
    "problem": "给定一个含 n 个结点的链表，结点值依次为 a1、a2、…、an，再给定整数 k。要求返回从倒数第 k 个结点开始到链表末尾的这一段；如果 k 大于 n 或者 k = 0，说明不合法，返回空链表。进阶要求时间 O(n)、额外空间 O(1)。",
    "input": "第一行两个整数 n 和 k（0 ≤ n ≤ 10^5，0 ≤ k ≤ 10^9）；第二行 n 个整数，表示链表从头到尾的结点值（0 ≤ ai ≤ 10^9）。",
    "output": "从倒数第 k 个结点开始到末尾的所有结点值，空格分隔；k = 0 或 k > n 时输出空行。",
    "sampleIn": "5 2\n1 2 3 4 5",
    "sampleOut": "4 5",
    "sampleNote": "链表 1→2→3→4→5 的倒数第 2 个结点是 4，从它到末尾就是 4 5。",
    "idea": "想要一次遍历就找到倒数第 k 个，可以用快慢指针拉开距离：快指针先走 k 步，此时快慢指针之间正好隔着 k 个结点。然后两个指针一起走，当快指针走到链表末尾（null）时，慢指针恰好停在倒数第 k 个结点上。如果快指针还没走满 k 步就为空，说明 k 大于 n。",
    "designKind": "双指针",
    "steps": [
      {
        "t": "问题建模",
        "d": "设链表长度为 n，倒数第 k 个结点就是正数第 n−k+1 个结点（1 ≤ k ≤ n）。题目要求返回它和它后面的所有结点。k = 0 或 k > n 时没有这样的结点，返回空链表。"
      },
      {
        "t": "关键观察",
        "d": "如果快指针从 head 出发先走 k 步，那么快慢指针之间始终保持 k 步的间隔。当快指针走到 null（走过最后一个结点）时，它一共走了 n 步，慢指针走了 n−k 步，正好指向第 n−k+1 个结点。整个过程只扫描一遍链表。"
      },
      {
        "t": "算法步骤",
        "d": "先判断 k = 0 直接返回空；fast 和 slow 都指向 head；fast 先走 k 步，每走一步前检查是否已经为空，为空说明 k > n，返回空；然后 fast、slow 同步后移，直到 fast 为 null；此时 slow 指向的整段就是答案。"
      },
      {
        "t": "正确性说明",
        "d": "设链表有 n 个结点且 1 ≤ k ≤ n。fast 走 k 步后不为空，说明 k ≤ n。之后每轮 fast 和 slow 各走一步，fast 从第 k+1 个位置走到 null 共需 n−k 步，slow 也从 head 走 n−k 步到达第 n−k+1 个结点，正是倒数第 k 个。边界情况由开头的检查和“走 k 步途中为空”覆盖，因此不会越界。"
      }
    ],
    "pseudo": "FindKthFromEnd(head, k)\n// 输入：head 是链表头结点（共 n 个结点）；k 是倒数第 k 个的位置\n// 输出：从倒数第 k 个结点开始的子链表；k = 0 或 k > n 时返回空链表\n// 变量说明：fast、slow 是两个指针，都从头出发；step 记录 fast 已经走的步数\n\nif k = 0 then                        // 倒数第 0 个没有意义，按非法处理\n    return null\nfast ← head                          // 快指针从头出发\nslow ← head                          // 慢指针也从头出发，但晚 k 步再动\n\nfor step ← 1 to k do                 // 快指针先单独走 k 步，拉开距离\n    if fast = null then              // 还没走满 k 步就到底了，说明 k > n\n        return null                  // 非法，返回空链表\n    fast ← fast.next                 // 快指针后移一步\n\nwhile fast ≠ null do                 // 快慢指针同步前进，直到快指针走过表尾\n    fast ← fast.next                 // 快指针每次一步\n    slow ← slow.next                 // 慢指针每次一步，始终落后 k 步\n\nreturn slow                          // 此时 slow 正好指向倒数第 k 个结点",
    "complexity": "时间 O(n)（快慢指针合起来只扫一遍链表）· 空间 O(1)（只用两个指针）",
    "code": "import java.util.*;\n\npublic class Main {\n    static class Node {\n        int val;\n        Node next;\n        Node(int v) { val = v; }\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        long k = sc.nextLong();              // k 可到 10^9，用 long 更稳妥\n\n        Node head = null, tail = null;       // 头、尾指针，尾插法建链表\n        for (int i = 0; i < n; i++) {\n            Node node = new Node(sc.nextInt());\n            if (head == null) {\n                head = tail = node;\n            } else {\n                tail.next = node;\n                tail = node;\n            }\n        }\n\n        if (k <= 0 || k > n) {               // 非法情况：返回空链表\n            System.out.println();\n            return;\n        }\n\n        Node fast = head, slow = head;       // 快慢指针都从头出发\n        for (long step = 0; step < k; step++) {\n            fast = fast.next;                // 快指针先走 k 步\n        }\n        while (fast != null) {               // 同步前进，直到快指针走过表尾\n            fast = fast.next;\n            slow = slow.next;\n        }\n\n        StringBuilder sb = new StringBuilder();\n        while (slow != null) {               // 从倒数第 k 个结点输出到末尾\n            if (sb.length() > 0) sb.append(' ');\n            sb.append(slow.val);\n            slow = slow.next;\n        }\n        System.out.println(sb);\n    }\n}",
    "result": "输入 `5 2` / `1 2 3 4 5`，程序输出：\n4 5\n解释：n = 5、k = 2，从下标 5−2 = 3 开始输出，即 4、5。若输入 `5 0` 或 `5 6`，则输出空行。",
    "pitfalls": [
      "k 可能远大于 n（最大 10^9），不能真的走 k 步：Java 先判 k > n，伪代码则在快指针走的过程中判空；用 long 读入，避免边界计算溢出。",
      "k = 0 和 k > n 都属于非法，题目要求输出空行，不要输出 0、-1 之类的占位。",
      "快指针先走完 k 步后，同步循环的条件是 fast != null（走到表尾之后），不是 fast.next != null，否则慢指针会差一位。",
      "输出用空格分隔且行末不要多余空格，部分判题系统会严格比较。"
    ]
  },
  {
    "id": "ex05",
    "num": 5,
    "title": "数组中出现次数超过一半的数字",
    "source": "NowCoder BM51",
    "type": "贪心",
    "tags": [
      "摩尔投票",
      "贪心",
      "O(1) 空间"
    ],
    "problem": "给定一个长度为 n 的数组，数组中有一个数字出现的次数超过数组长度的一半。请找出这个数字。题目保证一定有解，要求时间复杂度 O(n)、空间复杂度 O(1)，不能排序，也不能用哈希表统计次数。",
    "input": "第一行一个整数 n（1 ≤ n ≤ 50000）；第二行 n 个整数（0 ≤ ai ≤ 10000）。",
    "output": "一个整数，即出现次数超过一半的数字。",
    "sampleIn": "9\n1 2 3 2 2 2 5 4 2",
    "sampleOut": "2",
    "sampleNote": "2 一共出现 5 次，超过 9 的一半（4.5），所以答案是 2。",
    "idea": "把不同的数看成互相对立的两派，每遇到一个不同的数就“抵消”一票。由于答案出现的次数超过一半，就算其他所有数都联合起来和它抵消，它也会剩下至少一票。于是只需要一个候选 cand 和一个计数器 count：相同就加一，不同就减一，减到 0 就换候选。",
    "designKind": "摩尔投票",
    "steps": [
      {
        "t": "观察问题特征",
        "d": "答案出现次数 > n/2，比其余所有数加起来还多。因此任意拿两个不同的数互相抵消，最后不可能把答案完全抵消掉。这提示我们不需要真的统计每个数的次数，只需要做“成对抵消”。"
      },
      {
        "t": "提出贪心策略",
        "d": "维护候选 cand 和净票数 count。初始 cand = a[1]、count = 1。依次扫描后面的数：与 cand 相同则 count 加 1；不同则 count 减 1（相当于一对一抵消）；若 count 减到 0，说明之前的候选被抵消光了，令 cand 等于当前数、count 置 1。扫描结束后 cand 就是答案。"
      },
      {
        "t": "证明策略正确性",
        "d": "把数组里的数分成“答案 x”和“非 x”两类，x 的个数大于 n/2，非 x 的个数小于 n/2。每次 count 减 1 都消耗一个非 x 和一个当前候选（候选要么是 x，要么是别的数）。即使所有非 x 都用来抵消 x，x 也还剩 (个数 − 非x个数) > 0 个，不可能被全部抵消。而 count 归零换候选只发生在旧候选被抵消完时，最终留下的候选只能是 x。"
      },
      {
        "t": "算法实现步骤",
        "d": "读入 n 和数组；cand ← a[1]，count ← 1；for i ← 2 to n：若 count = 0 则换候选并置 1，否则相同加一、不同减一；循环结束输出 cand。因为题目保证有解，不需要第二次遍历验证。时间 O(n)，空间 O(1)。"
      }
    ],
    "pseudo": "MajorityVote(a, n)\n// 输入：a[1..n] 是 n 个整数（0 ≤ a[i] ≤ 10000），题目保证存在出现次数超过一半的数\n// 输出：那个出现次数超过 n/2 的数\n// 变量说明：cand 是当前候选数；count 是候选数的净票数（相同加一、不同减一）\n\ncand ← a[1]                          // 第一个数先当候选\ncount ← 1                            // 它目前有一票\n\nfor i ← 2 to n do                    // 从第二个数开始依次“投票”\n    if count = 0 then                // 之前的候选已经被完全抵消掉了\n        cand ← a[i]                  // 换当前数为新候选\n        count ← 1                    // 新候选重新记一票\n    else if a[i] = cand then         // 和候选相同，相当于投赞成票\n        count ← count + 1            // 净票数加一\n    else                             // 和候选不同，相当于投反对票\n        count ← count - 1            // 一票赞成抵消一票反对\n\nreturn cand                          // 抵消到最后还站着的候选就是答案",
    "complexity": "时间 O(n)（只扫描一遍数组）· 空间 O(1)（只用 cand、count 两个变量）",
    "code": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n\n        int cand = a[0];                 // 第一个数先当候选\n        int count = 1;                   // 候选的净票数\n        for (int i = 1; i < n; i++) {\n            if (count == 0) {            // 旧候选被抵消光，换新候选\n                cand = a[i];\n                count = 1;\n            } else if (a[i] == cand) {   // 相同，赞成票\n                count++;\n            } else {                     // 不同，反对票，一对一抵消\n                count--;\n            }\n        }\n        // 题目保证有解，cand 就是出现次数超过一半的数\n        System.out.println(cand);\n    }\n}",
    "result": "输入 `9` / `1 2 3 2 2 2 5 4 2`，程序输出：\n2\n解释：2 共出现 5 次，超过 9/2 = 4.5；其余 4 个数即使全部用来抵消 2，也还会剩下 1 票，所以最终候选一定是 2。",
    "pitfalls": [
      "count 归零时必须同时把 cand 换成当前数、count 置 1；只重置 count 而不换候选，后面的票就会记到旧候选头上。",
      "只有题目保证有解时才能省略第二次验证；若题目没保证，必须再扫一遍统计 cand 出现次数是否真的超过 n/2。",
      "抵消的对象是“与候选不同的数”，不是比大小，别写成排序或比较。",
      "n = 1 时循环不执行，直接输出唯一元素，初始化要保证 count 从 1 开始。"
    ]
  },
  {
    "id": "ex06",
    "num": 6,
    "title": "疯狂序列",
    "source": "NowCoder REAL220",
    "type": "二分",
    "tags": [
      "二分答案",
      "long",
      "前缀和"
    ],
    "problem": "有一个无限长的序列：1, 2, 2, 3, 3, 3, 4, 4, 4, 4, …，数字 k 正好连续出现 k 次。给定项号 n，求这个序列的第 n 项是多少。n 最大到 10^18，不能真的把序列生成出来。",
    "input": "一个整数 n（1 ≤ n ≤ 10^18）。",
    "output": "一个整数，表示序列的第 n 项。",
    "sampleIn": "169",
    "sampleOut": "18",
    "sampleNote": "1+2+…+17 = 153 < 169，1+2+…+18 = 171 ≥ 169，所以第 169 项落在数字 18 的块里。",
    "idea": "数字 1 到 m 一共占了 1+2+…+m = m(m+1)/2 个位置，而且这个前缀长度随 m 单调递增。于是问题变成：找最小的 m，使前 m 个数字的总长度 ≥ n。这个“最小满足条件”可以直接二分，范围是 1 到 2×10^9，大约 31 次就能定位。",
    "designKind": "二分答案",
    "steps": [
      {
        "t": "问题建模",
        "d": "设 sum(m) = 1+2+…+m = m(m+1)/2，表示数字 1 到 m 在序列中占据的总项数。第 n 项落在数字 m 的块里，当且仅当 sum(m−1) < n ≤ sum(m)。所以答案就是最小的满足 sum(m) ≥ n 的 m。"
      },
      {
        "t": "关键观察",
        "d": "sum(m) 随 m 严格递增，满足“单调性”，可以用二分。n 最大 10^18，而 sum(2×10^9) ≈ 2×10^18 > 10^18，所以二分区间的上界取 2×10^9 足够。计算 sum 时必须用 long：m(m+1) 约为 4×10^18，仍在 long 范围内（< 9.2×10^18）。"
      },
      {
        "t": "算法步骤",
        "d": "令 low ← 1、high ← 2×10^9；当 low < high 时取 mid = (low+high)/2：若 mid(mid+1)/2 ≥ n，说明 mid 已经够大，答案可能是 mid 或更小，令 high ← mid；否则令 low ← mid+1。循环结束时 low = high，就是最小的可行 m。"
      },
      {
        "t": "正确性说明",
        "d": "二分保持“答案在 [low, high] 内”的不变量：当 sum(mid) ≥ n 时，所有大于 mid 的数也满足，最小的可行值不会超过 mid，故 high ← mid 不丢答案；当 sum(mid) < n 时，mid 及更小的数都不够，答案严格大于 mid，故 low ← mid+1。区间每次至少缩小一半，最终 low = high 且满足 sum ≥ n，正是所求。"
      }
    ],
    "pseudo": "CrazySequence(n)\n// 输入：n，要求的项序号（1 ≤ n ≤ 10^18）\n// 输出：序列 1,2,2,3,3,3,... 的第 n 项\n// 变量说明：low、high 是二分区间；mid 是当前尝试的数字\n//           sum(m) = m(m+1)/2 表示数字 1..m 一共占了多少项\n\nlow ← 1                              // 第 n 项对应的数字至少是 1\nhigh ← 2 × 10^9                      // sum(2e9) ≈ 2e18 > 1e18，上界足够覆盖 n\n\nwhile low < high do                  // 二分找“最小的满足 sum(m) ≥ n 的 m”\n    mid ← (low + high) ÷ 2           // 取区间中点\n    if mid × (mid + 1) ÷ 2 ≥ n then  // 前 mid 个数字的总长度已经覆盖第 n 项\n        high ← mid                   // mid 可行，答案在左半边（含 mid）\n    else                             // 前 mid 个数字还不够 n 项\n        low ← mid + 1                // 答案一定比 mid 大，去右半边找\n\nreturn low                           // 循环结束时 low = high，就是答案",
    "complexity": "时间 O(log 2×10^9) ≈ 31 次循环，每次 O(1) · 空间 O(1)",
    "code": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        long n = sc.nextLong();              // n 最大 10^18，必须用 long\n        long low = 1;\n        long high = 2000000000L;             // 2×10^9，sum 约为 2×10^18\n\n        while (low < high) {\n            long mid = (low + high) / 2;\n            long sum = mid * (mid + 1) / 2;  // mid ≤ 2e9，乘积约 4e18，long 安全\n            if (sum >= n) {\n                high = mid;                  // mid 够大，答案可能是 mid 或更小\n            } else {\n                low = mid + 1;               // mid 不够，答案更大\n            }\n        }\n        System.out.println(low);             // 最小的可行数字就是第 n 项\n    }\n}",
    "result": "输入 `169`，程序输出：\n18\n解释：sum(17) = 17×18/2 = 153 < 169，sum(18) = 18×19/2 = 171 ≥ 169，所以第 169 项落在数字 18 的块里，答案是 18。",
    "pitfalls": [
      "n 到 10^18，必须用 long；mid × (mid+1) 用 int 会溢出成负数。",
      "二分上界取 2×10^9，不要拿 n 直接当上界：n 是项号，不是数值大小（n = 10^18 时上界会离谱）。",
      "判断条件写 sum ≥ n（大于等于），写成 > 会在 n 恰好等于块边界时多跳一个数字。",
      "别真的生成序列或用公式反解后不加验证，二分答案最稳；边界 n = 1 时答案应为 1。"
    ]
  },
  {
    "id": "ex07",
    "num": 7,
    "title": "小红的矩阵",
    "source": "NowCoder REAL639",
    "type": "二分",
    "tags": [
      "二分答案",
      "计数",
      "long"
    ],
    "problem": "有一个 n 行 m 列的矩阵，第 i 行第 j 列的元素规定为 i × j。给定 n、m、k，求矩阵中第 k 小的元素（相同的数按出现次数分别计数）。n、m 最大 10^5，矩阵元素总数可达 10^10，不可能把矩阵建出来再排序。",
    "input": "一行三个整数 n、m、k（1 ≤ n, m ≤ 10^5，1 ≤ k ≤ n×m）。",
    "output": "一个整数，表示第 k 小的元素。",
    "sampleIn": "3 3 4",
    "sampleOut": "3",
    "sampleNote": "3×3 矩阵为 1 2 3 / 2 4 6 / 3 6 9，从小到大排序为 1,2,2,3,3,4,6,6,9，第 4 个是 3。",
    "idea": "不去构造矩阵，而是猜答案 x：统计矩阵里有多少个元素 ≤ x。第 i 行是 i、2i、…、mi，其中 ≤ x 的个数是 min(m, x/i)，把所有行加起来就是总数。这个总数随 x 增大只增不减，所以可以二分找“最小的使总数 ≥ k 的 x”，它就是第 k 小的元素。",
    "designKind": "二分答案 + 计数",
    "steps": [
      {
        "t": "问题建模",
        "d": "矩阵元素是集合 { i × j | 1 ≤ i ≤ n，1 ≤ j ≤ m }（按重数计）。定义 count(x) 为矩阵中 ≤ x 的元素个数。要找的第 k 小元素，就是最小的满足 count(x) ≥ k 的 x。"
      },
      {
        "t": "关键观察",
        "d": "固定第 i 行，元素是 i, 2i, …, mi，满足 i × j ≤ x 即 j ≤ x/i，所以这一行贡献 min(m, ⌊x/i⌋) 个。count(x) 随 x 单调不减，具备二分条件。另外，若 x 是最小满足 count(x) ≥ k 的值，则 count(x−1) < k ≤ count(x)，说明恰有元素等于 x，因此 x 一定真实出现在矩阵中，不会二分到“空洞”值。"
      },
      {
        "t": "算法步骤",
        "d": "令 low ← 1、high ← n×m；当 low < high 时取 mid：若 count(mid) ≥ k 则 high ← mid，否则 low ← mid+1；返回 low。统计 count 时枚举行 i = 1..min(n,m)（矩阵转置不改变元素集合，枚举较短的一维更快），累加 min(max(n,m), mid/i)。"
      },
      {
        "t": "正确性说明",
        "d": "二分不变量：答案始终在 [low, high] 中。count(mid) ≥ k 时第 k 小不超过 mid，故 high ← mid；count(mid) < k 时第 k 小大于 mid，故 low ← mid+1。count 单调保证不变量成立。终止时 low = high = x 是最小满足 count ≥ k 的值，由关键观察 x 是矩阵中的真实元素，且 ≤ x 的恰有至少 k 个、< x 的不足 k 个，所以 x 就是第 k 小。"
      }
    ],
    "pseudo": "KthSmallest(n, m, k)\n// 输入：n 行、m 列；矩阵第 i 行第 j 列的元素是 i × j；k 是要求的排名\n// 输出：矩阵中第 k 小的元素\n// 变量说明：low、high 是答案的二分区间；mid 是当前猜测的值\n\nlow ← 1                              // 最小元素是 1×1 = 1\nhigh ← n × m                         // 最大元素是 n×m，答案不会超过它\n\nwhile low < high do                  // 二分找“最小的满足 count(x) ≥ k 的 x”\n    mid ← (low + high) ÷ 2           // 取中点\n    if CountLE(mid, n, m) ≥ k then   // 至少 k 个元素 ≤ mid，答案可能是 mid 或更小\n        high ← mid                   // 收缩右边界（保留 mid）\n    else                             // 不足 k 个，答案一定比 mid 大\n        low ← mid + 1\n\nreturn low                           // 最小的可行值就是第 k 小的元素\n\nCountLE(x, n, m)\n// 统计 n × m 矩阵中有多少个元素 ≤ x\n// 不妨设 n ≤ m（否则交换两者，转置不改变元素集合）\ncnt ← 0\nfor i ← 1 to n do                    // 枚举行号，只枚举较短的一维\n    cnt ← cnt + min(m, x ÷ i)        // 第 i 行里 ≤ x 的有 min(m, ⌊x/i⌋) 个\nreturn cnt                           // 返回 ≤ x 的元素总数",
    "complexity": "时间 O(min(n,m) × log(nm))（每轮统计 O(min(n,m))，二分约 log(nm) 轮）· 空间 O(1)",
    "code": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        long n = sc.nextLong(), m = sc.nextLong(), k = sc.nextLong();\n\n        // 让 rows 是较短的一维，减少每轮统计的循环次数；\n        // 矩阵转置不改变元素集合，所以交换 n、m 不影响答案。\n        long rows = Math.min(n, m);\n        long cols = Math.max(n, m);\n\n        long low = 1, high = n * m;          // n*m 最大 10^10，用 long\n        while (low < high) {\n            long mid = (low + high) / 2;\n            if (countLE(mid, rows, cols) >= k) {\n                high = mid;                  // 至少 k 个 ≤ mid，答案在左半边\n            } else {\n                low = mid + 1;               // 不足 k 个，答案更大\n            }\n        }\n        System.out.println(low);\n    }\n\n    // 统计矩阵中 ≤ x 的元素个数：第 i 行贡献 min(cols, x/i) 个\n    static long countLE(long x, long rows, long cols) {\n        long cnt = 0;\n        for (long i = 1; i <= rows; i++) {\n            cnt += Math.min(cols, x / i);\n        }\n        return cnt;\n    }\n}",
    "result": "输入 `3 3 4`，程序输出：\n3\n解释：矩阵排序后为 1,2,2,3,3,4,6,6,9；count(2) = 3 < 4，count(3) = 5 ≥ 4，最小的满足 count ≥ 4 的值是 3，所以第 4 小是 3。",
    "pitfalls": [
      "n×m 最大 10^10，n、m、k、count 都要用 long；用 int 会在乘法和累加时溢出。",
      "count(x) 统计的是“≤ x”的个数，二分要找最小满足 count ≥ k 的 x，不是找 count 恰好等于 k 的 x。",
      "枚举行时先取 min(n,m) 作为行数、max(n,m) 作为列上限，可把每轮复杂度从 O(n) 降到 O(min(n,m))；交换依据是矩阵转置不改变元素集合。",
      "二分区间必须是 [1, n×m]：k = 1 时答案是 1，k = n×m 时答案是 n×m，区间不能开小。"
    ]
  },
  {
    "id": "ex08",
    "num": 8,
    "title": "验证 IP 地址",
    "source": "NowCoder BM85",
    "type": "字符串与模拟",
    "tags": [
      "字符串",
      "模拟",
      "边界"
    ],
    "problem": "给定一个字符串 s，判断它是合法的 IPv4、合法的 IPv6，还是两者都不是。IPv4 要求恰好 4 段，用点号分隔，每段只含数字、值在 0 到 255 之间，且不能有前导 0（单独的 0 可以）。IPv6 要求恰好 8 段，用冒号分隔，每段 1 到 4 个十六进制字符，允许段内前导 0，但不允许空段、不允许 :: 压缩、也不能超过 4 位。合法就输出对应类型，否则输出 Neither。",
    "input": "一行一个字符串 s（长度不超过 100，不含空格），表示待判定的地址。",
    "output": "输出 IPv4、IPv6 或 Neither 之一。",
    "sampleIn": "172.16.254.1",
    "sampleOut": "IPv4",
    "sampleNote": "172.16.254.1 有 4 段、每段都在 0..255 且无前导 0，是 IPv4；2001:0db8:85a3:0000:0000:8a2e:0370:7334 是 IPv6；256.256.256.256 因每段超过 255，输出 Neither。",
    "idea": "两种格式互斥，可以分别写一个判定函数，先试 IPv4，不成立再试 IPv6。关键是把字符串按分隔符切段后逐段检查：段数、字符集、长度、数值范围、前导 0。切分时要保留空段（split 的第二个参数传 -1），否则 1.2.3.4. 或 :: 末尾的空段会被悄悄吞掉，误判为合法。",
    "designKind": "字符串模拟",
    "steps": [
      {
        "t": "问题建模",
        "d": "输入是一个字符串，输出是三选一的标签。判定条件可以拆成两层：结构层看分隔符和段数，内容层看每段的字符、长度和数值。只有两层都通过，这个字符串才是合法地址。"
      },
      {
        "t": "关键观察",
        "d": "IPv4 用点号分 4 段，IPv6 用冒号分 8 段，两种格式天然互斥，可以独立判断。最容易出错的是切分：普通 split 会丢掉末尾空段，必须保留空串，才能发现 1.2.3.4. 和 2001::1 这类非法输入。"
      },
      {
        "t": "算法步骤",
        "d": "先调 IsIPv4：按点号切分，要求恰好 4 段；每段非空、不超过 3 位、全是数字、无前导 0、转成整数不超过 255。再调 IsIPv6：按冒号切分，要求恰好 8 段；每段长度 1 到 4，每个字符都属于 0-9、a-f、A-F。都不满足就输出 Neither。"
      },
      {
        "t": "正确性说明",
        "d": "IsIPv4 逐条检查了题目给出的全部必要条件，全部满足时该串确实是合法 IPv4，任何一条不满足就直接拒绝，不会漏放。IsIPv6 同理。先判 IPv4 再判 IPv6 不会冲突，因为一个串不可能同时是 4 段点分和 8 段冒号分。三种输出恰好覆盖所有情况。"
      }
    ],
    "pseudo": "ValidateIP(s)\n// 输入：字符串 s，待判定的 IP 地址\n// 输出：\"IPv4\" / \"IPv6\" / \"Neither\"\n// 变量说明：IsIPv4、IsIPv6 是两个子过程，分别判断一种格式\n\nif IsIPv4(s) = true then          // 先按点分格式试 IPv4\n    return \"IPv4\"                 // 4 段都合法，直接确定类型\nif IsIPv6(s) = true then          // IPv4 不成立，再按冒号格式试 IPv6\n    return \"IPv6\"\nreturn \"Neither\"                  // 两种格式都不合法\n\nIsIPv4(s)\n// 输入：字符串 s\n// 输出：true 表示 s 是合法 IPv4\nparts ← split(s, '.', 保留空段)    // 按点号切分，末尾空段也要保留\nif parts 的长度 ≠ 4 then          // IPv4 必须恰好 4 段\n    return false\nfor each p in parts do            // 逐段检查内容\n    if p 为空 或 p 的长度 > 3 then // 空段、超过 3 位都不行\n        return false\n    for each c in p do            // 检查段内每一个字符\n        if c < '0' 或 c > '9' then // 只允许十进制数字\n            return false\n    if p 的长度 > 1 且 p[0] = '0' then // 单独的 0 可以，01 不行\n        return false\n    if 整数(p) > 255 then         // 每段数值必须在 0..255\n        return false\nreturn true                       // 四段全部通过\n\nIsIPv6(s)\n// 输入：字符串 s\n// 输出：true 表示 s 是合法 IPv6\nparts ← split(s, ':', 保留空段)    // 按冒号切分，空段也要保留\nif parts 的长度 ≠ 8 then          // 题面不允许 :: 压缩，必须恰好 8 段\n    return false\nfor each p in parts do            // 逐段检查\n    if p 的长度 < 1 或 p 的长度 > 4 then // 空段、超过 4 位都不行\n        return false\n    for each c in p do            // 检查段内每个字符\n        if c 不属于 0-9、a-f、A-F then // 必须是十六进制字符\n            return false\nreturn true                       // 八段全部通过",
    "complexity": "时间 O(|s|)（每个字符最多被扫描常数次）· 空间 O(|s|)（切分出的各段）",
    "code": "import java.io.*;\n\npublic class Main {\n    // 判断是否为合法 IPv4：4 段、每段纯数字、0..255、无前导 0\n    static boolean isIPv4(String s) {\n        String[] parts = s.split(\"[.]\", -1);   // -1 保留末尾空段，[.] 表示字面点号\n        if (parts.length != 4) return false;\n        for (String p : parts) {\n            if (p.isEmpty() || p.length() > 3) return false; // 空段或超过 3 位\n            for (int i = 0; i < p.length(); i++) {\n                char c = p.charAt(i);\n                if (c < '0' || c > '9') return false;        // 只允许数字\n            }\n            if (p.length() > 1 && p.charAt(0) == '0') return false; // 前导 0\n            int v = Integer.parseInt(p);\n            if (v > 255) return false;                        // 每段 0..255\n        }\n        return true;\n    }\n\n    // 判断是否为合法 IPv6：8 段、每段 1..4 位十六进制、不允许空段\n    static boolean isIPv6(String s) {\n        String[] parts = s.split(\":\", -1);     // -1 保留空段，才能发现 ::\n        if (parts.length != 8) return false;\n        for (String p : parts) {\n            if (p.length() < 1 || p.length() > 4) return false; // 空段或超 4 位\n            for (int i = 0; i < p.length(); i++) {\n                char c = p.charAt(i);\n                boolean hex = (c >= '0' && c <= '9') || (c >= 'a' && c <= 'f')\n                           || (c >= 'A' && c <= 'F');\n                if (!hex) return false;       // 非十六进制字符\n            }\n        }\n        return true;\n    }\n\n    public static void main(String[] args) throws Exception {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        String s = br.readLine();\n        if (s == null) s = \"\";\n        s = s.trim();                          // 去掉首尾空白\n        if (isIPv4(s)) System.out.println(\"IPv4\");\n        else if (isIPv6(s)) System.out.println(\"IPv6\");\n        else System.out.println(\"Neither\");\n    }\n}",
    "result": "输入 `172.16.254.1`，程序输出：\nIPv4\n解释：按点号切成 172、16、254、1 共 4 段，都在 0..255 且没有前导 0。换成 2001:0db8:85a3:0000:0000:8a2e:0370:7334 会输出 IPv6，256.256.256.256 会输出 Neither。",
    "pitfalls": [
      "普通 split 会丢掉末尾空段，必须保留空段，否则 1.2.3.4. 会被误判成 4 段合法。",
      "IPv4 前导 0 只允许单独一个 0，00、01 都不合法；每段长度也不能超过 3。",
      "IPv6 每段允许前导 0（如 0db8），但段长不能超过 4，空段和 :: 压缩都不合法。",
      "十六进制要同时接受小写 a-f 和大写 A-F，不要只写其中一种。"
    ]
  },
  {
    "id": "ex09",
    "num": 9,
    "title": "数据流中的中位数",
    "source": "NowCoder BM48",
    "type": "堆与栈",
    "tags": [
      "大根堆",
      "小根堆",
      "对顶堆"
    ],
    "problem": "依次读入 n 个整数，每读入一个数，就输出当前已读入数据的中位数。数据个数为奇数时取正中间的那个数；为偶数时取中间两个数的平均值，保留两位小数。要求一边读一边输出，不能等全部读完再排序。",
    "input": "第一行一个整数 n（1 ≤ n ≤ 1000）；第二行 n 个整数（0 ≤ val ≤ 1000），用空格分隔。",
    "output": "一行 n 个实数，用空格分隔，第 k 个数表示读入前 k 个数后的中位数，均保留两位小数。",
    "sampleIn": "9\n5 2 3 4 1 6 7 0 8",
    "sampleOut": "5.00 3.50 3.00 3.50 3.00 3.50 4.00 3.50 4.00",
    "sampleNote": "读入 5 时中位数 5.00；读到 5 2 时为 (2+5)/2=3.50；读到 5 2 3 时为 3.00，依此类推。",
    "idea": "中位数只关心中间位置，不关心两侧内部的顺序。于是把已读数据分成两半：较小的一半放进大根堆，堆顶是这一半的最大值；较大的一半放进小根堆，堆顶是这一半的最小值。只要保持两个堆大小平衡，中位数就直接从两个堆顶读出来，插入和查询都是 O(log n)。",
    "designKind": "对顶堆",
    "steps": [
      {
        "t": "问题建模",
        "d": "维护一个动态集合，支持插入一个数、查询当前中位数。中位数定义为：k 为奇数时是第 (k+1)/2 小的数，k 为偶数时是第 k/2 小与第 k/2+1 小的平均值。"
      },
      {
        "t": "关键观察",
        "d": "不需要全体有序，只需要随时知道“较小一半的最大值”和“较大一半的最小值”。大根堆能在 O(1) 给出前者，小根堆能在 O(1) 给出后者。两个堆的大小差不超过 1 时，这两个堆顶就夹住了中位数。"
      },
      {
        "t": "算法步骤",
        "d": "新数不大于大根堆堆顶就进大根堆，否则进小根堆；插入后若大根堆比小根堆多 2 个，就把大根堆顶挪到小根堆；若大根堆比小根堆少，就把小根堆顶挪到大根堆。查询时奇数个取大根堆顶，偶数个取两个堆顶的平均。"
      },
      {
        "t": "正确性说明",
        "d": "规定大根堆元素个数等于小根堆或多 1 个，则大根堆存最小的那一半（奇数时多含正中那个），小根堆存最大的一半。由堆性质，大根堆顶是前半最大值、小根堆顶是后半最小值，正好是中间的两个位置；奇数时大根堆顶就是第 (k+1)/2 小。平衡操作只移动堆顶，不破坏两半的划分，所以每一步查询都正确。"
      }
    ],
    "pseudo": "Insert(num)\n// 输入：num，当前新读入的数\n// 输出：无，把 num 放进合适的堆并恢复平衡\n// 变量说明：small 是大根堆，存较小的一半；large 是小根堆，存较大的一半\nif small 为空 或 num ≤ small 的堆顶 then // 判断新数该归入哪一半\n    small.insert(num)             // 不大于前半最大值，归入较小的一半\nelse\n    large.insert(num)             // 否则归入较大的一半\nif small 的大小 > large 的大小 + 1 then // 大根堆最多只能多 1 个\n    large.insert(small.removeMax()) // 多出 2 个，把大根堆顶挪给小根堆\nelse if small 的大小 < large 的大小 then // 小根堆反而更多\n    small.insert(large.removeMin()) // 把小根堆顶挪回大根堆\n\nGetMedian()\n// 输入：无，读取当前两个堆\n// 输出：当前已读数据的中位数\n// 为什么大根堆可以多一个：\n// 奇数个元素时正中间那个属于较小的一半，放在大根堆顶最容易直接读取\nif small 的大小 = large 的大小 then // 偶数个，中间两个分属两堆\n    return (small 的堆顶 + large 的堆顶) / 2.0 // 取两个堆顶的平均值\nelse\n    return small 的堆顶          // 奇数个，大根堆多一个，堆顶即中位数\n\nSolve(n)\n// 输入：n 以及 n 个待读入的整数\n// 输出：每读一个数就输出一次当前中位数\nfor k ← 1 to n do\n    num ← 读入第 k 个数         // 数据流逐个到达\n    Insert(num)                   // 插入并维护两个堆的平衡\n    输出 GetMedian()，保留两位小数 // 立即回答当前中位数，不等待后续数据",
    "complexity": "时间 O(n log n)（每次插入最多做两次堆调整，每次 O(log n)）· 空间 O(n)（两个堆合计存 n 个数）",
    "code": "import java.util.*;\nimport java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        int n = Integer.parseInt(br.readLine().trim());\n        // 大根堆：存较小的一半；堆顶是这一半的最大值\n        PriorityQueue<Integer> small = new PriorityQueue<>(Collections.reverseOrder());\n        // 小根堆：存较大的一半；堆顶是这一半的最小值\n        PriorityQueue<Integer> large = new PriorityQueue<>();\n\n        StringTokenizer st = new StringTokenizer(br.readLine());\n        for (int k = 1; k <= n; k++) {\n            int num = Integer.parseInt(st.nextToken());\n            // 先按大小把新数放进对应的一半\n            if (small.isEmpty() || num <= small.peek()) {\n                small.offer(num);\n            } else {\n                large.offer(num);\n            }\n            // 平衡：大根堆最多比小根堆多 1 个\n            if (small.size() > large.size() + 1) {\n                large.offer(small.poll());\n            } else if (small.size() < large.size()) {\n                small.offer(large.poll());\n            }\n            // 取中位数\n            if (k % 2 == 1) {                 // 奇数个：大根堆顶\n                System.out.printf(\"%.2f\", (double) small.peek());\n            } else {                          // 偶数个：两个堆顶的平均\n                System.out.printf(\"%.2f\", (small.peek() + large.peek()) / 2.0);\n            }\n            if (k < n) System.out.print(' '); // 数与数之间用空格分隔\n        }\n        System.out.println();\n    }\n}",
    "result": "输入 9 / 5 2 3 4 1 6 7 0 8，程序输出：\n5.00 3.50 3.00 3.50 3.00 3.50 4.00 3.50 4.00\n解释：每读入一个数，大根堆与小根堆的堆顶就夹住当前中位数，奇数取大根堆顶，偶数取两个堆顶平均。",
    "pitfalls": [
      "Java 的 PriorityQueue 默认是小根堆，大根堆要传 Collections.reverseOrder()。",
      "平衡条件是大根堆最多比小根堆多 1 个，不要写成两个堆大小必须相等。",
      "偶数个求平均时要先转成 double，否则整数除法会把 3.5 变成 3。",
      "输出用 %.2f 格式化，数与数之间加空格；不要漏掉最后一个中位数。"
    ]
  },
  {
    "id": "ex10",
    "num": 10,
    "title": "N 皇后问题",
    "source": "NowCoder BM59",
    "type": "回溯",
    "tags": [
      "回溯",
      "约束函数",
      "DFS"
    ],
    "problem": "在 n × n 的棋盘上摆 n 个皇后，要求任意两个皇后不同行、不同列、也不在同一条斜线上。给定整数 n，返回 n 皇后的摆法总数。",
    "input": "一个整数 n（1 ≤ n ≤ 9）。",
    "output": "一个整数，表示合法摆法数。",
    "sampleIn": "4",
    "sampleOut": "2",
    "sampleNote": "四皇后共有 2 种摆法。",
    "idea": "逐行放置皇后：第 t 行只放一个皇后，用 x[t] 记录它所在的列。枚举行内每一列，用约束函数检查是否与前面 t−1 个皇后同列或同斜线；不冲突就递归下一行，冲突就换列。走到底就得到一个完整方案。",
    "designKind": "回溯",
    "steps": [
      {
        "t": "解空间",
        "d": "每个皇后占一行，第 t 行的列号 x[t] ∈ {1,…,n}，所以解空间是一棵 n 叉树（每层 n 个分支），叶子总数 n^n；加上“不同列”的剪枝后，实际只搜索 n! 量级的排列。"
      },
      {
        "t": "搜索策略",
        "d": "深度优先搜索（DFS）。从第 1 行开始，为当前行选择一个列号，进入下一行；能放满 n 行就说明找到一个合法解，计数器加 1 后回溯。"
      },
      {
        "t": "剪枝策略",
        "d": "约束函数 Place(t)：对之前每一行 i（1 ≤ i < t），若 x[i] = x[t]（同列），或 |x[i] − x[t]| = t − i（行差等于列差，说明在同一条 45° 或 135° 斜线上），则当前列不可放，立即剪掉这棵子树。这里只求方案数，没有最优化目标，所以不需要限界函数。"
      },
      {
        "t": "算法实现步骤",
        "d": "全局 count ← 0；调用 Backtrack(1)；Backtrack(t) 中若 t > n 则 count++ 并返回，否则 for j ← 1 to n：x[t] ← j，若 Place(t) 为真则 Backtrack(t+1)。时间复杂度 O(n!)（剪枝后的上界），空间 O(n)。"
      }
    ],
    "pseudo": "NQueens(n)\n// 输入：n，棋盘边长，也是皇后个数\n// 输出：合法摆法总数 count\n// x[t]：第 t 行皇后所在的列号（t 从 1 开始）\n// count：全局计数器，每找到一个完整方案就加 1\ncount ← 0                     // 还没有找到任何方案\nBacktrack(1)                     // 从第 1 行开始放\nreturn count\n\nBacktrack(t)\n// 处理第 t 行：为它选一个不与前 t-1 行冲突的列\nif t > n then                    // 前 n 行都放好了，得到一个合法方案\n    count ← count + 1            // 方案数加一\n    return                       // 回到上一层，继续尝试别的列\nfor j ← 1 to n do                // 枚举第 t 行放在第 j 列\n    x[t] ← j                     // 先试着放\n    if Place(t) then             // 约束函数：检查同列、同斜线\n        Backtrack(t + 1)         // 不冲突，进入下一行继续放\n\nPlace(t)\n// 判断第 t 行皇后放在 x[t] 列，是否与前 1..t-1 行冲突\nfor i ← 1 to t - 1 do          // 逐个检查前面已经放好的皇后\n    if x[i] = x[t] then          // 同一列，冲突\n        return false\n    if |x[i] - x[t]| = t - i then // 行差 = 列差，在同一条斜线上，冲突\n        return false\nreturn true                      // 与前面所有皇后都不冲突",
    "complexity": "时间 O(n!)（n 叉树加剪枝后的量级；最坏上界 O(n^n)）· 空间 O(n)（x 数组与递归栈）",
    "code": "import java.util.*;\n\npublic class Main {\n    static int n, count = 0;\n    static int[] x; // x[t] 表示第 t 行皇后所在的列（1-based）\n\n    // 约束函数：第 t 行放在 x[t] 列，是否和前 t-1 行冲突\n    static boolean place(int t) {\n        for (int i = 1; i < t; i++) {\n            if (x[i] == x[t]) return false;              // 同列\n            if (Math.abs(x[i] - x[t]) == t - i) return false; // 同斜线\n        }\n        return true;\n    }\n\n    static void backtrack(int t) {\n        if (t > n) {          // n 行都放好了\n            count++;\n            return;\n        }\n        for (int j = 1; j <= n; j++) {\n            x[t] = j;         // 试着把第 t 行皇后放在第 j 列\n            if (place(t)) {   // 不冲突才继续\n                backtrack(t + 1);\n            }\n        }\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        n = sc.nextInt();\n        x = new int[n + 1];\n        backtrack(1);\n        System.out.println(count);\n    }\n}",
    "result": "输入 `4`，程序输出：\n2\n解释：四皇后的两种摆法分别在列号 (2,4,1,3) 与 (3,1,4,2)。",
    "pitfalls": [
      "斜线判断用 |x[i] − x[t]| = t − i，行差和列差相等；不要漏掉绝对值。",
      "t > n 是“找到一个解”的边界，不是 t = n；第 n 行放好后还要递归到 n+1 才计数。",
      "只求方案数时不要写“撤销 x[t]”也没关系，因为下一轮会覆盖；但若要求输出棋盘，就必须在回溯后恢复现场。"
    ]
  },
  {
    "id": "ex11",
    "num": 11,
    "title": "矩阵元素查找",
    "source": "NowCoder NC86",
    "type": "二分",
    "tags": [
      "有序矩阵",
      "双指针",
      "排除法"
    ],
    "problem": "给定一个 n 行 m 列的整数矩阵，每行从左到右递增，每列从上到下递增。再给定目标值 target，判断 target 是否在矩阵中；若存在，输出它的行号和列号（从 0 开始），否则输出 -1 -1。要求利用行列有序的性质，不能逐个扫描整个矩阵。",
    "input": "第一行三个整数 n m target（1 ≤ n,m ≤ 1000）；接下来 n 行，每行 m 个整数，保证每行递增、每列递增。",
    "output": "若找到 target，输出一行两个整数 row col（0-based）；找不到输出 -1 -1。",
    "sampleIn": "2 3 2\n1 2 3\n4 5 6",
    "sampleOut": "0 1",
    "sampleNote": "target = 2 位于第 0 行第 1 列，输出 0 1。",
    "idea": "从右上角出发。这个位置很特殊：它是本行最大的数，同时是本列最小的数。当前值比 target 大，说明这一列从它往下只会更大，整列可以排除，往左走；当前值比 target 小，说明这一行从它往左只会更小，整行可以排除，往下走。每走一步排除一行或一列，最多走 n+m 步。",
    "designKind": "有序矩阵搜索",
    "steps": [
      {
        "t": "问题建模",
        "d": "在满足“行递增、列递增”的矩阵中查找一个值，返回任意一个出现位置。可以把过程看成一个判定游戏：每一步都利用单调性，整行或整列地排除候选区域，而不是逐个格子比较。"
      },
      {
        "t": "关键观察",
        "d": "右上角 (r,c) 同时是本行最大值和本列最小值。若 a[r][c] > target，则第 c 列从 r 往下都 ≥ a[r][c] > target，整列不可能，列号减一；若 a[r][c] < target，则第 r 行从 c 往左都 ≤ a[r][c] < target，整行不可能，行号加一。"
      },
      {
        "t": "算法步骤",
        "d": "初始化 r = 0、c = m-1。循环条件 r < n 且 c ≥ 0：相等就输出 r c 并结束；大于 target 就 c 减一；小于 target 就 r 加一。循环结束仍未找到，输出 -1 -1。"
      },
      {
        "t": "正确性说明",
        "d": "每次排除的都是由单调性可证明不可能包含 target 的整行或整列，不会误删答案。只要 target 存在，它所在的行和列就不会被排除，指针迟早到达它；每步都会缩小候选区域，所以循环一定终止。因此找到时位置正确，找不到时确实不存在。"
      }
    ],
    "pseudo": "SearchMatrix(a, n, m, target)\n// 输入：a[0..n-1][0..m-1] 行列均递增的矩阵；n 行数、m 列数；target 目标值\n// 输出：target 的位置 (row, col)，下标从 0 开始；不存在输出 (-1, -1)\n// 变量说明：r 当前行号，c 当前列号，从右上角出发（与输出一样用 0-based）\nr ← 0                            // 从第 0 行开始\nc ← m - 1                        // 从最后一列开始，即右上角\nwhile r < n 且 c ≥ 0 do          // 指针还在矩阵范围内\n    if a[r][c] = target then     // 正好命中目标\n        return (r, c)            // 返回 0-based 行列号\n    else if a[r][c] > target then\n        c ← c - 1                // 本列从 r 往下都更大，整列排除，往左走\n    else\n        r ← r + 1                // 本行从 c 往左都更小，整行排除，往下走\nreturn (-1, -1)                  // 走到边界外还没找到，说明不存在",
    "complexity": "时间 O(n+m)（每步 r 加一或 c 减一，最多走 n+m 步）· 空间 O(1)（只用两个指针）",
    "code": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt(), m = sc.nextInt(), target = sc.nextInt();\n        int[][] a = new int[n][m];\n        for (int i = 0; i < n; i++)\n            for (int j = 0; j < m; j++)\n                a[i][j] = sc.nextInt();\n\n        int r = 0, c = m - 1;          // 从右上角出发\n        while (r < n && c >= 0) {\n            if (a[r][c] == target) {\n                System.out.println(r + \" \" + c);  // 0-based 行列号\n                return;\n            } else if (a[r][c] > target) {\n                c--;                    // 当前列下面的都更大，往左走\n            } else {\n                r++;                    // 当前行左边的都更小，往下走\n            }\n        }\n        System.out.println(\"-1 -1\");    // 走完都没找到\n    }\n}",
    "result": "输入 2 3 2 / 1 2 3 / 4 5 6，程序输出：\n0 1\n解释：从右上角 a[0][2]=3 出发，3>2 往左到 a[0][1]=2，命中，输出 0 1。",
    "pitfalls": [
      "必须从右上角或左下角出发；从左上角出发两个方向都变大，无法排除。",
      "行列下标是 0-based，输出不要额外加 1。",
      "要先判断相等再决定往哪走，否则可能把答案所在的行列提前排除。",
      "循环条件是 r < n 且 c ≥ 0，两个边界缺一不可。"
    ]
  },
  {
    "id": "ex12",
    "num": 12,
    "title": "矩阵的最小路径和",
    "source": "NowCoder BM68",
    "type": "动态规划",
    "tags": [
      "DP",
      "矩阵",
      "路径"
    ],
    "problem": "给定一个 n 行 m 列的非负整数矩阵 a，从左上角出发，每次只能向右或向下走，到达右下角。路径上所有数字累加起来就是路径和，求所有路径中最小的路径和。",
    "input": "第一行两个整数 n m（1 ≤ n,m ≤ 500）；接下来 n 行，每行 m 个整数（0 ≤ a[i][j] ≤ 100）。",
    "output": "一个整数，表示最小路径和。",
    "sampleIn": "4 4\n1 3 5 9\n8 1 3 4\n5 0 6 1\n8 8 4 0",
    "sampleOut": "12",
    "sampleNote": "最小路径：1 → 3 → 1 → 0 → 6 → 1 → 0，和为 12。",
    "idea": "到达格子 (i,j) 的最后一步只能从上面 (i−1,j) 或左边 (i,j−1) 来。想让到 (i,j) 的和最小，就应该选这两条来路中路径和更小的那个，再加上当前格子的值。第一行只能从左边来，第一列只能从上边来，先单独处理好，其余格子按行、列顺序递推。",
    "designKind": "动态规划",
    "steps": [
      {
        "t": "核心目标",
        "d": "在所有只向右、向下的路径中，找一条从 (1,1) 到 (n,m) 的路径，使路径上数字之和最小。"
      },
      {
        "t": "定义子问题",
        "d": "设 dp[i][j] 表示从起点 (1,1) 走到格子 (i,j) 时能取得的最小路径和。原问题的答案就是 dp[n][m]。"
      },
      {
        "t": "最优子结构",
        "d": "任何一条到 (i,j) 的最优路径，它到达 (i−1,j) 或 (i,j−1) 的那一段也一定是最优的。否则把那段换成更优的走法，整条路径会更小，与“最优”矛盾。因此可以用两个子问题的最优值推出当前最优值。"
      },
      {
        "t": "递推公式",
        "d": "dp[1][1] = a[1][1]；第一行 dp[1][j] = dp[1][j−1] + a[1][j]；第一列 dp[i][1] = dp[i−1][1] + a[i][1]；其余 dp[i][j] = a[i][j] + min(dp[i−1][j], dp[i][j−1])。"
      },
      {
        "t": "自底向上计算",
        "d": "按 i 从 1 到 n、j 从 1 到 m 的顺序填表。计算 dp[i][j] 时，dp[i−1][j] 和 dp[i][j−1] 都已经算好，满足依赖顺序。"
      },
      {
        "t": "构造最优解",
        "d": "从 dp[n][m] 反向推：若 dp[i−1][j] < dp[i][j−1] 说明最后一步是从上面来的，令 i ← i−1；否则从左边来，令 j ← j−1。一路走到 (1,1)（到第一行后只能向左，到第一列后只能向上），把经过的格子逆序输出，就是一条最小路径（本题只要求路径和，可省略此步）。"
      }
    ],
    "pseudo": "MinPathSum(a, n, m)\n// 输入：a[1..n][1..m] 非负整数矩阵；n 行数，m 列数\n// 输出：从 (1,1) 走到 (n,m) 的最小路径和\n// dp[i][j]：从起点走到格子 (i,j) 时能得到的最小路径和\ndp[1][1] ← a[1][1]                    // 起点：路径和就是起点数字本身\n\nfor j ← 2 to m do                     // 第一行：只能一路从左边走过来\n    dp[1][j] ← dp[1][j-1] + a[1][j]\n\nfor i ← 2 to n do                     // 第一列：只能一路从上边走过来\n    dp[i][1] ← dp[i-1][1] + a[i][1]\n\nfor i ← 2 to n do                     // 其余格子：从上或从左转移\n    for j ← 2 to m do                 // 逐列填表\n        dp[i][j] ← a[i][j] + min(dp[i-1][j], dp[i][j-1])   // 上方/左方取较小值\n        // 上面来 vs 左边来，取路径和更小的那条，再加当前格子的值\n\nreturn dp[n][m]                       // 右下角的最优值就是答案",
    "complexity": "时间 O(nm)（每个格子算一次）· 空间 O(nm)，可用一维数组滚动优化到 O(m)",
    "code": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt(), m = sc.nextInt();\n        int[][] a = new int[n][m];\n        for (int i = 0; i < n; i++)\n            for (int j = 0; j < m; j++)\n                a[i][j] = sc.nextInt();\n\n        int[][] dp = new int[n][m];\n        dp[0][0] = a[0][0];                       // 起点\n        for (int j = 1; j < m; j++)               // 第一行\n            dp[0][j] = dp[0][j - 1] + a[0][j];\n        for (int i = 1; i < n; i++)               // 第一列\n            dp[i][0] = dp[i - 1][0] + a[i][0];\n\n        for (int i = 1; i < n; i++) {\n            for (int j = 1; j < m; j++) {\n                dp[i][j] = a[i][j] + Math.min(dp[i - 1][j], dp[i][j - 1]);\n            }\n        }\n        System.out.println(dp[n - 1][m - 1]);\n    }\n}",
    "result": "输入样例，程序输出：\n12\n解释：dp 表右下角为 12，对应路径 1→3→1→0→6→1→0。",
    "pitfalls": [
      "第一行、第一列没有“两个方向可选”，必须先单独初始化，不能直接套 min 公式。",
      "题目说的 n 行 m 列，代码里下标从 0 开始，答案是 dp[n-1][m-1]。",
      "滚动数组优化时只能保留一行 dp，且 j 必须从左往右更新；写成二维表最稳妥。"
    ]
  },
  {
    "id": "ex13",
    "num": 13,
    "title": "表达式求值",
    "source": "NowCoder 表达式求值",
    "type": "堆与栈",
    "tags": [
      "双栈",
      "表达式",
      "括号"
    ],
    "problem": "给定一个只包含非负整数、加号、减号、乘号和括号的表达式字符串，求它的整数值。表达式长度不超过 100，保证合法，且结果在 int 范围内。运算符优先级为乘法高于加减，括号可以任意嵌套；题目不出现一元负号，减号只作二元运算符使用。",
    "input": "一行一个字符串 s（长度 ≤ 100），只含数字、+、-、*、(、)，不含空格。",
    "output": "一个整数，表示表达式的值。",
    "sampleIn": "(2*(3+4))-5",
    "sampleOut": "9",
    "sampleNote": "先算括号内 3+4=7，再算 2*7=14，最后 14-5=9。",
    "idea": "用两个栈：数字栈 nums 保存操作数，运算符栈 ops 保存还没运算的运算符。读到数字就压 nums；读到左括号直接压 ops 作为分界；读到右括号就把 ops 弹到左括号为止；读到运算符时，先把栈顶所有优先级不低于它的运算做掉，再压栈。这样任何时刻栈内优先级都是从低到高，最后清空 ops 即得结果。",
    "designKind": "双栈",
    "steps": [
      {
        "t": "问题建模",
        "d": "表达式求值本质是按优先级和括号确定运算顺序。可以把它看成“延迟计算”：暂时不知道右边还有没有更高优先级的运算，就先把运算符存起来，等确定了再算。"
      },
      {
        "t": "关键观察",
        "d": "括号内的子表达式必须先算完，左括号正好可以作为运算符栈的挡板，遇到右括号只清算到左括号。同级运算符从左到右结合，所以新运算符入栈前，栈顶优先级大于等于它的都必须先算。"
      },
      {
        "t": "算法步骤",
        "d": "扫描字符串。数字要连续读完整个多位数再压栈；左括号直接压栈；右括号循环 Apply 直到栈顶是左括号，再弹出左括号；遇到加减乘，先循环 Apply 掉栈顶优先级不低于当前的运算符，再压入当前运算符。扫描结束后继续 Apply 直到运算符栈空，数字栈剩下的唯一值就是答案。"
      },
      {
        "t": "正确性说明",
        "d": "不变式是：运算符栈从底到顶优先级严格递增（括号除外），且每个运算符左边的操作数都已就绪。入栈前弹掉所有不低于当前优先级的运算符，保证先算高优先级、同级从左到右；右括号弹到左括号，保证括号内先算。因此每次 Apply 都是当前最早可以确定的运算，最终结果与通常的运算顺序一致。"
      }
    ],
    "pseudo": "Evaluate(s)\n// 输入：字符串 s，只含非负整数、+ - * 和括号\n// 输出：表达式的整数值\n// 变量说明：nums 数字栈；ops 运算符栈；i 扫描下标；x 当前读到的多位数\nnums ← 空栈  ;  ops ← 空栈       // 两个栈都从空开始\ni ← 0                            // 从字符串第一个字符开始扫描\nwhile i < s 的长度 do            // 从左到右扫描每个字符\n    c ← s[i]                     // 取出当前字符\n    if c 是数字 then             // 处理一个多位数\n        x ← 0\n        while i < 长度 且 s[i] 是数字 do\n            x ← x * 10 + 数字值(s[i]) // 逐位拼出完整整数\n            i ← i + 1            // 数字内部继续往后走\n        nums.push(x)             // 多位数整体压入数字栈\n        continue                 // 下标已停在数字后，直接进入下一轮\n    else if c = '(' then\n        ops.push(c)              // 左括号入栈，作为括号分界\n    else if c = ')' then\n        while ops 栈顶 ≠ '(' do  // 清算括号内的所有运算\n            Apply(ops, nums)     // 每次算掉栈顶一个运算符\n        ops.pop()                // 弹出左括号本身\n    else                         // c 是 + - * 之一\n        while ops 非空 且 ops 栈顶 ≠ '('\n              且 优先级(ops 栈顶) ≥ 优先级(c) do\n            Apply(ops, nums)     // 先算优先级不低于当前的运算\n        ops.push(c)              // 当前运算符入栈\n    i ← i + 1                    // 处理下一个字符\n\nwhile ops 非空 do                // 表达式扫完，清算剩余运算符\n    Apply(ops, nums)\nreturn nums 栈顶                  // 数字栈唯一剩下的就是结果\n\nApply(ops, nums)\n// 输入：两个栈，栈顶分别是一个运算符和它的右操作数\n// 输出：无，把运算结果压回数字栈\nop ← ops.pop()                    // 取出栈顶运算符\nb ← nums.pop()                    // 先弹出的是右操作数\na ← nums.pop()                    // 后弹出的是左操作数\nif op = '+' then nums.push(a + b) // 加法\nelse if op = '-' then nums.push(a - b) // 减法\nelse nums.push(a * b)             // 剩下的就是乘法",
    "complexity": "时间 O(|s|)（每个字符进出栈常数次）· 空间 O(|s|)（两个栈的深度）",
    "code": "import java.util.*;\n\npublic class Main {\n    // 优先级：乘法高于加减；括号单独处理\n    static int prec(char op) {\n        if (op == '*') return 2;\n        if (op == '+' || op == '-') return 1;\n        return 0;\n    }\n\n    // 弹出两个数和一个运算符，算出结果压回数字栈\n    static void apply(ArrayDeque<Long> nums, ArrayDeque<Character> ops) {\n        long b = nums.pop();               // 先弹出的是右操作数\n        long a = nums.pop();\n        char op = ops.pop();\n        long res = 0;\n        if (op == '+') res = a + b;\n        else if (op == '-') res = a - b;\n        else if (op == '*') res = a * b;\n        nums.push(res);\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.nextLine().replace(\" \", \"\"); // 去掉可能存在的空格\n        ArrayDeque<Long> nums = new ArrayDeque<>();     // 数字栈，用 long 防中间溢出\n        ArrayDeque<Character> ops = new ArrayDeque<>(); // 运算符栈\n\n        for (int i = 0; i < s.length(); i++) {\n            char c = s.charAt(i);\n            if (c >= '0' && c <= '9') {\n                long x = 0;                // 处理多位数：连续读完整段数字\n                while (i < s.length() && s.charAt(i) >= '0' && s.charAt(i) <= '9') {\n                    x = x * 10 + (s.charAt(i) - '0');\n                    i++;\n                }\n                i--;                       // 外层 for 还会加 1，先退回来\n                nums.push(x);\n            } else if (c == '(') {\n                ops.push(c);               // 左括号直接压栈，作为分界\n            } else if (c == ')') {\n                while (ops.peek() != '(') apply(nums, ops); // 算到左括号为止\n                ops.pop();                 // 弹出左括号\n            } else {                       // + - *\n                while (!ops.isEmpty() && ops.peek() != '('\n                       && prec(ops.peek()) >= prec(c)) {\n                    apply(nums, ops);      // 栈顶优先级不低于当前，先算\n                }\n                ops.push(c);               // 再把当前运算符压栈\n            }\n        }\n        while (!ops.isEmpty()) apply(nums, ops); // 清空剩余运算符\n        System.out.println(nums.peek());         // 题目保证最终结果在 int 范围内\n    }\n}",
    "result": "输入 `(2*(3+4))-5`，程序输出：\n9\n解释：遇到右括号先算 3+4=7，再乘 2 得 14，最后减 5 得 9。",
    "pitfalls": [
      "多位数必须循环读完再压栈，不能一位一位地压。",
      "遇到右括号时不能把左括号也 Apply 掉，要停在左括号再单独弹出。",
      "弹栈条件是栈顶优先级大于等于当前运算符，这样同级运算才能从左到右。",
      "题目不含一元负号，不要额外写负号特判；若输入有空格应先去掉。"
    ]
  },
  {
    "id": "ex14",
    "num": 14,
    "title": "三数之和",
    "source": "NowCoder BM54",
    "type": "双指针与链表",
    "tags": [
      "排序",
      "双指针",
      "去重"
    ],
    "problem": "给定 n 个整数，找出所有满足 a + b + c = 0 的三元组。要求三元组内部按非降序排列，输出时按字典序从小到大，且解集中不能出现重复的三元组。n 可以为 0，此时没有解。",
    "input": "第一行一个整数 n（0 ≤ n ≤ 1000）；第二行 n 个整数（|val| ≤ 100），用空格分隔。n = 0 时第二行为空。",
    "output": "每行一个三元组，三个数用空格分隔，按字典序输出；无解时什么也不输出。",
    "sampleIn": "6\n-10 0 10 20 -10 -40",
    "sampleOut": "-10 -10 20\n-10 0 10",
    "sampleNote": "排序后为 -40 -10 -10 0 10 20，只有 -10 + -10 + 20 和 -10 + 0 + 10 两组解。",
    "idea": "先排序，这样三元组天然有序，重复元素也挨在一起。固定第一个数 a[i]，问题变成在 i 右边找两个数之和等于 -a[i]，用左右双指针从两端向中间夹。和太小就左指针右移，和太大就右指针左移。i、左指针、右指针在移动时都跳过相同的值，保证解不重复。总时间 O(n^2)。",
    "designKind": "排序 + 双指针",
    "steps": [
      {
        "t": "问题建模",
        "d": "在数组中找所有不重复的三元组 (a,b,c)，满足 a+b+c=0，且三元组内部非降序。排序后只需枚举 a ≤ b ≤ c 的组合，答案自然按字典序排列。"
      },
      {
        "t": "关键观察",
        "d": "排序后固定 a[i]，在区间 [i+1, n-1] 中找两数之和为 -a[i]。该区间也是有序的，双指针的和具有单调性：左指针右移和变大，右指针左移和变小，因此不会漏解。重复解只可能来自相同的数值，跳过相邻相等元素即可。"
      },
      {
        "t": "算法步骤",
        "d": "排序；i 从 0 到 n-3，若 i>0 且 a[i]=a[i-1] 就跳过；令 L=i+1、R=n-1，当 L<R 时计算 sum：等于 0 就输出并跳过 L、R 方向的重复值后同时收缩；小于 0 则 L 加一；大于 0 则 R 减一。"
      },
      {
        "t": "正确性说明",
        "d": "对每个 i，双指针在有序区间中完整检查了所有可能的 (L,R) 组合：当前和偏小，只有增大 L 才可能凑到 0；偏大只有减小 R 才可能凑到 0，被跳过的组合由单调性可知同样不可能。排序保证 a[i] 是三元组最小值，每个三元组只会在其最小值处被枚举一次；跳过重复值后，相同数值不会产生重复答案。因此输出恰好是所有不重复解。"
      }
    ],
    "pseudo": "ThreeSum(a, n)\n// 输入：a[1..n] 整数数组；n 元素个数（n 可以为 0）\n// 输出：所有和为 0 的不重复三元组，按字典序\n// 变量说明：i 固定第一个数；L、R 是在 i 右侧找另外两个数的左右指针\nsort(a)                          // 升序排序，三元组天然非降序，重复值相邻\nif n < 3 then return             // 不足 3 个数，不可能组成三元组\n\nfor i ← 1 to n - 2 do            // 第一个数最多取到倒数第 3 个\n    if i > 1 且 a[i] = a[i-1] then\n        continue                 // 第一个数重复，之前已经枚举过，跳过\n    L ← i + 1                    // 左指针从 i 的下一个开始\n    R ← n                        // 右指针从末尾开始\n    while L < R do               // 在 i 右侧的有序区间里夹逼\n        sum ← a[i] + a[L] + a[R] // 计算当前三元组的和\n        if sum = 0 then          // 正好凑成 0\n            输出 (a[i], a[L], a[R]) // 得到一个合法三元组\n            while L < R 且 a[L] = a[L+1] do\n                L ← L + 1        // 跳过重复的左值，避免重复解\n            while L < R 且 a[R] = a[R-1] do\n                R ← R - 1        // 跳过重复的右值\n            L ← L + 1            // 左右同时向中间收缩\n            R ← R - 1\n        else if sum < 0 then\n            L ← L + 1            // 和太小，左指针右移让和变大\n        else\n            R ← R - 1            // 和太大，右指针左移让和变小\n\nreturn                           // 无解时自然什么也不输出",
    "complexity": "时间 O(n^2)（排序 O(n log n)，外层 n 次、内层双指针合计走 O(n)）· 空间 O(1)（不计答案与排序所需栈）",
    "code": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;          // 防御：没有输入\n        int n = sc.nextInt();\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) a[i] = sc.nextInt();\n        if (n < 3) return;                     // 不足 3 个数，无解\n\n        Arrays.sort(a);                        // 排序后才能用双指针\n        StringBuilder sb = new StringBuilder();\n        for (int i = 0; i + 2 < n; i++) {\n            if (i > 0 && a[i] == a[i - 1]) continue; // 跳过重复的第一个数\n            int L = i + 1, R = n - 1;\n            while (L < R) {\n                int sum = a[i] + a[L] + a[R];\n                if (sum == 0) {\n                    sb.append(a[i]).append(' ').append(a[L]).append(' ')\n                      .append(a[R]).append('\\n');\n                    // 跳过重复的第二个数\n                    while (L < R && a[L] == a[L + 1]) L++;\n                    // 跳过重复的第三个数\n                    while (L < R && a[R] == a[R - 1]) R--;\n                    L++;\n                    R--;\n                } else if (sum < 0) {\n                    L++;                       // 和太小，左指针右移增大\n                } else {\n                    R--;                       // 和太大，右指针左移减小\n                }\n            }\n        }\n        System.out.print(sb.toString());\n    }\n}",
    "result": "输入 6 / -10 0 10 20 -10 -40，程序输出：\n-10 -10 20\n-10 0 10\n解释：排序后固定 -10，双指针先找到 -10 与 20，再找到 0 与 10；其余固定值都无法凑出 0。",
    "pitfalls": [
      "三个地方都要去重：i、L、R。只去重 i 仍会产生重复三元组。",
      "去重比较的是排序后的相邻元素，不是原数组中的位置。",
      "双指针方向不要写反：和小于 0 才右移 L，和大于 0 才左移 R。",
      "n < 3 要直接返回，避免数组越界；n = 0 时第二行没有数。"
    ]
  },
  {
    "id": "ex15",
    "num": 15,
    "title": "买卖股票的最好时机（一）",
    "source": "NowCoder BM80",
    "type": "贪心",
    "tags": [
      "一次遍历",
      "历史最低价",
      "贪心"
    ],
    "problem": "给定一支股票连续 n 天的价格。你最多只能买入一次、卖出一次，而且必须先买后卖，同一时间最多持有一股。求一次买卖能获得的最大收益；如果怎么操作都赚不到钱，输出 0。",
    "input": "第一行一个整数 n（0 ≤ n ≤ 10^5）；第二行 n 个整数，表示每天的价格（0 ≤ 价格 ≤ 10^4）。n = 0 时第二行为空。",
    "output": "一个整数，表示最大收益；无法获利时输出 0。",
    "sampleIn": "6\n7 1 5 3 6 4",
    "sampleOut": "5",
    "sampleNote": "第 2 天价格 1 买入，第 5 天价格 6 卖出，收益 6 − 1 = 5。",
    "idea": "一次买卖的收益就是“卖出价 − 买入价”，且买入日必须在卖出日之前。枚举所有买卖配对要 O(n^2)，太慢。换一个角度：固定今天卖出，那么买入价越低越好，所以只要记住前面出现过的最低价，用今天的价格减它，就能得到“今天卖”的最好收益。扫一遍取最大值即可。",
    "designKind": "一次遍历",
    "steps": [
      {
        "t": "观察问题特征",
        "d": "收益只由一对“买日 j、卖日 i（j < i）”决定，值为 prices[i] − prices[j]。要让差值最大，在卖出日 i 确定时，买入价 prices[j] 越小越好；同时买入必须发生在 i 之前。题目只要求最大收益，不要求输出具体日期。"
      },
      {
        "t": "提出贪心策略",
        "d": "从左到右扫描，维护 minPrice 表示“第 1 天到当前天见过的最低价格”。对每一天 i，先假设今天卖出，用 prices[i] − minPrice 更新答案 best；再用 prices[i] 去更新 minPrice。这样每个卖出日都配上了它之前的最低价。"
      },
      {
        "t": "证明策略正确性",
        "d": "设真正的最优解是第 j 天买、第 i 天卖（j < i）。扫描到第 i 天时，minPrice 是前 i 天（含第 i 天）的最低价，必有 minPrice ≤ prices[j]，所以 prices[i] − minPrice ≥ prices[i] − prices[j]，即贪心在第 i 天算出的收益不小于最优解。另一方面，贪心用的 minPrice 一定来自某个早于 i 的真实价格，所以算出的收益又是一个合法方案的收益，不会超过最优值。两边夹住，best 正好等于最优收益。"
      },
      {
        "t": "算法实现步骤",
        "d": "特判 n ≤ 1 直接返回 0；令 minPrice ← prices[1]，best ← 0；for i ← 2 to n：best ← max(best, prices[i] − minPrice)，再 minPrice ← min(minPrice, prices[i])；最后返回 best。只扫一遍，时间 O(n)，空间 O(1)。"
      }
    ],
    "pseudo": "MaxProfit(prices, n)\n// 输入：prices[1..n] 为每天股票价格；n 为天数\n// 输出：最多一次买卖的最大收益，赚不到钱时返回 0\n// 变量：minPrice 是前 i 天出现过的最低买入价\n//       best 是到目前为止能获得的最大收益\nif n ≤ 1 then\n    return 0                      // 不足两天，无法完成一次买卖\nminPrice ← prices[1]              // 第 1 天只能作为买入价\nbest ← 0                          // 收益初始为 0，表示可以选择不交易\n\nfor i ← 2 to n do                 // 枚举每一个“卖出日”\n    best ← max(best, prices[i] - minPrice)\n    // 以今天价格卖出，减去此前最低价，更新最大收益\n    if prices[i] < minPrice then\n        minPrice ← prices[i]      // 今天价格更低，更新历史最低买入价\n    // 注意：先算收益再更新 minPrice，保证买入日早于卖出日\n\nreturn best                       // best 即一次买卖的最大收益",
    "complexity": "时间 O(n)（只需一次遍历）· 空间 O(1)（只用了 minPrice 和 best 两个变量）",
    "code": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        if (n == 0) {                 // 没有交易日，收益为 0\n            System.out.println(0);\n            return;\n        }\n        int[] prices = new int[n];\n        for (int i = 0; i < n; i++) prices[i] = sc.nextInt();\n\n        int minPrice = prices[0];     // 历史最低买入价\n        int best = 0;                 // 最大收益，允许不交易\n        for (int i = 1; i < n; i++) {\n            best = Math.max(best, prices[i] - minPrice); // 今天卖出\n            minPrice = Math.min(minPrice, prices[i]);    // 更新最低价\n        }\n        System.out.println(best);\n    }\n}",
    "result": "输入 `6` / `7 1 5 3 6 4`，程序输出：\n5\n解释：第 2 天价格 1 是历史最低价，第 5 天价格 6 卖出，6 − 1 = 5，是全部买卖配对中的最大差值。",
    "pitfalls": [
      "必须先计算收益再更新 minPrice，否则可能用当天价格同时当买入价和卖出价，逻辑上虽然收益 0 不影响答案，但写反容易在变式题出错。",
      "best 初值是 0，不是 prices[1] 或 −1；题目要求不能获利时返回 0。",
      "n = 0 时没有第二行，必须特判，不能让程序去读价格。"
    ]
  },
  {
    "id": "ex16",
    "num": 16,
    "title": "买卖股票的最好时机（二）",
    "source": "NowCoder BM81",
    "type": "贪心",
    "tags": [
      "贪心累加",
      "上升段",
      "多次交易"
    ],
    "problem": "给定一支股票连续 n 天的价格。你可以进行任意多笔交易，但同一时间最多持有一股，买入前必须先把手上的股票卖掉。求能获得的最大收益；如果赚不到钱，输出 0。",
    "input": "第一行一个整数 n（0 ≤ n ≤ 10^5）；第二行 n 个整数，表示每天的价格（0 ≤ 价格 ≤ 10^4）。n = 0 时第二行为空。",
    "output": "一个整数，表示最大收益；无法获利时输出 0。",
    "sampleIn": "6\n7 1 5 3 6 4",
    "sampleOut": "7",
    "sampleNote": "第 2 天 1 买入、第 3 天 5 卖出赚 4；第 4 天 3 买入、第 5 天 6 卖出赚 3，共 7。",
    "idea": "交易次数不受限，任何一段上涨都能拆成“相邻两天的小涨”来吃。只要明天比今天贵，就今天买、明天卖，把差价装进口袋；跌了就空仓不动。把所有正的相邻差价加起来，就是全部上升段的总高度，也就是最大收益。",
    "designKind": "贪心累加",
    "steps": [
      {
        "t": "观察问题特征",
        "d": "多笔交易不能重叠（同一时间只能持一股），所以总收益等于各笔收益之和。一笔从第 a 天买到第 b 天的收益 prices[b] − prices[a]，可以拆成相邻差之和 (prices[a+1]−prices[a]) + … + (prices[b]−prices[b−1])。价格折线里只有上升段贡献正数。"
      },
      {
        "t": "提出贪心策略",
        "d": "遍历相邻两天：若 prices[i] > prices[i−1]，就把差值 prices[i] − prices[i−1] 累加到 total；否则跳过。等价于在每一段连续上涨的第一天买入、最后一天卖出，把整段涨幅完整吃掉。"
      },
      {
        "t": "证明策略正确性",
        "d": "用拆分与交换论证。任取一个合法交易方案，其中一笔从 a 天持有到 b 天，收益 prices[b] − prices[a] 等于区间内所有相邻差之和，而它不超过该区间内所有“正相邻差”之和。各笔交易时间不重叠，因此把所有交易加起来，总收益不超过全序列所有正相邻差之和，即贪心值。另一方面，贪心可以真的实现：对每个 prices[i] > prices[i−1]，第 i−1 天买、第 i 天卖，卖完当天还能再买，交易合法且正好得到这些正差之和。所以贪心既是不超过最优的上界，又能达到，必为最优。"
      },
      {
        "t": "算法实现步骤",
        "d": "若 n ≤ 1 返回 0；total ← 0；for i ← 2 to n：若 prices[i] > prices[i−1]，total ← total + (prices[i] − prices[i−1])；返回 total。一次遍历，时间 O(n)，空间 O(1)。"
      }
    ],
    "pseudo": "MaxProfitII(prices, n)\n// 输入：prices[1..n] 为每天股票价格；n 为天数\n// 输出：任意多笔不重叠交易能获得的最大收益\n// 变量：total 累计所有上升日的差价之和\nif n ≤ 1 then\n    return 0                       // 不足两天，无法交易\ntotal ← 0                          // 收益从 0 开始，允许一直空仓\n\nfor i ← 2 to n do                  // 比较相邻两天，找每一小段上涨\n    if prices[i] > prices[i-1] then    // 只处理上涨的两天\n        // 今天比昨天贵，就昨天买今天卖，赚这段差价\n        total ← total + (prices[i] - prices[i-1])\n    // 否则价格下跌，空仓不动，不产生收益\n\nreturn total                       // 所有正相邻差之和就是最大收益",
    "complexity": "时间 O(n)（一次遍历相邻差价）· 空间 O(1)（只用 total 一个累加变量）",
    "code": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        if (n == 0) {\n            System.out.println(0);\n            return;\n        }\n        int[] prices = new int[n];\n        for (int i = 0; i < n; i++) prices[i] = sc.nextInt();\n\n        int total = 0;\n        for (int i = 1; i < n; i++) {\n            if (prices[i] > prices[i - 1]) {   // 只吃上涨的差价\n                total += prices[i] - prices[i - 1];\n            }\n        }\n        System.out.println(total);\n    }\n}",
    "result": "输入 `6` / `7 1 5 3 6 4`，程序输出：\n7\n解释：相邻差分为 −6、+4、−2、+3、−2，只累加正数 4 + 3 = 7，对应 1→5 和 3→6 两笔交易。",
    "pitfalls": [
      "只能累加正的相邻差价，下跌时不能减，否则会把已经赚到的钱扣掉。",
      "卖出当天可以再买入，所以“1 买 5 卖、3 买 6 卖”是合法的，不要误以为两笔交易之间必须空一天。",
      "收益可能为 0（价格单调不涨），total 初值设 0 即可，不要初始化为负无穷。"
    ]
  },
  {
    "id": "ex17",
    "num": 17,
    "title": "买卖股票的最好时机（三）",
    "source": "NowCoder BM82",
    "type": "动态规划",
    "tags": [
      "DP",
      "状态机",
      "两次交易"
    ],
    "problem": "给定一支股票连续 n 天的价格。你最多可以完成两笔交易，买入前必须先把之前的股票卖掉，同一时间最多持有一股，也可以选择不交易。求能获得的最大收益；赚不到钱时输出 0。",
    "input": "第一行一个整数 n（0 ≤ n ≤ 10^5）；第二行 n 个整数，表示每天的价格（0 ≤ 价格 ≤ 10^4）。n = 0 时第二行为空。",
    "output": "一个整数，表示最多两笔交易的最大收益。",
    "sampleIn": "8\n3 3 5 0 0 3 1 4",
    "sampleOut": "6",
    "sampleNote": "第 4 天价格 0 买入、第 6 天价格 3 卖出赚 3；第 7 天价格 1 买入、第 8 天价格 4 卖出赚 3，共 6。",
    "idea": "把“手上有多少钱、处在第几笔交易的哪个阶段”做成四个状态：第一次买入后、第一次卖出后、第二次买入后、第二次卖出后。每天用当天的价格去更新这四个状态，取最大值。因为状态只有 4 个，扫一遍就能得到答案，不用枚举两笔交易的分界点。",
    "designKind": "动态规划",
    "steps": [
      {
        "t": "核心目标",
        "d": "在“最多两笔、不重叠、先卖后买”的约束下，选择若干次买卖，使总收益最大；允许一笔都不做，答案为 0。"
      },
      {
        "t": "定义子问题",
        "d": "处理完第 i 天后，用四个值描述最优状态：buy1 是第一次买入后手里的最大现金（买入花钱，所以是负数），sell1 是第一次卖出后的最大现金，buy2 是第二次买入后的最大现金，sell2 是第二次卖出后的最大现金。原问题答案是 sell2。"
      },
      {
        "t": "最优子结构",
        "d": "第 i 天的 buy2 要么延续第 i−1 天的持仓状态，要么在第 i 天用“第一次卖出后的最优现金”再买入；sell2 要么延续，要么在第 i 天卖出。每个状态都只依赖前一天的同状态或前一阶段状态，取其中最优即可，符合最优子结构。"
      },
      {
        "t": "递推公式",
        "d": "buy1 = max(buy1, −p[i])；sell1 = max(sell1, buy1 + p[i])；buy2 = max(buy2, sell1 − p[i])；sell2 = max(sell2, buy2 + p[i])。初值 buy1 = buy2 = −∞，sell1 = sell2 = 0，表示还没买过、也没赚过钱。"
      },
      {
        "t": "自底向上计算",
        "d": "i 从 1 到 n，每天严格按 buy1 → sell1 → buy2 → sell2 的顺序更新。先更新 buy1 再算 sell1，相当于允许当天买当天卖（收益 0），不会让答案变差；若不想允许，可用临时变量保存旧值。所有状态 O(1) 空间。"
      },
      {
        "t": "构造最优解",
        "d": "若需要具体买卖日期，可为每个状态记录“取得该值时是延续还是当天操作”，最后从 sell2 沿来源反向追溯，得到两笔交易的买入、卖出日。本题只要求最大收益，记录来源可省略。"
      }
    ],
    "pseudo": "MaxProfitIII(prices, n)\n// 输入：prices[1..n] 为每天股票价格；n 为天数\n// 输出：最多两笔不重叠交易的最大收益\n// 变量：buy1/sell1 是第一次买入/卖出后的最大现金\n//       buy2/sell2 是第二次买入/卖出后的最大现金\n//       买入后现金为负，卖出后现金为正；初值 0 表示不交易\nif n = 0 then                      // 没有交易日，直接返回 0\n    return 0                          // 没有交易日\nbuy1 ← -∞                             // 还没进行第一次买入\nsell1 ← 0                             // 第一次卖出后，允许不交易\nbuy2 ← -∞                             // 还没进行第二次买入\nsell2 ← 0                             // 第二次卖出后，允许不交易\n\nfor i ← 1 to n do                     // 逐天推进状态机\n    buy1 ← max(buy1, -prices[i])       // 第一次买入：花掉 prices[i]\n    // 第一次买入：要么之前已买，要么今天才花 prices[i] 买入\n    sell1 ← max(sell1, buy1 + prices[i]) // 第一次卖出：回笼现金\n    // 第一次卖出：要么之前已卖，要么今天按 prices[i] 卖出\n    buy2 ← max(buy2, sell1 - prices[i])  // 第二次买入：花掉 prices[i]\n    // 第二次买入：必须在第一次卖出之后，用 sell1 的钱再买\n    sell2 ← max(sell2, buy2 + prices[i]) // 第二次卖出：最终收益\n    // 第二次卖出：要么之前已卖，要么今天卖出，得到最终收益\n    // 顺序不能乱：当天必须先用旧状态更新完前一阶段，再进入下一阶段\n\nreturn sell2                          // 最多两笔交易后的最大现金",
    "complexity": "时间 O(n)（每天常数次状态转移）· 空间 O(1)（只维护 buy1、sell1、buy2、sell2 四个变量）",
    "code": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        if (n == 0) {\n            System.out.println(0);\n            return;\n        }\n        int[] prices = new int[n];\n        for (int i = 0; i < n; i++) prices[i] = sc.nextInt();\n\n        final int NEG = Integer.MIN_VALUE / 2; // 用足够小的数代替负无穷，防止加价格时溢出\n        int buy1 = NEG, sell1 = 0;             // 第一次买入 / 卖出后\n        int buy2 = NEG, sell2 = 0;             // 第二次买入 / 卖出后\n\n        for (int p : prices) {\n            buy1 = Math.max(buy1, -p);          // 第一次买入\n            sell1 = Math.max(sell1, buy1 + p);  // 第一次卖出\n            buy2 = Math.max(buy2, sell1 - p);   // 第二次买入\n            sell2 = Math.max(sell2, buy2 + p);  // 第二次卖出\n        }\n        System.out.println(sell2);\n    }\n}",
    "result": "输入 `8` / `3 3 5 0 0 3 1 4`，程序输出：\n6\n解释：第一次 0 买 3 卖赚 3，第二次 1 买 4 卖赚 3；虽然 3→5 也能赚 2，但拆成 0→3 与 1→4 总收益更大，dp 自动取到 6。",
    "pitfalls": [
      "buy1、buy2 的初值要用负无穷（代码里用 MIN_VALUE/2），不能设 0，否则“买入”会被当成不花钱。",
      "四个状态必须按 buy1 → sell1 → buy2 → sell2 的顺序更新；顺序写反会用到当天的未来状态，相当于允许无限次交易。",
      "答案是 sell2，不是 max(sell1, sell2) 也不是 buy2 + 最后价格；sell2 初值 0 已经包含了“不交易”的情况。"
    ]
  },
  {
    "id": "ex18",
    "num": 18,
    "title": "不同路径的数目（一）",
    "source": "NowCoder BM67",
    "type": "动态规划",
    "tags": [
      "DP",
      "网格",
      "路径计数"
    ],
    "problem": "有一个 m 行 n 列的网格，一个机器人站在左上角 (1,1)，要走到右下角 (m,n)。机器人每次只能向右移动一格或向下移动一格，问一共有多少条不同的路径。",
    "input": "一行两个整数 m n（1 ≤ m,n ≤ 100，保证答案在 int 范围内）。",
    "output": "一个整数，表示从左上角到右下角的不同路径数（保证在 int 范围内）。",
    "sampleIn": "3 3",
    "sampleOut": "6",
    "sampleNote": "3 × 3 网格从左上到右下共有 6 条只向右、向下的路径。",
    "idea": "到达格子 (i,j) 的最后一步，要么是从上面 (i−1,j) 下来的，要么是从左边 (i,j−1) 过来的，没有第三种可能。所以到 (i,j) 的路径数等于到这两个格子的路径数之和。第一行只能一路向右，第一列只能一路向下，都只有 1 条路。按行、列顺序把整张表填完，右下角就是答案。",
    "designKind": "动态规划",
    "steps": [
      {
        "t": "核心目标",
        "d": "统计从 (1,1) 走到 (m,n)、每步只向右或向下的不同路径条数。只数方案，不比较路径长短。"
      },
      {
        "t": "定义子问题",
        "d": "设 dp[i][j] 表示从起点 (1,1) 走到格子 (i,j) 的不同路径数。原问题的答案是 dp[m][n]。"
      },
      {
        "t": "最优子结构",
        "d": "任何一条到 (i,j) 的路径，去掉最后一步后，一定停在 (i−1,j) 或 (i,j−1)，且这两段本身也是从起点出发的合法路径。反过来，任取一条到 (i−1,j) 的路径再接一步向下，或任取一条到 (i,j−1) 的路径再接一步向右，都能得到一条到 (i,j) 的路径，且两类路径最后一步方向不同、互不重复。所以子问题的方案数可以直接相加。"
      },
      {
        "t": "递推公式",
        "d": "dp[1][1] = 1；第一行 dp[1][j] = 1（只能一路向右）；第一列 dp[i][1] = 1（只能一路向下）；其余 dp[i][j] = dp[i−1][j] + dp[i][j−1]。"
      },
      {
        "t": "自底向上计算",
        "d": "i 从 1 到 m、j 从 1 到 n 逐行逐列填表。算 dp[i][j] 时，上面的 dp[i−1][j] 和左边的 dp[i][j−1] 都已算好，依赖顺序满足。"
      },
      {
        "t": "构造最优解",
        "d": "本题只求方案数，不需要回溯具体路径，所以这一步不输出路径。若确实要一条路径，可从 dp[m][n] 反向走：比较 dp[i−1][j] 与 dp[i][j−1]，走向数值较大的方向（或任选一个非零方向），直到回到 (1,1)。"
      }
    ],
    "pseudo": "UniquePaths(m, n)\n// 输入：m 行数，n 列数（网格为 m × n）\n// 输出：从 (1,1) 到 (m,n)、只向右或向下的不同路径数\n// 变量：dp[i][j] 表示从起点走到格子 (i,j) 的路径数\nfor j ← 1 to n do\n    dp[1][j] ← 1                  // 第一行只能一直向右走，只有 1 条路\nfor i ← 1 to m do\n    dp[i][1] ← 1                  // 第一列只能一直向下走，只有 1 条路\n// 起点 (1,1) 同时属于第一行和第一列，值为 1，正好正确\n\nfor i ← 2 to m do                 // 从第二行开始填其余格子\n    for j ← 2 to n do             // 从第二列开始\n        dp[i][j] ← dp[i-1][j] + dp[i][j-1]\n        // 最后一步从上面来（dp[i-1][j]）或从左边来（dp[i][j-1]），两类相加\n\nreturn dp[m][n]                   // 右下角的路径数就是答案",
    "complexity": "时间 O(mn)（每个格子计算一次）· 空间 O(mn)，可用一维数组滚动优化到 O(n)",
    "code": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int m = sc.nextInt(), n = sc.nextInt();\n        int[][] dp = new int[m][n];\n\n        for (int j = 0; j < n; j++) dp[0][j] = 1; // 第一行只有一条路\n        for (int i = 0; i < m; i++) dp[i][0] = 1; // 第一列只有一条路\n\n        for (int i = 1; i < m; i++) {\n            for (int j = 1; j < n; j++) {\n                // 从上方来 + 从左方来\n                dp[i][j] = dp[i - 1][j] + dp[i][j - 1];\n            }\n        }\n        System.out.println(dp[m - 1][n - 1]);\n    }\n}",
    "result": "输入 `3 3`，程序输出：\n6\n解释：3 × 3 网格去掉起点和终点后要走 4 步，其中选 2 步向下，共 C(4,2) = 6 条路径，与 dp[2][2] = 6 一致。",
    "pitfalls": [
      "第一行、第一列必须初始化为 1，不能套用相加公式（越界后会被当成 0）。",
      "m、n 是行列数，代码下标从 0 开始，答案是 dp[m−1][n−1]，不要把 m、n 写反。",
      "题目保证答案在 int 范围内，且每个 dp 值都不超过最终答案，所以 int 够用；若去掉这个保证，要改用 long 或 BigInteger。"
    ]
  },
  {
    "id": "ex19",
    "num": 19,
    "title": "不同路径的数目（二）",
    "source": "NowCoder 不同路径（二）",
    "type": "动态规划",
    "tags": [
      "DP",
      "网格",
      "障碍"
    ],
    "problem": "有一个 n 行 m 列的网格，每个格子是空地 A 或障碍 #。机器人从左上角出发，每次只能向右或向下走一格，要到达右下角。障碍格不能进入，求不同的路径数（保证答案在 int 范围内）。如果起点或终点本身是障碍，答案为 0。",
    "input": "第一行两个整数 n m（1 ≤ n,m ≤ 100，保证答案在 int 范围内）；接下来 n 行，每行一个长度为 m 的字符串，只包含 A 和 #。",
    "output": "一个整数，表示从左上角到右下角的不同路径数。",
    "sampleIn": "3 3\nAAA\nA#A\nAAA",
    "sampleOut": "2",
    "sampleNote": "障碍在正中间。两条合法路径分别是“右右下下”和“下下右右”，绕开障碍。",
    "idea": "和没有障碍时一样，到 (i,j) 的路径只能从上面或左边来；区别是障碍格不能站人，路径数直接记 0。第一行、第一列也不再全是 1，而是“前一个格子有路且自己不是障碍”才为 1；一旦遇到障碍，后面整段都变成 0。其余格子把上方和左方的路径数相加。",
    "designKind": "动态规划",
    "steps": [
      {
        "t": "核心目标",
        "d": "统计从 (1,1) 到 (n,m)、只向右或向下、且不经过任何障碍格的不同路径条数。"
      },
      {
        "t": "定义子问题",
        "d": "设 dp[i][j] 表示从起点走到格子 (i,j) 的不同路径数。若 (i,j) 是障碍，则 dp[i][j] = 0；原问题答案是 dp[n][m]。"
      },
      {
        "t": "最优子结构",
        "d": "若 (i,j) 是空地，任何到它的路径最后一步只能来自 (i−1,j) 或 (i,j−1)，且这两段都不经过障碍；两类路径按最后一步方向互不重复，可以相加。若 (i,j) 是障碍，没有任何合法路径能停在它上面，路径数为 0。子问题的最优（这里是方案数）能推出当前值。"
      },
      {
        "t": "递推公式",
        "d": "若 grid[i][j] = #，dp[i][j] = 0；否则 dp[1][1] = 1，第一行 dp[1][j] = dp[1][j−1]，第一列 dp[i][1] = dp[i−1][1]，其余 dp[i][j] = dp[i−1][j] + dp[i][j−1]。越界方向按 0 处理。"
      },
      {
        "t": "自底向上计算",
        "d": "i 从 1 到 n、j 从 1 到 m 逐行逐列填表。障碍格先清零，第一行/第一列继承前一个格子的值，其余格子相加。这样起点是障碍时 dp[1][1] = 0，后面自然全是 0。"
      },
      {
        "t": "构造最优解",
        "d": "本题只求路径数，不需要输出具体路径，这一步不回溯。若要找一条路径，可从终点反向走，每次选一个 dp 值非 0 的上方或左方格子，直到起点；遇到障碍就换方向；到第一行后只能向左，到第一列后只能向上。"
      }
    ],
    "pseudo": "UniquePathsWithObstacles(grid, n, m)\n// 输入：grid[1..n][1..m] 为网格，'A' 是空地，'#' 是障碍\n// 输出：从 (1,1) 到 (n,m)、只向右或向下的路径数\n// 变量：dp[i][j] 表示从起点走到 (i,j) 的路径数，障碍格恒为 0\nfor i ← 1 to n do                     // 逐行填表\n    for j ← 1 to m do                 // 逐列填表\n        if grid[i][j] = '#' then      // 障碍格\n            dp[i][j] ← 0\n            // 障碍格不能站人，任何路径到这里都作废\n        else if i = 1 and j = 1 then  // 起点\n            dp[i][j] ← 1\n            // 起点是空地：站着不动算 1 条路径\n        else                          // 普通格子：上方 + 左方\n            up ← 0                    // 上方来的路径数\n            left ← 0                  // 左方来的路径数\n            if i > 1 then             // 不是第一行才有上方\n                up ← dp[i-1][j]       // 从上方下来的路径数\n            if j > 1 then             // 不是第一列才有左方\n                left ← dp[i][j-1]     // 从左方过来的路径数\n            dp[i][j] ← up + left\n            // 第一行没有 up、第一列没有 left，越界方向按 0 处理\n            // 若上方或左方是障碍，对应值已经是 0，相加自动排除\n\nreturn dp[n][m]                       // 终点路径数；终点是障碍时自然为 0",
    "complexity": "时间 O(nm)（每个格子计算一次）· 空间 O(nm)，可用一维数组滚动优化到 O(m)",
    "code": "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt(), m = sc.nextInt();\n        char[][] grid = new char[n][m];\n        for (int i = 0; i < n; i++) {\n            grid[i] = sc.next().toCharArray(); // 每行一个字符串\n        }\n\n        int[][] dp = new int[n][m];\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < m; j++) {\n                if (grid[i][j] == '#') {\n                    dp[i][j] = 0;                  // 障碍格没有路径\n                } else if (i == 0 && j == 0) {\n                    dp[i][j] = 1;                  // 起点\n                } else {\n                    int up = (i > 0) ? dp[i - 1][j] : 0;   // 上方路径数\n                    int left = (j > 0) ? dp[i][j - 1] : 0; // 左方路径数\n                    dp[i][j] = up + left;\n                }\n            }\n        }\n        System.out.println(dp[n - 1][m - 1]);\n    }\n}",
    "result": "输入 `3 3` / `AAA` / `A#A` / `AAA`，程序输出：\n2\n解释：中间格是障碍，只有“右→右→下→下”和“下→下→右→右”两条路径能绕开它；dp 表右下角为 2。",
    "pitfalls": [
      "障碍格必须在递推前清零，不能先继承前一个格子的值再判断，否则障碍后面的第一行/第一列会算错。",
      "第一行和第一列不能无脑设成 1；一旦出现障碍，它后面的格子都应为 0。",
      "起点或终点是障碍时答案应为 0；上面的写法中 dp[0][0] = 0 会自动让整张表为 0，无需额外特判。"
    ]
  },
  {
    "id": "ex20",
    "num": 20,
    "title": "组合",
    "source": "LeetCode 77",
    "type": "回溯",
    "tags": [
      "回溯",
      "子集树",
      "剪枝"
    ],
    "problem": "给定两个整数 n 和 k，从 1 到 n 这 n 个整数中选出 k 个数，返回所有可能的组合。组合不考虑顺序，例如 1 2 和 2 1 算同一种；输出时每个组合一行，数字之间用空格分隔，所有组合按字典序排列。",
    "input": "一行两个整数 n k（1 ≤ n ≤ 20，1 ≤ k ≤ n）。",
    "output": "若干行，每行 k 个整数，表示一种组合；按字典序从小到大输出。",
    "sampleIn": "4 2",
    "sampleOut": "1 2\n1 3\n1 4\n2 3\n2 4\n3 4",
    "sampleNote": "从 1..4 中选 2 个数，按字典序共 6 种组合。",
    "idea": "把“选哪些数”看成一棵搜索树：每一层决定当前组合的下一个数。为了不重复，规定后选的数必须比前一个大，用 start 记录下一层能选的最小值。路径长度达到 k 就输出；如果剩下的数全选都不够 k 个，就提前回头。",
    "designKind": "回溯",
    "steps": [
      {
        "t": "解空间",
        "d": "每个数有“选”和“不选”两种可能，完整的解空间是一棵子集树，共 2^n 个叶子。但组合不关心顺序，若直接枚举会重复；用“下一层只能选比当前大的数”把解空间收窄成一棵组合树，每个大小为 k 的子集恰好对应一条从根到叶的路径。"
      },
      {
        "t": "搜索策略",
        "d": "深度优先搜索。Backtrack(start, path)：path 是已经选好的数，下一层从 start 到 n 中挑一个数 x 加入 path，再递归 Backtrack(x+1, path)。因为每次都往更大的数走，组合内部天然递增，1 2 和 2 1 不会重复出现。path 长度等于 k 时输出并返回。"
      },
      {
        "t": "剪枝策略",
        "d": "可行性剪枝：当前还需要 k − path.size() 个数，而 start..n 一共只有 n − start + 1 个数。若 n − start + 1 < k − path.size()，即使剩下的数全选也凑不满 k 个，直接 return，不再往下搜。这个剪枝能砍掉大量无用的右子树。"
      },
      {
        "t": "算法实现步骤",
        "d": "读入 n、k，准备长度为 k 的 path 数组；调用 Backtrack(1, 0)；函数内先判断是否已选满 k 个，是则输出一行并返回；再用剪枝条件判断剩余数量是否够；最后 for x ← start to n：path[depth] ← x，递归 Backtrack(x+1, depth+1)。每层从小到大枚举，输出自然按字典序。"
      }
    ],
    "pseudo": "Combine(n, k)\n// 输入：n 表示数字范围 1..n；k 表示每个组合的长度\n// 输出：所有长度为 k 的组合，每行一个，按字典序\n// 变量：path[1..k] 保存当前正在构造的组合\n//       depth 表示 path 中已经选了几个数\npath ← 空数组                       // 组合先清空\nBacktrack(1, 0)                   // 从数字 1 开始选，当前已选 0 个\nreturn                            // 入口调用结束\n\nBacktrack(start, depth)\n// start：这一层允许选择的最小数字；depth：已选数字个数\nif depth = k then                 // 已经选满 k 个数，得到一个组合\n    输出 path[1..k]               // 按当前顺序打印，空格分隔\n    return                        // 回到上一层，继续换下一个数\n\nif n - start + 1 < k - depth then // 可行性剪枝：剩下的数不够凑满\n    // 剩下的数全选也不够凑满 k 个，可行性剪枝，直接回头\n    return\n\nfor x ← start to n do             // 从小到大枚举这一层选哪个数\n    path[depth + 1] ← x           // 把 x 放进组合的第 depth+1 个位置\n    Backtrack(x + 1, depth + 1)\n    // 下一层只能选比 x 大的数，保证组合递增、不重复\n    // 返回后 path 的下一个位置会被覆盖，无需显式撤销",
    "complexity": "时间 O(k · C(n,k))（共 C(n,k) 个组合，每个组合输出 k 个数）· 空间 O(k)（path 数组与递归深度）",
    "code": "import java.util.*;\n\npublic class Main {\n    static int n, k;\n    static int[] path;                 // 当前组合\n    static StringBuilder out = new StringBuilder();\n\n    static void backtrack(int start, int depth) {\n        if (depth == k) {              // 选满 k 个数\n            for (int i = 0; i < k; i++) {\n                if (i > 0) out.append(' ');\n                out.append(path[i]);\n            }\n            out.append(System.lineSeparator());\n            return;\n        }\n        // 剪枝：剩下的数不够填满组合\n        if (n - start + 1 < k - depth) return;\n\n        for (int x = start; x <= n; x++) {\n            path[depth] = x;           // 选择 x\n            backtrack(x + 1, depth + 1); // 下一层只能选更大的数\n        }\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        n = sc.nextInt();\n        k = sc.nextInt();\n        path = new int[k];\n        backtrack(1, 0);\n        System.out.print(out);\n    }\n}",
    "result": "输入 `4 2`，程序输出 6 行：\n1 2\n1 3\n1 4\n2 3\n2 4\n3 4\n解释：每层都从 start 开始按升序枚举，所以输出顺序正好是字典序；组合内部递增保证 1 2 不会以 2 1 再出现一次。",
    "pitfalls": [
      "下一层递归必须传 x + 1 而不是 start + 1，否则会重复选数或漏掉组合。",
      "剪枝条件写成 n − start + 1 < k − depth，比较的是“剩余可选个数”和“还差几个数”，不要写成 <=。",
      "path 用 depth 下标覆盖写入，回溯后不需要手动删除；若用 List 的 add/remove，则必须在递归返回后 remove 最后一个元素。"
    ]
  },
  {
    "id": "ex21",
    "num": 21,
    "title": "分糖果问题",
    "source": "NowCoder BM95",
    "type": "贪心",
    "tags": [
      "贪心",
      "两次遍历",
      "相邻约束"
    ],
    "problem": "n 个孩子排成一排，第 i 个孩子的得分是 ratings[i]。老师要给每个孩子分糖果，要求：每个孩子至少 1 颗；相邻两个孩子中，得分更高的那个必须拿到更多糖果，得分相等则没有限制。求最少需要多少颗糖果。",
    "input": "第一行一个整数 n（1 ≤ n ≤ 100000）；第二行 n 个整数 ratings[i]（1 ≤ ratings[i] ≤ 1000），表示每个孩子的得分。",
    "output": "一个整数，表示最少需要的糖果总数。",
    "sampleIn": "3\n1 1 2",
    "sampleOut": "4",
    "sampleNote": "最优分糖为 1、1、2，总数 4：第 3 个孩子得分比第 2 个高，要多拿一颗。",
    "idea": "每个孩子只受左右两个邻居约束。先从左到右扫一遍，保证“比左边高就比左边多一颗”；再从右到左扫一遍，保证“比右边高就比右边多一颗”，第二遍取 max 不会破坏第一遍的结论。两遍扫完，每个人都拿到了满足约束的最少糖数，求和即可。",
    "designKind": "两次遍历",
    "steps": [
      {
        "t": "观察问题特征",
        "d": "约束只发生在相邻两人之间：ratings[i] > ratings[i-1] 时要求 candies[i] ≥ candies[i-1] + 1，右边同理。一个孩子同时受左、右两条约束，而这两条约束可以分开处理。"
      },
      {
        "t": "提出贪心策略",
        "d": "初始化每人 1 颗。第一遍从左到右：若 ratings[i] > ratings[i-1]，令 candies[i] = candies[i-1] + 1。第二遍从右到左：若 ratings[i] > ratings[i+1]，令 candies[i] = max(candies[i], candies[i+1] + 1)。最后求和。"
      },
      {
        "t": "证明策略正确性",
        "d": "第一遍结束后所有“左约束”都满足。第二遍从右往左，抬高 candies[i] 只会让它更大，不会破坏它与左邻居的关系（左邻居稍后才处理，需要时会继续抬高）；而 i 与右邻居的约束此后永久成立。每个孩子只需满足左右两个约束，两次遍历分别处理左、右约束，且每次取满足约束的最小值，所以总和最小。"
      },
      {
        "t": "算法实现步骤",
        "d": "读入 n 和 ratings；candies 全部置 1；从左到右一遍处理左约束；从右到左一遍处理右约束并取 max；用 long 累加 candies 输出。时间 O(n)，空间 O(n)。"
      }
    ],
    "pseudo": "Candy(ratings, n)\n// 输入：ratings[1..n] 每个孩子的得分，n 个孩子\n// 输出：满足相邻约束所需的最少糖果总数\n// 变量说明：candies[i] 表示第 i 个孩子分到的糖数；sum 为糖果总数\nfor i ← 1 to n do                       // 初始化：每个孩子至少 1 颗\n    candies[i] ← 1\n\nfor i ← 2 to n do                       // 第一遍：从左往右，处理“左邻居”约束\n    if ratings[i] > ratings[i-1] then   // 我比左边得分高\n        candies[i] ← candies[i-1] + 1   // 就必须比左边多拿 1 颗\n\nfor i ← n-1 downto 1 do                 // 第二遍：从右往左，处理“右邻居”约束\n    if ratings[i] > ratings[i+1] then   // 我比右边得分高\n        candies[i] ← max(candies[i], candies[i+1] + 1)\n        // 取 max：既满足右边，又不破坏第一遍已经满足的左边约束\n\nsum ← 0\nfor i ← 1 to n do                       // 累加所有孩子的糖数\n    sum ← sum + candies[i]\nreturn sum                              // 两遍都处理完，总和即为最少",
    "complexity": "时间 O(n)（两次线性扫描加一次求和）· 空间 O(n)（candies 数组）",
    "code": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        StringBuilder input = new StringBuilder();\n        String line;\n        while ((line = br.readLine()) != null) input.append(line).append(' ');\n        StringTokenizer st = new StringTokenizer(input.toString());\n\n        int n = Integer.parseInt(st.nextToken());\n        int[] ratings = new int[n];\n        for (int i = 0; i < n; i++) ratings[i] = Integer.parseInt(st.nextToken());\n\n        int[] candies = new int[n];\n        Arrays.fill(candies, 1);                    // 每人至少 1 颗\n\n        for (int i = 1; i < n; i++)                 // 从左到右：处理左邻居\n            if (ratings[i] > ratings[i - 1])\n                candies[i] = candies[i - 1] + 1;\n\n        for (int i = n - 2; i >= 0; i--)            // 从右到左：处理右邻居\n            if (ratings[i] > ratings[i + 1])\n                candies[i] = Math.max(candies[i], candies[i + 1] + 1);\n\n        long sum = 0;                               // 总数可能超 int，用 long\n        for (int c : candies) sum += c;\n        System.out.println(sum);\n    }\n}",
    "result": "输入 `3` / `1 1 2`，程序输出：\n4\n解释：从左到右得到 1,1,2，再从右到左检查无需抬高，总共 4 颗。",
    "pitfalls": [
      "第二遍必须取 max(candies[i], candies[i+1] + 1)，直接赋值会把第一遍的成果覆盖掉。",
      "得分相等没有约束，判断用严格大于，不要写成大于等于。",
      "n 可达 100000，最坏糖数约为 n 的平方的一半，总和必须用 long。"
    ]
  },
  {
    "id": "ex22",
    "num": 22,
    "title": "主持人调度（二）",
    "source": "NowCoder BM96",
    "type": "贪心",
    "tags": [
      "贪心",
      "排序",
      "双指针"
    ],
    "problem": "有 n 个活动，第 i 个活动从 start[i] 开始、到 end[i] 结束。一位主持人同一时间只能参与一个活动，并且必须从头到尾全程参与，不能中途离开。问至少需要几位主持人，才能让所有活动都有人负责。",
    "input": "第一行一个整数 n（1 ≤ n ≤ 10^5）；接下来 n 行，每行两个整数 start end（-2^32 ≤ start ≤ end ≤ 2^31-1），表示一个活动的起止时间。",
    "output": "一个整数，表示最少需要的主持人数量。",
    "sampleIn": "3\n1 3\n2 4\n3 5",
    "sampleOut": "2",
    "sampleNote": "主持人 A 负责 [1,3] 和 [3,5]，主持人 B 负责 [2,4]；[1,3] 结束的时刻 3 正好可以开始 [3,5]，所以能复用。",
    "idea": "需要的最大人数，就是某一时刻同时在进行的活动数的最大值。把开始时间和结束时间分别排序，用两个指针扫描：只要“下一个开始时间”早于“最早结束时间”，说明此刻没人空出来，只能再加一人；否则说明有人结束了，可以复用。",
    "designKind": "排序 + 双指针",
    "steps": [
      {
        "t": "观察问题特征",
        "d": "同一时刻正在进行的活动必须由不同主持人负责，所以答案至少是“最大重叠活动数”。反过来，按开始时间依次安排、能复用就复用，这个数也一定够用。问题转化为求最大重叠数。"
      },
      {
        "t": "提出贪心策略",
        "d": "把 start 和 end 分别升序排序，i 指向开始时间、j 指向结束时间。对每个活动：若 start[i] < end[j]，说明开始它时最早结束的活动还没结束，无人可用，ans 加一；否则 end[j] ≤ start[i]，说明已有人空出，j 加一复用。i 每轮都加一。"
      },
      {
        "t": "证明策略正确性",
        "d": "任一时刻正在进行的人数 = 已开始的活动数 − 已结束的活动数。扫描中每次 ans 加一，正好是这个差值加一；每次走 else 分支结束数加一，差值减一。所以 ans 恰好等于整个过程差值的最大值，即最大重叠数。它既是下界，又能被这套安排达到，因此最优。"
      },
      {
        "t": "算法实现步骤",
        "d": "读入 n 和所有区间，分别存入 starts、ends 两个 long 数组并排序；i = j = 0，ans = 0；i 从 0 扫到 n−1：starts[i] < ends[j] 则 ans++，否则 j++；输出 ans。时间 O(n log n)，空间 O(n)。"
      }
    ],
    "pseudo": "MinHosts(start, end, n)\n// 输入：start[1..n]、end[1..n] 每个活动的开始与结束时间\n// 输出：能覆盖全部活动的最少主持人数量\n// 变量说明：i 扫描开始时间，j 扫描结束时间，ans 记录需要的主持人数\nsort(start)                              // 开始时间升序，按时间从早到晚安排活动\nsort(end)                                // 结束时间升序，j 始终指向最早结束的活动\ni ← 1  ;  j ← 1                          // 两个指针都从最小的时刻开始\nans ← 0                                  // 一开始一位主持人都没有\n\nwhile i ≤ n do                           // 逐个处理每一个活动\n    if start[i] < end[j] then            // 活动开始时，最早结束的那个还没结束\n        ans ← ans + 1                    // 没有主持人空出来，只能新增一位\n    else                                 // end[j] ≤ start[i]，已经有人空出来了\n        j ← j + 1                        // 最早结束的那位可以接着负责这个活动\n    i ← i + 1                            // 当前活动安排完毕，处理下一个\n\nreturn ans                               // 扫描结束，ans 就是最大重叠数",
    "complexity": "时间 O(n log n)（两次排序；扫描本身 O(n)）· 空间 O(n)（两个时间数组）",
    "code": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    // 手写快速输入：时间可能到 -2^32，必须按 long 读\n    static class FastScanner {\n        private final byte[] b;\n        private int p = 0;\n        FastScanner() throws IOException { b = System.in.readAllBytes(); }\n        long nextLong() {\n            while (p < b.length && b[p] <= ' ') p++;\n            boolean neg = false;\n            if (b[p] == '-') { neg = true; p++; }\n            long x = 0;\n            while (p < b.length && b[p] > ' ') x = x * 10 + (b[p++] - '0');\n            return neg ? -x : x;\n        }\n    }\n\n    public static void main(String[] args) throws Exception {\n        FastScanner fs = new FastScanner();\n        int n = (int) fs.nextLong();\n        long[] starts = new long[n], ends = new long[n];\n        for (int k = 0; k < n; k++) {\n            starts[k] = fs.nextLong();\n            ends[k] = fs.nextLong();\n        }\n        Arrays.sort(starts);\n        Arrays.sort(ends);\n\n        int i = 0, j = 0, ans = 0;\n        while (i < n) {\n            if (starts[i] < ends[j]) ans++; // 最早结束的还没结束，必须加人\n            else j++;                       // 已有人空出，复用\n            i++;\n        }\n        System.out.println(ans);\n    }\n}",
    "result": "输入样例，程序输出：\n2\n解释：排序后 starts = [1,2,3]、ends = [3,4,5]。1<3 加一人，2<3 再加一人；3<3 不成立，说明 [1,3] 的主持人已空出，可复用，最终 2 人。",
    "pitfalls": [
      "判断用严格小于 start < end：活动结束时刻正好等于下一个开始时刻时可以复用，写成小于等于会多算一人。",
      "时间范围到 -2^32，已超出 int 能表示的下界，必须用 long 读入和排序。",
      "必须对 starts 和 ends 分别排序，不能按 start 排完就直接按同一顺序取 end。",
      "若允许 start = end 的零时长活动，按“(start,end) 时间段”理解它不占时间；若题目要求零时长也必须有人到场，则至少要 1 位主持人，需要单独特判。"
    ]
  },
  {
    "id": "ex23",
    "num": 23,
    "title": "最小花费爬楼梯",
    "source": "NowCoder BM64",
    "type": "动态规划",
    "tags": [
      "DP",
      "爬楼梯",
      "线性递推"
    ],
    "problem": "给定一个长度为 n 的数组 cost，cost[i] 表示从第 i 个台阶向上爬需要支付的费用。支付费用后，可以选择爬 1 个台阶或 2 个台阶。你可以从下标 0 或下标 1 的台阶开始，求到达楼顶（越过最后一个台阶）的最小花费。",
    "input": "第一行一个整数 n（1 ≤ n ≤ 10^5）；第二行 n 个整数 cost[i]（1 ≤ cost[i] ≤ 10^4）。",
    "output": "一个整数，表示到达楼顶的最小总花费。",
    "sampleIn": "10\n1 100 1 1 1 100 1 1 100 1",
    "sampleOut": "6",
    "sampleNote": "沿 0 → 2 → 4 → 6 → 7 → 9 走，每次付 1，共 6；最后从下标 9 一步越过楼顶。",
    "idea": "要到第 i 个台阶，最后一步只能从 i−1 或 i−2 跳上来。所以“踩上 i 的最小花费” = 前两个台阶中较小的那个花费 + 踩上 i 要交的 cost[i]。从前往后递推即可；楼顶在最后一个台阶之后，答案是最后两个台阶的较小值。",
    "designKind": "动态规划",
    "steps": [
      {
        "t": "核心目标",
        "d": "在每次可以爬 1 级或 2 级的前提下，从下标 0 或 1 出发，支付最少的费用越过最后一个台阶，到达楼顶。"
      },
      {
        "t": "定义子问题",
        "d": "设 dp[i] 表示“踩上第 i 个台阶并支付 cost[i] 之后”所花的最小总费用。注意 dp[i] 里已经包含 cost[i]。"
      },
      {
        "t": "最优子结构",
        "d": "到达第 i 个台阶的最后一步必然来自 i−1 或 i−2。若某条路径到达 i−1（或 i−2）时不是最优的，换成更便宜的前缀后整条路径只会更便宜。因此 dp[i] 可由前两个子问题的最优值推出。"
      },
      {
        "t": "递推公式",
        "d": "dp[0] = cost[0]，dp[1] = cost[1]；对 i ≥ 2：dp[i] = min(dp[i−1], dp[i−2]) + cost[i]。答案是 min(dp[n−1], dp[n−2])：站在倒数第一或倒数第二级，再一步跨过楼顶，不用付楼顶的钱。n = 1 时答案为 cost[0]。"
      },
      {
        "t": "自底向上计算",
        "d": "按 i 从 2 到 n−1 的顺序填 dp 数组。计算 dp[i] 时 dp[i−1]、dp[i−2] 都已算好。也可以只保留前两个值，把空间压到 O(1)。"
      },
      {
        "t": "构造最优解",
        "d": "若需要输出走法，从 i = n−1 或 n−2 中 dp 较小者出发反向推：dp[i−1] ≤ dp[i−2] 则上一步在 i−1，否则在 i−2，记录 i 一路回到 0 或 1，再逆序输出。本题只要求最小花费，可省略此步。"
      }
    ],
    "pseudo": "MinCostClimbingStairs(cost, n)\n// 输入：cost[0..n-1] 踩上第 i 个台阶要支付的费用；n 为台阶数\n// 输出：越过最后一个台阶（到达楼顶）的最小总花费\n// 变量说明：dp[i] 表示踩上第 i 个台阶并付完 cost[i] 后的最小花费（下标从 0 开始）\nif n = 1 then return cost[0]          // 只有一级台阶：付一次钱直接跨到楼顶\n\ndp ← 长度 n 的数组                    // 只用到下标 0 到 n-1\ndp[0] ← cost[0]                       // 从下标 0 出发，先付第 0 级的钱\ndp[1] ← cost[1]                       // 从下标 1 出发，先付第 1 级的钱\n\nfor i ← 2 to n-1 do                   // 从第 2 级开始，逐级往后递推\n    dp[i] ← min(dp[i-1], dp[i-2]) + cost[i]\n    // 最后一步只能从 i-1 跨 1 级或从 i-2 跨 2 级来，取花费小的\n\nreturn min(dp[n-1], dp[n-2])          // 站在最后两级之一，再一步越过楼顶",
    "complexity": "时间 O(n)（一次线性递推）· 空间 O(n)，只保留前两个状态可优化到 O(1)",
    "code": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        StringBuilder input = new StringBuilder();\n        String line;\n        while ((line = br.readLine()) != null) input.append(line).append(' ');\n        StringTokenizer st = new StringTokenizer(input.toString());\n\n        int n = Integer.parseInt(st.nextToken());\n        int[] cost = new int[n];\n        for (int i = 0; i < n; i++) cost[i] = Integer.parseInt(st.nextToken());\n\n        if (n == 1) {                       // 只有一级台阶\n            System.out.println(cost[0]);\n            return;\n        }\n        long[] dp = new long[n];            // 花费累加可能超过 int，用 long\n        dp[0] = cost[0];\n        dp[1] = cost[1];\n        for (int i = 2; i < n; i++)\n            dp[i] = Math.min(dp[i - 1], dp[i - 2]) + cost[i];\n\n        System.out.println(Math.min(dp[n - 1], dp[n - 2]));\n    }\n}",
    "result": "输入样例，程序输出：\n6\n解释：dp 末尾两个值为 104 和 6，取 6；对应走法 0→2→4→6→7→9，每级各付 1，共 6。",
    "pitfalls": [
      "答案不是 dp[n−1]，而是 min(dp[n−1], dp[n−2])：最后一步可以从 n−1 跨 1 级，也可以从 n−2 跨 2 级直接越过楼顶。",
      "可以从下标 0 或 1 出发，两者都要初始化，不能只初始化 dp[0]。",
      "n = 1 时没有 dp[n−2]，要单独返回 cost[0]。"
    ]
  },
  {
    "id": "ex24",
    "num": 24,
    "title": "最长上升子序列（一）",
    "source": "NowCoder BM71",
    "type": "动态规划",
    "tags": [
      "DP",
      "子序列",
      "O(n^2)"
    ],
    "problem": "给定一个长度为 n 的数组 a，求它的最长严格上升子序列的长度。子序列不要求连续，但必须保持原来的先后顺序，且后一个数严格大于前一个数。",
    "input": "第一行一个整数 n（0 ≤ n ≤ 1000）；第二行 n 个整数 a[i]（0 ≤ a[i] ≤ 1000）。",
    "output": "一个整数，表示最长严格上升子序列的长度。",
    "sampleIn": "5\n1 5 3 7 3",
    "sampleOut": "3",
    "sampleNote": "1, 5, 7 或 1, 3, 7 都是长度为 3 的上升子序列，不存在长度 4 的。",
    "idea": "固定子序列的结尾：设 dp[i] 为“以 a[i] 结尾”的最长上升子序列长度。要接在 a[i] 前面，前一个数必须更小、下标必须更靠前，所以 dp[i] 就是所有满足 a[j] < a[i]（j < i）的 dp[j] 的最大值再加 1。算完所有 dp 后取最大值。",
    "designKind": "动态规划",
    "steps": [
      {
        "t": "核心目标",
        "d": "在保持原顺序的前提下选出尽量多的元素，使它们的值严格递增，求最多能选多少个。"
      },
      {
        "t": "定义子问题",
        "d": "dp[i] 表示以 a[i] 作为最后一个元素的上升子序列的最大长度。原问题的答案是 max(dp[1..n])，而不是 dp[n]。"
      },
      {
        "t": "最优子结构",
        "d": "若以 a[i] 结尾的最优子序列前一个元素是 a[j]（j < i 且 a[j] < a[i]），去掉 a[i] 后它一定是以 a[j] 结尾的最优子序列；否则换一个更长的前缀，整体会更长，矛盾。"
      },
      {
        "t": "递推公式",
        "d": "dp[i] = 1 + max{ dp[j] | 1 ≤ j < i 且 a[j] < a[i] }；若前面没有比 a[i] 小的元素，则 dp[i] = 1，子序列只有它自己。"
      },
      {
        "t": "自底向上计算",
        "d": "i 从 1 到 n 依次计算，内层 j 从 1 到 i−1 扫描所有更小的下标。计算 dp[i] 时所有 dp[j] 已经就绪。总复杂度 O(n²)，n ≤ 1000 时约 10^6 次比较，完全够用。"
      },
      {
        "t": "构造最优解",
        "d": "记录 pre[i] 为取得最大值的那个 j。先找到 dp 最大的下标 i，沿 pre 往前跳，把下标收集后逆序，就得到一条最长上升子序列。本题只要求长度，可省略。"
      }
    ],
    "pseudo": "LIS(a, n)\n// 输入：a[1..n] 长度为 n 的数组（n 可能为 0）\n// 输出：最长严格上升子序列的长度\n// 变量说明：dp[i] 表示以 a[i] 结尾的最长上升子序列长度；ans 记录全局最大值\nif n = 0 then return 0                  // 空数组没有子序列，长度为 0\n\nfor i ← 1 to n do                       // 依次计算每个位置作为结尾的最优值\n    dp[i] ← 1                           // 至少可以只选 a[i] 自己\n    for j ← 1 to i-1 do                 // 枚举所有可能的前驱\n        if a[j] < a[i] then             // 严格上升：前一个数必须更小\n            dp[i] ← max(dp[i], dp[j] + 1)\n            // 把 a[i] 接在以 a[j] 结尾的最优子序列后面\n\nans ← 0                                 // 全局最大值先置 0\nfor i ← 1 to n do                       // 答案不一定在最后一个位置\n    ans ← max(ans, dp[i])               // 逐个取最大\nreturn ans",
    "complexity": "时间 O(n²)（双重循环枚举所有前驱）· 空间 O(n)（dp 数组）",
    "code": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        StringBuilder input = new StringBuilder();\n        String line;\n        while ((line = br.readLine()) != null) input.append(line).append(' ');\n        StringTokenizer st = new StringTokenizer(input.toString());\n\n        if (!st.hasMoreTokens()) { System.out.println(0); return; }\n        int n = Integer.parseInt(st.nextToken());\n        if (n == 0) { System.out.println(0); return; }\n\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(st.nextToken());\n\n        int[] dp = new int[n];\n        int ans = 0;\n        for (int i = 0; i < n; i++) {\n            dp[i] = 1;                                  // 只选自己\n            for (int j = 0; j < i; j++) {\n                if (a[j] < a[i])                        // 严格上升\n                    dp[i] = Math.max(dp[i], dp[j] + 1);\n            }\n            ans = Math.max(ans, dp[i]);\n        }\n        System.out.println(ans);\n    }\n}",
    "result": "输入 `5` / `1 5 3 7 3`，程序输出：\n3\n解释：dp = [1,2,2,3,2]，最大值为 3，对应 1,5,7 或 1,3,7。",
    "pitfalls": [
      "必须严格上升，判断用 a[j] < a[i]，不能写成小于等于。",
      "答案是所有 dp 的最大值，不是 dp[n−1]。",
      "n 可能为 0，要直接输出 0，避免数组越界。"
    ]
  },
  {
    "id": "ex25",
    "num": 25,
    "title": "矩阵最长递增路径",
    "source": "NowCoder BM61",
    "type": "图搜索",
    "tags": [
      "记忆化搜索",
      "DAG",
      "矩阵"
    ],
    "problem": "给定一个 n 行 m 列的整数矩阵，从任意一个格子出发，每一步可以上下左右移动到相邻格子，要求路径上的数字严格递增，且同一个格子最多经过一次。求最长递增路径的长度（经过的格子数）。",
    "input": "第一行两个整数 n m（1 ≤ n,m ≤ 1000）；接下来 n 行，每行 m 个整数（0 ≤ a[i][j] ≤ 1000）。",
    "output": "一个整数，表示最长严格递增路径的长度。",
    "sampleIn": "3 3\n9 9 4\n6 6 8\n2 1 1",
    "sampleOut": "4",
    "sampleNote": "路径 1 → 2 → 6 → 9 长度为 4：从最下面中间的 1 出发，先向左到 2，再向上到 6，再向上到 9。",
    "idea": "把每个格子看成点，相邻且值变大就从小格子向大格子连一条有向边，问题变成在 DAG 上求最长路。设 f(i,j) 为从 (i,j) 出发的最长长度，它等于 1 + 四个方向中“值更大”的邻居的 f 的最大值。直接 DFS 会重复计算，记忆化即可；格子太多时改成按值升序递推，避免递归爆栈。",
    "designKind": "记忆化搜索",
    "steps": [
      {
        "t": "问题建模",
        "d": "每个格子是一个点，若相邻且数值严格变大，就从小的格子向大的格子连一条有向边。问题变成：在这个有向图上，从任意点出发的最长路径包含多少个点。"
      },
      {
        "t": "关键观察",
        "d": "边只从较小的值指向较大的值，沿路径数值严格递增，所以图中不可能有环，是一个 DAG。无环意味着每个格子出发的最长长度唯一确定，算一次就能复用，可以记忆化。注意格子数最多 10^6，递归调用次数很多；虽然值域 0..1000 把单条路径长度限制在 1001 以内，工程上仍改用“按值排序 + 递推”更稳妥。"
      },
      {
        "t": "算法步骤",
        "d": "伪代码给出记忆化 DFS：f(i,j) = 1 + max(f(邻居))，只走向值更大的邻居。Java 程序把路径反向，用“以 (i,j) 为终点、从更小的邻居转移过来”的 dp 按值升序递推；两套 DP 互为反向路径，最大值相同，只是递归改成了迭代。"
      },
      {
        "t": "正确性说明",
        "d": "dp[i][j] 定义为“以 (i,j) 为终点”的最长递增路径长度，它的前一个格子必然是相邻且值更小的格子，枚举这些格子取最大再加 1 就覆盖了所有可能。按值升序保证依赖先于计算，不会用到未算的值；DAG 上最长路满足最优子结构，故递推结果正确。"
      }
    ],
    "pseudo": "LongestIncreasingPath(matrix, n, m)\n// 输入：matrix[1..n][1..m] 整数矩阵；n 行数，m 列数\n// 输出：最长严格递增路径包含的格子数\n// 变量说明：memo[i][j] 记录从 (i,j) 出发的最长递增路径长度，0 表示还没算过\nans ← 0\nfor i ← 1 to n do                        // 枚举每一个格子作为起点\n    for j ← 1 to m do                // 逐列枚举起点\n        ans ← max(ans, DFS(i, j))        // 取所有起点中的最大值\nreturn ans\n\nDFS(i, j)\n// 返回从 (i,j) 出发、只走值更大的邻居，能走出的最长路径长度\nif memo[i][j] ≠ 0 then return memo[i][j] // 已经算过，直接复用，避免重复搜索\nbest ← 0                                 // 记录四个方向中最优的下一步\nfor each (ni, nj) in {(i-1,j),(i+1,j),(i,j-1),(i,j+1)} do\n    if 1 ≤ ni ≤ n and 1 ≤ nj ≤ m then    // 邻居必须在矩阵内\n        if matrix[ni][nj] > matrix[i][j] then  // 只能走向值更大的格子\n            best ← max(best, DFS(ni, nj))       // 递归求下一步的最长长度\nmemo[i][j] ← best + 1                    // 加上当前格子自己\nreturn memo[i][j]",
    "complexity": "伪代码的记忆化 DFS 时间 O(nm)、空间 O(nm)；Java 按值排序递推的时间 O(nm log(nm))、空间 O(nm)",
    "code": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static class FastScanner {\n        private final byte[] b;\n        private int p = 0;\n        FastScanner() throws IOException { b = System.in.readAllBytes(); }\n        int nextInt() {\n            while (p < b.length && b[p] <= ' ') p++;\n            int sign = 1;\n            if (b[p] == '-') { sign = -1; p++; }\n            int x = 0;\n            while (p < b.length && b[p] > ' ') x = x * 10 + (b[p++] - '0');\n            return sign * x;\n        }\n    }\n\n    public static void main(String[] args) throws Exception {\n        FastScanner fs = new FastScanner();\n        int n = fs.nextInt(), m = fs.nextInt();\n        int total = n * m;\n        int[] a = new int[total];\n        for (int k = 0; k < total; k++) a[k] = fs.nextInt();\n\n        // 把 (值, 下标) 打包成一个 long 后排序：值小的格子先处理\n        long[] order = new long[total];\n        for (int k = 0; k < total; k++) order[k] = (long) a[k] * total + k;\n        Arrays.sort(order);\n\n        int[] dp = new int[total];\n        int ans = 0;\n        for (long code : order) {\n            int idx = (int) (code % total);\n            int i = idx / m, j = idx % m;\n            int best = 0;\n            // 只统计相邻且值严格更小的格子\n            if (i > 0 && a[idx - m] < a[idx]) best = Math.max(best, dp[idx - m]);\n            if (i + 1 < n && a[idx + m] < a[idx]) best = Math.max(best, dp[idx + m]);\n            if (j > 0 && a[idx - 1] < a[idx]) best = Math.max(best, dp[idx - 1]);\n            if (j + 1 < m && a[idx + 1] < a[idx]) best = Math.max(best, dp[idx + 1]);\n            dp[idx] = best + 1;\n            ans = Math.max(ans, dp[idx]);\n        }\n        System.out.println(ans);\n    }\n}",
    "result": "输入样例，程序输出：\n4\n解释：按值升序处理时，链 1→2→6→9 上的 dp 依次算出 1、2、3、4，所有格子的最大值为 4。注意 Java 用的是按值排序递推，而不是伪代码里的递归 DFS：格子最多 10^6 个，递归调用次数太多，迭代写法更稳。",
    "pitfalls": [
      "严格递增用大于判断，值相等不能走，否则两个相等格子会互相引用，结果错误。",
      "n、m 到 1000 时有 10^6 个格子，递归调用次数太多；虽然值域把单条路径限制在 1001 个格子以内，也建议用按值排序递推或显式栈，避免大量函数调用开销。",
      "按值排序后，只能查“值严格更小”的邻居，不能把相等值的格子也转移进来。",
      "答案是所有 dp 的最大值，不是某个固定格子（比如右下角）的值。"
    ]
  },
  {
    "id": "ex26",
    "num": 26,
    "title": "滑动窗口的最大值",
    "source": "NowCoder BM45",
    "type": "堆与栈",
    "tags": [
      "单调队列",
      "滑动窗口",
      "双端队列"
    ],
    "problem": "给定一个长度为 n 的整数数组 a 和一个窗口大小 size，窗口从数组最左端开始，每次向右滑动一格，求每个窗口内的最大值。若 size 为 0 或大于数组长度，返回空。",
    "input": "第一行两个整数 n size（n ≤ 10000，0 ≤ size ≤ 10000）；第二行 n 个整数 a[i]（|a[i]| ≤ 10000）。",
    "output": "一行若干个整数，依次为每个窗口的最大值，用空格分隔；没有合法窗口时输出空行。",
    "sampleIn": "8 3\n2 3 4 2 6 2 5 1",
    "sampleOut": "4 4 6 6 6 5",
    "sampleNote": "窗口依次为 [2,3,4]、[3,4,2]、[4,2,6]、[2,6,2]、[6,2,5]、[2,5,1]，最大值是 4、4、6、6、6、5。",
    "idea": "用一个双端队列存“还有希望成为最大值”的下标，队列里对应的值从队首到队尾单调递减。新元素进来时把队尾比它小的都弹掉：它们比新元素早离开窗口，又比新元素小，永远不可能再当最大值。队首就是窗口最大值；队首下标滑出窗口时再弹掉。每个下标进出各一次，总时间 O(n)。",
    "designKind": "单调队列",
    "steps": [
      {
        "t": "问题建模",
        "d": "窗口每滑动一格，就删掉一个旧元素、加入一个新元素，需要动态维护窗口内的最大值。暴力每次扫窗口是 O(n·size)，当 n 和 size 都到 10^4 时最坏 10^8，偏慢，需要 O(n) 的做法。"
      },
      {
        "t": "关键观察",
        "d": "对两个下标 i < j：若 a[i] ≤ a[j]，则 a[i] 既比 a[j] 先离开窗口，又不可能比 a[j] 大，在剩下的生命里永远当不了最大值，可以直接丢掉。所以只需保留一个下标递增、值严格递减的队列，最大值永远在队首。"
      },
      {
        "t": "算法步骤",
        "d": "① 新下标 i 入队前，从队尾不断弹出 a[队尾] ≤ a[i] 的下标；② 把 i 压入队尾；③ 若队首下标 ≤ i − size，说明已滑出窗口，弹出；④ 当 i ≥ size − 1 时，队首对应的值就是一个窗口的最大值，记录下来。"
      },
      {
        "t": "正确性说明",
        "d": "被弹出的队尾元素值不大于新元素且下标更小，会先出窗口，永远成不了之后任何窗口的最大值，所以弹出不会丢答案。队列内值单调递减，队首是窗口内最大值；窗口内每个元素都曾入队，没被弹出的仍在队列中，因此队首一定是当前窗口的最大值。"
      }
    ],
    "pseudo": "MaxInWindows(a, n, size)\n// 输入：a[1..n] 长度为 n 的数组；size 为窗口大小\n// 输出：每个窗口最大值组成的序列（size ≤ 0 或 size > n 时为空）\n// 变量说明：deque 存下标，对应值从队首到队尾严格递减；res 保存每个窗口的最大值\nif size ≤ 0 or size > n then return 空序列   // 没有合法窗口\n\nfor i ← 1 to n do                       // 右端点从左到右扫过整个数组\n    while deque 非空 and a[deque队尾] ≤ a[i] do\n        deque 弹出队尾                 // 队尾比新元素小，永远当不了最大值，丢掉\n    deque 压入 i                        // 新元素入队，队列保持值递减、下标递增\n\n    if deque队首 ≤ i - size then       // 队首下标已经滑出窗口左边界\n        deque 弹出队首                 // 过期元素必须移除\n\n    if i ≥ size then                   // 从第 size 个元素起，窗口才真正形成\n        res 追加 a[deque队首]          // 队列递减，队首就是当前窗口的最大值\n\nreturn res",
    "complexity": "时间 O(n)（每个下标最多入队一次、出队一次）· 空间 O(size)（队列最多存一个窗口内的下标）",
    "code": "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        StringBuilder input = new StringBuilder();\n        String line;\n        while ((line = br.readLine()) != null) input.append(line).append(' ');\n        StringTokenizer st = new StringTokenizer(input.toString());\n\n        int n = Integer.parseInt(st.nextToken());\n        int size = Integer.parseInt(st.nextToken());\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(st.nextToken());\n\n        if (size <= 0 || size > n) {        // 没有合法窗口\n            System.out.println();\n            return;\n        }\n\n        int[] deque = new int[n];           // 手写双端队列存下标，比 ArrayDeque 快\n        int head = 0, tail = 0;             // 队列区间为 [head, tail)\n        StringBuilder out = new StringBuilder();\n\n        for (int i = 0; i < n; i++) {\n            while (tail > head && a[deque[tail - 1]] <= a[i]) tail--; // 弹出更小的队尾\n            deque[tail++] = i;                                        // 新下标入队\n\n            if (deque[head] <= i - size) head++;                      // 队首滑出窗口\n\n            if (i >= size - 1) {                                      // 窗口已形成\n                if (out.length() > 0) out.append(' ');\n                out.append(a[deque[head]]);\n            }\n        }\n        System.out.println(out);\n    }\n}",
    "result": "输入样例，程序输出：\n4 4 6 6 6 5\n解释：6 个窗口的最大值依次是 4、4、6、6、6、5，与手算一致。",
    "pitfalls": [
      "队尾弹出条件用 a[队尾] ≤ a[i]（相等也弹），保证队列严格递减；用小于虽不影响答案，但队列里会留重复值。",
      "顺序必须是先入队、再检查队首过期、最后取最大值，否则可能取到窗口外的下标。",
      "size = 0 或 size > n 时没有任何窗口，要直接输出空行，不要进入循环。"
    ]
  },
  {
    "id": "ex27",
    "num": 27,
    "title": "岛屿数量",
    "source": "NowCoder BM57",
    "type": "图搜索",
    "tags": [
      "Flood Fill",
      "BFS",
      "连通分量"
    ],
    "problem": "给定一个 n 行 m 列的 0/1 矩阵，1 表示陆地、0 表示海洋。上下左右相邻的陆地属于同一个岛屿（斜对角不算）。求矩阵中岛屿的数量。",
    "input": "第一行两个整数 n m（1 ≤ n,m ≤ 1000）；接下来 n 行，每行 m 个 0 或 1 字符，字符之间没有空格。",
    "output": "一个整数，表示岛屿的数量。",
    "sampleIn": "5 5\n11000\n11011\n00011\n00000\n00111",
    "sampleOut": "3",
    "sampleNote": "左上角 4 个 1 是一块，右上角 4 个 1 是一块，右下角 3 个 1 是一块，共 3 个岛。",
    "idea": "从左到右、从上到下扫描每个格子，一旦遇到没访问过的 1，就说明发现了一个新岛，答案加一，然后从这个格子出发做一次 Flood Fill（DFS 或 BFS），把与它相连的所有 1 都改成 0。这样同一个岛只会被计数一次，后面的扫描不会再遇到它。",
    "designKind": "DFS/BFS Flood Fill",
    "steps": [
      {
        "t": "问题建模",
        "d": "把每个 1 格子看成图上的点，上下左右相邻的两个 1 之间连一条无向边。一个岛屿就是一个连通分量，问题变成求图中连通分量的个数。"
      },
      {
        "t": "关键观察",
        "d": "同一连通分量里的格子在一次 Flood Fill 中一定能全部走到；不同连通分量互不相邻，Flood Fill 不会越界。只要在“第一次遇到某个连通分量的格子”时计数，并立刻把整个分量抹掉，就不会重复计数。"
      },
      {
        "t": "算法步骤",
        "d": "① 扫描 (i,j)，若 grid[i][j] 是 1：ans 加一，把该格改成 0 并压栈；② 栈非空时弹出一个格子，检查上下左右四个邻居，是 1 就改成 0 并压栈；③ 栈空说明这个岛处理完，继续扫描；④ 扫描结束输出 ans。矩阵最大 10^6 格，用显式栈而不是递归。"
      },
      {
        "t": "正确性说明",
        "d": "每次 ans 加一都对应一个此前从未访问的 1，它所在连通分量的所有格子随后都被标记为 0，之后再也不会被计数，所以每个岛恰好计一次。Flood Fill 沿四连通边走遍整个分量，不漏格；不同分量之间没有边，不会误合并。"
      }
    ],
    "pseudo": "NumIslands(grid, n, m)\n// 输入：grid[0..n-1][0..m-1] 只含字符 '0' 和 '1' 的矩阵（下标从 0 开始）\n// 输出：矩阵中岛屿（上下左右四连通的陆地）数量\n// 变量说明：ans 记录岛屿数；stack 是显式栈，元素为 行*m+列 编码后的格子编号\nans ← 0\nfor i ← 0 to n-1 do                       // 逐行扫描整个矩阵\n    for j ← 0 to m-1 do\n        if grid[i][j] = '1' then          // 发现一块还没被淹没的陆地\n            ans ← ans + 1                 // 它必然属于一个新岛\n            FloodFill(i, j)               // 立刻淹没整个岛，避免重复计数\nreturn ans\n\nFloodFill(i, j)\n// 从 (i,j) 出发，用显式栈淹没整个四连通岛屿，把沿途的 '1' 都改成 '0'\ngrid[i][j] ← '0'                          // 起点先标记，防止被再次压栈\nstack 压入 i * m + j                      // 二维坐标压成一维编号，节省空间\nwhile stack 非空 do\n    code ← stack 弹出                    // 取出一个待扩散的陆地格子\n    r ← code / m  ;  c ← code mod m       // 解码回行号 r 和列号 c\n    for each (nr, nc) in {(r-1,c),(r+1,c),(r,c-1),(r,c+1)} do\n        if 0 ≤ nr < n and 0 ≤ nc < m then // 邻居必须仍在矩阵内\n            if grid[nr][nc] = '1' then    // 邻居是还没访问的陆地\n                grid[nr][nc] ← '0'        // 先标记再入栈，防止同格重复入栈\n                stack 压入 nr * m + nc    // 之后从它继续向外扩散",
    "complexity": "时间 O(nm)（每个格子最多入栈一次，四个方向常数次检查）· 空间 O(nm)（显式栈最坏存下整个矩阵的陆地）",
    "code": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        String first = br.readLine();\n        while (first != null && first.trim().isEmpty()) first = br.readLine();\n        String[] nm = first.trim().split(\"\\\\s+\");\n        int n = Integer.parseInt(nm[0]);\n        int m = Integer.parseInt(nm[1]);\n\n        char[][] grid = new char[n][];\n        for (int i = 0; i < n; i++) {\n            String line = br.readLine();\n            while (line != null && line.trim().isEmpty()) line = br.readLine();\n            grid[i] = line.trim().toCharArray();\n        }\n\n        int[] stack = new int[n * m];      // 显式栈，避免深递归爆栈\n        int ans = 0;\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < m; j++) {\n                if (grid[i][j] != '1') continue;\n                ans++;                     // 发现一个新岛\n                int top = 0;\n                grid[i][j] = '0';          // 起点先标记，再入栈\n                stack[top++] = i * m + j;\n                while (top > 0) {\n                    int code = stack[--top];\n                    int r = code / m, c = code % m;\n                    // 四个方向扩散，是陆地就标记并入栈\n                    if (r > 0 && grid[r - 1][c] == '1') { grid[r - 1][c] = '0'; stack[top++] = (r - 1) * m + c; }\n                    if (r + 1 < n && grid[r + 1][c] == '1') { grid[r + 1][c] = '0'; stack[top++] = (r + 1) * m + c; }\n                    if (c > 0 && grid[r][c - 1] == '1') { grid[r][c - 1] = '0'; stack[top++] = r * m + c - 1; }\n                    if (c + 1 < m && grid[r][c + 1] == '1') { grid[r][c + 1] = '0'; stack[top++] = r * m + c + 1; }\n                }\n            }\n        }\n        System.out.println(ans);\n    }\n}",
    "result": "输入样例，程序输出：\n3\n解释：左上 4 个 1、右上 4 个 1、右下 3 个 1 各构成一个岛；中间一行全是 0，把它们隔开。",
    "pitfalls": [
      "只算上下左右四连通，斜对角相邻不算同一个岛。",
      "找到起点后必须先把它改成 0 再入栈，否则会被反复入栈甚至死循环。",
      "大矩阵递归 DFS 深度可达 10^6，Java 会栈溢出，要用显式栈 BFS/DFS。",
      "输入每行是连续字符（无空格），要按字符串读再转 char 数组，不能用 nextInt 逐位读。"
    ]
  },
  {
    "id": "ex28",
    "num": 28,
    "title": "大数加法",
    "source": "NowCoder BM86",
    "type": "字符串与模拟",
    "tags": [
      "字符串模拟",
      "大数",
      "进位"
    ],
    "problem": "以字符串形式给出两个非负整数 s 和 t，它们的长度可能达到 10 万位，远超 long 的范围。请计算它们的和，并以字符串形式输出。",
    "input": "两行，每行一个只含数字 0-9 的非负整数字符串，长度不超过 100000。",
    "output": "一行，表示 s + t 的和的十进制字符串，不能有前导 0（结果为 0 时输出 0）。",
    "sampleIn": "999\n1",
    "sampleOut": "1000",
    "sampleNote": "999 + 1 = 1000，进位一直传到最高位，结果比原数多一位。",
    "idea": "模拟竖式加法：两个指针分别从两个字符串的末尾往前移，每次把对应位的数字相加，再加上上一位的进位 carry。当前位结果是 sum % 10，新的进位是 sum / 10，把结果一位位追加到 StringBuilder，最后反转。两个串都走完后若还有进位，要在最前面补一个 1；再删掉结果的前导 0（但要保留单独一个 0）。",
    "designKind": "字符串模拟",
    "steps": [
      {
        "t": "问题建模",
        "d": "两个数最长 10 万位，long 只有 19 位，只能按十进制位逐位模拟手算竖式。每一位的加法只依赖两个数字和低一位的进位，从右往左处理即可。"
      },
      {
        "t": "关键观察",
        "d": "第 k 位的结果只由 s 的倒数第 k 位、t 的倒数第 k 位和进位决定，与更高位无关，所以从末尾向前的顺序天然满足依赖。每一位的进位最大是 1（9+9+1=19），用 int 保存即可。"
      },
      {
        "t": "算法步骤",
        "d": "① i = len(s)−1，j = len(t)−1，carry = 0；② 当 i ≥ 0 或 j ≥ 0 时：取 s[i]（越界当 0）、t[j]（越界当 0），sum = 两数字 + carry，结果追加 sum % 10，carry = sum / 10，i、j 各减一；③ 循环结束后若 carry > 0，追加 1；④ 反转结果，长度大于 1 时去掉前导 0。"
      },
      {
        "t": "正确性说明",
        "d": "循环不变量：每轮开始时 carry 正好是低位向当前位传来的进位，已追加的位正好是结果的后缀。每轮把当前位的正确数字追加进去并更新进位，所有位都正确。两个数处理完后若 carry = 1，说明最高位还有进位，补上即完整；去前导 0 只是格式整理，不改变数值。"
      }
    ],
    "pseudo": "BigAdd(s, t)\n// 输入：s、t 两个非负整数的十进制字符串（可能很长，不能转成整数）\n// 输出：s + t 的和，十进制字符串，无前导 0\n// 变量说明：i、j 分别指向 s、t 的当前位（从末尾往前走）；carry 为进位；res 存结果（低位在前）\ni ← s的长度 - 1                       // 从 s 的最低位（最右边的字符）开始\nj ← t的长度 - 1                       // 从 t 的最低位开始\ncarry ← 0                             // 一开始没有进位\nres ← 空串                            // 逐位追加，先得到低位在前的逆序结果\n\nwhile i ≥ 0 or j ≥ 0 do               // 只要还有位没处理完就继续\n    d1 ← 0                            // s 当前位的数字，越界时当作 0\n    if i ≥ 0 then d1 ← s[i] - '0'     // 字符转数字\n    d2 ← 0                            // t 当前位的数字，越界时当作 0\n    if j ≥ 0 then d2 ← t[j] - '0'\n    sum ← d1 + d2 + carry             // 本位相加，别忘了加上低位传来的进位\n    res ← res + (sum mod 10)          // 本位结果只保留个位\n    carry ← sum / 10                  // 十位作为新的进位带给高位\n    i ← i - 1  ;  j ← j - 1           // 两个指针一起向高位移动\n\nif carry > 0 then res ← res + carry   // 最高位还有进位（如 999+1），补一位\nres ← reverse(res)                    // 反转成正常的高位在前顺序\n\nwhile res的长度 > 1 and res[0] = '0' do   // 去掉前导 0，但单独的 0 要保留\n    res ← res去掉首字符\nreturn res",
    "complexity": "时间 O(max(len(s), len(t)))（每一位处理一次，反转再一次）· 空间 O(max(len(s), len(t)))（结果与 StringBuilder）",
    "code": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        String s = br.readLine().trim();\n        String t = br.readLine().trim();\n\n        StringBuilder sb = new StringBuilder();\n        int i = s.length() - 1, j = t.length() - 1;\n        int carry = 0;\n\n        while (i >= 0 || j >= 0 || carry > 0) {   // 还有位没处理或还有进位\n            int d1 = (i >= 0) ? s.charAt(i--) - '0' : 0;\n            int d2 = (j >= 0) ? t.charAt(j--) - '0' : 0;\n            int sum = d1 + d2 + carry;\n            sb.append((char) ('0' + sum % 10));   // 本位数字\n            carry = sum / 10;                     // 交给高位的进位\n        }\n        sb.reverse();                             // 低位在前反转为高位在前\n\n        int start = 0;                            // 跳过多余的前导 0\n        while (start < sb.length() - 1 && sb.charAt(start) == '0') start++;\n        System.out.println(sb.substring(start));\n    }\n}",
    "result": "输入 `999` / `1`，程序输出：\n1000\n解释：个位 9+1=10 记 0 进 1，十位 9+0+1=10 记 0 进 1，百位同理，最后把最高位的 1 补在最前面。",
    "pitfalls": [
      "字符要减去字符 0 的编码值才是数字，直接相加会得到 ASCII 码。",
      "最高位进位不能漏：999 + 1 必须输出四位数 1000。",
      "去前导 0 至少要保留一位，例如 0 + 0 应输出 0，不能输出空串。",
      "长度到 10 万位，不能转成 long 或 int，必须按字符串逐位模拟。"
    ]
  }
];
