/* 模拟卷 1 — Library database */
window.MOCKS = window.MOCKS || [];
window.MOCKS.push({
  id: "mock1",
  title: "模拟卷 1 · Library Database",
  en: "Mock Final Exam 1",
  minutes: 90,
  total: 100,
  desc: "以期中同款 library 数据库为主线，覆盖第 1–7 章。建议先点右上角「隐藏答案」，限时 90 分钟完成，再逐题展开订正。",
  schema:
`books(book_ID, book_name, author, publisher, price, publish_date)
readers(reader_ID, reader_name, gender, birthdate, dept)
borrowing(borrow_id, book_ID, borrow_date)   -- borrow_id = reader_ID`,
  sections: [
    {
      kind: "mcq",
      title: "Part I  Multiple Choice",
      cn: "单项选择题",
      score: "12 × 2 = 24",
      questions: [
        {
          q: "Which of the following is NOT a core characteristic of a database?",
          cn: "以下哪项不是数据库的核心特征？",
          opts: [
            "Persistent storage（持久存储）",
            "Uncontrolled redundancy（不受控制的冗余）",
            "Data sharing（数据共享）",
            "Data independence（数据独立性）"
          ],
          ans: 1,
          why: "数据库的特征是<b>控制冗余</b>（controlled redundancy），即降低不必要的重复，而不是“不受控制”。另外三项都是数据库的特征。"
        },
        {
          q: "The description of the physical storage structure of a database is called the ____.",
          cn: "对数据库物理存储结构的描述称为____。",
          opts: ["external schema（外模式）", "conceptual schema（概念模式）", "internal schema（内模式）", "view（视图）"],
          ans: 2,
          why: "内模式描述数据的物理存储结构（索引、存储方式等）；模式是全局逻辑结构；外模式是面向用户的局部逻辑结构。"
        },
        {
          q: "Which of the following is a DML statement?",
          cn: "以下哪条是数据操纵语句（DML）？",
          opts: ["CREATE TABLE", "GRANT", "UPDATE", "DROP INDEX"],
          ans: 2,
          why: "DML 包括 SELECT、INSERT、UPDATE、DELETE。CREATE/DROP 属于 DDL，GRANT 属于 DCL。"
        },
        {
          q: "In a SELECT statement, which clause is evaluated FIRST (logically)?",
          cn: "SELECT 语句中，逻辑上最先执行的是哪个子句？",
          opts: ["SELECT", "FROM", "WHERE", "ORDER BY"],
          ans: 1,
          why: "逻辑执行顺序：FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY。先确定数据来源。"
        },
        {
          q: "Table books has 10 rows and readers has 5 rows. How many rows does SELECT * FROM books, readers; return?",
          cn: "books 有 10 行，readers 有 5 行。SELECT * FROM books, readers; 返回多少行？",
          opts: ["15", "20", "50", "100"],
          ans: 2,
          why: "没有连接条件时是笛卡尔积：10 × 5 = 50 行，不是相加。"
        },
        {
          q: "Which aggregate function ignores NULL values?",
          cn: "哪个聚合函数会忽略 NULL 值？",
          opts: ["COUNT(*)", "COUNT(price)", "Both COUNT(*) and COUNT(price)", "Neither"],
          ans: 1,
          why: "COUNT(*) 统计行数（包括含 NULL 的行）；COUNT(列) 只统计该列非 NULL 的值。SUM/AVG 同样忽略 NULL。"
        },
        {
          q: "Which statement about a clustered index（聚簇索引）is TRUE?",
          cn: "关于聚簇索引，哪项正确？",
          opts: [
            "A table can have multiple clustered indexes.",
            "Leaf nodes store the entire row data.",
            "A clustered index must be unique.",
            "It stores the index separately from the table data."
          ],
          ans: 1,
          why: "聚簇索引的叶子节点存整行数据，表数据按索引键物理排序；每表最多一个；不要求唯一；索引与数据在一起，不是分离。"
        },
        {
          q: "A view is updatable if it ____.",
          cn: "下列哪种视图一般可以更新？",
          opts: [
            "contains GROUP BY",
            "is derived from two base tables",
            "contains DISTINCT",
            "is derived from a single base table without aggregates"
          ],
          ans: 3,
          why: "由单个基本表导出、不含聚合/GROUP BY/DISTINCT/表达式列的视图通常可更新。其余三种一般不可更新。"
        },
        {
          q: "GRANT SELECT ON Student TO U1 WITH GRANT OPTION means:",
          cn: "GRANT SELECT ON Student TO U1 WITH GRANT OPTION 的含义是：",
          opts: [
            "U1 can only select data.",
            "U1 can grant SELECT on Student to other users.",
            "U1 can update Student.",
            "U1 loses the privilege after one query."
          ],
          ans: 1,
          why: "WITH GRANT OPTION 允许 U1 把该权限再转授给别人。没有这个子句时，U1 只能自己使用。"
        },
        {
          q: "A relation is in 2NF if:",
          cn: "关系属于 2NF 的条件是：",
          opts: [
            "all attribute values are atomic",
            "every non-prime attribute fully depends on every candidate key",
            "there is no transitive dependency",
            "every determinant contains a candidate key"
          ],
          ans: 1,
          why: "2NF：在 1NF 基础上，消除非主属性对候选码的部分函数依赖。A 是 1NF；C 是 3NF；D 是 BCNF。"
        },
        {
          q: "Which anomaly is directly caused by data redundancy?",
          cn: "哪种异常由数据冗余直接引起？",
          opts: ["Insertion anomaly（插入异常）", "Syntax error（语法错误）", "Deadlock（死锁）", "Dirty read（读脏数据）"],
          ans: 0,
          why: "冗余会导致插入异常、删除异常、更新异常。语法错误是写法问题；死锁和脏读是并发控制问题。"
        },
        {
          q: "Which property of a transaction is mainly guaranteed by the recovery subsystem?",
          cn: "事务的哪个特性主要由恢复子系统保证？",
          opts: ["Isolation（隔离性）", "Atomicity（原子性）", "Normalization（规范化）", "Cardinality（基数）"],
          ans: 1,
          why: "恢复机制保证原子性和持续性；并发控制保证隔离性；一致性是事务执行的目标。"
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
          q: "A relation may contain two completely identical tuples.",
          cn: "一个关系中可以包含两个完全相同的元组。",
          ans: false,
          why: "关系是笛卡尔积的子集，不允许重复元组；这是关系的基本性质。"
        },
        {
          q: "A primary key can contain NULL values.",
          cn: "主码可以包含 NULL 值。",
          ans: false,
          why: "实体完整性要求主码非空且唯一。外码才允许为 NULL（除非另有 NOT NULL 约束）。"
        },
        {
          q: "A NOT IN subquery that returns NULL may produce an empty result.",
          cn: "NOT IN 子查询如果返回 NULL，可能得到空结果。",
          ans: true,
          why: "NULL 参与比较得到 UNKNOWN，NOT IN 可能整体不为真，导致查不到任何行。改用 NOT EXISTS 更安全。"
        },
        {
          q: "Every relation in 3NF is also in BCNF.",
          cn: "每个 3NF 关系也一定属于 BCNF。",
          ans: false,
          why: "BCNF 比 3NF 更严格：3NF 允许主属性对候选码的部分/传递依赖，BCNF 要求每个决定因素都包含候选码。"
        },
        {
          q: "A table can have at most one clustered index.",
          cn: "一张表最多只能有一个聚簇索引。",
          ans: true,
          why: "聚簇索引决定表的物理存储顺序，数据只能按一种顺序存放，所以每表最多一个；非聚簇索引可以有多个。"
        },
        {
          q: "A view physically stores the query result.",
          cn: "视图在物理上存储查询结果。",
          ans: false,
          why: "视图是虚表，只存定义不存数据；查询视图时才从基表取数据，基表变则视图结果变。"
        },
        {
          q: "Two-phase locking (2PL) guarantees conflict serializability.",
          cn: "两段锁协议保证冲突可串行化。",
          ans: true,
          why: "遵守 2PL 是可串行化的充分条件：扩展阶段只加锁、收缩阶段只解锁，保证冲突操作可交换成串行顺序。"
        },
        {
          q: "After a system failure, transactions committed before the checkpoint must be redone.",
          cn: "系统故障后，检查点之前已提交的事务必须重做（REDO）。",
          ans: false,
          why: "检查点之前的已提交事务，其修改通常已写回数据库，不需要 REDO；检查点之后提交的才需要 REDO，未提交的 UNDO。"
        }
      ]
    },
    {
      kind: "sql",
      title: "Part III  SQL Queries",
      cn: "SQL 查询与更新（基于上方 library 数据库）",
      score: "6 × 6 = 36",
      questions: [
        {
          q: "List book_name and price for books priced between 30 and 60 (inclusive), with the newest publish_date first.",
          cn: "查询价格在 30 到 60 之间（含端点）的书名和价格，按出版日期从新到旧排序。",
          sql: `SELECT book_name, price
FROM books
WHERE price BETWEEN 30 AND 60
ORDER BY publish_date DESC;`,
          why: "BETWEEN 含端点；ORDER BY … DESC 降序。"
        },
        {
          q: "For each publisher with at least 3 books, show the publisher, the number of books, and the average price, but only when the average price is below 50.",
          cn: "对图书数量不少于 3 本的出版社，显示出版社、图书数和平均价，且平均价低于 50。",
          sql: `SELECT publisher,
       COUNT(*)   AS book_count,
       AVG(price) AS avg_price
FROM books
GROUP BY publisher
HAVING COUNT(*) >= 3 AND AVG(price) < 50;`,
          why: "两个聚合条件都放在 HAVING；WHERE 不能用聚合函数。"
        },
        {
          q: "Find the names of readers who have borrowed at least one book published by 'Higher Education Press'. Use EXISTS.",
          cn: "查询至少借过一本“高等教育出版社”图书的读者姓名，要求用 EXISTS。",
          sql: `SELECT DISTINCT r.reader_name
FROM readers r
WHERE EXISTS (
    SELECT 1
    FROM borrowing br
    JOIN books b ON br.book_ID = b.book_ID
    WHERE br.borrow_id = r.reader_ID
      AND b.publisher = 'Higher Education Press'
);`,
          why: "EXISTS 只判断子查询是否有行；相关条件 br.borrow_id = r.reader_ID 把内外层连起来。DISTINCT 去掉重复姓名。"
        },
        {
          q: "Find the names of readers who have NEVER borrowed any book written by 'Codd'.",
          cn: "查询从未借过作者 Codd 的书的读者姓名。",
          sql: `SELECT r.reader_name
FROM readers r
WHERE NOT EXISTS (
    SELECT 1
    FROM borrowing br
    JOIN books b ON br.book_ID = b.book_ID
    WHERE br.borrow_id = r.reader_ID
      AND b.author = 'Codd'
);`,
          why: "“从未”用 NOT EXISTS；不要用 NOT IN + 连接，容易受 NULL 影响。"
        },
        {
          q: "For every reader, show reader_name and the number of books borrowed, including readers who have borrowed none (show 0).",
          cn: "显示每位读者的姓名和借书数量，包括一本都没借过的读者（显示 0）。",
          sql: `SELECT r.reader_name,
       COUNT(br.book_ID) AS borrowed_count
FROM readers r
LEFT JOIN borrowing br ON r.reader_ID = br.borrow_id
GROUP BY r.reader_ID, r.reader_name;`,
          why: "LEFT JOIN 保留没有借阅记录的读者。计数必须用 COUNT(br.book_ID) 而不是 COUNT(*)：COUNT(*) 会把补 NULL 的那一行也数成 1。"
        },
        {
          q: "Increase the price by 10% for books published before 2015; then delete all borrowing records whose borrow_date is before 2020-01-01.",
          cn: "把 2015 年之前出版的图书价格提高 10%；然后删除借阅日期早于 2020-01-01 的所有借阅记录。",
          sql: `UPDATE books
SET price = price * 1.1
WHERE publish_date < '2015-01-01';

DELETE FROM borrowing
WHERE borrow_date < '2020-01-01';`,
          why: "日期常量用单引号；UPDATE 的表达式可以引用原列；DELETE 不带 WHERE 会删全表，务必写条件。"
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
          q: "A library lends books to readers. Each reader has a reader_ID, name, and department. Each book has a book_ID, title, author, and publisher. A reader can borrow many books over time, and a book can be borrowed by many readers at different times. Each borrowing records the borrow date. (1) Draw the E-R diagram (describe entities, attributes, relationship and cardinality). (2) Convert it into relational schemas and mark primary keys and foreign keys.",
          cn: "图书馆向读者借书。读者有 reader_ID、姓名、院系；图书有 book_ID、书名、作者、出版社。一个读者可在不同时间借多本书，一本书也可被多个读者在不同时间借阅，每次借阅记录借阅日期。(1) 画 E-R 图（说明实体、属性、联系及基数）；(2) 转换为关系模式并标出主码、外码。",
          answer: `<p><b>(1) E-R model（文字描述即可，考试画图）：</b></p>
          <ul>
            <li>Entity <b>Reader</b>: reader_ID (key), name, dept. 矩形。</li>
            <li>Entity <b>Book</b>: book_ID (key), title, author, publisher. 矩形。</li>
            <li>Relationship <b>Borrow</b>: 菱形，连接 Reader 与 Book，基数为 <b>m:n</b>；联系属性 <b>borrow_date</b>。</li>
            <li>读者的属性用椭圆连 Reader；图书属性用椭圆连 Book；borrow_date 椭圆连 Borrow。</li>
          </ul>
          <p><b>(2) Relational schemas：</b></p>
          <pre><code>Reader(reader_ID PK, name, dept)
Book(book_ID PK, title, author, publisher)
Borrow(reader_ID, book_ID, borrow_date,
       PRIMARY KEY (reader_ID, book_ID, borrow_date),
       FOREIGN KEY (reader_ID) REFERENCES Reader(reader_ID),
       FOREIGN KEY (book_ID)   REFERENCES Book(book_ID))</code></pre>
          <p>如果业务允许同一读者在同一天借同一本书多次，可加代理码 borrow_id 作为主码，reader_ID 和 book_ID 仍为外码。</p>`,
          why: "m:n 联系必须单独成表，主码为双方码的组合；联系属性 borrow_date 放进联系表；两个外码分别指向两张实体表。"
        },
        {
          q: "Consider R(A, B, C, D, E) with F = {AB → C, C → D, D → E}. (1) Find all candidate keys. (2) What is the highest normal form R satisfies? Explain. (3) Decompose R into 3NF and state whether the decomposition is lossless and dependency-preserving.",
          cn: "关系 R(A,B,C,D,E)，函数依赖 F = {AB→C, C→D, D→E}。(1) 求所有候选码；(2) R 最高属于第几范式？说明理由；(3) 分解到 3NF，并说明是否无损、是否保持函数依赖。",
          answer: `<p><b>(1) Candidate key：</b>AB。</p>
          <p>因为 (AB)⁺ = {A,B,C,D,E} = U；而 A⁺ = {A}，B⁺ = {B}，都不能决定全部属性，所以 AB 是唯一的候选码。</p>
          <p><b>(2) Highest normal form：2NF。</b></p>
          <ul>
            <li>所有属性都是原子值 → 1NF。</li>
            <li>非主属性 C、D、E 都完全依赖于码 AB（没有只依赖 A 或只依赖 B 的非主属性）→ 2NF。</li>
            <li>但存在传递依赖 AB → C → D → E，非主属性 D、E 传递依赖于码 → 不是 3NF。</li>
          </ul>
          <p><b>(3) 3NF decomposition：</b></p>
          <pre><code>R1(A, B, C)   -- key AB
R2(C, D)      -- key C
R3(D, E)      -- key D</code></pre>
          <p><b>Lossless join：</b>R1 ∩ R2 = {C}，且 C → D = R2 − R1，满足无损连接判定；R2 ∩ R3 = {D}，D → E，同样无损。整体无损。</p>
          <p><b>Dependency preserving：</b>AB→C 在 R1，C→D 在 R2，D→E 在 R3，全部保留。</p>`,
          why: "候选码看闭包；2NF 看部分依赖，3NF 看传递依赖；分解后逐对检查 R1∩R2 能否决定差集，即可判断无损。"
        }
      ]
    }
  ]
});
