/* 期中 17 题标准答案（DB “library”） */
window.MIDTERM = {
  schema:
`books(
  book_ID     char(13),   -- primary key
  book_name   char(30),
  author      char(20),
  publisher   char(16),
  price       Numeric(7,2),
  publish_date Date
);
readers(
  reader_ID   char(7),    -- primary key
  reader_name char(8),
  gender      char(2),
  birthdate   Date,
  dept        char(10)
);
borrowing(
  borrow_id   char(7),    -- borrower (reader) ID
  book_ID     char(13),   -- foreign key -> books
  borrow_date Date
);`,
  note: "注：borrowing.borrow_id 存的是借书人的 reader_ID（两者都是 char(7)）。所以连接 readers 时是 readers.reader_ID = borrowing.borrow_id。",
  questions: [
    {
      n: 1,
      en: "Retrieve book_name, author, and publisher where publisher is either 'Higher Education Press' or 'People's Press'.",
      cn: "查询出版社为高等教育出版社或人民教育出版社的书名、作者、出版社。",
      sql: `SELECT book_name, author, publisher
FROM books
WHERE publisher IN ('Higher Education Press', 'People''s Press');`,
      explain: "用 IN 列举多个取值，等价于用 OR。注意 People's 里的单引号在 SQL 字符串中要写成两个单引号 <code>''</code>。",
      point: "WHERE + IN / OR；字符串常量的单引号转义。"
    },
    {
      n: 2,
      en: "Retrieve all books whose publisher is 'Higher Education Press' or 'Sun Yat-sen University Press'.",
      cn: "查询出版社为高等教育出版社或中山大学出版社的所有图书。",
      sql: `SELECT *
FROM books
WHERE publisher IN ('Higher Education Press', 'Sun Yat-sen University Press');`,
      explain: "与第 1 题同型，返回整行用 SELECT *。考试时若题目只要“书名”等列，就写具体列名。",
      point: "SELECT * 与 SELECT 列名的取舍；IN。"
    },
    {
      n: 3,
      en: "Find the maximum price, average price, and the number of book types for each publisher.",
      cn: "按出版社分组，求最高价、平均价和图书种类数。",
      sql: `SELECT publisher,
       MAX(price) AS max_price,
       AVG(price) AS avg_price,
       COUNT(*)   AS book_types
FROM books
GROUP BY publisher;`,
      explain: "“每个出版社”提示按 publisher 分组。COUNT(*) 统计该组的行数；若把“种类”理解为不同书名，可写 COUNT(DISTINCT book_name)。",
      point: "GROUP BY + 聚合函数；MAX / AVG / COUNT。"
    },
    {
      n: 4,
      en: "Find all distinct borrowed book names.",
      cn: "查询所有被借过的图书名（去重）。",
      sql: `SELECT DISTINCT b.book_name
FROM books b
JOIN borrowing br ON b.book_ID = br.book_ID;`,
      explain: "借阅表里同一本书可能被借多次，所以必须 DISTINCT。也可以写成子查询：<code>SELECT DISTINCT book_name FROM books WHERE book_ID IN (SELECT book_ID FROM borrowing);</code>",
      point: "DISTINCT；连接或 IN 子查询。"
    },
    {
      n: 5,
      en: "Query reader_name, book_name for reader_id A103003.",
      cn: "查询读者 A103003 的姓名和所借图书名。",
      sql: `SELECT r.reader_name, b.book_name
FROM readers r
JOIN borrowing br ON r.reader_ID = br.borrow_id
JOIN books b      ON br.book_ID = b.book_ID
WHERE r.reader_ID = 'A103003';`,
      explain: "三表连接：readers—borrowing—books。借阅表用 borrow_id 关联读者，用 book_ID 关联图书。",
      point: "多表连接；三张表需要两个连接条件。"
    },
    {
      n: 6,
      en: "Count distinct book types that have been borrowed.",
      cn: "统计被借过的图书种类数（按不同 book_ID 计）。",
      sql: `SELECT COUNT(DISTINCT book_ID) AS borrowed_book_types
FROM borrowing;`,
      explain: "COUNT(DISTINCT 列) 先对列去重再计数。若写 COUNT(*) 得到的是借阅记录条数，不是种类数。",
      point: "COUNT(DISTINCT …) 与 COUNT(*) 的区别。"
    },
    {
      n: 7,
      en: "Query the maximum price and average price for publishers with more than 20 book types.",
      cn: "查询图书种类超过 20 种的出版社的最高价和平均价。",
      sql: `SELECT publisher, MAX(price) AS max_price, AVG(price) AS avg_price
FROM books
GROUP BY publisher
HAVING COUNT(*) > 20;`,
      explain: "“出版社的图书种类数 > 20”是对分组结果的筛选，必须用 HAVING，不能写在 WHERE 里（WHERE 在分组前执行，不能用聚合函数）。",
      point: "HAVING 与 WHERE 的区别；聚合条件。"
    },
    {
      n: 8,
      en: "Query reader_name and the total price of borrowed books for reader_id A103003.",
      cn: "查询读者 A103003 的姓名及其所借图书的总价。",
      sql: `SELECT r.reader_name, SUM(b.price) AS total_price
FROM readers r
JOIN borrowing br ON r.reader_ID = br.borrow_id
JOIN books b      ON br.book_ID = b.book_ID
WHERE r.reader_ID = 'A103003'
GROUP BY r.reader_ID, r.reader_name;`,
      explain: "先连接出该读者的借阅明细，再 SUM(price)。GROUP BY 里写 reader_ID 和 reader_name（reader_name 不是聚合列）。若同一本书借了两次，会按两条记录重复计价，考试按题意默认不重复借。",
      point: "连接 + SUM + GROUP BY。"
    },
    {
      n: 9,
      en: "Query reader_name, dept, book_name, borrow_date for all readers who have borrowed books.",
      cn: "查询所有借过书的读者的姓名、院系、书名和借阅日期。",
      sql: `SELECT r.reader_name, r.dept, b.book_name, br.borrow_date
FROM readers r
JOIN borrowing br ON r.reader_ID = br.borrow_id
JOIN books b      ON br.book_ID = b.book_ID;`,
      explain: "内连接本身就会丢掉“没借过书”的读者，所以不需要额外条件。若题目要求“包括没借过的读者”，则用 LEFT JOIN。",
      point: "内连接与外连接的区别。"
    },
    {
      n: 10,
      en: "Query reader_name for all readers who have borrowed exactly one book.",
      cn: "查询只借过一本书的读者姓名。",
      sql: `SELECT r.reader_name
FROM readers r
JOIN borrowing br ON r.reader_ID = br.borrow_id
GROUP BY r.reader_ID, r.reader_name
HAVING COUNT(*) = 1;`,
      explain: "按读者分组后统计借阅记录数。“只借过一种书”也可写 HAVING COUNT(DISTINCT br.book_ID) = 1；两者在重复借同一本书时结果不同，按题目措辞选择。",
      point: "GROUP BY + HAVING 计数；COUNT(*) 与 COUNT(DISTINCT)。"
    },
    {
      n: 11,
      en: "Query book_name and author for all books with names starting with 'computer'.",
      cn: "查询书名以 computer 开头的图书名和作者。",
      sql: `SELECT book_name, author
FROM books
WHERE book_name LIKE 'computer%';`,
      explain: "% 表示任意多个字符（包括 0 个）。若要“包含 computer”，写成 '%computer%'；若要第二个字符任意，用 '_'。",
      point: "LIKE 通配符 % 和 _。"
    },
    {
      n: 12,
      en: "Find reader_name, dept, book_name for readers whose borrow date is the same as that of reader Isaac.",
      cn: "查询借阅日期与读者 Isaac 相同的读者的姓名、院系和书名。",
      sql: `SELECT r.reader_name, r.dept, b.book_name
FROM readers r
JOIN borrowing br ON r.reader_ID = br.borrow_id
JOIN books b      ON br.book_ID = b.book_ID
WHERE br.borrow_date IN (
    SELECT br2.borrow_date
    FROM readers r2
    JOIN borrowing br2 ON r2.reader_ID = br2.borrow_id
    WHERE r2.reader_name = 'Isaac'
);`,
      explain: "子查询先找出 Isaac 的所有借阅日期，外层用 IN 匹配。若确认 Isaac 只借过一次，可用 = 代替 IN。",
      point: "嵌套查询 + IN；相关/不相关子查询。"
    },
    {
      n: 13,
      en: "Find reader_name and dept for readers who have never borrowed a book.",
      cn: "查询从未借过书的读者的姓名和院系。",
      sql: `SELECT reader_name, dept
FROM readers
WHERE reader_ID NOT IN (
    SELECT borrow_id FROM borrowing
);`,
      explain: "NOT IN 子查询最直观；更安全的写法是 NOT EXISTS：<code>WHERE NOT EXISTS (SELECT 1 FROM borrowing br WHERE br.borrow_id = readers.reader_ID)</code>。如果子查询列可能为 NULL，NOT IN 会返回空结果。",
      point: "NOT IN / NOT EXISTS 的差别与 NULL 陷阱。"
    },
    {
      n: 14,
      en: "Find borrow_ids for the records that borrowed book_id '7-04-008305-1' and '7-04-013505-1'.",
      cn: "查询同时借过书号 7-04-008305-1 和 7-04-013505-1 的借阅人。",
      sql: `SELECT borrow_id
FROM borrowing
WHERE book_ID = '7-04-008305-1'
INTERSECT
SELECT borrow_id
FROM borrowing
WHERE book_ID = '7-04-013505-1';`,
      explain: "“同时借过两本”用交集。也可用 IN 写法：<code>SELECT borrow_id FROM borrowing WHERE book_ID='7-04-008305-1' AND borrow_id IN (SELECT borrow_id FROM borrowing WHERE book_ID='7-04-013505-1');</code>",
      point: "集合查询 INTERSECT；用 IN 实现“同时满足”。"
    },
    {
      n: 15,
      en: "Insert a record into borrowing table: borrow_id A103116; book_id 7-04-008305-1.",
      cn: "向借阅表插入一条记录：借阅人 A103116，书号 7-04-008305-1。",
      sql: `INSERT INTO borrowing (borrow_id, book_ID)
VALUES ('A103116', '7-04-008305-1');`,
      explain: "没有给 borrow_date，未列出的列自动为 NULL（或默认值）。也可以写出全部三列并给日期，但题目没给日期，所以只写两列。",
      point: "INSERT 指定列；未指定列取 NULL。"
    },
    {
      n: 16,
      en: "Update borrow date to 2026-10-29 in the borrowing table whose borrow_id is 'A103116' and book_id is '7-04-008305-1'.",
      cn: "把借阅人 A103116 借书号 7-04-008305-1 的借阅日期改为 2026-10-29。",
      sql: `UPDATE borrowing
SET borrow_date = '2026-10-29'
WHERE borrow_id = 'A103116'
  AND book_ID = '7-04-008305-1';`,
      explain: "两个条件用 AND 连接，缺一个就可能改到别的记录。日期常量用单引号。",
      point: "UPDATE … SET … WHERE；多条件 AND。"
    },
    {
      n: 17,
      en: "Delete all borrowing records for reader 'Amy'.",
      cn: "删除读者 Amy 的所有借阅记录。",
      sql: `DELETE FROM borrowing
WHERE borrow_id IN (
    SELECT reader_ID
    FROM readers
    WHERE reader_name = 'Amy'
);`,
      explain: "先按姓名找到 Amy 的 reader_ID，再删除借阅表中对应的记录。MySQL 不允许在 DELETE 的子查询中直接查同一张目标表，但这里子查询查的是 readers，没问题。",
      point: "DELETE + 子查询；按姓名删除要先查 ID。"
    }
  ]
};
