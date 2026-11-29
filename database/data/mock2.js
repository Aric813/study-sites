/* 模拟卷 2 — Student / Course database */
window.MOCKS = window.MOCKS || [];
window.MOCKS.push({
  id: "mock2",
  title: "模拟卷 2 · Student & Course",
  en: "Mock Final Exam 2",
  minutes: 90,
  total: 100,
  desc: "以经典的 student–course–sc 数据库为背景，侧重关系代数、嵌套查询、E-R 转换与范式分解。",
  schema:
`Student(Sno, Sname, Ssex, Sage, Sdept)
Course(Cno, Cname, Cpno, Ccredit)
SC(Sno, Cno, Grade)          -- primary key (Sno, Cno)
Teacher(Tno, Tname, Dept)`,
  sections: [
    {
      kind: "mcq",
      title: "Part I  Multiple Choice",
      cn: "单项选择题",
      score: "12 × 2 = 24",
      questions: [
        {
          q: "Which relational algebra operation selects rows that satisfy a condition?",
          cn: "关系代数中，选出满足条件的“行”的运算是？",
          opts: ["Projection（投影）", "Selection（选择）", "Join（连接）", "Division（除）"],
          ans: 1,
          why: "选择 σ 选行，投影 π 选列。连接是组合两张表，除用于“全部”语义。"
        },
        {
          q: "What does π_Sname(Student) return?",
          cn: "π_Sname(Student) 返回什么？",
          opts: [
            "All student rows",
            "All distinct student names (duplicates removed)",
            "The number of students",
            "Student names sorted alphabetically"
          ],
          ans: 1,
          why: "投影只保留指定列，并自动去掉重复元组；不负责排序，也不计数。"
        },
        {
          q: "A natural join matches tuples based on:",
          cn: "自然连接依据什么匹配元组？",
          opts: [
            "All attributes",
            "Attributes with the same name",
            "Primary keys only",
            "Foreign keys only"
          ],
          ans: 1,
          why: "自然连接在所有同名属性上做等值比较，并在结果中去掉重复的同名列。"
        },
        {
          q: "The division operation is typically used for queries containing:",
          cn: "除运算通常用于包含哪个词的查询？",
          opts: ["all / every（全部）", "some（某些）", "maximum（最大）", "NULL"],
          ans: 0,
          why: "R ÷ S 表示“对 S 中的每一个值都满足”，对应“选修了全部课程”这类全称量词查询。"
        },
        {
          q: "Which is NOT one of the five basic relational algebra operations?",
          cn: "以下哪个不属于关系代数的五个基本运算？",
          opts: ["Union（并）", "Difference（差）", "Division（除）", "Projection（投影）"],
          ans: 2,
          why: "五个基本运算是并 ∪、差 −、笛卡尔积 ×、选择 σ、投影 π；交、连接、除都可由它们导出。"
        },
        {
          q: "The HAVING clause is used to:",
          cn: "HAVING 子句的作用是：",
          opts: [
            "filter rows before grouping",
            "filter groups after grouping",
            "sort the result",
            "join two tables"
          ],
          ans: 1,
          why: "WHERE 在分组前过滤行；HAVING 在 GROUP BY 之后过滤组，可以使用聚合函数。"
        },
        {
          q: "Which SQL technique is used to find students who have taken ALL courses?",
          cn: "找出“选修了全部课程”的学生，SQL 常用哪种写法？",
          opts: ["A single NOT IN", "Double NOT EXISTS", "UNION", "ORDER BY"],
          ans: 1,
          why: "SQL 没有全称量词，用“不存在一门课程该学生没选”表达：NOT EXISTS (course) NOT EXISTS (SC)。"
        },
        {
          q: "A foreign key value must be:",
          cn: "外码的取值必须满足：",
          opts: [
            "unique",
            "non-null",
            "NULL or a value that exists in the referenced primary key",
            "always NULL"
          ],
          ans: 2,
          why: "参照完整性：外码要么为空，要么等于被参照关系中某个元组的主码值。"
        },
        {
          q: "Which normal form eliminates partial dependency of non-prime attributes on a candidate key?",
          cn: "哪个范式消除了非主属性对候选码的部分依赖？",
          opts: ["1NF", "2NF", "3NF", "BCNF"],
          ans: 1,
          why: "2NF 消除部分依赖；3NF 消除传递依赖；BCNF 要求每个决定因素都包含候选码。"
        },
        {
          q: "An m:n relationship in an E-R diagram is converted into:",
          cn: "E-R 图中的 m:n 联系转换为：",
          opts: [
            "a merged entity",
            "a separate relation whose key is the combination of both entity keys",
            "a foreign key in either entity",
            "nothing"
          ],
          ans: 1,
          why: "m:n 联系必须单独建表，主码是双方实体码的组合，联系属性一并放入。"
        },
        {
          q: "Which of the following is NOT a database design phase?",
          cn: "以下哪项不是数据库设计阶段？",
          opts: ["Requirement analysis（需求分析）", "Conceptual design（概念设计）", "Program compilation（程序编译）", "Physical design（物理设计）"],
          ans: 2,
          why: "数据库设计六阶段：需求分析、概念结构设计、逻辑结构设计、物理结构设计、数据库实施、运行维护。程序编译不在其中。"
        },
        {
          q: "A major advantage of views is:",
          cn: "视图的主要优点是：",
          opts: [
            "they store data faster",
            "logical independence and access control",
            "they eliminate all redundancy",
            "automatic backup"
          ],
          ans: 1,
          why: "视图提供逻辑独立性、简化查询、限制访问保护机密数据；它不存储数据，也不自动备份。"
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
          q: "Projection removes duplicate tuples from the result.",
          cn: "投影会去掉结果中的重复元组。",
          ans: true,
          why: "投影的结果是属性子集上的集合，重复元组会被合并。"
        },
        {
          q: "In SQL, NULL = NULL evaluates to TRUE.",
          cn: "SQL 中 NULL = NULL 的结果是 TRUE。",
          ans: false,
          why: "NULL 表示未知，NULL = NULL 结果是 UNKNOWN，必须用 IS NULL 判断。"
        },
        {
          q: "A relation can have multiple candidate keys but only one primary key.",
          cn: "一个关系可以有多个候选码，但只能有一个主码。",
          ans: true,
          why: "候选码是能唯一标识元组的最小属性组，可以有多个；主码是从中选定的一个。"
        },
        {
          q: "BCNF implies 3NF.",
          cn: "BCNF 一定是 3NF。",
          ans: true,
          why: "BCNF 比 3NF 更严格，满足 BCNF 的关系必然满足 3NF；反之不成立。"
        },
        {
          q: "Every view is updatable.",
          cn: "所有视图都可以更新。",
          ans: false,
          why: "含聚合、GROUP BY、DISTINCT 或由多表导出的视图通常不可更新。"
        },
        {
          q: "A 1:n relationship must be converted into a separate relation.",
          cn: "1:n 联系必须转换为一个独立的关系模式。",
          ans: false,
          why: "1:n 联系通常把 1 端的主码作为外码放到 n 端，不必单独建表；m:n 才必须单独建表。"
        },
        {
          q: "A foreign key can reference the primary key of the same table.",
          cn: "外码可以引用同一张表的主码。",
          ans: true,
          why: "这是自参照外码，如 Employee 表的 manager_id 引用 Employee.emp_id。"
        },
        {
          q: "COUNT(*) ignores NULL values.",
          cn: "COUNT(*) 会忽略 NULL 值。",
          ans: false,
          why: "COUNT(*) 统计行数，不管列是否为空；COUNT(列) 才忽略该列的 NULL。"
        }
      ]
    },
    {
      kind: "sql",
      title: "Part III  SQL Queries",
      cn: "SQL 查询与视图（基于上方 student 数据库）",
      score: "6 × 6 = 36",
      questions: [
        {
          q: "List Sno and Sname of students in department 'CS' whose age is below 20.",
          cn: "查询计算机系（CS）年龄小于 20 的学生的学号和姓名。",
          sql: `SELECT Sno, Sname
FROM Student
WHERE Sdept = 'CS' AND Sage < 20;`,
          why: "两个条件用 AND；字符串常量用单引号。"
        },
        {
          q: "For each course, show Cname and the average grade, but only for courses whose average grade is above 80.",
          cn: "查询每门课程的课程名和平均成绩，只显示平均成绩高于 80 的课程。",
          sql: `SELECT c.Cname, AVG(sc.Grade) AS avg_grade
FROM Course c
JOIN SC sc ON c.Cno = sc.Cno
GROUP BY c.Cno, c.Cname
HAVING AVG(sc.Grade) > 80;`,
          why: "按课程分组；GROUP BY 中带上 c.Cno 更规范（Cname 由 Cno 决定）。聚合条件放 HAVING。"
        },
        {
          q: "Find Sname of students who have taken the course named 'Database' with a grade of at least 90.",
          cn: "查询选修了“Database”课程且成绩不低于 90 的学生姓名。",
          sql: `SELECT s.Sname
FROM Student s
JOIN SC sc     ON s.Sno = sc.Sno
JOIN Course c  ON sc.Cno = c.Cno
WHERE c.Cname = 'Database' AND sc.Grade >= 90;`,
          why: "三表连接；成绩条件与课程名条件都放 WHERE。若同一学生重修多次，可加 DISTINCT。"
        },
        {
          q: "Find Sname of students who have taken EVERY course in the Course table.",
          cn: "查询选修了 Course 表中全部课程的学生姓名。",
          sql: `SELECT s.Sname
FROM Student s
WHERE NOT EXISTS (
    SELECT *
    FROM Course c
    WHERE NOT EXISTS (
        SELECT *
        FROM SC sc
        WHERE sc.Sno = s.Sno AND sc.Cno = c.Cno
    )
);`,
          why: "双重 NOT EXISTS：不存在一门课程，使得该学生没有选它。这是 SQL 表达全称量词的标准写法。"
        },
        {
          q: "For every student, show Sno, Sname and the number of courses taken, including students who have taken none (show 0).",
          cn: "显示每个学生的学号、姓名和选课门数，包括没选课的学生（显示 0）。",
          sql: `SELECT s.Sno, s.Sname, COUNT(sc.Cno) AS course_count
FROM Student s
LEFT JOIN SC sc ON s.Sno = sc.Sno
GROUP BY s.Sno, s.Sname;`,
          why: "LEFT JOIN 保留没选课的学生；COUNT(sc.Cno) 对补 NULL 的行计 0，COUNT(*) 会误计为 1。"
        },
        {
          q: "Create a view CS_Student containing Sno, Sname, Sage of CS students, then query the view for students older than 20.",
          cn: "创建视图 CS_Student，包含计算机系学生的学号、姓名、年龄；然后查询该视图中年龄大于 20 的学生。",
          sql: `CREATE VIEW CS_Student AS
SELECT Sno, Sname, Sage
FROM Student
WHERE Sdept = 'CS';

SELECT *
FROM CS_Student
WHERE Sage > 20;`,
          why: "视图定义就是一个查询；查询视图和查询表写法相同。视图不存数据，基表变则结果变。"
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
          q: "Using Student(Sno, Sname, Sdept), Course(Cno, Cname), SC(Sno, Cno, Grade), write relational algebra expressions for: (a) names of students who took course C01; (b) names of students who took both C01 and C02; (c) names of students who took all courses.",
          cn: "基于 Student(Sno, Sname, Sdept)、Course(Cno, Cname)、SC(Sno, Cno, Grade)，写出关系代数表达式：(a) 选修了 C01 的学生姓名；(b) 同时选修 C01 和 C02 的学生姓名；(c) 选修了全部课程的学生姓名。",
          answer: `<p><b>(a)</b> 选修 C01 的学生姓名：</p>
          <pre><code>π_Sname( σ_Cno='C01'(Student ⋈ SC) )</code></pre>
          <p><b>(b)</b> 同时选修 C01 和 C02：先分别投影出学号集合，再求交，最后连接 Student 取姓名。</p>
          <pre><code>π_Sname( Student ⋈ ( π_Sno(σ_Cno='C01'(SC)) ∩ π_Sno(σ_Cno='C02'(SC)) ) )</code></pre>
          <p><b>(c)</b> 选修全部课程：用除运算。</p>
          <pre><code>π_Sname( Student ⋈ ( π_Sno,Cno(SC) ÷ π_Cno(Course) ) )</code></pre>
          <p>除运算的含义：找出这样的 Sno，其象集包含 Course 中所有 Cno。</p>`,
          why: "选择 σ 选行、投影 π 选列并去重、自然连接按同名属性=Sno/Cno 连接；“同时”用 ∩，“全部”用 ÷。"
        },
        {
          q: "Consider R(Sno, Sname, Sdept, Dname) with F = {Sno → Sname, Sno → Sdept, Sdept → Dname}. (1) Find the candidate key. (2) What is the highest normal form? Explain. (3) Decompose R into 3NF/BCNF and verify losslessness.",
          cn: "关系 R(Sno,Sname,Sdept,Dname)，F = {Sno→Sname, Sno→Sdept, Sdept→Dname}。(1) 求候选码；(2) 最高属于第几范式？说明理由；(3) 分解到 3NF/BCNF，并验证无损。",
          answer: `<p><b>(1) Candidate key：</b>Sno。因为 Sno⁺ = {Sno,Sname,Sdept,Dname} = U，且 Sno 的任一真子集（空集）不能决定全部属性。</p>
          <p><b>(2) Highest normal form：2NF。</b></p>
          <ul>
            <li>所有属性原子 → 1NF。</li>
            <li>非主属性 Sname、Sdept、Dname 都完全依赖于 Sno（码只有一个属性，不存在部分依赖）→ 2NF。</li>
            <li>但 Sno → Sdept → Dname 构成传递依赖，Dname 传递依赖于码 → 不是 3NF。</li>
          </ul>
          <p><b>(3) 分解：</b></p>
          <pre><code>R1(Sno, Sname, Sdept)   -- key Sno
R2(Sdept, Dname)        -- key Sdept</code></pre>
          <p>R1 中唯一决定因素是 Sno（码），R2 中决定因素是 Sdept（码），两个模式都满足 BCNF。</p>
          <p><b>无损连接：</b>R1 ∩ R2 = {Sdept}，且 Sdept → Dname = R2 − R1，满足无损连接判定。</p>
          <p><b>保持函数依赖：</b>Sno→Sname、Sno→Sdept 在 R1，Sdept→Dname 在 R2，全部保持。</p>`,
          why: "传递依赖是 3NF 的分界；分解时把“决定因素 → 被决定属性”各自成表，交集能决定差集即无损。"
        }
      ]
    }
  ]
});
