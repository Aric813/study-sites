/* 模拟卷 3 — Company / Orders database */
window.MOCKS = window.MOCKS || [];
window.MOCKS.push({
  id: "mock3",
  title: "模拟卷 3 · Company & Orders",
  en: "Mock Final Exam 3",
  minutes: 90,
  total: 100,
  desc: "以订单数据库为背景，SQL 部分练多表聚合与“从未/同时”类查询；综合题覆盖 2NF 判定与并发/恢复，补上第 8–11 章。",
  schema:
`Customers(cid, cname, city)
Orders(oid, cid, odate, amount)
Products(pid, pname, price, stock)
OrderItems(oid, pid, qty)    -- primary key (oid, pid)`,
  sections: [
    {
      kind: "mcq",
      title: "Part I  Multiple Choice",
      cn: "单项选择题",
      score: "12 × 2 = 24",
      questions: [
        {
          q: "Which of the following is a concurrency problem?",
          cn: "以下哪项是并发问题？",
          opts: ["Lost update（丢失修改）", "Insertion anomaly（插入异常）", "Transitive dependency（传递依赖）", "Dirty index（脏索引）"],
          ans: 0,
          why: "并发三大问题：丢失修改、不可重复读、读脏数据。插入异常是冗余问题；传递依赖是范式问题。"
        },
        {
          q: "An S lock (shared lock) allows other transactions to:",
          cn: "共享锁 S 允许其他事务：",
          opts: ["read only（只能读）", "write only（只能写）", "both read and write", "neither"],
          ans: 0,
          why: "S 锁是读锁，其他事务可以再加 S 锁读，但不能加 X 锁写；S 与 X 不相容。"
        },
        {
          q: "In the two-phase locking protocol, during the shrinking phase a transaction can:",
          cn: "两段锁协议中，收缩阶段的事务可以：",
          opts: ["acquire locks only", "release locks only", "both acquire and release", "neither"],
          ans: 1,
          why: "扩展阶段（growing）只能加锁；收缩阶段（shrinking）只能解锁。"
        },
        {
          q: "Which locking protocol prevents dirty reads?",
          cn: "哪级封锁协议能防止读脏数据？",
          opts: ["Level 1", "Level 2", "Level 3", "None of them"],
          ans: 1,
          why: "二级封锁协议在一级基础上增加“读前加 S 锁、读完释放”，可防止读脏数据；三级进一步防止不可重复读。"
        },
        {
          q: "Which of the following is a deadlock PREVENTION method?",
          cn: "以下哪项是死锁预防方法？",
          opts: ["Wait-for graph（等待图）", "Timeout（超时法）", "One-time locking（一次封锁法）", "Aborting a transaction（撤销事务）"],
          ans: 2,
          why: "一次封锁法、顺序封锁法属于预防；超时法和等待图法属于诊断；撤销事务属于解除。"
        },
        {
          q: "After a system crash, an active transaction that has NOT committed should be:",
          cn: "系统故障后，尚未提交的活跃事务应该：",
          opts: ["redone（重做）", "undone（撤销）", "ignored（忽略）", "committed（提交）"],
          ans: 1,
          why: "未提交事务用日志 UNDO，撤销其对数据库的影响；已提交但未写回的事务才 REDO。"
        },
        {
          q: "The write-ahead logging (WAL) rule requires that:",
          cn: "先写日志（WAL）原则要求：",
          opts: [
            "data is written before the log",
            "the log is written before the data",
            "no log is needed",
            "a backup is made after every write"
          ],
          ans: 1,
          why: "先把日志记录写到磁盘，再写数据库，保证故障后能 UNDO/REDO。"
        },
        {
          q: "The main purpose of a checkpoint is to:",
          cn: "检查点的主要目的是：",
          opts: ["encrypt data", "reduce the work of recovery", "normalize relations", "create indexes"],
          ans: 1,
          why: "检查点把内存中的日志和数据库写回磁盘，缩小故障后需要扫描和恢复的范围。"
        },
        {
          q: "What is the correct order of cursor operations?",
          cn: "游标操作的正确顺序是？",
          opts: [
            "OPEN → DECLARE → FETCH → CLOSE",
            "DECLARE → OPEN → FETCH → CLOSE",
            "DECLARE → FETCH → OPEN → CLOSE",
            "FETCH → DECLARE → OPEN → CLOSE"
          ],
          ans: 1,
          why: "先声明 DECLARE，再打开 OPEN 执行查询，循环 FETCH 取行，最后 CLOSE。"
        },
        {
          q: "Which of the following is NOT part of ACID?",
          cn: "以下哪项不属于事务的 ACID 特性？",
          opts: ["Atomicity（原子性）", "Consistency（一致性）", "Isolation（隔离性）", "Redundancy（冗余）"],
          ans: 3,
          why: "ACID = Atomicity、Consistency、Isolation、Durability。冗余不是事务特性。"
        },
        {
          q: "GRANT and REVOKE belong to:",
          cn: "GRANT 和 REVOKE 属于：",
          opts: ["DDL", "DML", "DCL", "TCL"],
          ans: 2,
          why: "GRANT/REVOKE 是数据控制语言 DCL，用于授权和收回权限。"
        },
        {
          q: "The main reason to create an index is to:",
          cn: "创建索引的主要原因是：",
          opts: ["save disk space", "speed up queries", "enforce 3NF", "encrypt data"],
          ans: 1,
          why: "索引加快查询（尤其是等值/范围查找与连接），代价是占空间并降低更新速度。"
        }
      ]
    },
    {
      kind: "tf",
      title: "Part II  True or False",
      cn: "判断题（T = 正确，F = 错误）",
      score: "8 × 2 = 16",
      questions: [
        {
          q: "Lost update can be prevented by the level-1 locking protocol.",
          cn: "一级封锁协议可以防止丢失修改。",
          ans: true,
          why: "一级协议要求修改前加 X 锁并保持到事务结束，其他事务无法同时改同一数据。"
        },
        {
          q: "S locks and X locks are compatible.",
          cn: "S 锁与 X 锁是相容的。",
          ans: false,
          why: "只有 S 与 S 相容；S 与 X、X 与 X 都不相容。"
        },
        {
          q: "Two-phase locking is a necessary condition for serializability.",
          cn: "两段锁协议是可串行化的必要条件。",
          ans: false,
          why: "2PL 是可串行化的充分条件，不是必要条件：存在可串行化调度不遵守 2PL。"
        },
        {
          q: "A committed transaction can still be rolled back by the user.",
          cn: "已提交的事务仍然可以被用户回滚。",
          ans: false,
          why: "事务一旦提交，修改持久保存（持续性），普通回滚只针对未提交事务。"
        },
        {
          q: "Media failure can be recovered by restoring a backup and using the log.",
          cn: "介质故障可以通过装入后备副本并使用日志来恢复。",
          ans: true,
          why: "先装入最近的后备副本，再用日志 REDO 副本之后已提交的事务。"
        },
        {
          q: "Intention locks are used in multiple-granularity locking.",
          cn: "意向锁用于多粒度封锁。",
          ans: true,
          why: "对下层节点加锁前，先在上层节点加意向锁（IS/IX/SIX），表明后代将被加锁。"
        },
        {
          q: "Without any locking protocol, a read-only transaction may read dirty data.",
          cn: "不使用任何封锁协议时，只读事务也可能读到脏数据。",
          ans: true,
          why: "如果一个事务读了另一个未提交事务修改的数据，对方回滚后这个值就是无效的脏数据。"
        },
        {
          q: "A deadlock can be resolved by aborting one of the transactions involved.",
          cn: "死锁可以通过撤销其中一个事务来解除。",
          ans: true,
          why: "选择一个代价最小的事务撤销并释放其锁，打破循环等待。"
        }
      ]
    },
    {
      kind: "sql",
      title: "Part III  SQL Queries",
      cn: "SQL 查询与更新（基于上方 company 数据库）",
      score: "6 × 6 = 36",
      questions: [
        {
          q: "Find the names of customers from 'Guangzhou' whose total order amount is greater than 1000.",
          cn: "查询来自广州、订单总金额超过 1000 的客户姓名。",
          sql: `SELECT c.cname
FROM Customers c
JOIN Orders o ON c.cid = o.cid
WHERE c.city = 'Guangzhou'
GROUP BY c.cid, c.cname
HAVING SUM(o.amount) > 1000;`,
          why: "先按城市过滤，再按客户分组求总金额；总额条件是聚合条件，放 HAVING。"
        },
        {
          q: "Find the names of products that have never been ordered.",
          cn: "查询从未被订购过的商品名称。",
          sql: `SELECT p.pname
FROM Products p
WHERE NOT EXISTS (
    SELECT 1
    FROM OrderItems oi
    WHERE oi.pid = p.pid
);`,
          why: "“从未”用 NOT EXISTS；也可 LEFT JOIN 后判断 oi.pid IS NULL。"
        },
        {
          q: "For each order, show oid, customer name, and the total amount of its items (qty × price).",
          cn: "对每个订单，显示订单号、客户姓名和订单明细总金额（数量 × 单价）。",
          sql: `SELECT o.oid, c.cname,
       SUM(oi.qty * p.price) AS total_amount
FROM Orders o
JOIN Customers c  ON o.cid = c.cid
JOIN OrderItems oi ON o.oid = oi.oid
JOIN Products p   ON oi.pid = p.pid
GROUP BY o.oid, c.cname;`,
          why: "四表连接；金额是 qty*price，按订单分组求和。若订单没有明细，内连接不会显示（按题意）。"
        },
        {
          q: "Find pname and price of products whose price is higher than the average price of all products.",
          cn: "查询价格高于所有商品平均价的商品名和价格。",
          sql: `SELECT pname, price
FROM Products
WHERE price > (SELECT AVG(price) FROM Products);`,
          why: "标量子查询返回平均价，外层用 > 比较；子查询不能写 WHERE price > AVG(price)（聚合不能直接出现在 WHERE）。"
        },
        {
          q: "Find the names of customers who have ordered BOTH product P01 and product P02.",
          cn: "查询同时订购过 P01 和 P02 的客户姓名。",
          sql: `SELECT c.cname
FROM Customers c
WHERE c.cid IN (
        SELECT o.cid
        FROM Orders o JOIN OrderItems oi ON o.oid = oi.oid
        WHERE oi.pid = 'P01'
      )
  AND c.cid IN (
        SELECT o.cid
        FROM Orders o JOIN OrderItems oi ON o.oid = oi.oid
        WHERE oi.pid = 'P02'
      );`,
          why: "两个 IN 子查询分别找买过 P01、P02 的客户，再用 AND 取交集；也可用 INTERSECT。"
        },
        {
          q: "Increase the price by 5% for products whose stock is below 10; then delete orders placed before 2020-01-01 that have no order items.",
          cn: "把库存低于 10 的商品价格提高 5%；然后删除 2020-01-01 之前且没有任何订单明细的订单。",
          sql: `UPDATE Products
SET price = price * 1.05
WHERE stock < 10;

DELETE FROM Orders
WHERE odate < '2020-01-01'
  AND oid NOT IN (SELECT oid FROM OrderItems);`,
          why: "UPDATE 可引用原值；NOT IN 的子查询列 oid 是主码非空，不会踩 NULL 陷阱。"
        }
      ]
    },
    {
      kind: "design",
      title: "Part IV  Comprehensive Questions",
      cn: "综合大题",
      score: "2 × 12 = 24",
      questions: [
        {
          q: "Consider OrderItem(OrderID, ProductID, ProductName, Qty, Price) with F = {(OrderID, ProductID) → Qty, ProductID → ProductName, ProductID → Price}. (1) Find the candidate key. (2) What is the highest normal form? Explain. (3) Decompose it into 2NF/3NF and verify losslessness.",
          cn: "关系 OrderItem(OrderID, ProductID, ProductName, Qty, Price)，F = {(OrderID,ProductID)→Qty, ProductID→ProductName, ProductID→Price}。(1) 求候选码；(2) 最高属于第几范式？说明理由；(3) 分解到 2NF/3NF，并验证无损。",
          answer: `<p><b>(1) Candidate key：</b>(OrderID, ProductID)。</p>
          <p>(OrderID, ProductID)⁺ = {OrderID, ProductID, Qty, ProductName, Price} = U，且 OrderID 单独、ProductID 单独都不能决定 Qty。</p>
          <p><b>(2) Highest normal form：1NF。</b></p>
          <ul>
            <li>所有属性原子 → 1NF。</li>
            <li>码是 (OrderID, ProductID)，非主属性 ProductName、Price 只依赖于 ProductID（码的一部分）→ 存在<b>部分函数依赖</b>，所以不是 2NF。</li>
          </ul>
          <p><b>(3) 分解：</b></p>
          <pre><code>OrderItem(OrderID, ProductID, Qty)        -- key (OrderID, ProductID)
Product(ProductID, ProductName, Price)    -- key ProductID</code></pre>
          <p>两个模式都消除了部分/传递依赖，达到 3NF（也是 BCNF）。</p>
          <p><b>无损连接：</b>两个模式的交集是 {ProductID}，且 ProductID → ProductName, Price = R2 − R1，满足无损连接判定。</p>
          <p><b>保持函数依赖：</b>(OrderID,ProductID)→Qty 在 OrderItem；ProductID→ProductName、ProductID→Price 在 Product，全部保持。</p>`,
          why: "码由两部分组成时，非主属性只依赖其中一部分就是部分依赖 → 违反 2NF；按“决定因素”拆表即可。"
        },
        {
          q: "(a) Consider the schedule: T1 reads A; T2 reads A; T1 sets A = A − 10 and writes A; T2 sets A = A − 20 and writes A; both commit. What concurrency problem occurs? Explain how the level-1 locking protocol prevents it. (b) At a failure, T1 committed before the checkpoint, T2 committed after the checkpoint, and T3 has not committed. State the recovery action for each transaction.",
          cn: "(a) 调度：T1 读 A；T2 读 A；T1 令 A=A−10 并写回；T2 令 A=A−20 并写回；两者提交。发生了什么并发问题？说明一级封锁协议如何防止。(b) 故障发生时：T1 在检查点之前已提交，T2 在检查点之后已提交，T3 未提交。分别说明恢复动作。",
          answer: `<p><b>(a) Lost update（丢失修改）。</b></p>
          <p>T1 和 T2 都读到同一个旧值 A，T1 写回 A−10，T2 基于旧值写回 A−20，把 T1 的修改覆盖掉了，最终只减了 20，少减了 10。</p>
          <p><b>一级封锁协议：</b>事务在修改数据前必须先加 <b>X 锁</b>，并保持到事务结束才释放。T1 修改 A 前加 X 锁，T2 想修改 A 时必须等待，直到 T1 提交释放锁后才能读取并修改，因此不会丢失 T1 的更新。</p>
          <p><b>(b) Recovery actions：</b></p>
          <ul>
            <li><b>T1：</b>检查点之前已提交，其修改已写回数据库，<b>不需要 REDO</b>。</li>
            <li><b>T2：</b>检查点之后提交，可能尚未写回数据库，需要 <b>REDO</b>。</li>
            <li><b>T3：</b>未提交，需要 <b>UNDO</b></li>
          </ul>`,
          why: "并发问题看“读旧值—覆盖”；一级协议=写前 X 锁到事务结束。恢复判断：检查点前已提交不处理，检查点后已提交 REDO，未提交 UNDO。"
        }
      ]
    }
  ]
});
