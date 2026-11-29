/* 第 1–5 章知识点：《数据库系统概论》第六版 */
window.CHAPTERS = window.CHAPTERS || [];

window.CHAPTERS.push(
{
  id: "ch1", n: "01", title: "绪论", en: "Introduction", star: 3,
  intro: "全课程的概念地基：数据库是什么、数据模型如何抽象现实世界、三级模式怎样保证数据独立性。选择题和判断题的重灾区。",
  sections: [
    {
      h: "1.1 数据库系统概述", en: "Basic Concepts", star: 3,
      html: `<ul>
        <li><b>数据 Data</b>：描述事物的符号记录，用来传递信息。形式有文字、图形、图像、音频、视频。</li>
        <li><b>数据库 DB (Database)</b>：长期存储在计算机内、有组织、可共享的大量数据集合。</li>
        <li><b>数据库管理系统 DBMS</b>：位于用户与操作系统之间的一层数据管理软件，如 MySQL、Oracle、SQL Server、MongoDB。</li>
        <li><b>数据库系统 DBS</b>：数据库、DBMS、应用程序、数据库管理员 DBA、硬件与操作系统构成的整体。</li>
      </ul>
      <p><b>DBMS 的主要功能：</b></p>
      <ul>
        <li>数据定义 DDL：定义表结构、视图、索引等。</li>
        <li>数据组织、存储与管理。</li>
        <li>数据操纵 DML：增、删、改、查。</li>
        <li>事务管理与运行管理：保证完整性、一致性（如银行转账）。</li>
        <li>数据库的建立与维护：导入导出、性能监控、备份恢复。</li>
        <li>其他：与其他软件通信、安全控制等。</li>
      </ul>
      <p><b>数据库的四个核心特点：</b></p>
      <ul>
        <li>数据结构化（整体结构化，这是与文件系统的本质区别）。</li>
        <li>数据共享性高、冗余度低、易扩充。</li>
        <li>数据独立性高（物理独立性 + 逻辑独立性）。</li>
        <li>数据由 DBMS 统一管理和控制（安全性、完整性、并发控制、数据库恢复）。</li>
      </ul>`,
      exam: "DB、DBMS、DBS 三者关系；DBMS 与 OS 的关系（DBMS 调用 OS，不是互相调用）；数据库特点中“冗余度低”不等于“没有冗余”。"
    },
    {
      h: "1.2 数据管理技术的三个阶段", en: "Development of Data Management", star: 2,
      html: `<table class="terms-table">
        <thead><tr><th>比较项</th><th>人工管理</th><th>文件系统</th><th>数据库系统</th></tr></thead>
        <tbody>
          <tr><td>数据管理者</td><td>应用程序</td><td>文件系统</td><td>DBMS</td></tr>
          <tr><td>数据面向</td><td>某一应用</td><td>某一应用</td><td>现实世界（全局）</td></tr>
          <tr><td>共享程度</td><td>无共享</td><td>共享性差</td><td>共享性高</td></tr>
          <tr><td>冗余度</td><td>大</td><td>大</td><td>低</td></tr>
          <tr><td>数据独立性</td><td>无</td><td>差</td><td>高</td></tr>
          <tr><td>结构化</td><td>无结构</td><td>记录内有结构、整体无结构</td><td>整体结构化</td></tr>
        </tbody>
      </table>
      <p>文件系统的典型问题：数据文件一改，程序就得改（数据独立性差）；同一数据多处重复（冗余大）。</p>`,
      exam: "三个阶段各自的特征、“记录内有结构、整体无结构”是文件系统阶段的标志性描述。"
    },
    {
      h: "1.3 数据模型", en: "Data Models", star: 3,
      html: `<p><b>数据模型的三要素：</b></p>
      <ul>
        <li><b>数据结构 Data Structure</b>：描述数据库对象的类型、内容、性质以及对象之间的联系，是系统的静态特征。</li>
        <li><b>数据操作 Data Operations</b>：查询与更新（插入、修改、删除），是系统的动态特征。</li>
        <li><b>完整性约束 Integrity Constraints</b>：保证数据正确、有效、相容的规则。</li>
      </ul>
      <p><b>现实世界的两级抽象：</b></p>
      <p>现实世界 →（第一级：概念抽象）→ 信息世界 / 概念模型（E-R 模型）→（第二级：数据抽象）→ 机器世界 / 逻辑模型（层次、网状、关系模型）。</p>
      <p><b>概念模型的基本术语：</b></p>
      <ul>
        <li><b>实体 Entity</b>：客观存在并可相互区别的事物，如“刘翔”“数据库课程”。</li>
        <li><b>实体型 Entity Type</b>：同类实体的抽象，如“运动员”“课程”。</li>
        <li><b>实体集 Entity Set</b>：同类实体的集合，如全体运动员。</li>
        <li><b>属性 Attribute</b>：实体的某一特性，如学号、姓名、专业、年龄。</li>
        <li><b>码 Key</b>：能唯一标识一个实体的属性（组），如学号；(sno, cno) 可标识一条选课记录。</li>
        <li><b>域 Domain</b>：属性的取值范围，如性别 ∈ {男, 女}，成绩 ∈ [0,100]。</li>
        <li><b>联系 Relationship</b>：实体内部或实体之间的联系。</li>
      </ul>
      <p><b>两个实体型之间的联系：</b>一对一 1:1（班级—班长）、一对多 1:n（班级—学生）、多对多 m:n（学生—课程）。</p>
      <p><b>E-R 图符号：</b>实体型用<b>矩形</b>，属性用<b>椭圆</b>，联系用<b>菱形</b>，都用无向边连接；联系也可以带属性（如“选课”联系上的成绩）。</p>
      <p><b>逻辑模型的分类：</b>层次模型（树形）、网状模型（图）、关系模型（二维表）。关系模型术语：关系（表）、元组（行/记录）、属性（列/字段）、码、域、分量（元组中的一个值）。</p>`,
      exam: "三要素填空；1:1 / 1:n / m:n 判断（父子、商店—商品、省—市）；E-R 图形符号；实体与属性的区分。"
    },
    {
      h: "1.4 数据库系统结构", en: "Database System Architecture", star: 3,
      html: `<p><b>型 Type 与值 Value：</b>型是数据结构的描述（学号、姓名、性别），值是具体实例（001、李明、男）。<b>模式 Schema</b> 只描述“型”。</p>
      <p><b>三级模式结构：</b></p>
      <ul>
        <li><b>外模式 External Schema</b>（子模式/用户模式）：数据库的局部逻辑结构，面向具体用户或应用。一个应用对应一个外模式，一个外模式可被多个应用使用；外模式保证安全性。</li>
        <li><b>模式 Schema</b>（概念模式/逻辑模式）：数据库全局的逻辑结构，即所有表的结构及表间关系。一个数据库只有一个模式。</li>
        <li><b>内模式 Internal Schema</b>（存储模式）：数据的物理存储结构，如索引组织、记录存储方式（堆存储、聚簇存储）。</li>
      </ul>
      <p><b>两级映像与数据独立性：</b></p>
      <ul>
        <li><b>外模式/模式映像</b>：模式改变时，调整映像使外模式不变 → <b>逻辑独立性</b>。</li>
        <li><b>模式/内模式映像</b>：内模式改变时，调整映像使模式不变 → <b>物理独立性</b>。</li>
      </ul>
      <p><b>数据库系统的组成：</b>硬件、操作系统、DBMS、数据库、应用程序、DBA 与用户。层次：硬件 → OS → DBMS → 应用程序/用户。</p>`,
      exam: "“描述单个用户数据视图”= 外模式；“DDL 描述数据库全局逻辑结构”= 模式；数据独立性由两级映像保证；DBMS 调用 OS。"
    }
  ],
  terms: [
    ["DB (Database)", "数据库", "长期存储、有组织、可共享的数据集合"],
    ["DBMS", "数据库管理系统", "用户与 OS 之间的数据管理软件"],
    ["DBS", "数据库系统", "DB + DBMS + 应用 + DBA + 硬件/OS"],
    ["Schema", "模式", "全局逻辑结构，只有一个"],
    ["External Schema", "外模式", "局部逻辑结构，面向用户，保证安全"],
    ["Internal Schema", "内模式", "物理存储结构"],
    ["Logical Independence", "逻辑独立性", "模式变，外模式/应用不变"],
    ["Physical Independence", "物理独立性", "内模式变，模式/应用不变"],
    ["Entity / Attribute", "实体 / 属性", "E-R 图矩形 / 椭圆"],
    ["Relationship", "联系", "E-R 图菱形，1:1、1:n、m:n"]
  ],
  pitfalls: [
    "数据库“冗余度低”不是“无冗余”；数据库系统仍可能保留必要冗余。",
    "数据独立性是<b>两级映像</b>保证的，不是三级模式本身。",
    "模式只有一个；外模式和内模式可以有多个。",
    "DBMS 不能直接控制硬件，它调用操作系统申请资源。",
    "E-R 图中实体之间不能直接相连，必须通过菱形联系；实体不能连到别的实体的属性。"
  ]
},
{
  id: "ch2", n: "02", title: "关系数据库", en: "Relational Database", star: 3,
  intro: "关系模型的形式化定义、三类完整性，以及关系代数。关系代数是 SQL 的理论基础，也是“不局限于第三章”后可能出的大题。",
  sections: [
    {
      h: "2.1 关系模型的基本概念", en: "Basic Concepts", star: 3,
      html: `<ul>
        <li><b>域 Domain</b>：一组具有相同数据类型的值的集合，如 {男, 女}。</li>
        <li><b>笛卡尔积 Cartesian Product</b>：D1×D2×…×Dn，每个元素是一个 n 元组；基数 = 各域基数之积。</li>
        <li><b>关系 Relation</b>：笛卡尔积的一个子集，对应一张二维表。</li>
        <li><b>元组 Tuple</b>：表中的一行；<b>属性 Attribute</b>：表中的一列；<b>分量 Component</b>：元组中的一个属性值。</li>
        <li><b>候选码 Candidate Key</b>：能唯一标识一个元组、且不含多余属性的属性组。</li>
        <li><b>主码 Primary Key</b>：从候选码中选出的一个；<b>主属性 Prime Attribute</b>：包含在任一候选码中的属性；其余为<b>非主属性</b>。</li>
        <li><b>全码 All-key</b>：关系的所有属性组成候选码。</li>
        <li><b>外码 Foreign Key</b>：本关系的属性（组），不是本关系的码，但却是另一个关系的主码。</li>
        <li><b>关系模式</b>：R(U, D, DOM, F)，通常简记为 R(U)，U 为属性集。</li>
      </ul>`,
      exam: "候选码 vs 主码（候选码可有多个，主码只有一个）；主属性/非主属性；外码的定义；“关系模式是型，关系是值”。"
    },
    {
      h: "2.2 关系的性质", en: "Properties of Relations", star: 2,
      html: `<ul>
        <li>每一列的分量来自同一个域，即列是同质的。</li>
        <li>不同的列可以来自同一个域，但列名必须不同。</li>
        <li>列的次序可以任意交换；行的次序也可以任意交换。</li>
        <li>任意两个元组不能完全相同（不允许重复行）。</li>
        <li>分量必须取原子值，即每个分量不可再分（这是 1NF 的要求）。</li>
      </ul>`,
      exam: "“关系可以有两个完全相同的元组”是错的；分量原子性是 1NF 的核心。"
    },
    {
      h: "2.3 关系的三类完整性", en: "Relational Integrity", star: 3,
      html: `<ul>
        <li><b>实体完整性 Entity Integrity</b>：主码的值不能为空（NULL），且必须唯一。例：Student 表的 Sno 非空。</li>
        <li><b>参照完整性 Referential Integrity</b>：外码的值要么为空，要么等于被参照关系中某个元组的主码值。例：SC.Sno 必须存在于 Student 中。</li>
        <li><b>用户定义完整性 User-defined Integrity</b>：针对具体应用语义的约束，如年龄 0–150、成绩 0–100、性别只能取“男/女”。</li>
      </ul>
      <p>关系模型必须满足实体完整性和参照完整性，这两类由 DBMS 自动支持；用户定义完整性由具体应用决定。</p>`,
      exam: "外码是否可以为空（可以，除非另有 NOT NULL）；参照完整性违约的处理；三类完整性分别对应什么约束。"
    },
    {
      h: "2.4 关系代数", en: "Relational Algebra", star: 3,
      html: `<p><b>五个基本运算：</b>并 ∪、差 −、笛卡尔积 ×、选择 σ、投影 π。其余运算可由它们导出。</p>
      <table class="terms-table">
        <thead><tr><th>运算</th><th>符号</th><th>含义</th></tr></thead>
        <tbody>
          <tr><td>选择 Selection</td><td>σ<sub>条件</sub>(R)</td><td>选取满足条件的<b>行</b></td></tr>
          <tr><td>投影 Projection</td><td>π<sub>属性</sub>(R)</td><td>选取指定<b>列</b>，自动去重</td></tr>
          <tr><td>连接 Join</td><td>R ⋈ S</td><td>自然连接：按同名属性等值连接并去掉重复列</td></tr>
          <tr><td>等值连接</td><td>R ⋈<sub>R.A=S.B</sub> S</td><td>保留重复列</td></tr>
          <tr><td>除 Division</td><td>R ÷ S</td><td>“对所有/全部”类查询</td></tr>
        </tbody>
      </table>
      <p><b>除运算的直观含义：</b>R(X, Y) ÷ S(Y) 得到 X 中那些“象集包含 S 在 Y 上全部投影”的 x 值。典型题：查询选修了<b>全部</b>课程的学生。</p>
      <p><b>典型写法：</b></p>
      <ul>
        <li>查询计算机系年龄小于 20 的学生：σ<sub>Sdept='CS' ∧ Sage&lt;20</sub>(Student)。</li>
        <li>查询学生的姓名和年龄：π<sub>Sname,Sage</sub>(Student)。</li>
        <li>查询选修了 1 号课程的学生的姓名：π<sub>Sname</sub>(σ<sub>Cno='1'</sub>(Student ⋈ SC))。</li>
        <li>查询至少选修 1 号课程和 2 号课程的学生：π<sub>Sno,Cno</sub>(SC) ÷ π<sub>Cno</sub>(σ<sub>Cno IN ('1','2')</sub>(Course)) 的思路。</li>
      </ul>
      <p><b>关系演算</b>（了解）：元组关系演算、域关系演算，与关系代数等价。</p>`,
      exam: "给出关系代数表达式写含义，或根据查询写表达式；自然连接的列数；除运算对应“全部”。"
    }
  ],
  terms: [
    ["Relation", "关系", "二维表"],
    ["Tuple / Attribute", "元组 / 属性", "行 / 列"],
    ["Domain", "域", "属性的取值范围"],
    ["Candidate Key", "候选码", "能唯一标识元组的最小属性组"],
    ["Primary Key", "主码", "选定的一个候选码"],
    ["Foreign Key", "外码", "引用另一关系主码的属性"],
    ["Entity Integrity", "实体完整性", "主码非空且唯一"],
    ["Referential Integrity", "参照完整性", "外码为空或引用存在的主码"],
    ["Selection σ", "选择", "选行"],
    ["Projection π", "投影", "选列并去重"],
    ["Division ÷", "除", "“全部”语义"]
  ],
  pitfalls: [
    "投影 π 会自动去掉重复元组，这是常考点。",
    "自然连接按<b>同名属性</b>做等值连接，并去掉重复列；等值连接保留重复列。",
    "候选码可以有多个，主码只有一个；主属性是“任一候选码中的属性”。",
    "外码可以为空（参照完整性允许），但主码不能为空。",
    "笛卡尔积的基数是各关系元组数的乘积，不是相加。"
  ]
},
{
  id: "ch3", n: "03", title: "关系数据库标准语言 SQL", en: "SQL", star: 3,
  intro: "分值最高的一章。期中 17 题全是 SQL 查询，期末大题仍以 SQL 为主。把 SELECT 的各种写法和数据更新练到不用想。",
  sections: [
    {
      h: "3.1 SQL 概述与特点", en: "Overview", star: 2,
      html: `<ul>
        <li><b>综合统一</b>：集 DDL、DML、DCL 于一体。</li>
        <li><b>高度非过程化</b>：只说明“做什么”，不用说明“怎么做”。</li>
        <li><b>面向集合</b>：操作对象和结果都是元组的集合。</li>
        <li><b>两种使用方式</b>：交互式 SQL 与嵌入式 SQL，语法结构相同。</li>
        <li><b>语言简洁</b>：核心动词只有 CREATE、DROP、ALTER、SELECT、INSERT、UPDATE、DELETE、GRANT、REVOKE。</li>
      </ul>
      <p><b>SQL 支持三级模式：</b>外模式对应视图和部分基本表，模式对应基本表，内模式对应存储文件和索引。</p>`,
      exam: "SQL 是否过程化（非过程化）；DDL/DML/DCL 各包含哪些动词。"
    },
    {
      h: "3.2 数据定义 DDL：表、数据类型、索引", en: "Data Definition", star: 3,
      html: `<p><b>建表语法：</b></p>
      <pre><code>CREATE TABLE &lt;表名&gt; (
  &lt;列名&gt; &lt;数据类型&gt; [列级约束],
  ...
  [表级约束]
);</code></pre>
      <p><b>常用数据类型：</b>CHAR(n) 定长字符串；VARCHAR(n) 变长字符串；INT / SMALLINT 整数；NUMERIC(p,d) 定点数（共 p 位，小数点后 d 位）；REAL / FLOAT 浮点；DATE（YYYY-MM-DD）；TIME（HH:MM:SS）。</p>
      <p><b>列级约束：</b>PRIMARY KEY、UNIQUE、NOT NULL、CHECK、DEFAULT。<b>表级约束：</b>PRIMARY KEY(列)、FOREIGN KEY(列) REFERENCES 表(列)、CHECK(条件)。</p>
      <pre><code>CREATE TABLE Student (
  Sno   CHAR(9) PRIMARY KEY,
  Sname CHAR(20) UNIQUE,
  Ssex  CHAR(2) CHECK (Ssex IN ('男','女')),
  Sage  SMALLINT,
  Sdept CHAR(20)
);
CREATE TABLE SC (
  Sno CHAR(9), Cno CHAR(4), Grade SMALLINT,
  PRIMARY KEY (Sno, Cno),
  FOREIGN KEY (Sno) REFERENCES Student(Sno),
  FOREIGN KEY (Cno) REFERENCES Course(Cno)
);</code></pre>
      <p><b>修改表：</b>ALTER TABLE 表 ADD 列 类型 / ALTER COLUMN 列 新类型 / DROP COLUMN 列 / DROP CONSTRAINT 约束名。新加的列默认取 NULL。</p>
      <p><b>删除表：</b>DROP TABLE 表 [RESTRICT | CASCADE]。RESTRICT：有依赖对象时拒绝删除；CASCADE：连同依赖对象一起删除。</p>
      <p><b>索引 Index：</b>作用是加快查询，代价是占空间、降低更新速度。</p>
      <ul>
        <li>按结构：B+ 树索引（MySQL InnoDB 默认）、哈希索引（等值查找快，可能有冲突）、R 树索引（空间数据）、全文索引（倒排，长文本关键词）。</li>
        <li>按存储：<b>聚簇索引 Clustered</b>——索引与数据存在一起，叶子节点存整行，表数据按索引键物理排序，<b>每表最多一个</b>；<b>非聚簇索引 Nonclustered</b>——索引与数据分离，叶子存主键/行指针，可建多个，可能“回表”。</li>
        <li>按功能：主键索引（唯一且非空，通常自动创建）、唯一索引（唯一，MySQL 允许多个 NULL）、普通索引（允许重复）。</li>
      </ul>
      <pre><code>CREATE [UNIQUE] [CLUSTERED] INDEX idx_name
ON Student(Sdept ASC);
DROP INDEX idx_name;  -- SQL Server 写作 DROP INDEX table.index</code></pre>`,
      exam: "聚簇索引最多一个、叶子存整行；主键/唯一索引的区别；CHAR vs VARCHAR；ALTER TABLE 加列默认 NULL；DROP TABLE 的 RESTRICT/CASCADE。"
    },
    {
      h: "3.3 数据查询：SELECT 全解", en: "Data Query", star: 3,
      html: `<p><b>基本结构（书写顺序）：</b></p>
      <pre><code>SELECT [DISTINCT] 列 / 聚合
FROM 表
[WHERE 行条件]
[GROUP BY 分组列]
[HAVING 组条件]
[ORDER BY 排序列 [ASC|DESC]];</code></pre>
      <p><b>执行顺序：</b>FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY。这解释了为什么 WHERE 不能用聚合函数、为什么 ORDER BY 可以用 SELECT 中的别名。</p>
      <p><b>单表查询常用谓词：</b>BETWEEN … AND …；IN (…)；LIKE（% 任意多个字符，_ 单个字符，ESCAPE 转义）；IS NULL / IS NOT NULL；AND / OR / NOT。</p>
      <p><b>聚合函数：</b>COUNT、SUM、AVG、MAX、MIN。<b>COUNT(*) 统计行数；COUNT(列) 忽略 NULL；AVG/SUM 也忽略 NULL。</b></p>
      <p><b>分组：</b>GROUP BY 后，SELECT 列表只能出现分组列和聚合函数；HAVING 在分组<b>之后</b>筛选，可以用聚合函数；WHERE 在分组<b>之前</b>，不能用聚合函数。</p>
      <pre><code>-- 每个系的平均年龄，且平均年龄小于 20
SELECT Sdept, AVG(Sage) AS avg_age
FROM Student
GROUP BY Sdept
HAVING AVG(Sage) &lt; 20;</code></pre>
      <p><b>连接查询：</b></p>
      <ul>
        <li>WHERE 风格：SELECT … FROM student, sc WHERE student.sno = sc.sno。</li>
        <li>JOIN 风格：FROM student JOIN sc ON student.sno = sc.sno（INNER 可省略）。</li>
        <li>等值连接用 =；非等值连接用 &gt; &lt; &gt;= &lt;=；自然连接 NATURAL JOIN 自动按同名属性连接。</li>
        <li>自身连接：同一张表取两个别名，如课程表找间接先修课。</li>
        <li>外连接：LEFT / RIGHT / FULL OUTER JOIN，保留一侧未匹配的行，另一侧补 NULL。</li>
        <li>多表连接：n 张表至少需要 n−1 个连接条件。</li>
      </ul>
      <pre><code>-- 每个学生的学号、姓名、课程名、成绩
SELECT s.Sno, s.Sname, c.Cname, sc.Grade
FROM Student s
JOIN SC sc ON s.Sno = sc.Sno
JOIN Course c ON sc.Cno = c.Cno;</code></pre>
      <p><b>嵌套查询：</b></p>
      <ul>
        <li>IN / NOT IN：子查询返回集合。</li>
        <li>比较运算符 + ANY / ALL：如 &gt; ALL (SELECT …)。</li>
        <li>EXISTS / NOT EXISTS：相关子查询，只判断子查询是否为空。</li>
        <li>“全部”类查询用双重 NOT EXISTS（SQL 中没有全称量词）。</li>
        <li>派生表：FROM (SELECT …) AS t，把子查询当临时表。</li>
      </ul>
      <pre><code>-- 没选修 1 号课程的学生
SELECT Sname FROM Student s
WHERE NOT EXISTS (
  SELECT * FROM SC WHERE SC.Sno = s.Sno AND SC.Cno = '1'
);</code></pre>
      <p><b>集合查询：</b>UNION [ALL]（并，ALL 不去重）、INTERSECT（交）、EXCEPT（差）。</p>
      <p><b>空值陷阱：</b>NULL 参与比较结果为 UNKNOWN；用 IS NULL 判断；NOT IN 的子查询若含 NULL，结果可能为空集，改用 NOT EXISTS 更安全。</p>`,
      exam: "写查询是绝对重点：聚合 + GROUP BY + HAVING；多表连接；NOT EXISTS；外连接；LIKE；日期与字符串常量。"
    },
    {
      h: "3.4 数据更新：INSERT / UPDATE / DELETE", en: "Data Update", star: 3,
      html: `<p><b>插入：</b></p>
      <pre><code>INSERT INTO Student VALUES ('200215126','张成民','男',18,'CS');
INSERT INTO Student(Sno,Sname,Ssex,Sage,Sdept)
VALUES ('200215128','陈冬','男',18,'IS');
-- 一次插入多行
INSERT INTO SC(Sno,Cno) VALUES ('200215128','1'), ('200215128','2');
-- 插入子查询结果
INSERT INTO Dept_age(Sdept,Sage)
SELECT Sdept, AVG(Sage) FROM Student GROUP BY Sdept;</code></pre>
      <ul>
        <li>不指定列名时，必须按表定义顺序给出<b>全部</b>列值。</li>
        <li>指定列名时，未列出的列自动填 NULL（或默认值）。</li>
        <li>自增主键用 DEFAULT 或省略该列，避免冲突。</li>
      </ul>
      <p><b>修改：</b></p>
      <pre><code>UPDATE Student SET Sage = 22 WHERE Sno = '200515121';
UPDATE Student SET Sage = Sage + 1;           -- 全表加一岁
UPDATE SC SET Grade = 0
WHERE Sno IN (SELECT Sno FROM Student WHERE Sdept = 'IS');</code></pre>
      <p><b>删除：</b></p>
      <pre><code>DELETE FROM Student WHERE Sno = '200215128';
DELETE FROM SC;                                -- 删除全部行，表定义仍存在
DELETE FROM SC
WHERE Sno IN (SELECT Sno FROM Student WHERE Sdept = 'CS');</code></pre>
      <p>执行 UPDATE / DELETE 前，先用同样的 WHERE 写 SELECT 预览，避免误改误删。</p>`,
      exam: "INSERT 列序与 NULL；UPDATE 带子查询；DELETE 全部行 vs DROP TABLE；WHERE 漏写=全表操作。"
    },
    {
      h: "3.5 视图 View", en: "Views", star: 3,
      html: `<p><b>视图是虚表</b>：只存视图定义，不存实际数据；基表数据变化时，查询视图的结果随之变化。</p>
      <pre><code>CREATE VIEW IS_Student AS
SELECT Sno, Sname, Sage FROM Student WHERE Sdept = 'IS';

CREATE VIEW BT_S(Sno, Sname, Sbirth) AS
SELECT Sno, Sname, YEAR(CURRENT_DATE) - Sage FROM Student;</code></pre>
      <ul>
        <li>子查询中一般不允许 ORDER BY、DISTINCT（教材限制）。</li>
        <li>查询视图与查询基本表写法相同。</li>
        <li>更新视图最终会转换为对基表的更新（INSERT/UPDATE/DELETE）。</li>
        <li><b>不可更新</b>的常见情形：由两个以上基表导出；含聚合函数、GROUP BY；含 DISTINCT；含表达式列。</li>
        <li>DROP VIEW 视图名 [CASCADE]；ALTER VIEW 修改定义；删除基表后，由它导出的视图必须显式 DROP。</li>
      </ul>
      <p><b>视图的作用：</b>简化查询；让不同用户从不同角度看同一数据；提供逻辑独立性；限制访问、保护机密数据。</p>`,
      exam: "视图是否存储数据（否）；哪些视图不可更新；视图的安全作用；CREATE VIEW AS 后接查询。"
    }
  ],
  terms: [
    ["DDL / DML / DCL", "数据定义/操纵/控制语言", "CREATE 等 / SELECT 等 / GRANT 等"],
    ["Clustered Index", "聚簇索引", "索引与数据一起，每表最多一个"],
    ["Nonclustered Index", "非聚簇索引", "索引与数据分离，可多个"],
    ["Aggregate Function", "聚合函数", "COUNT/SUM/AVG/MAX/MIN"],
    ["GROUP BY / HAVING", "分组 / 组筛选", "HAVING 可用聚合，WHERE 不行"],
    ["Join", "连接", "等值、自然、自身、外连接"],
    ["Correlated Subquery", "相关子查询", "EXISTS 常用"],
    ["Derived Table", "派生表", "FROM 中的子查询"],
    ["View", "视图", "虚表，只存定义"],
    ["Updatable View", "可更新视图", "更新会转换到基表"]
  ],
  pitfalls: [
    "WHERE 中不能用聚合函数；聚合条件放 HAVING。",
    "SELECT 的非聚合列必须出现在 GROUP BY 中。",
    "COUNT(*) 统计所有行，COUNT(列) 忽略该列为 NULL 的行。",
    "LEFT JOIN 中，右表的过滤条件写在 ON 里才保留左表未匹配行；写在 WHERE 里会把外连接退化成内连接。",
    "字符串常量用单引号；字符串内的单引号写成两个单引号（如 'People''s Press'）。",
    "DELETE 不带 WHERE 删除所有行但保留表；DROP TABLE 连表结构一起删。",
    "视图不存储数据，查视图看到的是基表当前数据。"
  ]
},
{
  id: "ch4", n: "04", title: "数据库安全性", en: "Database Security", star: 2,
  intro: "主要出选择题：GRANT/REVOKE 的语义、角色、自主存取控制与强制存取控制的区别。",
  sections: [
    {
      h: "4.1 数据库安全性概述", en: "Overview", star: 2,
      html: `<p><b>安全性</b>：保护数据库，防止非法用户恶意破坏或非法存取造成数据泄露、更改或破坏。</p>
      <p><b>与完整性的区别：</b>完整性防止合法用户<b>无意</b>造成的错误数据（正确性、有效性、相容性）；安全性防止<b>非法用户或恶意</b>访问。</p>
      <p>不安全因素：非授权用户对数据库的恶意存取和破坏、数据库中重要数据被泄露、安全环境的脆弱性。</p>`,
      exam: "安全性与完整性的区别；安全性控制措施有哪些（存取控制、视图、审计、加密）。"
    },
    {
      h: "4.2 自主存取控制 DAC：GRANT / REVOKE", en: "Discretionary Access Control", star: 3,
      html: `<p><b>自主存取控制</b>：用户对不同数据库对象有不同的存取权限，且可以将权限转授给其他用户，灵活性高。</p>
      <pre><code>GRANT SELECT, UPDATE(Sage) ON Student TO U1
[WITH GRANT OPTION];

REVOKE SELECT ON Student FROM U1 [CASCADE];</code></pre>
      <ul>
        <li>常用权限：SELECT、INSERT、UPDATE(列)、DELETE、ALL PRIVILEGES；对象：表、视图、列。</li>
        <li><b>WITH GRANT OPTION</b>：获权用户可以把该权限再授予别人。</li>
        <li><b>REVOKE … CASCADE</b>：级联收回，把该用户转授出去的权限一并收回。</li>
        <li><b>角色 Role</b>：权限的集合。CREATE ROLE R1；GRANT SELECT ON Student TO R1；GRANT R1 TO U1。适合批量授权。</li>
      </ul>`,
      exam: "WITH GRANT OPTION 的含义；CASCADE 收回；角色是权限集合而不是用户；GRANT/REVOKE 属于 DCL。"
    },
    {
      h: "4.3 强制存取控制 MAC", en: "Mandatory Access Control", star: 2,
      html: `<p>主体（用户/进程）与客体（文件、表、记录）都被分配安全级别（密级/许可证级别）。</p>
      <ul>
        <li><b>读规则：</b>仅当主体的许可证级别 <b>≥</b> 客体的密级时，主体才能读该客体（向下读）。</li>
        <li><b>写规则：</b>仅当主体的许可证级别 <b>=</b> 客体的密级时，主体才能写该客体。</li>
      </ul>
      <p>MAC 比 DAC 更严格，可防止通过合法渠道泄露信息；通常与 DAC 结合使用，先 DAC 检查再 MAC 检查。</p>`,
      exam: "MAC 的读写规则（读 ≥、写 =）；MAC 与 DAC 哪个更严格；主体/客体的概念。"
    },
    {
      h: "4.4 视图、审计与加密", en: "Views, Audit, Encryption", star: 2,
      html: `<ul>
        <li><b>视图机制</b>：只为用户定义其能看的行列，隐藏其余数据，实现数据安全。</li>
        <li><b>审计 Audit</b>：把用户对数据库的所有操作记录到审计日志，事后分析追查；审计日志本身需要保护。</li>
        <li><b>数据加密</b>：存储加密、传输加密；即使数据被窃取也难以解读。</li>
      </ul>`,
      exam: "审计的作用是事后追查而不是事前阻止；视图是安全机制也是简化查询机制。"
    }
  ],
  terms: [
    ["DAC", "自主存取控制", "GRANT/REVOKE，可转授"],
    ["MAC", "强制存取控制", "按密级，读≥写="],
    ["GRANT", "授权", "把权限授予用户/角色"],
    ["REVOKE", "收回权限", "CASCADE 级联收回"],
    ["Role", "角色", "权限的集合"],
    ["Audit", "审计", "记录操作，事后追查"],
    ["Privilege", "权限", "SELECT/INSERT/UPDATE/DELETE 等"]
  ],
  pitfalls: [
    "GRANT/REVOKE 是 DCL，不是 DDL。",
    "角色是权限集合，可以授予用户，但角色本身不是用户。",
    "MAC 的写规则是“等于”，不是“大于等于”。",
    "视图既能简化查询，也能限制访问，但视图本身不等于加密。"
  ]
},
{
  id: "ch5", n: "05", title: "数据库完整性", en: "Database Integrity", star: 2,
  intro: "实体完整性、参照完整性、用户定义完整性的定义与违约处理；触发器语法。选择题常考 CASCADE / RESTRICT / SET NULL 的区别。",
  sections: [
    {
      h: "5.1 实体完整性与参照完整性", en: "Entity & Referential Integrity", star: 3,
      html: `<p><b>实体完整性：</b>主码非空且唯一。DBMS 在插入和更新时自动检查。</p>
      <pre><code>CREATE TABLE Student (
  Sno CHAR(9) PRIMARY KEY,
  ...
);</code></pre>
      <p><b>参照完整性：</b>外码的值要么为 NULL，要么等于被参照关系中某个元组的主码值。</p>
      <pre><code>CREATE TABLE SC (
  Sno CHAR(9),
  Cno CHAR(4),
  Grade SMALLINT,
  PRIMARY KEY (Sno, Cno),
  FOREIGN KEY (Sno) REFERENCES Student(Sno),
  FOREIGN KEY (Cno) REFERENCES Course(Cno)
);</code></pre>
      <p><b>参照完整性的违约处理：</b></p>
      <ul>
        <li><b>NO ACTION / RESTRICT</b>：拒绝执行（默认），避免破坏一致性。</li>
        <li><b>CASCADE</b>：级联，被参照表删除/更新时，参照表中相关行一起删除/更新。</li>
        <li><b>SET NULL</b>：把参照表中相关外码置为 NULL（外码列必须允许空）。</li>
      </ul>`,
      exam: "外码能否为空；CASCADE 与 RESTRICT 的区别；删除被参照元组时各违约处理的行为。"
    },
    {
      h: "5.2 用户定义完整性", en: "User-defined Integrity", star: 2,
      html: `<p>针对具体应用的数据约束：</p>
      <ul>
        <li>NOT NULL：非空。</li>
        <li>UNIQUE：取值唯一（MySQL 允许多个 NULL）。</li>
        <li>CHECK(条件)：满足布尔表达式，如 CHECK (Ssex IN ('男','女'))、CHECK (Grade BETWEEN 0 AND 100)。</li>
        <li>DEFAULT：默认值。</li>
      </ul>
      <p>列级约束写在列定义后；表级约束写在所有列定义之后，可涉及多列，如 CHECK (Sage &gt;= 0 AND Sage &lt;= 150)。</p>`,
      exam: "CHECK 的作用；列级与表级约束的写法；UNIQUE 与 PRIMARY KEY 的区别（唯一性 vs 唯一且非空）。"
    },
    {
      h: "5.3 完整性约束命名与断言", en: "Named Constraints & Assertions", star: 1,
      html: `<pre><code>CONSTRAINT C1 CHECK (Sage &lt; 30)
CONSTRAINT PK_Sno PRIMARY KEY (Sno)
CONSTRAINT FK_Sno FOREIGN KEY (Sno) REFERENCES Student(Sno)</code></pre>
      <p>命名后可以用 ALTER TABLE … DROP CONSTRAINT 约束名 删除。</p>
      <p><b>断言 Assertion</b>：涉及多个表或聚合的复杂约束，如“每个系的学生人数不超过 100”。语法：CREATE ASSERTION 名称 CHECK (条件)。断言开销较大，实际使用较少（了解）。</p>`,
      exam: "约束命名的用途；断言与 CHECK 的区别（断言可跨表、可含聚合）。"
    },
    {
      h: "5.4 触发器 Trigger", en: "Triggers", star: 2,
      html: `<p>触发器是定义在表上的特殊存储过程，当发生 INSERT / UPDATE / DELETE 时自动执行，用于实现复杂完整性、审计、自动维护派生数据。</p>
      <pre><code>CREATE TRIGGER trg_name
BEFORE | AFTER INSERT | UPDATE | DELETE
ON 表名
[REFERENCING NEW AS newrow OLD AS oldrow]
FOR EACH ROW
WHEN (条件)
BEGIN
  ...;
END;</code></pre>
      <ul>
        <li>BEFORE / AFTER：在触发事件之前/之后执行。</li>
        <li>行级触发器 FOR EACH ROW：每影响一行执行一次；语句级触发器执行一次。</li>
        <li>NEW / OLD：引用插入/更新后的新值、更新/删除前的旧值。</li>
      </ul>`,
      exam: "触发器由什么事件触发；BEFORE/AFTER、行级/语句级；触发器与存储过程的区别（自动 vs 显式调用）。"
    }
  ],
  terms: [
    ["Entity Integrity", "实体完整性", "主码非空唯一"],
    ["Referential Integrity", "参照完整性", "外码为空或引用存在"],
    ["CASCADE", "级联", "相关行一起删/改"],
    ["RESTRICT / NO ACTION", "拒绝", "有依赖时拒绝操作"],
    ["SET NULL", "置空", "外码置 NULL"],
    ["CHECK", "检查约束", "满足布尔条件"],
    ["Assertion", "断言", "跨表/聚合约束"],
    ["Trigger", "触发器", "事件驱动自动执行"],
    ["BEFORE / AFTER", "前/后触发", "触发时机"]
  ],
  pitfalls: [
    "参照完整性允许外码为 NULL，实体完整性不允许主码为 NULL。",
    "CASCADE 是“连带处理”，RESTRICT 是“拒绝”，两者方向相反。",
    "CHECK 约束在标准 SQL 中不能包含子查询；跨表约束要用断言或触发器。",
    "触发器是自动执行的，不需要用户显式 CALL。"
  ]
}
);
