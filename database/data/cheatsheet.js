/* 考前速查表 */
window.CHEATSHEET = [
  {
    title: "SELECT 骨架与执行顺序",
    html: `<pre><code>SELECT [DISTINCT] 列/聚合
FROM 表
WHERE 行条件
GROUP BY 分组列
HAVING 组条件
ORDER BY 列 [ASC|DESC];</code></pre>
    <p><b>执行：</b>FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY</p>
    <ul>
      <li>WHERE 不能用聚合；HAVING 可以。</li>
      <li>GROUP BY 后 SELECT 只能出现分组列 + 聚合。</li>
      <li>COUNT(*) 数行；COUNT(列) 忽略 NULL。</li>
    </ul>`
  },
  {
    title: "连接查询四种写法",
    html: `<pre><code>-- WHERE 风格
FROM student, sc
WHERE student.sno = sc.sno

-- JOIN 风格
FROM student JOIN sc ON student.sno = sc.sno

-- 自身连接
FROM course first JOIN course second
  ON first.cpno = second.cno

-- 外连接
FROM student LEFT JOIN sc ON student.sno = sc.sno</code></pre>
    <ul>
      <li>n 张表至少 n−1 个连接条件。</li>
      <li>LEFT JOIN 的右表条件写 ON，写 WHERE 会退化为内连接。</li>
      <li>自然连接按同名属性连接并去重列。</li>
    </ul>`
  },
  {
    title: "子查询与“全部/从未”",
    html: `<pre><code>-- IN
WHERE Sno IN (SELECT Sno FROM SC WHERE Cno='1')

-- EXISTS
WHERE EXISTS (SELECT 1 FROM SC
  WHERE SC.Sno = s.Sno AND SC.Cno='1')

-- 没选过 C01
WHERE NOT EXISTS (SELECT 1 FROM SC
  WHERE SC.Sno = s.Sno AND SC.Cno='1')

-- 选了全部课程（双重 NOT EXISTS）
WHERE NOT EXISTS (
  SELECT * FROM Course c WHERE NOT EXISTS (
    SELECT * FROM SC sc
    WHERE sc.Sno=s.Sno AND sc.Cno=c.Cno))</code></pre>
    <p>NOT IN 的子查询若含 NULL，结果可能为空，优先 NOT EXISTS。</p>`
  },
  {
    title: "聚合 + 分组 + HAVING",
    html: `<pre><code>SELECT publisher,
       COUNT(*)   AS cnt,
       AVG(price) AS avg_price
FROM books
GROUP BY publisher
HAVING COUNT(*) > 20
   AND AVG(price) < 50;</code></pre>
    <ul>
      <li>COUNT(DISTINCT 列) 去重计数。</li>
      <li>“每个……”→ GROUP BY。</li>
      <li>“数量超过/平均高于……”→ HAVING。</li>
    </ul>`
  },
  {
    title: "DDL：建表、改表、删表",
    html: `<pre><code>CREATE TABLE SC (
  Sno CHAR(9),
  Cno CHAR(4),
  Grade SMALLINT,
  PRIMARY KEY (Sno, Cno),
  FOREIGN KEY (Sno) REFERENCES Student(Sno),
  FOREIGN KEY (Cno) REFERENCES Course(Cno)
);
ALTER TABLE Student ADD S_enrollment DATE;
ALTER TABLE Student ALTER COLUMN Sage INT;
DROP TABLE Student CASCADE;</code></pre>
    <ul>
      <li>RESTRICT：有依赖就拒绝；CASCADE：连带删除。</li>
      <li>新加的列默认 NULL。</li>
    </ul>`
  },
  {
    title: "索引要点",
    html: `<ul>
      <li><b>聚簇：</b>索引+数据一起，叶子存整行，表按索引键排序，<b>每表最多一个</b>。</li>
      <li><b>非聚簇：</b>索引与数据分离，可多个，可能回表。</li>
      <li>主键索引：唯一且非空，通常自动创建。</li>
      <li>唯一索引：唯一，MySQL 允许多个 NULL。</li>
      <li>B+ 树默认；哈希适合等值；全文用倒排。</li>
      <li>索引加快查询，但降低更新速度、占空间。</li>
    </ul>
    <pre><code>CREATE [UNIQUE] [CLUSTERED] INDEX idx
ON Student(Sdept ASC);
DROP INDEX idx;</code></pre>`
  },
  {
    title: "视图",
    html: `<pre><code>CREATE VIEW IS_Student AS
SELECT Sno, Sname, Sage
FROM Student WHERE Sdept='IS';

DROP VIEW IS_Student [CASCADE];
ALTER VIEW ...;</code></pre>
    <ul>
      <li>虚表：只存定义，不存数据。</li>
      <li>不可更新：多表导出、聚合/GROUP BY、DISTINCT、表达式列。</li>
      <li>作用：简化查询、多角度、逻辑独立性、安全。</li>
    </ul>`
  },
  {
    title: "关系代数",
    html: `<ul>
      <li>σ 选行；π 选列（去重）；⋈ 连接；÷ 除。</li>
      <li>五个基本运算：∪、−、×、σ、π。</li>
      <li>自然连接：同名属性等值，去掉重复列。</li>
      <li>R(X,Y) ÷ S(Y)：X 中象集包含 S 全部 Y 值的 x。</li>
      <li>“同时选 A 和 B”：π(σ_A) ∩ π(σ_B)。</li>
      <li>“选了全部”：π(SC) ÷ π(Course)。</li>
    </ul>`
  },
  {
    title: "范式与分解",
    html: `<ul>
      <li>1NF：分量原子。</li>
      <li>2NF：非主属性完全依赖码（消除部分依赖）。</li>
      <li>3NF：非主属性不传递依赖码。</li>
      <li>BCNF：每个决定因素都含码。</li>
      <li>4NF：每个非平凡多值依赖的决定因素含码。</li>
      <li>无损（两个模式）：R1∩R2 → R1−R2 或 R2−R1。</li>
      <li>3NF 可无损+保持依赖；BCNF 无损但不一定保持依赖。</li>
    </ul>
    <p><b>求候选码：</b>只在左边的属性 + 从不出现在依赖中的属性，先求闭包；不够再加两边都出现的属性。</p>`
  },
  {
    title: "E-R 转关系模式",
    html: `<ul>
      <li>实体 → 一个关系模式，码即主码。</li>
      <li>1:1 → 合并到任一端，或独立模式。</li>
      <li>1:n → 在 n 端加 1 端的码作外码。</li>
      <li>m:n → 独立模式，主码为双方码组合。</li>
      <li>多元联系 → 独立模式，主码为各实体码组合。</li>
      <li>联系属性放在联系对应的表中。</li>
    </ul>`
  },
  {
    title: "事务、恢复、并发",
    html: `<ul>
      <li>ACID：原子性、一致性、隔离性、持续性。</li>
      <li>恢复保证原子性+持续性；并发控制保证隔离性。</li>
      <li>日志：先写日志后写数据库（WAL）。</li>
      <li>事务故障 UNDO；系统故障：未提交 UNDO、已提交未写 REDO；介质故障：副本 + REDO。</li>
      <li>检查点前已提交不处理；检查点后已提交 REDO；未提交 UNDO。</li>
      <li>并发问题：丢失修改、不可重复读、读脏数据。</li>
      <li>一级防丢失修改；二级防读脏；三级防不可重复读。</li>
      <li>2PL：扩展只加锁、收缩只解锁；充分不必要。</li>
    </ul>`
  },
  {
    title: "授权与完整性",
    html: `<pre><code>GRANT SELECT, UPDATE(Sage) ON Student
TO U1 [WITH GRANT OPTION];
REVOKE SELECT ON Student FROM U1 [CASCADE];</code></pre>
    <ul>
      <li>WITH GRANT OPTION：可转授。</li>
      <li>角色 = 权限集合，不是用户。</li>
      <li>实体完整性：主码非空唯一。</li>
      <li>参照完整性：外码为空或引用存在。</li>
      <li>违约处理：NO ACTION/RESTRICT、CASCADE、SET NULL。</li>
      <li>MAC：读 ≥，写 =。</li>
    </ul>`
  }
];
