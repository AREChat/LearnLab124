/* クイズの問題集「SQL_hard」（index2.js から分けたもの。選んだときだけ読み込みます） */
var SQL_hard =
[
    {
        "question_text": "テーブルからデータを検索（取得）するために使用する、最も基本的なSQLのキーワードは何ですか？\n`[ ] * FROM users;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "SELECT",
        "explanation": "`SELECT` 文は、データベースからデータを取得するための最も基本的な命令です。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "`users` テーブルからすべての列を取得するには、`SELECT` の後に何を記述しますか？\n`SELECT [ ] FROM users;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "*",
        "explanation": "アスタリスク `*` は、テーブルのすべての列を選択するためのワイルドカードとして使用されます。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "テーブルに新しい行を追加するために使用する構文を完成させてください。\n`[ ] INTO users (id, name) VALUES (1, 'Pico');`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "INSERT",
        "explanation": "`INSERT INTO` 文は、テーブルに新しいレコード（行）を挿入するために使用されます。",
        "category": "DML",
        "difficulty": "hard"
    },
    {
        "question_text": "テーブルの既存の行のデータを更新するために使用するキーワードは何ですか？\n`[ ] users SET name = 'Jiro' WHERE id = 1;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "UPDATE",
        "explanation": "`UPDATE` 文は、`SET` 句で更新する列と値を指定し、`WHERE` 句で対象の行を特定します。",
        "category": "DML",
        "difficulty": "hard"
    },
    {
        "question_text": "テーブルから行を削除するために使用する構文を完成させてください。\n`[ ] FROM users WHERE id = 1;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "DELETE",
        "explanation": "`DELETE FROM` 文は、`WHERE` 句で指定した条件に一致する行をテーブルから削除します。",
        "category": "DML",
        "difficulty": "hard"
    },
    {
        "question_text": "`SELECT` 文の結果を `age` が `20` 以上の行だけに絞り込むための句は何ですか？\n`SELECT * FROM users [ ] age >= 20;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "WHERE",
        "explanation": "`WHERE` 句は、条件式を指定し、それに一致する行だけを結果セットに含めます。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "検索結果を `name` 列のアルファベット順（昇順）で並べ替えるために使用する句は何ですか？\n`SELECT * FROM users [ ] BY name;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "ORDER",
        "explanation": "`ORDER BY` 句は、結果セットをソートします。デフォルトは昇順（`ASC`）です。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "`age` 列の値が `NULL` である行を検索するための正しい条件式を完成させてください。\n`WHERE age [ ] NULL`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "IS",
        "explanation": "`NULL` との比較には `=` 演算子は使えず、`IS NULL` または `IS NOT NULL` という専用の構文を使用する必要があります。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "`name` 列が `'S'` で始まるすべてのユーザーを検索するためのパターンマッチング演算子は何ですか？\n`WHERE name [ ] 'S%';`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "LIKE",
        "explanation": "`LIKE` 演算子は、`%` (0文字以上の任意の文字列) や `_` (任意の1文字) といったワイルドカードと組み合わせて使います。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "`score` 列の値が `80` と `100` の間（両端を含む）にある行を検索する演算子を完成させてください。\n`WHERE score [ ] 80 AND 100`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "BETWEEN",
        "explanation": "`BETWEEN` 演算子は、値が指定した範囲内にあるかどうかを判定します。`>= ... AND <= ...` と等価です。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "`country` 列の値が `'Japan'` または `'USA'` である行を検索する演算子を完成させてください。\n`WHERE country [ ] ('Japan', 'USA')`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "IN",
        "explanation": "`IN` 演算子は、値が指定したリストのいずれかの値と一致するかどうかを判定し、複数の `OR` 条件を簡潔に書くことができます。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "検索結果から重複する行を除外するために、`SELECT` の直後に付けるキーワードは何ですか？\n`SELECT [ ] country FROM users;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "DISTINCT",
        "explanation": "`SELECT DISTINCT` は、指定した列の値の組み合わせがユニークな行だけを結果として返します。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "テーブルの総行数を数えるための集計関数を完成させてください。\n`SELECT [ ](*) FROM users;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "COUNT",
        "explanation": "`COUNT(*)` は、テーブルに含まれるすべての行の数を返します。",
        "category": "集計関数",
        "difficulty": "hard"
    },
    {
        "question_text": "`salary` 列の平均値を計算する集計関数は何ですか？\n`SELECT [ ](salary) FROM employees;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "AVG",
        "explanation": "`AVG()` (Average) は、数値列の算術平均を計算します。",
        "category": "集計関数",
        "difficulty": "hard"
    },
    {
        "question_text": "`price` 列の合計値を計算する集計関数は何ですか？\n`SELECT [ ](price) FROM products;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "SUM",
        "explanation": "`SUM()` は、数値列の合計値を計算します。",
        "category": "集計関数",
        "difficulty": "hard"
    },
    {
        "question_text": "`department` 列の値が同じ行をグループ化し、集計するために使用する句を完成させてください。\n`SELECT department, COUNT(*) FROM employees [ ] BY department;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "GROUP",
        "explanation": "`GROUP BY` 句は、`SUM` や `COUNT` といった集計関数と組み合わせて、グループごとの集計値を求めるために使用します。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "`GROUP BY` でグループ化された後の結果に対して、`COUNT(*) > 10` という条件でフィルタリングを行う句は何ですか？\n`... GROUP BY department [ ] COUNT(*) > 10;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "HAVING",
        "explanation": "`HAVING` 句は、`GROUP BY` の後に記述し、集計結果に対する条件を指定します。グループ化する前の行をフィルタリングするのは `WHERE` 句です。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "`users` テーブルと `orders` テーブルを結合する構文を完成させてください。\n`FROM users [ ] orders ON users.id = orders.user_id;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "JOIN",
        "explanation": "`JOIN` 句は、複数のテーブルを関連する列を基に結合し、一つの結果セットとして返すために使用します。",
        "category": "JOIN",
        "difficulty": "hard"
    },
    {
        "question_text": "両方のテーブルに結合条件を満たす行が存在する場合にのみ結果に含める、最も一般的な結合の種類は何ですか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "INNER JOIN",
        "explanation": "`INNER JOIN` は、両方のテーブルに関連データが存在する行だけを抽出します。単に `JOIN` と書いた場合も `INNER JOIN` と見なされることが多いです。",
        "category": "JOIN",
        "difficulty": "hard"
    },
    {
        "question_text": "左側のテーブルのすべての行を結果に含める結合の種類を完成させてください。\n`FROM users [ ] JOIN orders ON users.id = orders.user_id;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "LEFT",
        "explanation": "`LEFT JOIN` (または `LEFT OUTER JOIN`) は、左側のテーブルを基準として、関連するデータを右側のテーブルから取得します。",
        "category": "JOIN",
        "difficulty": "hard"
    },
    {
        "question_text": "2つの `SELECT` 文の結果を縦に結合し、和集合（重複を除く）を得る演算子は何ですか？\n`SELECT ... [ ] SELECT ...;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "UNION",
        "explanation": "`UNION` 演算子は、互換性のある列を持つ2つの結果セットを一つにまとめます。重複を含めたい場合は `UNION ALL` を使います。",
        "category": "集合演算子",
        "difficulty": "hard"
    },
    {
        "question_text": "新しいテーブルを作成するために使用する構文を完成させてください。\n`[ ] TABLE users (id INT, name VARCHAR(50));`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "CREATE",
        "explanation": "`CREATE TABLE` 文は、テーブル名と、そのテーブルに含まれる列の名前やデータ型、制約などを定義します。",
        "category": "DDL",
        "difficulty": "hard"
    },
    {
        "question_text": "テーブルをデータごと完全に削除するために使用する構文を完成させてください。\n`[ ] TABLE users;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "DROP",
        "explanation": "`DROP TABLE` は、テーブルの構造とデータ、インデックスなどをすべて削除します。元に戻すことはできません。",
        "category": "DDL",
        "difficulty": "hard"
    },
    {
        "question_text": "既存のテーブルの構造を変更するために使用する構文を完成させてください。\n`[ ] TABLE users ADD COLUMN age INT;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "ALTER",
        "explanation": "`ALTER TABLE` 文は、列の追加 (`ADD COLUMN`)、削除 (`DROP COLUMN`)、データ型の変更など、テーブル定義を後から変更するために使います。",
        "category": "DDL",
        "difficulty": "hard"
    },
    {
        "question_text": "テーブル内の各行を一意に識別するための制約を、英語2単語で何と言いますか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "PRIMARY KEY",
        "explanation": "主キー（PRIMARY KEY）は、テーブルに一つだけ設定でき、重複する値や `NULL` 値は許可されません。",
        "category": "制約",
        "difficulty": "hard"
    },
    {
        "question_text": "あるテーブルの列が、別のテーブルの主キーを参照するように設定される制約を、英語2単語で何と言いますか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "FOREIGN KEY",
        "explanation": "外部キー（FOREIGN KEY）は、2つのテーブル間の参照関係を定義し、データの整合性を保ちます。",
        "category": "制約",
        "difficulty": "hard"
    },
    {
        "question_text": "列に `NULL` 値が入ることを禁止する制約を、英語2単語で何と言いますか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "NOT NULL",
        "explanation": "`NOT NULL` 制約が設定された列には、必ず何らかの値を挿入または更新する必要があります。",
        "category": "制約",
        "difficulty": "hard"
    },
    {
        "question_text": "`SELECT` 文の結果に基づいて作られる、仮想的なテーブルを何と呼びますか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "VIEW",
        "explanation": "ビュー（VIEW）は、実データを持たず、保存されたクエリとして機能します。複雑なクエリを単純化したり、セキュリティを確保したりするのに役立ちます。",
        "category": "DDL",
        "difficulty": "hard"
    },
    {
        "question_text": "テーブルのデータ検索を高速化するために、特定の列に対して作成されるデータ構造を何と呼びますか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "INDEX",
        "explanation": "インデックス（INDEX）は、本の索引のように、特定のデータがどこにあるかを素早く見つけるためのものです。`WHERE` 句や `JOIN` のパフォーマンスを向上させます。",
        "category": "DDL",
        "difficulty": "hard"
    },
    {
        "question_text": "列名やテーブル名に別名（エイリアス）を付けるために使うキーワードは何ですか？ `SELECT user_name [ ] name FROM users;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "AS",
        "explanation": "`AS` キーワードは、結果の列名を分かりやすくしたり、クエリを短くしたりするのに使われます。",
        "category": "基本構文",
        "difficulty": "hard"
    },
    {
        "question_text": "テーブルのすべての行を、`DELETE` よりも高速に削除するSQL文は何ですか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "TRUNCATE",
        "explanation": "`TRUNCATE TABLE` は、テーブルを一度初期化するような操作で、トランザクションログを最小限にしか使わないため、`DELETE` よりもはるかに高速です。",
        "category": "DML",
        "difficulty": "hard"
    },
    {
        "question_text": "`SELECT` 文の中にネストされた別の `SELECT` 文のことを何と呼びますか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "サブクエリ",
        "explanation": "サブクエリ（副問い合わせ）は、`WHERE` 句や `FROM` 句など様々な場所で使うことができ、複雑なデータ抽出を可能にします。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "`price` 列の最大値を求める集計関数は何ですか？ `SELECT [ ](price) FROM products;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "MAX",
        "explanation": "`MAX()` は、数値だけでなく、文字列や日付に対しても辞書順や時系列順で最大値を求めることができます。",
        "category": "集計関数",
        "difficulty": "hard"
    },
    {
        "question_text": "検索結果の行数を `10` 件に制限する場合、MySQLやPostgreSQLで一般的に使われる句は何ですか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "LIMIT",
        "explanation": "`LIMIT 10` は結果セットの最初の10行だけを取得するのに便利です。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "検索結果の最初の `20` 行をスキップするために使われる句は何ですか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "OFFSET",
        "explanation": "`OFFSET` 句は、`LIMIT` 句と組み合わせて、ページネーション（結果を複数のページに分割して表示）を実装するのによく使われます。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "`if...then...else` のように、条件に応じて返す値を分岐させるために `SELECT` 句などで使われる式は何ですか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "CASE",
        "explanation": "`CASE` 式は、`CASE WHEN condition THEN result END` のように、データの内容に基づいて新しい値を生成するのに便利です。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "一連の処理を一つのまとまりとして扱い、すべて成功するか、すべて失敗するかのどちらかを保証する仕組みを何と呼びますか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "トランザクション",
        "explanation": "トランザクションは、`BEGIN`, `COMMIT`, `ROLLBACK` といったコマンドで制御され、データベースの整合性を保つための重要な機能です。",
        "category": "TCL",
        "difficulty": "hard"
    },
    {
        "question_text": "ユーザーにテーブルへの `SELECT` 権限を与えるためのSQL文は何ですか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "GRANT",
        "explanation": "`GRANT` 文は、データベースオブジェクトに対する操作権限をユーザーやロールに付与するために使用します。",
        "category": "DCL",
        "difficulty": "hard"
    },
    {
        "question_text": "列の値がテーブル内で一意であることを保証する制約で、`NULL` 値を許容する場合があるものはどれですか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "UNIQUE",
        "explanation": "`UNIQUE` 制約は、主キーと同様に値の重複を許しませんが、テーブルに複数設定でき、データベースによっては `NULL` を複数許容します。",
        "category": "制約",
        "difficulty": "hard"
    },
    {
        "question_text": "左右両方のテーブルのすべての行を結果に含め、一致しない部分は `NULL` で埋める結合の種類を、英語3単語で何と言いますか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "FULL OUTER JOIN",
        "explanation": "`FULL OUTER JOIN` は、両方のテーブルのすべての情報を失うことなく結合します。",
        "category": "JOIN",
        "difficulty": "hard"
    },
    {
        "question_text": "複数の文字列を連結する標準的なSQL関数は何ですか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "CONCAT",
        "explanation": "`CONCAT()` 関数は、引数として渡された複数の文字列を一つに連結します。",
        "category": "関数",
        "difficulty": "hard"
    },
    {
        "question_text": "文字列の文字数を返す一般的なSQL関数は何ですか？（`LEN` または `LENGTH`）",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "LENGTH",
        "explanation": "関数名はデータベースシステムによって `LENGTH` だったり `LEN` だったりしますが、機能は同じです。",
        "category": "関数",
        "difficulty": "hard"
    },
    {
        "question_text": "文字列をすべて大文字に変換するSQL関数は何ですか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "UPPER",
        "explanation": "多くのデータベースでは `UPPER()` または `UCASE()` という名前で、文字列を大文字に変換する関数が提供されています。",
        "category": "関数",
        "difficulty": "hard"
    },
    {
        "question_text": "文字列の一部を抽出する一般的なSQL関数は何ですか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "SUBSTRING",
        "explanation": "`SUBSTRING(string, start, length)` のように、開始位置と文字数を指定して部分文字列を取り出します。`SUBSTR` という名前の場合もあります。",
        "category": "関数",
        "difficulty": "hard"
    },
    {
        "question_text": "文字列内のある部分文字列を別の文字列に置換するSQL関数は何ですか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "REPLACE",
        "explanation": "`REPLACE(string, from_string, to_string)` のように、対象の文字列、置換前の文字列、置換後の文字列を指定します。",
        "category": "関数",
        "difficulty": "hard"
    },
    {
        "question_text": "現在の日付と時刻を取得する一般的なSQL関数またはキーワードは何ですか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "CURRENT_TIMESTAMP",
        "explanation": "これらの関数（`NOW()` なども）は、レコードが作成された時刻を記録する `created_at` 列のデフォルト値としてよく使われます。",
        "category": "関数",
        "difficulty": "hard"
    },
    {
        "question_text": "ある値を別のデータ型に明示的に変換するために使用する標準的なSQL関数は何ですか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "CAST",
        "explanation": "`CAST(value AS new_type)` という構文で、例えば文字列を整数に変換 (`CAST('123' AS INTEGER)`) することができます。",
        "category": "関数",
        "difficulty": "hard"
    },
    {
        "question_text": "引数リストの中で最初に見つかった `NULL` でない値を返す関数は何ですか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "COALESCE",
        "explanation": "`COALESCE` は標準SQLで定義されており、`NULL` の場合に代替値を表示するのに非常に便利です。",
        "category": "関数",
        "difficulty": "hard"
    },
    {
        "question_text": "結果セットの各行に連番を振るような、現在の行に関連する行セットに対して計算を行う高度な関数を総称して何と呼びますか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "ウィンドウ関数",
        "explanation": "ウィンドウ関数は `OVER()` 句を伴い、行のランキング付け、移動平均、累計などを計算するのに使われます。",
        "category": "高度なSQL",
        "difficulty": "hard"
    },
    {
        "question_text": "`SELECT` 文の前に `WITH` 句を使って定義される、一時的な名前付き結果セットを何と呼びますか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "共通テーブル式",
        "explanation": "共通テーブル式（CTE: Common Table Expression）は、複雑なクエリを複数の論理的なステップに分割し、可読性を向上させるのに役立ちます。",
        "category": "高度なSQL",
        "difficulty": "hard"
    },
    {
        "question_text": "DMLはデータ操作言語（Data Manipulation Language）の略ですが、`INSERT`, `UPDATE`, `[ ]` の3つのコマンドが主に含まれます。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "DELETE",
        "explanation": "DMLは、テーブル内の具体的なデータを操作するための命令群です。それぞれ、追加、更新、削除を行います。",
        "category": "SQLの分類",
        "difficulty": "hard"
    },
    {
        "question_text": "DDLはデータ定義言語（Data Definition Language）の略ですが、`CREATE`, `ALTER`, `[ ]` の3つのコマンドが主に含まれます。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "DROP",
        "explanation": "DDLは、テーブルやデータベースなどのオブジェクトの構造を定義・変更・削除するための命令群です。",
        "category": "SQLの分類",
        "difficulty": "hard"
    },
    {
        "question_text": "DQLはデータ問い合わせ言語（Data Query Language）の略で、主に `[ ]` 文がこれに分類されます。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "SELECT",
        "explanation": "DQLは、データベースに問い合わせてデータを取得するための命令です。（DMLの一部として扱われることもあります）",
        "category": "SQLの分類",
        "difficulty": "hard"
    },
    {
        "question_text": "DCLはデータ制御言語（Data Control Language）の略で、ユーザーに権限を与える `GRANT` と、権限を剥奪する `[ ]` が含まれます。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "REVOKE",
        "explanation": "DCLは、データベースのセキュリティを管理し、ユーザーのアクセス権限を制御するための命令群です。",
        "category": "SQLの分類",
        "difficulty": "hard"
    },
    {
        "question_text": "TCLはトランザクション制御言語（Transaction Control Language）の略で、変更を確定する `COMMIT` と、変更を取り消す `[ ]` が含まれます。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "ROLLBACK",
        "explanation": "TCLは、トランザクションの処理を管理するための命令群です。`BEGIN` でトランザクションを開始します。",
        "category": "SQLの分類",
        "difficulty": "hard"
    },
    {
        "question_text": "`WHERE` 句で `SELECT` 句で付けた列のエイリアスを直接使用できないのは、SQL文の論理的な「[ ]」が `WHERE` 句の方が `SELECT` 句より先だからです。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "評価順序",
        "explanation": "SQLクエリは書かれた順序通りに実行されるわけではありません。まず `FROM` でテーブルが特定され、`WHERE` で行がフィルタリングされた後に、`SELECT` で列が選択・計算されます。",
        "category": "高度なSQL",
        "difficulty": "hard"
    },
    {
        "question_text": "最初の `SELECT` の結果から、2番目の `SELECT` の結果に含まれる行を除外する（差集合）演算子は何ですか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "EXCEPT",
        "explanation": "`EXCEPT` は標準SQLで定義されています。Oracleなど一部のデータベースでは `MINUS` というキーワードが同じ機能で使われます。",
        "category": "集合演算子",
        "difficulty": "hard"
    },
    {
        "question_text": "両方の `SELECT` の結果に共通して存在する行のみを返す（積集合）演算子は何ですか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "INTERSECT",
        "explanation": "`INTERSECT` は、2つのクエリ結果に共通する行だけを抽出し、重複を除外して返します。",
        "category": "集合演算子",
        "difficulty": "hard"
    },
    {
        "question_text": "`LIKE` 演算子のワイルドカードで、任意の「1文字」を表すのは何ですか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "_",
        "explanation": "`_` (アンダースコア) は、任意の「1文字」にマッチします。`%` は0文字以上の任意の文字列にマッチします。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "従業員テーブルで、各従業員とその上司（同じテーブル内にいる）の情報を取得する場合のように、同じテーブルを自分自身と結合することを「[ ]」結合（英語2単語）と呼びます。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "自己結合",
        "explanation": "自己結合（Self Join）では、同じテーブルに異なるエイリアスを付けて、`ON` 句で自分自身の別の行と関連付けます。",
        "category": "JOIN",
        "difficulty": "hard"
    },
    {
        "question_text": "`GROUP BY` 句を使うとき、`SELECT` 句に含めることができるのは、`GROUP BY` で指定した列か、「[ ]」関数だけです。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "集計",
        "explanation": "これはSQLの重要なルールです。グループ化されていない列を `SELECT` 句に含めると、どの行の値を返すべきか一意に決まらないため、エラーになります。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "`LEFT JOIN` において、結合条件は `ON` 句に書き、結合後の結果全体に対するフィルタリング条件は `[ ]` 句に書くのが基本です。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "WHERE",
        "explanation": "`INNER JOIN` では両者の結果は同じですが、`OUTER JOIN` では `ON` と `WHERE` で条件を指定する場所によって、結果が大きく異なる場合があります。",
        "category": "JOIN",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLインジェクションは、Webアプリケーションの「[ ]」の一種で、不正なSQL文を実行させられる攻撃です。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "脆弱性",
        "explanation": "ユーザーからの入力を適切に処理（エスケープ）せずにSQL文に埋め込むことで発生します。プレースホルダの使用が基本的な対策です。",
        "category": "セキュリティ",
        "difficulty": "hard"
    },
    {
        "question_text": "データベースのテーブル設計において、データの冗長性を減らし一貫性を高めるプロセスを何と呼びますか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "正規化",
        "explanation": "正規化には複数の段階（第一正規形、第二正規形など）があり、データの重複をなくし、更新時の不整合を防ぐことを目的とします。",
        "category": "データベース設計",
        "difficulty": "hard"
    },
    {
        "question_text": "列に `DEFAULT` 制約を設定すると、`INSERT` 時にその列の値が指定されなかった場合に、定義されたデフォルト値が自動的に設定されます。`[ ]` 制約",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "DEFAULT",
        "explanation": "`CREATE TABLE ... ( created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP )` のように、登録日時を自動で記録するのによく使われます。",
        "category": "制約",
        "difficulty": "hard"
    },
    {
        "question_text": "`age INT [ ] (age >= 0)` のように、列に入る値が特定の条件を満たすことを保証する制約は何ですか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "CHECK",
        "explanation": "`CHECK` 制約を使うと、`age` が負の値にならないようにする、といったデータの整合性を保つビジネスルールを定義できます。",
        "category": "制約",
        "difficulty": "hard"
    },
    {
        "question_text": "`A LEFT JOIN B` は `B [ ] JOIN A` と等価な結果を返します。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "RIGHT",
        "explanation": "`RIGHT JOIN` は、`LEFT JOIN` の左右のテーブルを入れ替えたものと同じです。一般的には、読みやすさから `LEFT JOIN` が好まれます。",
        "category": "JOIN",
        "difficulty": "hard"
    },
    {
        "question_text": "データベースサーバー上に保存・実行可能な一連のSQL文の集まりを「[ ]」と呼びます。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "ストアドプロシージャ",
        "explanation": "複雑な処理をデータベース側でカプセル化し、アプリケーションからの呼び出しを単純化したり、ネットワークトラフィックを削減したりするのに使われます。",
        "category": "高度なSQL",
        "difficulty": "hard"
    },
    {
        "question_text": "テーブルへの `INSERT` や `UPDATE` が行われた際に、自動的に実行される処理を何と呼びますか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "トリガー",
        "explanation": "トリガーを使うと、「商品が購入されたら、在庫テーブルの在庫数を減らす」といった関連する処理を自動的に実行させ、データの整合性を保つことができます。",
        "category": "高度なSQL",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLで、`--` で始まる行は、その行の終わりまで「[ ]」として扱われます。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "コメント",
        "explanation": "`--` は一行コメントです。`/* ... */` で複数行のコメントを書くこともできます。",
        "category": "基本構文",
        "difficulty": "hard"
    },
    {
        "question_text": "SQL文の論理的な評価順序では、`FROM` 句は `SELECT` 句よりも「[ ]」に評価されます。（先/後 で答えてください）",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "先",
        "explanation": "論理的な評価順序は、大まかに `FROM` -> `WHERE` -> `GROUP BY` -> `HAVING` -> `SELECT` -> `ORDER BY` となります。",
        "category": "高度なSQL",
        "difficulty": "hard"
    },
    {
        "question_text": "主キーなどで使うための一意な連続番号を生成するデータベースオブジェクトを何と呼びますか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "シーケンス",
        "explanation": "シーケンス（SEQUENCE）は、MySQLの `AUTO_INCREMENT` と似た機能ですが、テーブルから独立したオブジェクトとして存在します。",
        "category": "DDL",
        "difficulty": "hard"
    },
    {
        "question_text": "トランザクション開始前の状態にデータベースを復元するには `[ ]` を実行します。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "ROLLBACK",
        "explanation": "`ROLLBACK` を実行すると、トランザクション内で行われた変更がすべて取り消され、処理がなかったことになります。",
        "category": "TCL",
        "difficulty": "hard"
    },
    {
        "question_text": "トランザクション内で行われた変更をデータベースに恒久的に保存するには `[ ]` を実行します。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "COMMIT",
        "explanation": "`COMMIT` されると、変更は永続化され、後から `ROLLBACK` することはできません。",
        "category": "TCL",
        "difficulty": "hard"
    },
    {
        "question_text": "2つのテーブルのすべての行の組み合わせ（デカルト積）を返す結合の種類を、英語2単語で何と言いますか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "CROSS JOIN",
        "explanation": "`CROSS JOIN` は `ON` 句による結合条件がないため、結果の行数は `(テーブルAの行数) * (テーブルBの行数)` となります。通常、意図しない限り使うことは少ないです。",
        "category": "JOIN",
        "difficulty": "hard"
    },
    {
        "question_text": "サブクエリが返す複数の値の「いずれか」と条件が一致すれば `True` を返す演算子は何ですか？ `> [ ] (SELECT ...)`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "ANY",
        "explanation": "例えば `> ANY (サブクエリ)` は、サブクエリが返す値の最小値より大きい、という意味になります。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "サブクエリが返す複数の値の「すべて」と条件が一致すれば `True` を返す演算子は何ですか？ `> [ ] (SELECT ...)`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "ALL",
        "explanation": "例えば `> ALL (サブクエリ)` は、サブクエリが返す値の最大値より大きい、という意味になります。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "`VARCHAR(50)` というデータ型は、最大50文字の「[ ]」長の文字列を格納できることを意味します。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "可変",
        "explanation": "`CHAR(50)` が常に50文字分の領域を確保する固定長なのに対し、`VARCHAR` は実際のデータ長に応じたストレージを消費します。",
        "category": "データ型",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLキーワード（`SELECT`, `FROM`など）は、通常、大文字と小文字を「[ ]」しません。（区別/区別）",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "区別",
        "explanation": "SQLキーワードは通常、大文字と小文字を区別しませんが、テーブル名や列名については、データベースの設定によって区別されたりされなかったりします。",
        "category": "基本構文",
        "difficulty": "hard"
    },
    {
        "question_text": "データベースの「[ ]」レベルは、トランザクションの同時実行性を制御するための設定です。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "分離",
        "explanation": "分離レベル（ISOLATION LEVEL）は、ダーティリードなどの問題をどこまで許容するかを、`READ COMMITTED` や `SERIALIZABLE` といったレベルで設定します。",
        "category": "TCL",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLでは、`AND` は `OR` よりも演算子の優先順位が「[ ]」です。（高/低）",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "高",
        "explanation": "`A OR B AND C` は `A OR (B AND C)` と解釈されます。意図しない結果を避けるため、括弧 `()` を使って評価順序を明示するのが良い習慣です。",
        "category": "演算子",
        "difficulty": "hard"
    },
    {
        "question_text": "`DELETE` はDMLですが、`TRUNCATE` は「[ ]」（データ定義言語）に分類されることが多いです。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "DDL",
        "explanation": "`TRUNCATE` は `ROLLBACK` できない、暗黙的な `COMMIT` を伴うなどの性質から、DDL（データ定義言語）に分類されることが多いです。",
        "category": "SQLの分類",
        "difficulty": "hard"
    },
    {
        "question_text": "ウィンドウ関数の `LAG()` は、現在の行より「[ ]」の行の値を取得します。（前/後）",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "前",
        "explanation": "`LAG()` は現在の行より「前」の行のデータを取得します。「後」の行のデータを取得するのは `LEAD()` 関数です。",
        "category": "高度なSQL",
        "difficulty": "hard"
    },
    {
        "question_text": "`UNION` で結合する2つの `SELECT` 文は、同じ数の列を同じ「[ ]」で返す必要があります。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "データ型",
        "explanation": "列の数やデータ型（または互換性のある型）が一致していないと、結果セットを正しく縦に結合できないため、エラーになります。",
        "category": "集合演算子",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLでは、`NULL` 値は `COUNT(*)` の集計に「[ ]」ます。（含まれ/含まれ）",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "含まれ",
        "explanation": "`COUNT(*)` は行そのものを数えるため、列の値が `NULL` かどうかに関わらずカウントされます。`COUNT(column)` は `NULL` を除外します。",
        "category": "集計関数",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLの `LEFT JOIN` は、`LEFT [ ] JOIN` と完全に同じ意味です。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "OUTER",
        "explanation": "`OUTER` キーワードはオプションであり、省略可能です。同様に `RIGHT JOIN` と `RIGHT OUTER JOIN` も同じです。",
        "category": "JOIN",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLの `PIVOT` 演算子は、行指向のデータを「[ ]」指向のデータ（クロス集計表）に変換します。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "列",
        "explanation": "一部のデータベースシステムでサポートされており、行の値を列の見出しに変換する強力な機能です。逆の操作は `UNPIVOT` です。",
        "category": "高度なSQL",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLの `DELETE` 文は、テーブルに定義された「[ ]」を起動させることがあります。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "トリガー",
        "explanation": "テーブルに対して `ON DELETE` トリガーが定義されている場合、`DELETE` 文が実行されると、そのトリガーも自動的に起動します。",
        "category": "DML",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLの `TRUNCATE` 文では、`[ ]` 句を使って特定の行だけを削除することはできません。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "WHERE",
        "explanation": "`TRUNCATE` は常にテーブルの「すべての行」を削除し、`WHERE` 句は使えません。",
        "category": "DML",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLの `LIKE` 演算子で、大文字と小文字が区別されるかどうかは、データベースの「[ ]」設定に依存します。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "照合順序",
        "explanation": "照合順序（Collation）の設定によって、大文字と小文字を区別するか（case-sensitive）、しないか（case-insensitive）が決まります。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "一般的な（非クラスタ化）インデックスは、テーブル内のデータの物理的な格納順序を「[ ]」ません。（決定し/決定し）",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "決定し",
        "explanation": "物理的な順序を決定するのはクラスタ化インデックス（Clustered Index）です。非クラスタ化インデックスは、データとは別の場所にキーとポインタの構造を保持します。",
        "category": "DDL",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLの `MOD()` 関数と `%` 演算子は、どちらも「[ ]」を計算するために使えます。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "剰余",
        "explanation": "どちらが使えるかはデータベースシステムによりますが、同じ機能を提供します。",
        "category": "関数",
        "difficulty": "hard"
    },
    {
        "question_text": "`SELECT ... INTO new_table` のように、`SELECT` 文はデータベースの状態を「[ ]」させることがあります。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "変更",
        "explanation": "通常はデータを読み取るだけですが、`SELECT ... INTO` のように新しいテーブルを作成したり、ストアドファンクションを呼び出してその中でデータ変更が行われたりする可能性があります。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "`PRIMARY KEY` 制約と `UNIQUE` 制約は、どちらも列の値の「[ ]」性を保証します。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "一意",
        "explanation": "主な違いは、`PRIMARY KEY` はテーブルに1つしか設定できず、`NULL` を許さない点です。`UNIQUE` は複数設定でき、`NULL` を許す場合があります。",
        "category": "制約",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLは自由形式の言語なので、可読性を高めるために適切にインデントや「[ ]」を入れるのが良い習慣です。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "改行",
        "explanation": "SQLは文法的に意味を持つ場所以外では、スペースや改行を任意に入れることができます。",
        "category": "基本構文",
        "difficulty": "hard"
    },
    {
        "question_text": "`GROUP BY` 句の拡張である `[ ]` 演算子は、小計や総計の行を結果セットに追加します。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "ROLLUP",
        "explanation": "`GROUP BY ROLLUP (A, B)` は、`(A, B)`ごとの集計、`(A)`ごとの小計、そして全体の総計を一度に計算します。",
        "category": "高度なSQL",
        "difficulty": "hard"
    },
    {
        "question_text": "同じテーブルを自己結合（Self Join）する際には、必ず異なる「[ ]」を付ける必要があります。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "エイリアス",
        "explanation": "`FROM employees AS e JOIN employees AS m ON e.manager_id = m.id` のように、テーブルを区別するために異なるエイリアスを付けます。",
        "category": "JOIN",
        "difficulty": "hard"
    },
    {
        "question_text": "`CHECK` 制約は、複数の列にまたがる条件（例: `start_date <= end_date`）を定義することができますか？（はい/いいえ）",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "はい",
        "explanation": "`CHECK` 制約は行レベルでの複雑な整合性ルールを定義できます。",
        "category": "制約",
        "difficulty": "hard"
    },
    {
        "question_text": "`SELECT` 句の評価順序は、`FROM` 句や `WHERE` 句よりも「[ ]」です。（先/後）",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "後",
        "explanation": "このため、`WHERE` 句で `SELECT` 句で付けた列のエイリアスを直接使うことはできません。",
        "category": "高度なSQL",
        "difficulty": "hard"
    },
    {
        "question_text": "`ALTER TABLE ... [ ] COLUMN ...` は、既存の列のデータ型を変更するために使われます。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "MODIFY",
        "explanation": "キーワードはデータベースによって異なり、`ALTER COLUMN` や `CHANGE COLUMN` が使われることもあります。データ損失のリスクがあるため、注意が必要な操作です。",
        "category": "DDL",
        "difficulty": "hard"
    },
    {
        "question_text": "`INTERSECT` で結合する2つのクエリは、列の数と「[ ]」が一致している必要があります。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "データ型",
        "explanation": "`UNION` や `EXCEPT` と同じく、集合演算子は互換性のある結果セットに対してのみ機能します。",
        "category": "集合演算子",
        "difficulty": "hard"
    },
    {
        "question_text": "テーブル `products` から `price` が `1000` より大きい商品を選択する `WHERE` 句を完成させてください。\n`WHERE price [ ] 1000`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": ">",
        "explanation": "`>` は「より大きい」を意味する比較演算子です。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "検索結果を `id` 列の降順（大きい順）で並べ替えるには、`ORDER BY` 句の最後に何を指定しますか？\n`ORDER BY id [ ];`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "DESC",
        "explanation": "`DESC` は descending (降順) の略です。昇順の場合は `ASC` (ascending) を指定するか、何も指定しません。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "`users` テーブルに `id=3, name='Saburo'` の行を挿入する `VALUES` 句を完成させてください。\n`INSERT INTO users (id, name) [ ] (3, 'Saburo');`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "VALUES",
        "explanation": "`VALUES` 句は、`INSERT` 文で挿入する具体的な値のリストを指定します。",
        "category": "DML",
        "difficulty": "hard"
    },
    {
        "question_text": "`id` が `5` のユーザーの `age` を `30` に更新する `SET` 句を完成させてください。\n`UPDATE users [ ] age = 30 WHERE id = 5;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "SET",
        "explanation": "`SET` 句は、`UPDATE` 文でどの列をどの値に更新するかを指定します。",
        "category": "DML",
        "difficulty": "hard"
    },
    {
        "question_text": "`score` 列の最小値を求める集計関数は何ですか？\n`SELECT [ ](score) FROM results;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "MIN",
        "explanation": "`MIN()` は、数値列の最小値を計算します。",
        "category": "集計関数",
        "difficulty": "hard"
    },
    {
        "question_text": "新しいデータベースを作成する構文を完成させてください。\n`[ ] DATABASE my_database;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "CREATE",
        "explanation": "`CREATE DATABASE` 文は、新しいデータベースを作成します。",
        "category": "DDL",
        "difficulty": "hard"
    },
    {
        "question_text": "テーブル `users` の名前を `customers` に変更する構文を完成させてください。\n`ALTER TABLE users [ ] TO customers;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "RENAME",
        "explanation": "`ALTER TABLE ... RENAME TO ...` は、テーブルの名前を変更するための標準的な構文です。",
        "category": "DDL",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLで `AND` と `OR` を組み合わせる際、意図しない結果を避けるために評価順序を明示するために使う記号は何ですか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "()",
        "explanation": "括弧 `()` を使うことで、`WHERE (A OR B) AND C` のように、演算の優先順位を明確に制御できます。",
        "category": "演算子",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLで文字列を囲むために標準的に使われる記号は何ですか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "'",
        "explanation": "標準SQLでは、文字列リテラルはシングルクォーテーション `'` で囲みます。",
        "category": "基本構文",
        "difficulty": "hard"
    },
    {
        "question_text": "`users` テーブルの `name` 列と `email` 列だけを取得する `SELECT` 文を完成させてください。\n`SELECT name, [ ] FROM users;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "email",
        "explanation": "`SELECT` 句にカンマ区切りで列名をリストすることで、特定の列だけを取得できます。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "新しいビューを作成する構文を完成させてください。\n`[ ] VIEW my_view AS SELECT ...;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "CREATE",
        "explanation": "`CREATE VIEW` 文は、`SELECT` 文に基づいて新しいビューを定義します。",
        "category": "DDL",
        "difficulty": "hard"
    },
    {
        "question_text": "新しいインデックスを作成する構文を完成させてください。\n`[ ] INDEX my_index ON users (name);`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "CREATE",
        "explanation": "`CREATE INDEX` 文は、指定したテーブルの指定した列に対してインデックスを作成し、検索を高速化します。",
        "category": "DDL",
        "difficulty": "hard"
    },
    {
        "question_text": "条件 `A AND B` で、両方の条件が `TRUE` の場合にのみ全体が `TRUE` になる論理演算子は何ですか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "AND",
        "explanation": "`AND` 演算子は、すべての条件が真である場合にのみ、真を返します。",
        "category": "演算子",
        "difficulty": "hard"
    },
    {
        "question_text": "条件 `A OR B` で、どちらか一方でも `TRUE` ならば全体が `TRUE` になる論理演算子は何ですか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "OR",
        "explanation": "`OR` 演算子は、いずれかの条件が真であれば、真を返します。",
        "category": "演算子",
        "difficulty": "hard"
    },
    {
        "question_text": "条件 `NOT A` で、条件 `A` の真偽を反転させる論理演算子は何ですか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "NOT",
        "explanation": "`NOT` 演算子は、`TRUE` を `FALSE` に、`FALSE` を `TRUE` に反転させます。",
        "category": "演算子",
        "difficulty": "hard"
    },
    {
        "question_text": "`users` テーブルから `id` が `10` の行を「除く」すべての行を取得する条件式を完成させてください。\n`WHERE id [ ] 10`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "<>",
        "explanation": "`<>` は「等しくない」を意味する比較演算子です。多くのデータベースでは `!=` も同じ意味で使えます。",
        "category": "演算子",
        "difficulty": "hard"
    },
    {
        "question_text": "トランザクションを開始するために、いくつかのデータベースで使われるキーワードは何ですか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "BEGIN",
        "explanation": "`BEGIN TRANSACTION` または単に `BEGIN` でトランザクションを開始します。ここから `COMMIT` または `ROLLBACK` までの処理が一つの単位となります。",
        "category": "TCL",
        "difficulty": "hard"
    },
    {
        "question_text": "テーブルの列にデフォルト値を設定する制約を完成させてください。\n`CREATE TABLE products ( price INT [ ] 0 );`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "DEFAULT",
        "explanation": "`DEFAULT` 制約は、`INSERT` 時に値が指定されなかった場合に、自動的に設定される値を定義します。",
        "category": "制約",
        "difficulty": "hard"
    },
    {
        "question_text": "`orders` テーブルの `user_id` 列が、`users` テーブルの `id` 列を参照する外部キー制約を定義するキーワードは何ですか？\n`FOREIGN KEY (user_id) [ ] users(id)`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "REFERENCES",
        "explanation": "`REFERENCES` キーワードは、外部キーがどのテーブルのどの列を参照するかを指定します。",
        "category": "制約",
        "difficulty": "hard"
    },
    {
        "question_text": "`SELECT` 文の結果に `total_price` という別名を付ける構文を完成させてください。\n`SELECT price * quantity [ ] total_price FROM order_details;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "AS",
        "explanation": "`AS` キーワードを使って、計算結果の列や元の列に分かりやすい別名（エイリアス）を付けることができます。",
        "category": "基本構文",
        "difficulty": "hard"
    },
    {
        "question_text": "`JOIN` でテーブルを結合する際、結合条件を指定するために使う句は何ですか？\n`... JOIN orders [ ] users.id = orders.user_id;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "ON",
        "explanation": "`ON` 句は、どの列のどの値が一致した場合にテーブルを結合するか、というルールを定義します。",
        "category": "JOIN",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLで複数行にわたるコメントを記述するために、コメントの開始と終了を示す記号は何と何ですか？（開始記号,終了記号 の形式で）",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "/*,*/",
        "explanation": "`/*` と `*/` で囲まれた範囲が複数行のコメントとして扱われます。一行コメントは `--` です。",
        "category": "基本構文",
        "difficulty": "hard"
    },
    {
        "question_text": "`users` テーブルと `departments` テーブルがあります。`users` テーブルのすべての行を表示しつつ、部署名も表示する結合は何ですか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "LEFT JOIN",
        "explanation": "`FROM users LEFT JOIN departments ON ...` とすることで、部署に所属していないユーザー（`departments` に対応する行がない）も結果に含まれます。",
        "category": "JOIN",
        "difficulty": "hard"
    },
    {
        "question_text": "データベースからすべての権限をユーザーから剥奪するには、`[ ] ALL PRIVILEGES FROM 'user'@'localhost';` のように書きます。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "REVOKE",
        "explanation": "`REVOKE` 文は、`GRANT` で与えられた権限を取り消すために使用します。",
        "category": "DCL",
        "difficulty": "hard"
    },
    {
        "question_text": "`price` 列のデータ型を `INTEGER` から `DECIMAL(10, 2)` に変更する構文を完成させてください。\n`ALTER TABLE products [ ] COLUMN price DECIMAL(10, 2);`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "MODIFY",
        "explanation": "既存の列の定義を変更するには `ALTER TABLE ... MODIFY COLUMN ...` を使います。キーワードは `ALTER COLUMN` など、データベースによって異なる場合があります。",
        "category": "DDL",
        "difficulty": "hard"
    },
    {
        "question_text": "文字列 `'Pico'` の文字数を返す関数は何ですか？ `[ ]('Pico')`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "LENGTH",
        "explanation": "多くのデータベースでは `LENGTH()` または `LEN()` が文字列の長さをバイト数または文字数で返します。",
        "category": "関数",
        "difficulty": "hard"
    },
    {
        "question_text": "文字列 `' apple '` の先頭の空白だけを取り除く関数は何ですか？ `[ ](' apple ')`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "LTRIM",
        "explanation": "`LTRIM` (Left Trim) は先頭の空白を、`RTRIM` (Right Trim) は末尾の空白を、`TRIM` は両方の空白を取り除きます。",
        "category": "関数",
        "difficulty": "hard"
    },
    {
        "question_text": "数値 `123.456` を小数点以下第1位で四捨五入する関数を完成させてください。\n`[ ](123.456, 1)`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "ROUND",
        "explanation": "`ROUND(number, digits)` は、数値を指定した小数点以下の桁数に丸めます。",
        "category": "関数",
        "difficulty": "hard"
    },
    {
        "question_text": "`3` の `4` 乗（`81`）を計算する関数は何ですか？ `[ ](3, 4)`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "POWER",
        "explanation": "`POWER(base, exponent)` は、`base` の `exponent` 乗を計算します。",
        "category": "関数",
        "difficulty": "hard"
    },
    {
        "question_text": "現在の日付だけを取得する関数またはキーワードは何ですか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "CURRENT_DATE",
        "explanation": "`CURRENT_DATE` は、実行された時点の日付を返します。時刻も必要な場合は `CURRENT_TIMESTAMP` を使います。",
        "category": "関数",
        "difficulty": "hard"
    },
    {
        "question_text": "`SELECT` 文の結果セットを一時的に `cte_name` という名前で定義する句は何ですか？ `[ ] cte_name AS (SELECT ...)`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "WITH",
        "explanation": "`WITH` 句は共通テーブル式（CTE）を定義します。複雑なクエリを分割して可読性を高めるのに役立ちます。",
        "category": "高度なSQL",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLで `score` が `NULL` でない行だけを数えるには `COUNT([ ])` と書きます。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "score",
        "explanation": "`COUNT(column_name)` は、その列の値が `NULL` でない行の数を数えます。すべての行を数える `COUNT(*)` とは挙動が異なります。",
        "category": "集計関数",
        "difficulty": "hard"
    },
    {
        "question_text": "トランザクションのACID特性の「A」は何を意味しますか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "原子性",
        "explanation": "原子性 (Atomicity) は、トランザクション内の処理が「すべて実行される」か「まったく実行されない」かのどちらかであることを保証します。",
        "category": "TCL",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLで、列の値が一意であることを保証する制約は `PRIMARY KEY` と `[ ]` です。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "UNIQUE",
        "explanation": "`UNIQUE` 制約は、主キーと同様に値の重複を許しませんが、テーブルに複数設定できるなどの違いがあります。",
        "category": "制約",
        "difficulty": "hard"
    },
    {
        "question_text": "`ORDER BY` 句で、`NULL` 値を常に最後に表示させたい場合、`NULLS [ ]` というキーワードを追加します（一部のDB）。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "LAST",
        "explanation": "逆に最初に表示させたい場合は `NULLS FIRST` を使います。`NULL` のデフォルトのソート順はデータベースに依存するため、明示的に指定するのが安全です。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLの `[ ]` 演算子は、サブクエリが1行以上の行を返す場合に `True` を返します。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "EXISTS",
        "explanation": "`WHERE EXISTS (SELECT ...)` のように使い、関連するデータが存在するかどうかを効率的にチェックするのに便利です。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "`price` 列と `tax` 列の合計を計算する `SELECT` 文を完成させてください。\n`SELECT price [ ] tax FROM products;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "+",
        "explanation": "`+`, `-`, `*`, `/` といった基本的な算術演算子は、`SELECT` 句の中で列に対して直接使うことができます。",
        "category": "演算子",
        "difficulty": "hard"
    },
    {
        "question_text": "テーブル `A` と `B` の `INNER JOIN` は、両方のテーブルに共通するキーを持つ行だけを返します。この結合を図で表すと「[ ]」の部分になります。（和集合/積集合）",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "積集合",
        "explanation": "`INNER JOIN` は、2つのテーブルの共通部分（積集合）を抽出する操作と考えることができます。",
        "category": "JOIN",
        "difficulty": "hard"
    },
    {
        "question_text": "可変長の文字列を格納するのに適したデータ型は `CHAR` ではなく `[ ]` です。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "VARCHAR",
        "explanation": "`VARCHAR` (Variable-length Character) は、実際のデータ長に応じたストレージを消費するため、効率的です。`CHAR` は固定長です。",
        "category": "データ型",
        "difficulty": "hard"
    },
    {
        "question_text": "クエリのパフォーマンスを分析するために、データベースがクエリをどのように実行するかという内部的な手順（「[ ]」計画）を確認します。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "実行",
        "explanation": "実行計画（Execution Plan）は、`EXPLAIN` などのコマンドで確認でき、インデックスが使われているかなどを分析するのに不可欠です。",
        "category": "高度なSQL",
        "difficulty": "hard"
    },
    {
        "question_text": "文字列の比較やソートのルール（大文字小文字の区別など）を定義するものを「[ ]」（照合順序）と呼びます。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "Collation",
        "explanation": "照合順序（Collation）は、データベースや列ごとに設定でき、`_ci` (case-insensitive) や `_cs` (case-sensitive) のように、大文字小文字を区別するかどうかなどを制御できます。",
        "category": "データベース設計",
        "difficulty": "hard"
    },
    {
        "question_text": "画像や音声などのバイナリデータを格納するためのデータ型を、英語4文字の略称で何と言いますか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "BLOB",
        "explanation": "`BLOB` は Binary Large Object の略です。大量のテキストデータを格納する `CLOB` (Character Large Object) と対比されます。",
        "category": "データ型",
        "difficulty": "hard"
    },
    {
        "question_text": "`ORDER BY` 句で何も指定しない場合、デフォルトのソート順序は「[ ]」です。（昇順/降順）",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "昇順",
        "explanation": "デフォルトは昇順 (`ASC`) です。降順にしたい場合は、明示的に `DESC` を指定する必要があります。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "データベース内のすべてのオブジェクト（テーブル、ビューなど）を完全に削除する構文を完成させてください。\n`[ ] DATABASE my_database;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "DROP",
        "explanation": "`DROP DATABASE` は、データベースとその中のすべてのオブジェクトを完全に削除する、非常に強力で危険なコマンドです。",
        "category": "DDL",
        "difficulty": "hard"
    },
    {
        "question_text": "`SELECT` 文で `IN` 演算子のリストにサブクエリの結果を指定することはできますか？（はい/いいえ）",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "はい",
        "explanation": "`WHERE user_id IN (SELECT id FROM users WHERE is_active = TRUE)` のように、サブクエリを使って動的にリストを作成することができます。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "`GROUP_CONCAT()` (MySQL) や `STRING_AGG()` (PostgreSQL) は、グループ化された複数の行の文字列を、一つの文字列に「[ ]」する集計関数です。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "連結",
        "explanation": "例えば、各ユーザーが持つタグをカンマ区切りの一つの文字列としてリストアップする、といった場合に便利です。",
        "category": "集計関数",
        "difficulty": "hard"
    },
    {
        "question_text": "トランザクション内に中間的な復帰ポイントを設定するコマンドは何ですか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "SAVEPOINT",
        "explanation": "長いトランザクションの一部だけを取り消したい場合に `ROLLBACK TO SAVEPOINT` を使うことで、トランザクション全体をロールバックせずに済みます。",
        "category": "TCL",
        "difficulty": "hard"
    },
    {
        "question_text": "`ISNULL()` (SQL Server) や `IFNULL()` (MySQL) と同じ機能を持ち、標準SQLで定義されている関数は何ですか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "COALESCE",
        "explanation": "これらの関数は、値が `NULL` の場合に代替値を返します。`COALESCE` は複数の引数を取れるため、より汎用性が高いです。",
        "category": "関数",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLの `EXPLAIN` コマンドは、クエリの「[ ]」計画を表示します。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "実行",
        "explanation": "`EXPLAIN` は、データベースがそのクエリをどのように実行するかという内部的な手順を表示します。パフォーマンスチューニングに不可欠なツールです。",
        "category": "高度なSQL",
        "difficulty": "hard"
    },
    {
        "question_text": "ユーザーごとにテーブルへのアクセス権限を細かく制御するのは、「[ ]」（データ制御言語）の役割です。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "DCL",
        "explanation": "`GRANT` や `REVOKE` といったDCLを使って、ユーザーごとにテーブルや列へのアクセス権限を制御します。",
        "category": "DCL",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLで `!=` と同じ「等しくない」を意味する、もう一つの比較演算子は何ですか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "<>",
        "explanation": "`<>` は標準SQLで定義されていますが、多くのデータベースシステムでは `!=` も同じ意味でサポートされています。",
        "category": "演算子",
        "difficulty": "hard"
    },
    {
        "question_text": "リレーショナルデータベースではない、ドキュメント指向やキーバリュー型のデータベースを総称して「[ ]」データベースと呼びます。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "NoSQL",
        "explanation": "NoSQL (Not only SQL) データベースは、柔軟なデータ構造を持つことが多く、大規模な分散システムで利用されることが多いです。",
        "category": "データベースの種類",
        "difficulty": "hard"
    },
    {
        "question_text": "`SELECT` 文の問い合わせ結果を、別のテーブルに直接挿入する構文を完成させてください。\n`[ ] INTO new_table SELECT * FROM old_table;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "INSERT",
        "explanation": "`INSERT INTO ... SELECT ...` という構文は、バックアップテーブルの作成や、データの集計結果を新しいテーブルに保存する際などに便利です。",
        "category": "DML",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLの `CURRENT_DATE` は日付のみを返しますが、時刻のみを返す関数は何ですか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "CURRENT_TIME",
        "explanation": "`CURRENT_TIME` は現在時刻（時、分、秒）を返します。日付と時刻の両方が必要な場合は `CURRENT_TIMESTAMP` を使います。",
        "category": "関数",
        "difficulty": "hard"
    },
    {
        "question_text": "単一のテーブルに基づき、集計や `DISTINCT` を含まないなど、特定の条件を満たすビューを「[ ]」ビューと呼び、データの更新が可能です。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "更新可能",
        "explanation": "更新可能ビュー（Updatable View）に対して `INSERT` や `UPDATE` を行うと、元のテーブルが更新されます。",
        "category": "DDL",
        "difficulty": "hard"
    },
    {
        "question_text": "すべてのテーブルに必ず主キーを設定する必要がありますか？（はい/いいえ）",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "いいえ",
        "explanation": "主キーを設定しなくてもテーブルは作成できますが、リレーショナルデータベースの設計上、各行を一意に識別できる主キーを設定することが強く推奨されます。",
        "category": "制約",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLの `HAVING` 句は、`WHERE` 句の代わりとして使えますか？（はい/いいえ）",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "いいえ",
        "explanation": "役割が明確に異なります。`WHERE` は行レベルでフィルタリングし、`HAVING` はグループ化後の集計結果でフィルタリングします。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLの `DELETE` 文で `WHERE` 句を省略するとどうなりますか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "すべての行が削除される",
        "explanation": "エラーにはならず、テーブルのすべての行が削除されてしまうため、非常に危険な操作です。",
        "category": "DML",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLの `SELECT` 句で、`users.*` のようにテーブル名を指定してすべての列を選択することはできますか？（はい/いいえ）",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "はい",
        "explanation": "複数のテーブルをJOINする場合に、どちらのテーブルの列かを明確にするため `SELECT users.*, orders.order_date FROM ...` のように使われます。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLの `LAG()` や `LEAD()` は、現在の行の前後の行のデータを取得できる、何という種類の関数ですか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "ウィンドウ関数",
        "explanation": "ウィンドウ関数を使うと、`GROUP BY` で行を集約することなく、行をまたいだ計算（前期比の計算など）ができます。",
        "category": "高度なSQL",
        "difficulty": "hard"
    },
    {
        "question_text": "`UNION` で結合するクエリの `ORDER BY` 句は、どの `SELECT` 文の後に記述しますか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "最後のSELECT文",
        "explanation": "`ORDER BY` 句は、`UNION` で結合された最終的な結果セット全体に対して適用されるため、最後の `SELECT` 文の後に一度だけ記述します。",
        "category": "集合演算子",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLで `age` が `10`, `20`, `30` のいずれでも「ない」行を検索する条件式を完成させてください。\n`WHERE age [ ] IN (10, 20, 30)`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "NOT",
        "explanation": "`NOT IN` を使うことで、指定したリストに含まれない値を持つ行を効率的に検索できます。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "`LEFT JOIN` の基準となる、常に行がすべて結果に含まれるテーブルはどちらですか？（左側/右側）",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "左側",
        "explanation": "`LEFT JOIN` は左側のテーブルを主軸とし、それに対応する右側のテーブルのデータを結合します。対応がなければ右側は `NULL` になります。",
        "category": "JOIN",
        "difficulty": "hard"
    },
    {
        "question_text": "データベースのパフォーマンスを向上させるために、クエリオプティマイザが参照する、データの分布などに関する統計情報を何と呼びますか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "統計情報",
        "explanation": "統計情報（Statistics）が古いと、非効率な実行計画が選択されてしまうことがあります。そのため、定期的な更新が重要です。",
        "category": "高度なSQL",
        "difficulty": "hard"
    },
    {
        "question_text": "`NULL` 値を含む列に対して `AVG()` を実行すると、`NULL` はどのように扱われますか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "無視される",
        "explanation": "`AVG()` をはじめ、ほとんどの集計関数は `NULL` 値を計算の対象から除外します。分母の数にも含まれません。",
        "category": "集計関数",
        "difficulty": "hard"
    },
    {
        "question_text": "テーブル `A` と `B` があります。`A` には存在するが `B` には存在しない行を取得する集合演算子は何ですか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "EXCEPT",
        "explanation": "`A EXCEPT B` は、Aの差集合（`A - B`）を計算します。Oracleでは `MINUS` を使います。",
        "category": "集合演算子",
        "difficulty": "hard"
    },
    {
        "question_text": "主キーは、`NOT NULL` と `[ ]` という2つの制約を組み合わせたものと考えることができます。",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "UNIQUE",
        "explanation": "主キーは、テーブル内の行を一意に識別するためのものであり、その値は `NULL` であってはならず、かつ重複も許されません。",
        "category": "制約",
        "difficulty": "hard"
    },
    {
        "question_text": "`SELECT * FROM users;` と `SELECT * from users;` のように、SQLキーワードの大文字と小文字は区別されますか？（はい/いいえ）",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "いいえ",
        "explanation": "SQLキーワードは通常、大文字と小文字を区別しません。ただし、可読性のために大文字で書くスタイルが一般的です。",
        "category": "基本構文",
        "difficulty": "hard"
    },
    {
        "question_text": "データベーストランザクションが持つべき4つの性質（原子性、一貫性、独立性、永続性）を総称して何と呼びますか？（アルファベット4文字）",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "ACID",
        "explanation": "ACIDは、Atomicity, Consistency, Isolation, Durability の頭文字で、信頼性の高いトランザクションシステムの要件とされています。",
        "category": "TCL",
        "difficulty": "hard"
    },
    {
        "question_text": "`SELECT` 文で、すべての行を取得する代わりに、ランダムに10%の行をサンプリングする、といった機能を持つ句は何ですか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "TABLESAMPLE",
        "explanation": "巨大なテーブルのデータ分布を高速に把握したい場合などに便利です。ただし、すべてのデータベースでサポートされているわけではありません。",
        "category": "高度なSQL",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLで、`'abc'` と `'abc  '` のように末尾の空白が異なる文字列を `=` で比較すると、結果はどうなりますか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "等しい",
        "explanation": "標準SQLでは、短い方の文字列が長い方の長さに合うように空白でパディングされてから比較されるため、この2つは等しいと評価されます。",
        "category": "基本構文",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLの `SUM()` 関数は、`NULL` 値を `0` として扱って合計を計算する。",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "いいえ",
        "explanation": "`SUM()` をはじめとするほとんどの集計関数は、計算の対象から `NULL` 値を完全に無視（除外）します。",
        "category": "集計関数",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLの `ROLLUP` 演算子は、`GROUP BY` 句で指定された列の階層的な小計と総計を生成する。",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "はい",
        "explanation": "`GROUP BY ROLLUP (A, B)` は、`(A, B)`ごとの集計、`(A)`ごとの小計、そして全体の総計を一度に計算します。",
        "category": "高度なSQL",
        "difficulty": "hard"
    },
    {
        "question_text": "`ON DELETE SET NULL` は、参照整合性を保つためのどのような制約の一部ですか？",
        "choice_a": "主キー制約",
        "choice_b": "外部キー制約",
        "choice_c": "UNIQUE制約",
        "choice_d": "CHECK制約",
        "correct_answer": "b",
        "explanation": "これは外部キー制約のオプションで、参照先の親レコードが削除された場合に、参照元の外部キー列の値を `NULL` に設定する動作を定義します。",
        "category": "制約",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLの `CUBE` 演算子は、`GROUP BY` で指定された列のすべての可能な組み合わせの小計を生成する。",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "はい",
        "explanation": "`GROUP BY CUBE (A, B)` は、`(A, B)`, `(A)`, `(B)`, `()` のすべての組み合わせで集計を行います。`ROLLUP` よりも多くの集計結果を生成します。",
        "category": "高度なSQL",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLの `IS` 演算子は、`IS NULL` と `IS NOT NULL` という形式でしか使えませんか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "b",
        "explanation": "標準SQLでは `IS TRUE`, `IS FALSE`, `IS UNKNOWN` のように、ブール値や三値論理の真理値との比較にも使用されます。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLの `ALTER TABLE` は、テーブル名の変更も行うことができますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "`ALTER TABLE old_name RENAME TO new_name;` のような構文でテーブル名を変更します。",
        "category": "DDL",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLの `BOOLEAN` (または `BOOL`) データ型は、`TRUE` と `FALSE` の2つの値しか取れない。",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "b",
        "explanation": "SQLの論理体系は三値論理に基づいているため、`NULL` との比較の結果として `UNKNOWN` という第3の状態も取り得ます。",
        "category": "データ型",
        "difficulty": "hard"
    },
    {
        "question_text": "`REVOKE` 文は、`GRANT` 文で与えた権限を取り消すために使用します。",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "`GRANT` と `REVOKE` は、データベースのアクセス制御を行うためのDCL（データ制御言語）です。",
        "category": "DCL",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLの `CURRENT_USER` は、現在データベースに接続しているユーザーの名前を返す関数です。",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "監査ログなどで、誰が操作を行ったかを記録するのに使われます。",
        "category": "関数",
        "difficulty": "hard"
    },
    {
        "question_text": "すべてのリレーショナルデータベースは、SQLを唯一の問い合わせ言語として使用しますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "b",
        "explanation": "SQLがデファクトスタンダードですが、一部のデータベースは独自の問い合わせ言語もサポートしています。",
        "category": "基本構文",
        "difficulty": "hard"
    },
    {
        "question_text": "`ON DELETE SET NULL` は、どの制約で使われるオプションですか？",
        "choice_a": "主キー制約",
        "choice_b": "外部キー制約",
        "choice_c": "UNIQUE制約",
        "choice_d": "CHECK制約",
        "correct_answer": "b",
        "explanation": "これは外部キー制約のオプションで、参照先の親レコードが削除された場合に、参照元の外部キー列の値を `NULL` に設定する動作を定義します。",
        "category": "制約",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLで `INTEGER` 型と `FLOAT` 型を足し算した場合、結果の型はどうなりますか？",
        "choice_a": "INTEGER",
        "choice_b": "FLOAT",
        "choice_c": "エラー",
        "choice_d": "VARCHAR",
        "correct_answer": "b",
        "explanation": "異なる数値型を演算する場合、通常はより表現範囲の広い（精度の高い）型に暗黙的に変換されます。この場合、結果は `FLOAT` またはそれに類する型になります。",
        "category": "データ型",
        "difficulty": "hard"
    },
    {
        "question_text": "ウィンドウ関数の `LAG()` は、現在の行より「[ ]」の行の値を取得します。",
        "choice_a": "前",
        "choice_b": "後",
        "choice_c": "最初",
        "choice_d": "最後",
        "correct_answer": "a",
        "explanation": "`LAG()` は現在の行より「前」の行のデータを取得します。「後」の行のデータを取得するのは `LEAD()` 関数です。",
        "category": "高度なSQL",
        "difficulty": "hard"
    },
    {
        "question_text": "`UNION` で結合する2つの `SELECT` 文は、同じ数の列を同じ「[ ]」で返す必要があります。",
        "choice_a": "列名",
        "choice_b": "データ型",
        "choice_c": "順序",
        "choice_d": "主キー",
        "correct_answer": "b",
        "explanation": "列の数やデータ型（または互換性のある型）が一致していないと、結果セットを正しく縦に結合できないため、エラーになります。",
        "category": "集合演算子",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLでは、`NULL` 値は `COUNT(*)` の集計に「[ ]」ます。",
        "choice_a": "含まれ",
        "choice_b": "含まれ",
        "choice_c": "場合による",
        "choice_d": "エラーになる",
        "correct_answer": "a",
        "explanation": "`COUNT(*)` は行そのものを数えるため、列の値が `NULL` かどうかに関わらずカウントされます。`COUNT(column)` は `NULL` を除外します。",
        "category": "集計関数",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLの `LEFT JOIN` は、`LEFT [ ] JOIN` と完全に同じ意味です。",
        "choice_a": "INNER",
        "choice_b": "OUTER",
        "choice_c": "CROSS",
        "choice_d": "SELF",
        "correct_answer": "b",
        "explanation": "`OUTER` キーワードはオプションであり、省略可能です。同様に `RIGHT JOIN` と `RIGHT OUTER JOIN` も同じです。",
        "category": "JOIN",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLの `PIVOT` 演算子は、行指向のデータを「[ ]」指向のデータ（クロス集計表）に変換します。",
        "choice_a": "列",
        "choice_b": "キー",
        "choice_c": "値",
        "choice_d": "インデックス",
        "correct_answer": "a",
        "explanation": "一部のデータベースシステムでサポートされており、行の値を列の見出しに変換する強力な機能です。逆の操作は `UNPIVOT` です。",
        "category": "高度なSQL",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLの `DELETE` 文は、テーブルに定義された「[ ]」を起動させることがあります。",
        "choice_a": "トリガー",
        "choice_b": "インデックス",
        "choice_c": "シーケンス",
        "choice_d": "ビュー",
        "correct_answer": "a",
        "explanation": "テーブルに対して `ON DELETE` トリガーが定義されている場合、`DELETE` 文が実行されると、そのトリガーも自動的に起動します。",
        "category": "DML",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLの `TRUNCATE` 文では、`[ ]` 句を使って特定の行だけを削除することはできません。",
        "choice_a": "WHERE",
        "choice_b": "HAVING",
        "choice_c": "GROUP BY",
        "choice_d": "ORDER BY",
        "correct_answer": "a",
        "explanation": "`TRUNCATE` は常にテーブルの「すべての行」を削除し、`WHERE` 句は使えません。",
        "category": "DML",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLの `LIKE` 演算子で、大文字と小文字が区別されるかどうかは、データベースの「[ ]」設定に依存します。",
        "choice_a": "照合順序",
        "choice_b": "文字コード",
        "choice_c": "バージョン",
        "choice_d": "ストレージエンジン",
        "correct_answer": "a",
        "explanation": "照合順序（Collation）の設定によって、大文字と小文字を区別するか（case-sensitive）、しないか（case-insensitive）が決まります。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "テーブル `T` が空の場合、`SELECT AVG(score) FROM T` は何を返しますか？",
        "choice_a": "0",
        "choice_b": "エラー",
        "choice_c": "NULL",
        "choice_d": "空のセット",
        "correct_answer": "c",
        "explanation": "`COUNT` 以外のほとんどの集計関数は、集計対象の行が存在しない場合、`0` ではなく `NULL` を返します。これはよくある勘違いです。",
        "category": "ひっかけ",
        "difficulty": "hard"
    },
    {
        "question_text": "`WHERE age = 10 OR age = 20 AND gender = 'M'` という条件式は、どのように解釈されますか？",
        "choice_a": "(age = 10 OR age = 20) AND gender = 'M'",
        "choice_b": "age = 10 OR (age = 20 AND gender = 'M')",
        "choice_c": "左から順に評価される",
        "choice_d": "構文エラーになる",
        "correct_answer": "b",
        "explanation": "SQLでは `AND` 演算子は `OR` 演算子よりも優先順位が高いためです。「年齢が10のすべての人」または「年齢が20の男性」が対象となり、意図しない結果になることがあります。",
        "category": "ひっかけ",
        "difficulty": "hard"
    },
    {
        "question_text": "`NOT IN (サブクエリ)` を使う際に、サブクエリの結果に `NULL` が1行でも含まれていると、クエリ全体の結果はどうなりますか？",
        "choice_a": "NULL を除外して判定される",
        "choice_b": "`NULL` を `0` として判定される",
        "choice_c": "常に何も返さない（空の結果セットになる）",
        "choice_d": "エラーになる",
        "correct_answer": "c",
        "explanation": "これは有名なSQLの罠です。`val NOT IN (1, NULL)` は `val <> 1 AND val <> NULL` と評価されますが、`val <> NULL` の結果が常に `UNKNOWN` となるため、全体の条件が `True` になることはありません。",
        "category": "ひっかけ",
        "difficulty": "hard"
    },
    {
        "question_text": "`LEFT JOIN` を使ったクエリで、左テーブルの行をフィルタリングしたい場合、その条件を `WHERE` 句に書くとどうなりますか？",
        "choice_a": "意図通りに左テーブルの行がフィルタリングされる",
        "choice_b": "右テーブルの行がフィルタリングされる",
        "choice_c": "エラーになる",
        "choice_d": "結果的に `INNER JOIN` と同じになってしまうことがある",
        "correct_answer": "d",
        "explanation": "`WHERE` 句は `JOIN` が完了した後に適用されるため、`NULL` で埋められた行が条件（例: `WHERE right_table.col IS NOT NULL`）によって除外され、`INNER JOIN` と同じ結果になることがあります。結合前にフィルタしたい場合は `ON` 句に条件を追加します。",
        "category": "ひっかけ",
        "difficulty": "hard"
    },
    {
        "question_text": "`COUNT(column)` と `COUNT(*)` の主な違いは何ですか？",
        "choice_a": "`COUNT(*)` の方が常に高速である",
        "choice_b": "`COUNT(column)` は `NULL` 値を数えないが、`COUNT(*)` は数える",
        "choice_c": "`COUNT(*)` は主キー列のみを数える",
        "choice_d": "機能的な違いはない",
        "correct_answer": "b",
        "explanation": "`COUNT(column)` は指定された列の値が `NULL` でない行の数を返します。一方、`COUNT(*)` は行そのものを数えるため、`NULL` の有無に関わらずテーブルの総行数を返します。",
        "category": "ひっかけ",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLにおいて `NULLIF(expr1, expr2)` 関数はどのような値を返しますか？",
        "choice_a": "`expr1` と `expr2` が等しい場合に `NULL` を、等しくない場合に `expr1` を返す",
        "choice_b": "`expr1` が `NULL` の場合に `expr2` を返す",
        "choice_c": "`expr1` と `expr2` が両方 `NULL` の場合に `True` を返す",
        "choice_d": "`expr1` と `expr2` のうち `NULL` でない方を返す",
        "correct_answer": "a",
        "explanation": "ゼロ除算エラーを避けるために `AVG(price / NULLIF(quantity, 0))` のように、分母がゼロの場合に `NULL` に変換する、といった用途で使われます。",
        "category": "関数",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLで文字列 `'abc'` と `'abc  '` (末尾に空白) を `=` で比較した場合、標準SQLではどのような結果になりますか？",
        "choice_a": "等しいと評価される",
        "choice_b": "等しくないと評価される",
        "choice_c": "エラーになる",
        "choice_d": "データベースの設定に依存する",
        "correct_answer": "a",
        "explanation": "標準SQLの比較ルールでは、短い方の文字列が長い方の長さに合うように空白でパディング（埋められて）から比較されるため、この2つは等しいと評価されます。",
        "category": "ひっかけ",
        "difficulty": "hard"
    },
    {
        "question_text": "次のうち、DDL（データ定義言語）ではないコマンドはどれですか？",
        "choice_a": "CREATE",
        "choice_b": "ALTER",
        "choice_c": "GRANT",
        "choice_d": "DROP",
        "correct_answer": "c",
        "explanation": "`GRANT` はユーザーに権限を付与するコマンドで、DCL（データ制御言語）に分類されます。",
        "category": "SQLの分類",
        "difficulty": "hard"
    },
    {
        "question_text": "ビュー（VIEW）に対する `ORDER BY` 句の扱いで正しいものはどれですか？",
        "choice_a": "ビューの `CREATE` 文に `ORDER BY` を含めると、ビューを `SELECT` した際に常にその順序で返される",
        "choice_b": "ビューの `CREATE` 文に `ORDER BY` は含めることができない（一部例外を除く）",
        "choice_c": "ビューを `SELECT` する際に `ORDER BY` は使えない",
        "choice_d": "ビューは常に主キーでソートされる",
        "correct_answer": "b",
        "explanation": "リレーショナルモデルではテーブル（ビューも含む）に行の順序はないため、通常ビュー定義に `ORDER BY` は含められません。順序が必要な場合は、ビューを `SELECT` する側で `ORDER BY` を指定します。",
        "category": "ひっかけ",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】プレイヤー `'Hero'` が新しいアイテム `'Potion'` を手に入れました。`inventory` テーブルにこの情報を追加する `INSERT` 文を完成させてください。\n`INSERT INTO inventory (player_name, item_name, quantity) [ ] ('Hero', 'Potion', 1);`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "VALUES",
        "explanation": "新しい行を挿入するには `INSERT INTO ... VALUES ...` という構文を使います。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】プレイヤー `'Hero'` が持っている `'Potion'` の数を1つ増やします。`inventory` テーブルを更新する `UPDATE` 文を完成させてください。\n`UPDATE inventory SET quantity = quantity + 1 [ ] player_name = 'Hero' AND item_name = 'Potion';`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "WHERE",
        "explanation": "`UPDATE` 文では `WHERE` 句で更新対象の行を正確に指定することが非常に重要です。`WHERE` を忘れると、すべてのアイテムの `quantity` が増えてしまいます。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】レベル `50` 以上のすべてのプレイヤーの名前を `players` テーブルから検索する `SELECT` 文を完成させてください。\n`SELECT name FROM players WHERE [ ] >= 50;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "level",
        "explanation": "`SELECT` で列を指定し、`FROM` でテーブルを指定し、`WHERE` で条件を指定するのが検索の基本です。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】`players` テーブルと `guilds` テーブルがあります。各プレイヤーの名前と、そのプレイヤーが所属するギルドの名前を表示するために、`guild_id` で2つのテーブルを結合してください。\n`SELECT p.name, g.name FROM players AS p [ ] JOIN guilds AS g ON p.guild_id = g.id;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "INNER",
        "explanation": "`INNER JOIN` を使うことで、両方のテーブルに関連情報が存在するプレイヤー（＝ギルドに所属しているプレイヤー）だけを抽出できます。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】`boss_hp` テーブルのボスの残りHPが `0` 以下になったら、`is_defeated` 列を `TRUE` に更新する処理を自動的に行いたいです。このようなデータベースの仕組みを何と呼びますか？",
        "choice_a": "ビュー (VIEW)",
        "choice_b": "プロシージャ (PROCEDURE)",
        "choice_c": "トリガー (TRIGGER)",
        "choice_d": "シーケンス (SEQUENCE)",
        "correct_answer": "c",
        "explanation": "トリガーは、`INSERT`, `UPDATE`, `DELETE` といった特定のイベントが発生した際に、自動的に実行される処理を定義する仕組みです。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】すべてのプレイヤーの平均レベルを計算する `SELECT` 文を完成させてください。\n`SELECT [ ](level) FROM players;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "AVG",
        "explanation": "`AVG()` は平均値を計算する集計関数です。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】各ギルド（`guild_name`）に所属するプレイヤーの人数を数える `SELECT` 文を完成させてください。\n`SELECT guild_name, COUNT(*) FROM players [ ] BY guild_name;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "GROUP",
        "explanation": "`GROUP BY` 句を使うことで、`guild_name` ごとにグループ化し、それぞれのグループの行数を `COUNT(*)` で数えることができます。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】プレイヤー `'Hero'` がゲームからキャラクターを削除しました。`players` テーブルから対応する行を削除する `DELETE` 文を完成させてください。\n`DELETE FROM players WHERE name = '[ ]';`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "Hero",
        "explanation": "`DELETE` 文では `WHERE` 句で削除対象の行を正確に指定します。文字列の値はシングルクォーテーションで囲みます。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】アイテム `'Sword'` または `'Shield'` を持っているすべてのプレイヤーを検索する `WHERE` 句を完成させてください。\n`WHERE item_name [ ] ('Sword', 'Shield');`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "IN",
        "explanation": "`IN` 演算子を使うと、複数の `OR` 条件を簡潔に記述できます。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】最もレベルが高いプレイヤートップ3の名前とレベルを降順で取得する `SELECT` 文を完成させてください。\n`SELECT name, level FROM players ORDER BY level [ ] LIMIT 3;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "DESC",
        "explanation": "`ORDER BY` で `DESC` を指定すると降順（大きい順）に並べ替えられ、`LIMIT` で取得する行数を制限できます。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "`CHAR(10)` 型の列に `'abc'` という文字列を格納した場合、実際に格納される値はどうなりますか？",
        "choice_a": "'abc'",
        "choice_b": "'abc' の後に7つの空白が続く文字列",
        "choice_c": "エラーになる",
        "choice_d": "データベースに依存する",
        "correct_answer": "b",
        "explanation": "`CHAR` は固定長文字列なので、定義された長さに満たない場合は、残りの部分が空白文字で埋められます（パディングされます）。",
        "category": "ひっかけ",
        "difficulty": "hard"
    },
    {
        "question_text": "次のうち、ウィンドウ関数ではないものはどれですか？",
        "choice_a": "ROW_NUMBER()",
        "choice_b": "LAG()",
        "choice_c": "SUM()",
        "choice_d": "RANK()",
        "correct_answer": "c",
        "explanation": "`SUM()` は通常、`GROUP BY` と共に使われる集計関数ですが、`SUM() OVER (...)` のように `OVER` 句を伴うことでウィンドウ関数としても機能します。この問題は、その二面性を突いたひっかけです。",
        "category": "ひっかけ",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLの `TRIM('xyz' FROM 'xxxyyyxyyzz')` のような構文で、文字列の両端から指定した文字セットを取り除くことができます。この結果はどうなりますか？",
        "choice_a": "yyy",
        "choice_b": "yyyxyy",
        "choice_c": "xxxyyyxyyzz",
        "choice_d": "エラーになる",
        "correct_answer": "a",
        "explanation": "この形式の `TRIM` は、先頭と末尾から、指定された文字セット（`x`, `y`, `z` のいずれか）に一致する文字をすべて取り除きます。中間の文字はそのまま残ります。",
        "category": "関数",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLの `ALL` 演算子は、`= ALL (サブクエリ)` のように使った場合、どのような意味になりますか？",
        "choice_a": "サブクエリのいずれかの値と等しい",
        "choice_b": "サブクエリのすべての値と等しい",
        "choice_c": "サブクエリが返す行数が1行で、その値と等しい",
        "choice_d": "bとcの両方",
        "correct_answer": "d",
        "explanation": "サブクエリのすべての値と等しい、ということは、サブクエリがただ一つの値しか返さず、かつその値と等しい場合にしか `True` になり得ません。これは `IN` とは大きく異なる挙動です。",
        "category": "ひっかけ",
        "difficulty": "hard"
    },
    {
        "question_text": "SQL標準では、`ORDER BY` 句に `NULLS FIRST` または `NULLS LAST` を指定することで、`NULL` 値のソート順を明示的に制御できます。",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "その通りです。`NULL` のデフォルトのソート順はデータベースに依存するため、順序を保証したい場合は明示的に指定するのが安全です。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "`CHECK (price > 0)` のような制約は、既存のデータに違反があってもテーブルに追加できる。",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "b",
        "explanation": "テーブルに `CHECK` 制約を追加する際、通常は既存のすべてのデータがその制約を満たしているかどうかがチェックされます。違反があれば制約の追加は失敗します。",
        "category": "ひっかけ",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLで、`'a' || NULL` のように文字列と `NULL` を連結すると、結果はどうなりますか？",
        "choice_a": "'a'",
        "choice_b": "エラー",
        "choice_c": "NULL",
        "choice_d": "データベースに依存する",
        "correct_answer": "d",
        "explanation": "多くのデータベース（PostgreSQLなど）では `NULL` が返されますが、Oracleでは `'a'` が返されます。`CONCAT` 関数の挙動も異なるため、`NULL` の扱いは常に注意が必要です。",
        "category": "ひっかけ",
        "difficulty": "hard"
    },
    {
        "question_text": "データベースの正規化の第一正規形（1NF）が満たすべき条件はどれですか？",
        "choice_a": "主キーが設定されていること",
        "choice_b": "すべての列が、主キー全体に対して関数従属していること",
        "choice_c": "すべての列の値が、一つの値（スカラ値）であること（繰り返しグループを持たない）",
        "choice_d": "推移的関数従属性が存在しないこと",
        "correct_answer": "c",
        "explanation": "第一正規形は、一つのセルに複数の値（カンマ区切りのリストなど）が入っている状態を排除し、各列の原子性を保証します。",
        "category": "データベース設計",
        "difficulty": "hard"
    },
    {
        "question_text": "SQLの `INTERSECT` 演算子は、`JOIN` よりも常に高速である。",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "b",
        "explanation": "両者は目的が異なるため、一概にどちらが速いとは言えません。`INTERSECT` は重複排除のためのソートやハッシュ処理を伴うため、データ量やインデックスによっては `JOIN` の方が速いことも多いです。",
        "category": "ひっかけ",
        "difficulty": "hard"
    },
    {
        "question_text": "`SELECT` 文の `FROM` 句に、`JOIN` された結果を返す関数（テーブル値関数）を指定することはできますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "PostgreSQLなど多くのデータベースでは、`FROM my_function(param)` のように、`FROM` 句でテーブルを返す関数を呼び出すことができます。",
        "category": "高度なSQL",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】新しいプレイヤー `'Luna'` (ID: 4, Job: 'Mage', Level: 1) を `players` テーブルに登録する `INSERT` 文を完成させてください。\n`INSERT INTO players (id, name, job, level) VALUES (4, 'Luna', 'Mage', [ ]);`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "1",
        "explanation": "`INSERT` 文の `VALUES` 句には、列の順序に合わせて挿入する値を指定します。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】プレイヤー `'Luna'` がレベルアップしました。`players` テーブルの `level` を `2` に更新する `UPDATE` 文を完成させてください。\n`UPDATE players SET level = 2 [ ] name = 'Luna';`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "WHERE",
        "explanation": "`UPDATE` 文では、`WHERE` 句で更新対象の行を特定することが非常に重要です。忘れると、すべてのプレイヤーのレベルが2になってしまいます。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】職業が `'Warrior'` のプレイヤーをすべて検索する `SELECT` 文を完成させてください。\n`SELECT * FROM players WHERE job = '[ ]';`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "Warrior",
        "explanation": "`WHERE` 句で文字列の値を比較する場合、シングルクォーテーションで囲みます。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】`inventory` テーブルから、プレイヤー `'Luna'` が持っているアイテムをすべて削除する `DELETE` 文を完成させてください。\n`DELETE FROM inventory WHERE player_name = '[ ]';`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "Luna",
        "explanation": "`DELETE` 文でも、`WHERE` 句で削除対象の行を正確に指定することが重要です。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】すべてのプレイヤーの人数を数える `SELECT` 文を完成させてください。\n`SELECT COUNT([ ]) FROM players;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "*",
        "explanation": "`COUNT(*)` は、テーブルの総行数を数えるための最も一般的な方法です。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】レベルが `10` から `20` までのプレイヤーを検索する `WHERE` 句を完成させてください。\n`WHERE level [ ] 10 AND 20;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "BETWEEN",
        "explanation": "`BETWEEN` 演算子を使うと、範囲内の値を簡単に検索できます。境界値（10と20）も含まれます。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】`'Potion'` を `5` 個以上持っているプレイヤーを `inventory` テーブルから検索する `WHERE` 句を完成させてください。\n`WHERE item_name = 'Potion' [ ] quantity >= 5;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "AND",
        "explanation": "`AND` 演算子を使うことで、複数の条件を組み合わせて、より詳細な絞り込みができます。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】`players` テーブルのすべてのプレイヤーの名前を、レベルが高い順に表示する `SELECT` 文を完成させてください。\n`SELECT name FROM players ORDER BY level [ ];`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "DESC",
        "explanation": "`ORDER BY` 句で `DESC` を指定すると降順（大きい順）に並べ替えられます。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】職業（`job`）の種類（重複を除く）を一覧表示する `SELECT` 文を完成させてください。\n`SELECT [ ] job FROM players;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "DISTINCT",
        "explanation": "`DISTINCT` キーワードを使うと、結果セットから重複する行を除外できます。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】すべてのプレイヤーの中で、最も高いレベルを調べる `SELECT` 文を完成させてください。\n`SELECT [ ](level) FROM players;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "MAX",
        "explanation": "`MAX()` は、指定した列の最大値を返す集計関数です。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】職業（`job`）ごとのプレイヤーの平均レベルを計算する `SELECT` 文を完成させてください。\n`SELECT job, [ ](level) FROM players GROUP BY job;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "AVG",
        "explanation": "`GROUP BY` 句と集計関数 `AVG()` を組み合わせることで、カテゴリごとの平均値を計算できます。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】`'A'` から始まる名前のプレイヤーを検索する `WHERE` 句を完成させてください。\n`WHERE name [ ] 'A%';`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "LIKE",
        "explanation": "`LIKE` 演算子とワイルドカード `%` を使うことで、前方一致検索ができます。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】プレイヤー `'Hero'` の所持金 (`gold`) を `50` 減らす `UPDATE` 文を完成させてください。\n`UPDATE players SET gold = gold - [ ] WHERE name = 'Hero';`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "50",
        "explanation": "`SET` 句では、`列 = 列 (演算子) 値` のように、現在の値に基づいて計算した結果で更新することができます。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】ギルドに所属していない（`guild_id` が `NULL` の）プレイヤーを検索する `WHERE` 句を完成させてください。\n`WHERE guild_id [ ] NULL;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "IS",
        "explanation": "`NULL` かどうかを判定するには、`=` ではなく `IS` 演算子を使います。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】`players` テーブルに、新しく `birthplace` (出身地) という文字列型の列を追加する `ALTER TABLE` 文を完成させてください。\n`ALTER TABLE players [ ] COLUMN birthplace VARCHAR(50);`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "ADD",
        "explanation": "`ALTER TABLE ... ADD COLUMN ...` で、既存のテーブルに新しい列を追加できます。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】プレイヤーのレベルが `10` 未満「ではない」プレイヤーを検索する `WHERE` 句を完成させてください。\n`WHERE [ ] (level < 10);`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "NOT",
        "explanation": "`NOT` 演算子を使うと、条件式の結果を反転させることができます。これは `WHERE level >= 10` と同じ意味になります。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】`id` が `1` のプレイヤーの名前 (`name`) を `'Hero'` から `'Legend'` に変更する `UPDATE` 文を完成させてください。\n`UPDATE players SET name = 'Legend' WHERE id = [ ];`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "1",
        "explanation": "`WHERE` 句で主キー（`id`）を指定することで、更新対象の行を一意に特定するのが最も安全な方法です。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】`monsters` テーブルから、HPが `1000` を超えるか、または攻撃力(`attack`)が `200` を超えるモンスターを検索する `WHERE` 句を完成させてください。\n`WHERE hp > 1000 [ ] attack > 200;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "OR",
        "explanation": "`OR` 演算子は、複数の条件のうち、いずれか一つでも満たせば真となる行を抽出します。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】`items` テーブルから、`price` が `NULL` でない（価格が設定されている）アイテムだけを検索する `WHERE` 句を完成させてください。\n`WHERE price IS [ ] NULL;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "NOT",
        "explanation": "`IS NOT NULL` を使うことで、値が `NULL` ではない行を検索できます。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】`players` テーブルから、レベル上位5名を除いた、6番目以降のプレイヤーを10名取得する `LIMIT`/`OFFSET` 句を完成させてください。\n`... ORDER BY level DESC LIMIT 10 [ ] 5;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "OFFSET",
        "explanation": "`OFFSET` を使うと、指定した行数分だけ結果セットの先頭をスキップできます。ページネーションの実装に便利です。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】プレイヤー名に `'kiro'` という文字列を含むプレイヤー（例: `'Kiro'`, `'Kirono'`）を検索する `WHERE` 句を完成させてください。\n`WHERE name LIKE '%[ ]%';`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "ken",
        "explanation": "`%` ワイルドカードを検索文字列の前後に付けることで、中間一致検索ができます。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】所属プレイヤーが3人以上のギルドの名前を検索する `HAVING` 句を完成させてください。\n`... GROUP BY guild_name [ ] COUNT(*) >= 3;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "HAVING",
        "explanation": "`GROUP BY` で集計した結果に対して条件を指定するには、`WHERE` ではなく `HAVING` を使います。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】`inventory` テーブルに、プレイヤーID (`player_id`) とアイテムID (`item_id`) の組み合わせが重複しないようにする制約を何と呼びますか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "複合主キー",
        "explanation": "複数の列を組み合わせて主キーとすることを複合主キーと呼びます。これにより、`(player_id, item_id)` のペアがテーブル内で一意であることが保証されます。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】`quests` テーブルの `status` 列に `'pending'`, `'in_progress'`, `'completed'` の3つの値しか入らないようにする制約は何ですか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "CHECK",
        "explanation": "`CHECK (status IN ('pending', 'in_progress', 'completed'))` のように `CHECK` 制約を使うことで、列に入る値を特定のリストに限定し、データの整合性を保つことができます。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】`skills` テーブルがあります。`skill_type` ごとのスキルの数を数える `SELECT` 文を完成させてください。\n`SELECT skill_type, [ ](*) FROM skills GROUP BY skill_type;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "COUNT",
        "explanation": "`GROUP BY` と `COUNT(*)` を組み合わせることで、カテゴリごとの項目数を簡単に集計できます。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】`players` テーブルの `name` 列と、`inventory` テーブルの `item_name` 列を結合して、誰が何を持っているかの一覧を表示します。`players` テーブルのエイリアスを `p`、`inventory` を `i` としてください。\n`SELECT p.name, i.item_name FROM players [ ] p JOIN inventory AS i ON p.id = i.player_id;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "AS",
        "explanation": "`AS` キーワードを使ってテーブルに短い別名（エイリアス）を付けると、クエリが長くなっても、どのテーブルの列を参照しているかが分かりやすくなります。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】`id` が `1` から `100` までの範囲の `monsters` をすべて削除する `DELETE` 文を完成させてください。\n`DELETE FROM monsters WHERE id [ ] 1 AND 100;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "BETWEEN",
        "explanation": "`DELETE` 文の `WHERE` 句でも `BETWEEN` 演算子を使って、範囲指定で削除対象の行を選択できます。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】まだ誰にも倒されていない（`defeated_by` 列が `NULL` の）ボスモンスターを検索する `WHERE` 句を完成させてください。\n`WHERE defeated_by IS [ ];`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "NULL",
        "explanation": "`IS NULL` を使って、値がまだ設定されていない（`NULL` の）行を検索します。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】`players` テーブルと `inventory` テーブルを結合し、アイテムを「何も持っていない」プレイヤーも含めて全員表示するには、どの `JOIN` を使いますか？\n`FROM players [ ] JOIN inventory ON ...`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "LEFT",
        "explanation": "`LEFT JOIN` を使うと、左側のテーブル（`players`）の行がすべて残り、対応する右側のテーブル（`inventory`）のデータがない場合は `NULL` として表示されます。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】`player_logs` テーブルに行を挿入した時刻を自動で記録したいです。`log_time` 列のデフォルト値として何を指定しますか？\n`log_time TIMESTAMP DEFAULT [ ]`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "CURRENT_TIMESTAMP",
        "explanation": "`CURRENT_TIMESTAMP`（または `NOW()`）を `DEFAULT` 値に設定することで、`INSERT` 実行時の現在日時が自動的にその列に格納されます。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】`party` テーブルを作成します。メンバーの `player_id` が `players` テーブルに実際に存在するプレイヤーIDであることを保証する制約は何ですか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "外部キー",
        "explanation": "外部キー（FOREIGN KEY）制約は、`party.player_id` が `players.id` を参照するように設定し、存在しないプレイヤーIDが登録されるのを防ぎ、データの整合性を保ちます。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】`items` テーブルから、`name` 列と `description` 列を連結して表示する `SELECT` 文を完成させてください。\n`SELECT [ ](name, ': ', description) FROM items;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "CONCAT",
        "explanation": "`CONCAT()` 関数（または `||` 演算子）を使うと、複数の文字列や列を一つに連結して表示できます。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】プレイヤーのレベルに応じて称号を返す `CASE` 式を完成させてください。\n`SELECT name, [ ] WHEN level >= 50 THEN 'Master' ELSE 'Apprentice' END AS title FROM players;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "CASE",
        "explanation": "`CASE` 式を使うと、`SELECT` 句の中で条件に応じた値を動的に生成できます。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】レベル10のプレイヤーとレベル20のプレイヤーのすべての情報を、一つの結果セットで表示する集合演算子は何ですか？\n`SELECT * FROM players WHERE level = 10 [ ] SELECT * FROM players WHERE level = 20;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "UNION",
        "explanation": "`UNION` を使うと、複数の `SELECT` 文の結果を縦に結合できます。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】`players` テーブルから `email` 列を削除する `ALTER TABLE` 文を完成させてください。\n`ALTER TABLE players [ ] COLUMN email;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "DROP",
        "explanation": "`ALTER TABLE ... DROP COLUMN ...` で、既存のテーブルから列を削除できます。データも一緒に消えるので注意が必要です。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】プレイヤーのレベル `level` を文字列型に変換する `CAST` 式を完成させてください。\n`SELECT CAST(level [ ] VARCHAR(10)) FROM players;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "AS",
        "explanation": "`CAST(value AS new_type)` の構文で、データ型を明示的に変換できます。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】`player_name` 列の `'Pico'` という値を `'Pico-dono'` に置換して表示する関数は何ですか？\n`SELECT [ ](player_name, 'Pico', 'Pico-dono') FROM players;`",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "REPLACE",
        "explanation": "`REPLACE()` 関数は、文字列内のある部分文字列を別の文字列に置換します。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】`players` テーブルの `id` 列を主キーにするための制約を何と呼びますか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "PRIMARY KEY",
        "explanation": "主キー（PRIMARY KEY）制約は、テーブル内の各行を一意に識別し、`NULL` でないことを保証します。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】`inventory` テーブルの全データを、バックアップを取らずに高速に削除するコマンドは何ですか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "TRUNCATE",
        "explanation": "`TRUNCATE TABLE inventory;` は、`DELETE` よりも高速に全データを削除しますが、ロールバックできないため注意が必要です。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】新しいギルド `Phoenix` (id: 3) を `guilds` テーブルに追加します。この処理を確定するために実行するコマンドは何ですか？",
        "choice_a": "",
        "choice_b": "",
        "choice_c": "",
        "choice_d": "",
        "correct_answer": "COMMIT",
        "explanation": "`INSERT`, `UPDATE`, `DELETE` の処理をデータベースに永続的に反映させるには、トランザクションを `COMMIT` する必要があります。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【図書館の司書】私は図書館の司書です。書庫（データベース）にあるすべての本（データ）のリストを閲覧したいとき、私が最初に唱える呪文は何でしょう？",
        "correct_answer": "SELECT",
        "explanation": "`SELECT`は、データベースからデータを取得するための最も基本的なコマンドです。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "【名簿係】新しい生徒が転校してきました。生徒名簿テーブル `students` に、新しい生徒の行を追加するために使う命令は何でしょう？",
        "correct_answer": "INSERT INTO",
        "explanation": "`INSERT INTO`は、テーブルに新しいレコード（行）を追加するために使用します。",
        "category": "DML",
        "difficulty": "hard"
    },
    {
        "question_text": "【引っ越しセンター】顧客の住所が変わりました。`customers` テーブルの特定の顧客の住所情報を更新（書き換え）する際に使う命令は何ですか？",
        "correct_answer": "UPDATE",
        "explanation": "`UPDATE`は、テーブル内の既存のレコードの値を変更するために使用します。",
        "category": "DML",
        "difficulty": "hard"
    },
    {
        "question_text": "【探偵】容疑者リストの中から、「そらまめ」という姓を持つ人物だけを絞り込みたい。この「絞り込み条件」を指定するための句は何でしょう？",
        "correct_answer": "WHERE",
        "explanation": "`WHERE`句は、`SELECT`、`UPDATE`、`DELETE`文で、処理対象の行を特定の条件でフィルタリングするために使用します。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "【建築家】データベースという土地に、「社員」という名前の新しい家（テーブル）を設計図から建てるための命令は何ですか？",
        "correct_answer": "CREATE TABLE",
        "explanation": "`CREATE TABLE`は、新しいテーブルをその列やデータ型と共に定義するためのDDLコマンドです。",
        "category": "DDL",
        "difficulty": "hard"
    },
    {
        "question_text": "【パーティーの主催者】招待客リストAとリストB、両方に名前が載っている人だけを招待したい。この2つのリストを結合し、共通の人物を探す結合方法は何でしょう？",
        "correct_answer": "INNER JOIN",
        "explanation": "`INNER JOIN`は、両方のテーブルに共通するキーを持つレコードだけを結合します。",
        "category": "JOIN",
        "difficulty": "hard"
    },
    {
        "question_text": "【クラス委員】クラスの生徒を出身地ごとにグループ分けしたい。この「グループ化」を行うための句は何でしょう？",
        "correct_answer": "GROUP BY",
        "explanation": "`GROUP BY`句は、指定した列の値が同じ行をグループにまとめ、集約関数を適用するために使います。",
        "category": "集約関数",
        "difficulty": "hard"
    },
    {
        "question_text": "【先生】テストの結果を点数が高い順に並べ替えたい。この「並べ替え」を行うための句は何ですか？",
        "correct_answer": "ORDER BY",
        "explanation": "`ORDER BY`句は、結果セットを指定した列に基づいて昇順（ASC）または降順（DESC）に並べ替えます。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "【退会処理係】会員が退会しました。会員テーブル `members` から、その会員の行を削除するための命令は何ですか？",
        "correct_answer": "DELETE FROM",
        "explanation": "`DELETE FROM`は、テーブルから特定の行を削除するために使用します。",
        "category": "DML",
        "difficulty": "hard"
    },
    {
        "question_text": "【統計調査員】都道府県ごとの人口を数え終わった後、「人口が100万人以上のグループ」だけに絞って報告したい。グループ化した結果に条件を適用する句は何でしょう？",
        "correct_answer": "HAVING",
        "explanation": "`HAVING`句は、`GROUP BY`で集約された結果に対して条件を指定するために使用します。",
        "category": "集約関数",
        "difficulty": "hard"
    },
    {
        "question_text": "【整理整頓係】商品リストに同じ商品名が何度も出てきます。種類として1つだけ表示させたい場合、`SELECT`の直後に置く「重複をなくす」ためのキーワードは何ですか？",
        "correct_answer": "DISTINCT",
        "explanation": "`DISTINCT`キーワードは、`SELECT`文の結果から重複行を取り除きます。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "【名札作成係】`employee_name` という列名を、結果の表では「社員名」として表示したい。この「別名」を付けるためのキーワードは何でしょう？",
        "correct_answer": "AS",
        "explanation": "`AS`キーワードは、列やテーブルに一時的な別名（エイリアス）を付けるために使用します。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "【身分証発行係】テーブルの各行を絶対に重複させない、一意の識別子となる列に与える最も重要な制約（称号）は何ですか？",
        "correct_answer": "PRIMARY KEY",
        "explanation": "主キー（PRIMARY KEY）制約は、テーブル内の各レコードを一意に識別するためのもので、`NULL`値は許されません。",
        "category": "DDL",
        "difficulty": "hard"
    },
    {
        "question_text": "【橋渡し役】「注文」テーブルの`product_id`は、必ず「商品」テーブルに存在するものでなければならない。このテーブル間の関連性を保証する制約は何でしょう？",
        "correct_answer": "FOREIGN KEY",
        "explanation": "外部キー（FOREIGN KEY）制約は、あるテーブルの列が別のテーブルの主キーを参照するようにし、データの整合性を保ちます。",
        "category": "DDL",
        "difficulty": "hard"
    },
    {
        "question_text": "【曖昧検索の達人】名前に「木」という文字が含まれる人を探したい。`WHERE name = '木'` ではなく、部分一致検索を可能にする演算子は何ですか？",
        "correct_answer": "LIKE",
        "explanation": "`LIKE`演算子は、`%`や`_`といったワイルドカードと組み合わせて、文字列の部分一致検索を行います。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "【部署リスト優先】社員が一人もいない部署もすべてリストアップしたい。「部署」テーブルを左側に置いた場合、どんな結合方法を使いますか？",
        "correct_answer": "LEFT JOIN",
        "explanation": "`LEFT JOIN`（または`LEFT OUTER JOIN`）は、左側のテーブルのすべての行を返し、右側のテーブルに一致する行がない場合は`NULL`を返します。",
        "category": "JOIN",
        "difficulty": "hard"
    },
    {
        "question_text": "【解体業者】古くなったテーブルを、その構造（定義）ごとデータベースから完全に消し去る、後戻りできない強力な命令は何でしょう？",
        "correct_answer": "DROP TABLE",
        "explanation": "`DROP TABLE`は、テーブルのデータと定義の両方を完全に削除します。この操作は元に戻せません。",
        "category": "DDL",
        "difficulty": "hard"
    },
    {
        "question_text": "【タイムトラベラー】一連のデータ変更作業でミスをした！作業を始める前の状態まで、すべてを「なかったこと」にするための呪文は何ですか？",
        "correct_answer": "ROLLBACK",
        "explanation": "`ROLLBACK`は、トランザクション内で行われた未コミットの変更を取り消し、トランザクション開始前の状態に戻します。",
        "category": "TCL",
        "difficulty": "hard"
    },
    {
        "question_text": "【銀行員】一連の振り込み処理がすべて成功しました。この変更をデータベースに永久に記録するための「確定」の命令は何でしょう？",
        "correct_answer": "COMMIT",
        "explanation": "`COMMIT`は、トランザクション内で行われたすべての変更を確定し、データベースに永続的に保存します。",
        "category": "TCL",
        "difficulty": "hard"
    },
    {
        "question_text": "【リフォーム業者】既存のテーブルに新しい列を追加したり、列のデータ型を変更したりする、「テーブル構造の変更」を行う命令は何ですか？",
        "correct_answer": "ALTER TABLE",
        "explanation": "`ALTER TABLE`文は、既存のテーブルの構造（列の追加・削除・変更など）を修正するために使用します。",
        "category": "DDL",
        "difficulty": "hard"
    },
    {
        "question_text": "【数学の先生】生徒たちのテストの「平均点」を計算するための集約関数は何でしょう？",
        "correct_answer": "AVG()",
        "explanation": "`AVG()`は、指定された列の数値の平均値を計算する集約関数です。",
        "category": "集約関数",
        "difficulty": "hard"
    },
    {
        "question_text": "【統計学者】データの中から「最大値」と「最小値」を見つけるための2つの集約関数は何と何ですか？（`___()`, `___()`の形で回答）",
        "correct_answer": "MAX(), MIN()",
        "explanation": "`MAX()`は列の最大値を、`MIN()`は列の最小値を返す集約関数です。",
        "category": "集約関数",
        "difficulty": "hard"
    },
    {
        "question_text": "【行方不明者捜索】住所が登録されておらず、空っぽ（NULL）になっている人を探したい。`WHERE address = NULL`は間違い。正しい条件式で使う2つのキーワードは何ですか？",
        "correct_answer": "IS NULL",
        "explanation": "`NULL`は特殊な値であり、`=`で比較できません。`NULL`であるかどうかを判定するには`IS NULL`（または`IS NOT NULL`）を使用します。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "【買い物客】値段が1000円以上5000円以下の商品を探したい。`WHERE price >= 1000 AND price <= 5000` を、もっと簡潔に書ける演算子は何ですか？",
        "correct_answer": "BETWEEN",
        "explanation": "`BETWEEN 1000 AND 5000`は、指定された範囲内（両端を含む）の値を効率的に検索します。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "【選挙管理者】あおぞら、ひかり、はなぞののいずれかに住んでいる有権者をリストアップしたい。複数の値をリストで指定して、そのいずれかに一致するかを調べる演算子は何ですか？",
        "correct_answer": "IN",
        "explanation": "`IN`演算子は、指定した値のリストの中に一致するものがある行を検索します。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "【ショートカット作成者】よく使う長いSELECT文に名前を付けて、本物のテーブルのように扱えるようにしたい。この「仮想テーブル」を作成する命令は何ですか？",
        "correct_answer": "CREATE VIEW",
        "explanation": "`CREATE VIEW`は、SELECTクエリの結果セットに基づいた仮想テーブル（ビュー）を作成します。",
        "category": "高度な概念",
        "difficulty": "hard"
    },
    {
        "question_text": "【入れ子人形】私はクエリの中に潜む、もう一つのSELECT文。外側のクエリの結果を左右する私のことを、何と呼びますか？",
        "correct_answer": "Subquery",
        "explanation": "サブクエリ（副問い合わせ）は、別のSQL文の中に埋め込まれた`SELECT`文で、強力なデータ絞り込みを可能にします。",
        "category": "サブクエリ",
        "difficulty": "hard"
    },
    {
        "question_text": "【大掃除の達人】テーブルの中身をすべて消したい。一行ずつ消す`DELETE`よりも高速に、しかしテーブルの器は残したい。この高速全件削除命令は何ですか？",
        "correct_answer": "TRUNCATE TABLE",
        "explanation": "`TRUNCATE TABLE`は、テーブル内のすべての行を高速に削除します。ログが少なく高速ですが、ロールバックできないなどの制約があります。",
        "category": "DDL/DML",
        "difficulty": "hard"
    },
    {
        "question_text": "【合体ロボ】東日本と西日本の売上リスト（同じ列構造）を縦に繋げて、一つの全国リストにしたい。このとき使う集合演算子は何ですか？",
        "correct_answer": "UNION",
        "explanation": "`UNION`は、2つ以上の`SELECT`文の結果セットを結合し、重複行を取り除きます。重複を残す場合は`UNION ALL`を使います。",
        "category": "高度な概念",
        "difficulty": "hard"
    },
    {
        "question_text": "【メモ魔】SQL文の中に、処理に影響を与えない一行だけの覚え書き（コメント）を残したい。行の先頭に付ける記号は何でしょう？",
        "correct_answer": "--",
        "explanation": "`--`（ハイフン2つ）は、SQLの標準的な一行コメントの開始記号です。",
        "category": "その他",
        "difficulty": "hard"
    },
    {
        "question_text": "【交通整理員】データベースの検索を高速化するため、本の索引のようにデータの場所を記録した特別なリストを作成します。この索引を作成する命令は何ですか？",
        "correct_answer": "CREATE INDEX",
        "explanation": "`CREATE INDEX`は、テーブルの特定の列に対して索引（インデックス）を作成し、検索パフォーマンスを向上させます。",
        "category": "高度な概念",
        "difficulty": "hard"
    },
    {
        "question_text": "【変身の術】`SELECT`文の中で、性別コードが '1' なら '男性'、'2' なら '女性' というように、条件に応じて表示を変えることができる。この条件分岐を実現する式は何ですか？",
        "correct_answer": "CASE",
        "explanation": "`CASE`式は、SQL内で条件分岐ロジックを記述するための標準的な方法です。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "【自分探し】社員テーブルには、社員IDと、その上司のID（これも社員ID）が入っています。各社員とその上司の名前を表示するために、一つのテーブルを自分自身と結合することを何と呼びますか？",
        "correct_answer": "Self Join",
        "explanation": "自己結合（Self Join）は、一つのテーブルに別名を付けて、自分自身と結合するテクニックです。",
        "category": "JOIN",
        "difficulty": "hard"
    },
    {
        "question_text": "【門番】あるユーザーに、`products` テーブルのデータを閲覧する権限（`SELECT`）だけを与えたい。この「権限付与」の命令は何ですか？",
        "correct_answer": "GRANT",
        "explanation": "`GRANT`文は、データベースのユーザーに対して、オブジェクトに対する特定の操作権限を付与するために使用します。",
        "category": "DCL",
        "difficulty": "hard"
    },
    {
        "question_text": "【権限の剥奪】一度ユーザーに与えた `products` テーブルへの `SELECT` 権限を取り消したい。この「権限剥奪」の命令は何ですか？",
        "correct_answer": "REVOKE",
        "explanation": "`REVOKE`文は、`GRANT`文によってユーザーに与えられた権限を取り消すために使用します。",
        "category": "DCL",
        "difficulty": "hard"
    },
    {
        "question_text": "【数え方の違い】`COUNT(*)`はテーブルの全行数を数えます。一方、特定の列に含まれる`NULL`ではない値の数だけを数えたい場合、`COUNT()`の括弧の中には何を入れますか？",
        "correct_answer": "列名",
        "explanation": "`COUNT(列名)`は、その列の値が`NULL`でない行の数を数えます。`COUNT(*)`は`NULL`を含めたすべての行数を数えます。",
        "category": "集約関数",
        "difficulty": "hard"
    },
    {
        "question_text": "【総当たり戦】テーブルAの全ての行と、テーブルBの全ての行との組み合わせを、無条件に作り出す結合方法は何ですか？",
        "correct_answer": "CROSS JOIN",
        "explanation": "交差結合（CROSS JOIN）は、2つのテーブルの直積（デカルト積）を返します。",
        "category": "JOIN",
        "difficulty": "hard"
    },
    {
        "question_text": "【データ型の番人】`'ABC'`という文字列を格納するのに、`CHAR(10)`と`VARCHAR(10)`、どちらがストレージの無駄を少なくできますか？",
        "correct_answer": "VARCHAR(10)",
        "explanation": "`VARCHAR`は可変長文字列型で、データの実サイズ分の領域しか消費しません。一方`CHAR`は固定長で、常に指定された長さの領域を確保します。",
        "category": "DDL",
        "difficulty": "hard"
    },
    {
        "question_text": "【NULL救済者】複数の値（例：`col1`, `col2`, `'default'`）の中から、最初に見つかった`NULL`ではない値を返す便利な関数は何ですか？",
        "correct_answer": "COALESCE",
        "explanation": "`COALESCE`関数は、引数リストの中から、最初の非`NULL`値を返します。",
        "category": "高度な概念",
        "difficulty": "hard"
    },
    {
        "question_text": "【クエリの脚本家】複雑なクエリを読みやすくするため、`WITH`句を使って、クエリの最初に一時的な名前付き結果セットを定義します。この仕組みの正式名称は何ですか？",
        "correct_answer": "Common Table Expression (CTE)",
        "explanation": "共通テーブル式（CTE）は、クエリの可読性を向上させたり、再帰的なクエリを記述するのに役立ちます。",
        "category": "高度な概念",
        "difficulty": "hard"
    },
    {
        "question_text": "【行列の分析官】`GROUP BY`のように行をまとめることなく、各行に対して「自分より前の行までの累計」や「ランキング」を計算できる、`OVER()`句と一緒に使う関数群の総称は何ですか？",
        "correct_answer": "Window Function",
        "explanation": "ウィンドウ関数は、現在の行に関連する行のセット（ウィンドウ）に対して計算を行います。",
        "category": "高度な概念",
        "difficulty": "hard"
    },
    {
        "question_text": "【存在証明】サブクエリを実行し、結果が1行でも返ってくれば`TRUE`を返す。特定の条件を満たすデータが「存在するかどうか」だけを効率的にチェックする演算子は何ですか？",
        "correct_answer": "EXISTS",
        "explanation": "`EXISTS`演算子は、サブクエリが行を返すかどうかを評価し、ブール値を返します。",
        "category": "サブクエリ",
        "difficulty": "hard"
    },
    {
        "question_text": "【SQLインジェクション対策】ユーザーからの入力をSQL文に直接埋め込む代わりに、`?`や`:name`のような「仮の置き場所」を使い、後から安全に値を割り当てる仕組みで使う、この「仮の置き場所」を何と呼びますか？",
        "correct_answer": "プレースホルダ",
        "explanation": "プレースホルダ（またはバインド変数）を使うことで、SQLインジェクション攻撃を防ぐことができます。",
        "category": "その他",
        "difficulty": "hard"
    },
    {
        "question_text": "【合体ロボ・改】`UNION`が重複行を取り除くのに対し、重複チェックを行わず、二つの結果セットを単純にすべて連結する、より高速な集合演算子は何ですか？",
        "correct_answer": "UNION ALL",
        "explanation": "`UNION ALL`は重複をチェックしないため、`UNION`よりもパフォーマンスが良いです。",
        "category": "高度な概念",
        "difficulty": "hard"
    },
    {
        "question_text": "【SQLの処理順序】`SELECT`, `FROM`, `WHERE`。この3つの句をSQL文として書く順序は決まっていますが、データベースが内部で「論理的に」処理する順序において、最も先に来るのはどれですか？",
        "correct_answer": "FROM",
        "explanation": "SQLの論理的な処理順序は、一般的に `FROM` -> `WHERE` -> `GROUP BY` -> `HAVING` -> `SELECT` -> `ORDER BY` となります。",
        "category": "その他",
        "difficulty": "hard"
    },
    {
        "question_text": "【データベース設計の哲学】データの重複をなくし、一貫性を保つために、テーブルを適切に分割していく設計プロセスのことを何と呼びますか？",
        "correct_answer": "正規化",
        "explanation": "正規化は、リレーショナルデータベース設計における重要なプロセスであり、第一正規形、第二正規形などの段階があります。",
        "category": "その他",
        "difficulty": "hard"
    },
    {
        "question_text": "【ランキング付け】テストの点数で順位を付けたい。1位、2位、2位、4位...というように、同順位の人がいるとその人数分だけ次の順位を飛ばすウィンドウ関数は何ですか？",
        "correct_answer": "RANK()",
        "explanation": "`RANK()`は同順位の場合に後続の順位をスキップします。スキップさせたくない場合は`DENSE_RANK()`を使います。",
        "category": "高度な概念",
        "difficulty": "hard"
    },
    {
        "question_text": "【行列転換の魔術師】月ごとの売上が行として記録されているテーブルを、各月を列として表示するクロス集計表のような形式に変換する、一部のデータベースで使える演算子は何ですか？",
        "correct_answer": "PIVOT",
        "explanation": "`PIVOT`演算子は、行の値を列に変換し、データを集計することで、データの見せ方を変える強力な機能です。",
        "category": "高度なSQL",
        "difficulty": "hard"
    },
    {
        "question_text": "【ゼロ除算の回避人】`NULLIF(A, B)`という関数は、AとBが等しい場合に`NULL`を返します。`利益 / 売上`という計算で、売上が0の時にエラーを防ぐため、分母は `NULLIF(売上, ?)` とすればよいでしょう？ `?` に入る値は何ですか。",
        "correct_answer": "0",
        "explanation": "`NULLIF(売上, 0)`とすることで、売上が0の場合に`NULL`が返され、ゼロ除算エラーを回避できます。",
        "category": "高度なSQL",
        "difficulty": "hard"
    },
    {
        "question_text": "【ACID特性】トランザクションが一度コミットされたら、その結果はシステム障害が起きても失われない。この性質を何と呼びますか？",
        "correct_answer": "永続性 (Durability)",
        "explanation": "永続性（Durability）は、コミットされたトランザクションの変更が永続的に保持されることを保証します。",
        "category": "TCL",
        "difficulty": "hard"
    },
    {
        "question_text": "【タイムマシン】ウィンドウ関数の一つで、現在の行から見て「1行前の」データを取得したいときに使う関数は何ですか？",
        "correct_answer": "LAG()",
        "explanation": "`LAG()`関数は、現在の行から指定した数だけ前の行の値を取得します。",
        "category": "高度な概念",
        "difficulty": "hard"
    },
    {
        "question_text": "【未来予知】ウィンドウ関数の一つで、現在の行から見て「1行後の」データを取得したいときに使う関数は何ですか？",
        "correct_answer": "LEAD()",
        "explanation": "`LEAD()`関数は、現在の行から指定した数だけ後の行の値を取得します。",
        "category": "高度な概念",
        "difficulty": "hard"
    },
    {
        "question_text": "【イベント監視員】テーブルに`INSERT`や`UPDATE`が行われたことを「引き金」として、自動的に別の処理（例：ログテーブルへの記録）を実行するデータベースの仕組みを何と呼びますか？",
        "correct_answer": "Trigger",
        "explanation": "トリガーは、特定のテーブルに対するDML操作が実行された際に、自動的に起動されるストアドプロシージャの一種です。",
        "category": "高度な概念",
        "difficulty": "hard"
    },
    {
        "question_text": "【ルールメーカー】テーブルを作成する際、「この列には絶対に空っぽ（NULL）を許可しない」と宣言するための制約は何ですか？",
        "correct_answer": "NOT NULL",
        "explanation": "`NOT NULL`制約は、列に`NULL`値が挿入または更新されるのを防ぎます。",
        "category": "DDL",
        "difficulty": "hard"
    },
    {
        "question_text": "【親切な初期設定】新しい行が追加されるとき、もし特定の列の値が指定されていなかったら、代わりに「0」や「不明」などの決まった値（初期値）を自動で入れるための制約は何ですか？",
        "correct_answer": "DEFAULT",
        "explanation": "`DEFAULT`制約は、列に値が明示的に指定されなかった場合に、自動的に設定されるデフォルト値を定義します。",
        "category": "DDL",
        "difficulty": "hard"
    },
    {
        "question_text": "【厳格な検査官】テーブルにデータを追加・更新する際、「年齢は0以上」「性別は '男' か '女' のみ」のように、値が特定の条件を満たしているかを常にチェックする制約は何ですか？",
        "correct_answer": "CHECK",
        "explanation": "`CHECK`制約は、列の値が満たすべき条件を定義し、その条件に合致しないデータを防ぎます。",
        "category": "DDL",
        "difficulty": "hard"
    },
    {
        "question_text": "【ACID特性】トランザクションは「すべて実行される」か「まったく実行されない」かのどちらかであるべきだ、という「全部か無か」の性質を何と呼びますか？",
        "correct_answer": "原子性 (Atomicity)",
        "explanation": "原子性（Atomicity）は、トランザクション内のすべての操作が一体不可分であることを保証します。",
        "category": "TCL",
        "difficulty": "hard"
    },
    {
        "question_text": "【ACID特性】複数のトランザクションが同時に実行されても、互いに干渉せず、あたかも一つずつ順番に実行されているかのように振る舞うべきだ、という性質を何と呼びますか？",
        "correct_answer": "分離性 (Isolation)",
        "explanation": "分離性（Isolation）は、同時実行されるトランザクションが互いに悪影響を及ぼさないことを保証します。",
        "category": "TCL",
        "difficulty": "hard"
    },
    {
        "question_text": "【文字の整形】文字列をすべて「大文字」に変換する関数は何ですか？",
        "correct_answer": "UPPER()",
        "explanation": "`UPPER()`（または`UCASE()`）は、文字列を大文字に変換する標準的な関数です。",
        "category": "関数",
        "difficulty": "hard"
    },
    {
        "question_text": "【文字の切り出し】「あいうえお」という文字列の2文字目から3文字分を切り出して「いうえ」を得たい。この「部分文字列」を抽出する関数は何ですか？",
        "correct_answer": "SUBSTRING()",
        "explanation": "`SUBSTRING()`（または`SUBSTR()`）は、文字列の指定した位置から指定した長さの部分を抽出します。",
        "category": "関数",
        "difficulty": "hard"
    },
    {
        "question_text": "【共通項の発見】リストAとリストB、両方に含まれる項目だけを抽出する集合演算子は何でしょう？",
        "correct_answer": "INTERSECT",
        "explanation": "`INTERSECT`は、2つの`SELECT`文の結果セットの共通部分を返します。",
        "category": "高度な概念",
        "difficulty": "hard"
    },
    {
        "question_text": "【差分の発見】リストAにはあるが、リストBにはない項目だけを抽出する集合演算子は何でしょう？",
        "correct_answer": "EXCEPT",
        "explanation": "`EXCEPT`（Oracleでは`MINUS`）は、最初のクエリ結果から2番目のクエリ結果に含まれる行を取り除きます。",
        "category": "高度な概念",
        "difficulty": "hard"
    },
    {
        "question_text": "【隙間なきランキング】1位、2位、2位、3位...というように、同順位の人がいても順位を飛ばさずに詰めてランキングを付けるウィンドウ関数は何ですか？",
        "correct_answer": "DENSE_RANK()",
        "explanation": "`DENSE_RANK()`関数は、同順位があっても次の順位を飛ばしません。",
        "category": "高度な概念",
        "difficulty": "hard"
    },
    {
        "question_text": "【自動採番機】主キーなどで使う、重複しない連番を自動で生成してくれるデータベースオブジェクトは何ですか？",
        "correct_answer": "SEQUENCE",
        "explanation": "シーケンス（Sequence）は、一意の連続した数値を生成するために使われます。",
        "category": "高度な概念",
        "difficulty": "hard"
    },
    {
        "question_text": "【万能更新ツール】ソーステーブルとターゲットテーブルを比較し、条件に合致すれば`UPDATE`、しなければ`INSERT`といった複数の操作を一度に実行できる強力な命令は何ですか？",
        "correct_answer": "MERGE",
        "explanation": "`MERGE`文は、2つのテーブルを比較し、条件に応じて挿入、更新、削除を実行します。",
        "category": "高度なSQL",
        "difficulty": "hard"
    },
    {
        "question_text": "【JOINの変わり者】`ON`句で結合条件を書かなくても、同じ名前の列同士を自動的に見つけて結合してくれる。便利な反面、意図しない結合を生む危険もある結合方法は何でしょう？",
        "correct_answer": "NATURAL JOIN",
        "explanation": "`NATURAL JOIN`は、両テーブルに存在する同名の列をすべて結合キーとして使用します。",
        "category": "JOIN",
        "difficulty": "hard"
    },
    {
        "question_text": "【実体を持つビュー】`VIEW`とは異なり、クエリ結果を物理的なテーブルとして保存しておくことで、参照を高速化する仕組みを何と呼びますか？",
        "correct_answer": "Materialized View",
        "explanation": "マテリアライズド・ビュー（実体化ビュー）は、重い集計クエリのパフォーマンスを向上させるために使われますが、定期的なリフレッシュが必要です。",
        "category": "高度な概念",
        "difficulty": "hard"
    },
    {
        "question_text": "【正規表現の使い手】`LIKE`よりも高度なパターンマッチングを行いたい。「数字が3つ続く」や「メールアドレスの形式」などをチェックするのに使う、正規表現を扱う演算子は何ですか？（いずれか1つ）",
        "correct_answer": "REGEXP",
        "explanation": "`REGEXP`（MySQLなど）や`SIMILAR TO`（標準SQL）などの演算子が、正規表現を用いた高度なパターンマッチングを可能にします。",
        "category": "高度なSQL",
        "difficulty": "hard"
    },
    {
        "question_text": "【上位ランカー選抜】検索結果の中から、先頭の10件だけを取得したい。`ORDER BY`の後ろに記述する、表示件数を制限するための句は何ですか？（いずれか1つ）",
        "correct_answer": "LIMIT",
        "explanation": "`LIMIT`句（MySQL, PostgreSQLなど）や`FETCH FIRST n ROWS ONLY`句（標準SQL）、`TOP n`（SQL Server）が、返す行数を制限するために使われます。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "【四捨五入の達人】`123.456` という数値を、小数第2位で四捨五入して `123.5` にしたい。この計算を行う関数は何ですか？",
        "correct_answer": "ROUND()",
        "explanation": "`ROUND(数値, 桁数)`は、数値を指定した桁数で四捨五入します。`ROUND(123.456, 1)`と指定します。",
        "category": "関数",
        "difficulty": "hard"
    },
    {
        "question_text": "【データベースの設計図】データベース内に存在するテーブル、列、データ型、制約などの「データに関するデータ（メタデータ）」を格納しているシステムテーブル群を何と呼びますか？",
        "correct_answer": "データディクショナリ",
        "explanation": "データディクショナリ（またはシステムカタログ）は、データベースの構造情報を管理しています。",
        "category": "その他",
        "difficulty": "hard"
    },
    {
        "question_text": "【データ型変換】文字列の '2025-09-20' を、本物の「日付型」に変換したい。この明示的なデータ型変換を行うための関数は何ですか？",
        "correct_answer": "CAST()",
        "explanation": "`CAST('2025-09-20' AS DATE)` のように、`CAST`関数は、あるデータ型の値を別のデータ型に変換するために使用されます。",
        "category": "関数",
        "difficulty": "hard"
    },
    {
        "question_text": "【集計の王様】`GROUP BY`の結果に、グループごとの小計や全体の総計といった集計行を自動で追加してくれる拡張句は何ですか？（いずれか1つ）",
        "correct_answer": "ROLLUP",
        "explanation": "`ROLLUP`や`CUBE`は、`GROUP BY`句と共に使用され、複数のレベルの集計結果を一度に生成します。",
        "category": "高度なSQL",
        "difficulty": "hard"
    },
    {
        "question_text": "【最強の壁】トランザクションの分離レベル（Isolation Level）の中で、最も厳格で、他のトランザクションからの影響を完全に排除する（直列実行と等価な）レベルは何ですか？",
        "correct_answer": "SERIALIZABLE",
        "explanation": "`SERIALIZABLE`は最も高い分離レベルで、ファントムリードを含むすべての同時実行問題を防止しますが、パフォーマンスへの影響が最も大きいです。",
        "category": "TCL",
        "difficulty": "hard"
    },
    {
        "question_text": "【主キーの候補者】主キー（PRIMARY KEY）と同様に、列の値が一意であることを保証する制約ですが、`NULL`を（通常1つだけ）許容する点が異なります。この制約は何ですか？",
        "correct_answer": "UNIQUE",
        "explanation": "`UNIQUE`制約は、列（または列の組み合わせ）の値がテーブル内で一意であることを保証します。",
        "category": "DDL",
        "difficulty": "hard"
    },
    {
        "question_text": "【文字列の連結集約】`GROUP BY`でまとめられた部署ごとに、所属する社員名をカンマ区切りで一つの文字列に連結したい。このような文字列集約を行う関数は何ですか？（いずれか1つ）",
        "correct_answer": "GROUP_CONCAT()",
        "explanation": "データベース製品によって関数名が異なり、MySQLでは`GROUP_CONCAT()`、PostgreSQLやSQL Serverでは`STRING_AGG()`が使われます。",
        "category": "集約関数",
        "difficulty": "hard"
    },
    {
        "question_text": "【NULLの整列】`ORDER BY`で並べ替える際、`NULL`値を持つ行を常に「一番最後」に表示させたい。`DESC`や`ASC`の後ろに追加する句は何ですか？",
        "correct_answer": "NULLS LAST",
        "explanation": "`ORDER BY ... NULLS LAST`（または`NULLS FIRST`）と記述することで、`NULL`値のソート順を明示的に制御できます。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "【手続きの保存】一連のSQL文を一つの手続きとしてデータベースに保存し、名前を付けて再利用できるようにしたものを何と呼びますか？",
        "correct_answer": "ストアドプロシージャ",
        "explanation": "ストアドプロシージャは、処理を共通化し、ネットワークトラフィックを削減するのに役立ちます。",
        "category": "高度な概念",
        "difficulty": "hard"
    },
    {
        "question_text": "【三値論理】SQLでは `TRUE`, `FALSE` の他に、`NULL`との比較から生まれる第3の真理値が存在します。この「不明」を意味する値は何ですか？",
        "correct_answer": "UNKNOWN",
        "explanation": "SQLは三値論理を採用しており、`NULL`との比較結果は`UNKNOWN`となります。",
        "category": "その他",
        "difficulty": "hard"
    },
    {
        "question_text": "【全部乗せJOIN】`LEFT JOIN`と`RIGHT JOIN`を組み合わせたように、両方のテーブルのすべての行を結果に残し、対応する行がない部分には`NULL`を入れる結合方法は何ですか？",
        "correct_answer": "FULL OUTER JOIN",
        "explanation": "`FULL OUTER JOIN`（または`FULL JOIN`）は、両方のテーブルのすべての行を返します。",
        "category": "JOIN",
        "difficulty": "hard"
    },
    {
        "question_text": "【データベースの用語】Excelシートに例えたとき、「行」に相当するデータベース用語は何ですか？",
        "correct_answer": "レコード",
        "explanation": "「行」は一般的に「レコード」、より厳密には「タプル」と呼ばれます。",
        "category": "その他",
        "difficulty": "hard"
    },
    {
        "question_text": "【データベースの用語】Excelシートに例えたとき、「列」に相当するデータベース用語は何ですか？",
        "correct_answer": "カラム",
        "explanation": "「列」は「カラム」、または「フィールド」、「属性」と呼ばれます。",
        "category": "その他",
        "difficulty": "hard"
    },
    {
        "question_text": "【設計の裏技】クエリのパフォーマンスを上げるために、あえて正規化のルールを破り、テーブルに冗長なデータを追加したり、テーブルを結合して保持したりする設計手法を何と呼びますか？",
        "correct_answer": "非正規化",
        "explanation": "非正規化（または逆正規化）は、読み取り性能の向上が目的ですが、データ更新の複雑性が増すというトレードオフがあります。",
        "category": "その他",
        "difficulty": "hard"
    },
    {
        "question_text": "【`SELECT *`の危険】アプリケーションコードで`SELECT *` を使うと、将来テーブルに列が追加された際にプログラムがエラーを起こす可能性があります。これを避けるためには、`SELECT`句で何を明示的に指定すべきですか？",
        "correct_answer": "列名",
        "explanation": "必要な列名をすべて明示的に指定することで、テーブル構造の変更に強い、安定したコードになります。",
        "category": "その他",
        "difficulty": "hard"
    },
    {
        "question_text": "【文字列の長さを測る】'SQL'という文字列の「文字数」を数える関数は何ですか？（いずれか1つ）",
        "correct_answer": "LENGTH()",
        "explanation": "`LENGTH()`（多くのDB）や`LEN()`（SQL Server）が文字列の長さを返します。",
        "category": "関数",
        "difficulty": "hard"
    },
    {
        "question_text": "【文字列の置換】'I love SQL' という文字列の 'love' を 'like' に置き換えたい。この文字列置換を行う関数は何ですか？",
        "correct_answer": "REPLACE()",
        "explanation": "`REPLACE(対象文字列, 検索文字列, 置換文字列)`は、文字列内の検索文字列を置換文字列に置き換えます。",
        "category": "関数",
        "difficulty": "hard"
    },
    {
        "question_text": "【否定の記号】二つの値が「等しくない」ことを示す比較演算子は何ですか？（2種類のうち、より一般的に使われる方を回答）",
        "correct_answer": "<>",
        "explanation": "`<>`と`!=`はどちらも「非等価」を意味しますが、`<>`の方がSQL標準でより広く使われています。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "【リレーショナルモデルの父】データベースの正規化やリレーショナルモデルを提唱し、「データベースの父」として知られる計算機科学者は誰ですか？",
        "correct_answer": "エドガー・F・コッド",
        "explanation": "エドガー・F・コッド（Edgar F. Codd）の功績は、現代のデータベース技術の基礎となっています。",
        "category": "その他",
        "difficulty": "hard"
    },
    {
        "question_text": "【SQLの旧名】SQLは元々、IBMの研究室で開発された際に別の名前で呼ばれていました。その原型となった名前は何ですか？",
        "correct_answer": "SEQUEL",
        "explanation": "SQLは当初「SEQUEL」（Structured English Query Language）と名付けられましたが、後に商標の問題で「SQL」となりました。",
        "category": "その他",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】アイテムテーブル `items` に、新しいアイテム「ヒールポーション」(id: 101, name: 'Heal Potion', price: 50) を追加するためのSQL文で、値を指定する部分のキーワードは何ですか？",
        "correct_answer": "VALUES",
        "explanation": "`INSERT INTO items (id, name, price) VALUES (101, 'Heal Potion', 50);` のように、`VALUES`句で挿入する具体的な値を指定します。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】プレイヤー `player_stats` テーブルで、プレイヤーIDが `1` のキャラクターのレベル `level` を `1` 上げる `UPDATE` 文を書くとき、`level = level + 1` のように現在の値を元に更新します。この更新対象の行を指定する句は何ですか？",
        "correct_answer": "WHERE",
        "explanation": "`UPDATE player_stats SET level = level + 1 WHERE player_id = 1;` のように、`WHERE`句で更新する行を特定しないと、テーブルの全行が更新されてしまいます。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】`players` テーブルと `guilds` テーブルがあります。各プレイヤーの名前と、そのプレイヤーが所属するギルドの名前を表示したい。プレイヤーが所属するギルドID `guild_id` をキーにして2つのテーブルを繋ぐ操作は何ですか？",
        "correct_answer": "JOIN",
        "explanation": "`SELECT p.name, g.name FROM players p JOIN guilds g ON p.guild_id = g.id;` のように、`JOIN`を使って複数のテーブルから関連する情報を取得します。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】各ギルド `guilds` ごとに、所属しているプレイヤー `players` の人数を知りたい。ギルドIDでプレイヤーをグループ分けし、人数を数えるために使う関数は何ですか？",
        "correct_answer": "COUNT()",
        "explanation": "`SELECT guild_id, COUNT(*) FROM players GROUP BY guild_id;` のように、`GROUP BY`と`COUNT()`を組み合わせてグループごとの件数を集計します。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】攻撃力 `attack_power` が 100 を超えるプレイヤーの人数を知りたい。「プレイヤーを絞り込んでから数を数える」のではなく、「まずプレイヤーの総数を数えてから、その数が100より大きいか調べる」という奇妙な方法を考えました。`GROUP BY`なしでテーブル全体の集計結果に条件を付ける句は何ですか？",
        "correct_answer": "HAVING",
        "explanation": "`SELECT COUNT(*) FROM players HAVING COUNT(*) > 100;` のように、`GROUP BY`を省略した場合、`HAVING`はテーブル全体を一つのグループと見なして条件を適用します。（通常は`WHERE`で絞る方が効率的です）",
        "category": "RPG-DB",
        "difficulty": "hard"
    },

    {
        "question_text": "【RPG風問題】新しいギルド `Phoenix` (id: 3) を `guilds` テーブルに追加します。この処理を確定するために実行するコマンドは何ですか？",
        "correct_answer": "COMMIT",
        "explanation": "`INSERT`, `UPDATE`, `DELETE` の処理をデータベースに永続的に反映させるには、トランザクションを `COMMIT` する必要があります。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】モンスター図鑑 `monsters` テーブルから、HPが `NULL` (未設定) のモンスターをすべて削除したい。`DELETE FROM monsters WHERE hp = NULL;` は間違い。`NULL` であることを判定する正しい条件句は何ですか？",
        "correct_answer": "WHERE hp IS NULL",
        "explanation": "`NULL` は特殊な値のため、`=` で比較できません。`IS NULL` を使って `NULL` である行を判定します。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】プレイヤーの所持金 `money` を高い順にランキング表示したい。`ORDER BY money` と書くと昇順（少ない順）になる。降順（多い順）にするために後ろにつけるキーワードは何ですか？",
        "correct_answer": "DESC",
        "explanation": "`ORDER BY` 句で降順にソートするには `DESC` (Descending) キーワードを使用します。昇順は `ASC` (Ascending) です。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】アイテムテーブル `items` には `item_id` と `item_name` があります。このテーブルの `item_name` 列に、検索を高速化するための「索引」を追加したい。`CREATE INDEX idx_item_name ON items (?)` の `?` に入るべきものは何ですか？",
        "correct_answer": "item_name",
        "explanation": "`CREATE INDEX` 文では、`ON テーブル名` の後に、索引を作成する対象の列名を括弧で指定します。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【整理整頓係】文字列の左右にある余分な半角スペースを取り除きたい。例えば `'  Apple  '` を `'Apple'` にする関数は何ですか？",
        "correct_answer": "TRIM()",
        "explanation": "`TRIM()` 関数は、文字列の先頭と末尾の両方から指定された文字（デフォルトではスペース）を削除します。",
        "category": "関数",
        "difficulty": "hard"
    },
    {
        "question_text": "【日付の専門家】現在の日付と時刻を取得する、多くのデータベースで共通して使える標準的な関数は何ですか？",
        "correct_answer": "CURRENT_TIMESTAMP",
        "explanation": "`CURRENT_TIMESTAMP` は、SQL標準で定義されており、現在の日付と時刻を `timestamp` 型で返します。",
        "category": "関数",
        "difficulty": "hard"
    },
    {
        "question_text": "【タイムトラベラー】長いトランザクションの途中で、「チェックポイントA」という名前を付けました。何か問題があったとき、トランザクション全体を取り消すのではなく、この「チェックポイントA」まで処理を戻すためのコマンドは何ですか？",
        "correct_answer": "ROLLBACK TO SAVEPOINT",
        "explanation": "`SAVEPOINT` でトランザクション内に中間ポイントを設定し、`ROLLBACK TO SAVEPOINT` でそこまで処理を戻すことができます。",
        "category": "TCL",
        "difficulty": "hard"
    },
    {
        "question_text": "【集合住宅の管理人】`apartments` テーブルで、「棟番号」と「部屋番号」の2つの列を組み合わせることで、初めて各部屋を一意に識別できるようになります。このような、複数の列で構成される主キーを何と呼びますか？",
        "correct_answer": "複合主キー",
        "explanation": "複合主キー（Composite Primary Key）は、複数の列の組み合わせの値が一意であることを保証します。",
        "category": "DDL",
        "difficulty": "hard"
    },
    {
        "question_text": "【親子の絆】`departments` (親) と `employees` (子) テーブルがあります。親である部署が削除されたら、関連する子である社員データも自動的に削除されるようにしたい。外部キー制約に付けるこの「連鎖削除」のオプションは何ですか？",
        "correct_answer": "ON DELETE CASCADE",
        "explanation": "`ON DELETE CASCADE` オプションを外部キー制約に追加すると、参照先の親レコードが削除された場合に、参照している子レコードも自動的に削除されます。",
        "category": "DDL",
        "difficulty": "hard"
    },
    {
        "question_text": "【条件分岐の達人】サブクエリが返す複数の値の「いずれか」と等しい場合に `TRUE` を返す演算子があります。`= ANY` と書くこともできますが、より一般的に使われる演算子は何ですか？",
        "correct_answer": "IN",
        "explanation": "`col IN (subquery)` は `col = ANY (subquery)` と等価であり、`IN` の方が一般的に使われます。",
        "category": "サブクエリ",
        "difficulty": "hard"
    },
    {
        "question_text": "【階層構造の探検家】社員テーブルの上司・部下関係のように、自分自身のテーブルを参照して再帰的にデータをたどっていきたい。これを実現するために、`WITH` 句と一緒に使われるキーワードは何ですか？",
        "correct_answer": "RECURSIVE",
        "explanation": "`WITH RECURSIVE` を使うことで、CTE（共通テーブル式）内で自身を再帰的に参照し、階層構造や親子関係を持つデータを展開できます。",
        "category": "高度なSQL",
        "difficulty": "hard"
    },
    {
        "question_text": "【ウィンドウ分析官】ウィンドウ関数で使う `PARTITION BY` 句は何のために使う？ `GROUP BY` 句との違いを念頭に、その役割を簡潔に答えてください。",
        "correct_answer": "計算対象の行をグループ分けする",
        "explanation": "`PARTITION BY` は、ウィンドウ関数の計算対象となる行の範囲（パーティション）を区切ります。`GROUP BY` と違い、行を集約して一つにまとめることはしません。",
        "category": "高度な概念",
        "difficulty": "hard"
    },
    {
        "question_text": "【順位付けの達人】全生徒を成績順に並べ、上位25%をグループ1、次の25%をグループ2...というように、全体を4つのグループに均等に分割するウィンドウ関数は何ですか？",
        "correct_answer": "NTILE()",
        "explanation": "`NTILE(N)` は、順序付けられたパーティションの行を、指定された数 `N` のグループに分割します。",
        "category": "高度な概念",
        "difficulty": "hard"
    },
    {
        "question_text": "【NULLの代役】`price` 列が `NULL` の場合だけ、`0` を表示したい。`COALESCE(price, 0)` と似た働きをする、MySQLでよく使われる2引数の関数は何ですか？",
        "correct_answer": "IFNULL()",
        "explanation": "MySQLの `IFNULL(expr1, expr2)` は、`expr1` が `NULL` でなければ `expr1` を、`NULL` であれば `expr2` を返します。Oracleでは `NVL()` が同様の働きをします。",
        "category": "関数",
        "difficulty": "hard"
    },
    {
        "question_text": "【型変換の魔法使い】`CAST`関数と同じく、データ型を変換するために使われる、PostgreSQLやOracleで一般的な関数（または構文）は何ですか？（`::` を使った構文を答えてください）",
        "correct_answer": "::",
        "explanation": "PostgreSQLでは `value::type` という構文で型変換ができます。例えば `'123'::INTEGER` のように使います。これは `CAST('123' AS INTEGER)` と同じです。",
        "category": "関数",
        "difficulty": "hard"
    },
    {
        "question_text": "【数学者：切り上げ】`3.14` を `4` に、`3.0` を `3` にする、小数点以下を切り上げる関数は何ですか？",
        "correct_answer": "CEILING()",
        "explanation": "`CEILING()` （または `CEIL()`）関数は、引数以上の最小の整数を返します。",
        "category": "関数",
        "difficulty": "hard"
    },
    {
        "question_text": "【数学者：切り捨て】`3.14` を `3` に、`3.99` も `3` にする、小数点以下を切り捨てる関数は何ですか？",
        "correct_answer": "FLOOR()",
        "explanation": "`FLOOR()` 関数は、引数以下の最大の整数を返します。",
        "category": "関数",
        "difficulty": "hard"
    },
    {
        "question_text": "【数学者：絶対値】`-100` を `100` にする、数値の絶対値を求める関数は何ですか？",
        "correct_answer": "ABS()",
        "explanation": "`ABS()` 関数は、数値の絶対値（0からの距離）を返します。",
        "category": "関数",
        "difficulty": "hard"
    },
    {
        "question_text": "【数学者：余り】`10` を `3` で割った余り `1` を求める演算子、または関数名は何ですか？",
        "correct_answer": "%",
        "explanation": "多くのデータベースでは `%` 演算子を使います。`MOD()` 関数が使えるデータベースもあります。",
        "category": "関数",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】プレイヤーのスキル `player_skills` テーブルは `player_id` と `skill_id` で構成されています。同じプレイヤーが同じスキルを2つ以上持てないように、この2つの列の組み合わせで重複がないことを保証する制約は何ですか？",
        "correct_answer": "UNIQUE",
        "explanation": "複数の列にまたがる `UNIQUE` 制約（または複合主キー）を設定することで、その列の組み合わせがテーブル内で一意であることを保証できます。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【権限の管理者】特定の操作（例：テーブル作成、データ閲覧）をまとめた「役割」を作成し、その「役割」をユーザーに与えることで権限管理を効率化したい。この「役割」を作成するコマンドは何ですか？",
        "correct_answer": "CREATE ROLE",
        "explanation": "`CREATE ROLE` で役割を作成し、そのロールに権限を `GRANT` した後、ユーザーにそのロールを `GRANT` することで、権限管理が容易になります。",
        "category": "DCL",
        "difficulty": "hard"
    },
    {
        "question_text": "【JOINの簡略化】`orders` テーブルと `customers` テーブルを `customer_id` で結合したい。両テーブルで結合キーの列名が同じ場合、`ON o.customer_id = c.customer_id` の代わりに、より簡潔に書ける句は何ですか？",
        "correct_answer": "USING",
        "explanation": "`JOIN customers USING (customer_id)` のように `USING` 句を使うと、同名の結合キーを簡潔に記述できます。",
        "category": "JOIN",
        "difficulty": "hard"
    },
    {
        "question_text": "【SQLの詩人】複数行にわたるコメントを書きたい。`--` は一行コメントですが、`/*` で始まり、何で終わる記法を使いますか？",
        "correct_answer": "*/",
        "explanation": "`/* これは複数行にわたるコメントです */` のように、`/*` と `*/` で囲むことで複数行のコメントを記述できます。",
        "category": "その他",
        "difficulty": "hard"
    },
    {
        "question_text": "【ウィンドウ分析官】ウィンドウ関数で `ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING` と指定しました。これは、現在の行と、その「前後何行」を計算範囲に含めるという意味ですか？",
        "correct_answer": "前後1行",
        "explanation": "これは移動平均の計算などで使われるフレーム指定で、「現在の行、前の1行、後の1行」の合計3行を計算範囲とすることを意味します。",
        "category": "高度な概念",
        "difficulty": "hard"
    },
    {
        "question_text": "【データパディング】数値 `7` を、全体で3桁になるように左側をゼロで埋めて `'007'` という文字列にしたい。このような「左詰めゼロ埋め」を行う関数は何ですか？（いずれか1つ）",
        "correct_answer": "LPAD()",
        "explanation": "`LPAD(string, length, pad_string)` は、文字列が指定した長さになるまで、左側を特定の文字で埋めます。",
        "category": "関数",
        "difficulty": "hard"
    },
    {
        "question_text": "【日付計算】`2025-10-01` の日付から `3` 日前の日付を求めたい。このような日付の加減算を行うための一般的な関数または演算子は何ですか？",
        "correct_answer": "DATE_SUB()",
        "explanation": "`DATE_SUB()` (MySQL) や `日付 - INTERVAL '3' DAY` (標準SQL) のような構文で日付の計算を行います。",
        "category": "関数",
        "difficulty": "hard"
    },
    {
        "question_text": "【存在証明・否定形】サブクエリを実行し、結果が1行も返ってこない場合に `TRUE` を返す。特定の条件を満たすデータが「存在しないこと」をチェックする演算子は何ですか？",
        "correct_answer": "NOT EXISTS",
        "explanation": "`NOT EXISTS` 演算子は、サブクエリが空の結果セットを返すかどうかを評価します。",
        "category": "サブクエリ",
        "difficulty": "hard"
    },
    {
        "question_text": "【最強の条件式】サブクエリが返す全ての値よりも大きい場合に `TRUE` を返す比較演算子は何ですか？（例：`> ALL (subquery)`）",
        "correct_answer": "ALL",
        "explanation": "`ALL` 演算子は、サブクエリが返す全ての結果に対して比較条件が成り立つかを判定します。`> ALL` は実質的にサブクエリの最大値より大きいことを意味します。",
        "category": "サブクエリ",
        "difficulty": "hard"
    },
    {
        "question_text": "【データベース診断士】SQLのパフォーマンスが悪い時、データベースがどのようにテーブルにアクセスし、結合しているかの「実行手順書」を確認します。この手順書のことを何と呼びますか？",
        "correct_answer": "実行計画",
        "explanation": "実行計画（Execution Plan）を分析することで、インデックスが使われているか、非効率な処理が行われていないかなどを調査し、クエリのチューニングを行います。",
        "category": "その他",
        "difficulty": "hard"
    },
    {
        "question_text": "【ACID特性】トランザクションが開始してから完了するまでの間、データは常に整合性が取れた状態（例：借方と貸方の合計が常に一致）でなければならない。この性質を何と呼びますか？",
        "correct_answer": "一貫性 (Consistency)",
        "explanation": "一貫性（Consistency）は、トランザクションがデータベースをある整合性の取れた状態から、別の整合性の取れた状態へと遷移させることを保証します。",
        "category": "TCL",
        "difficulty": "hard"
    },
    {
        "question_text": "【インデックスの種類】 `=` を使った完全一致検索には非常に高速ですが、範囲検索 (`>`,`<`) には使えない、ハッシュ値に基づいたインデックスの種類は何ですか？",
        "correct_answer": "ハッシュインデックス",
        "explanation": "ハッシュインデックスはキーをハッシュ化して格納するため等価比較は高速ですが、順序性がないため範囲検索やソートには利用できません。",
        "category": "高度な概念",
        "difficulty": "hard"
    },
    {
        "question_text": "【全文検索の専門家】ブログの記事本文など、長いテキストの中から特定のキーワードを含む文章を高速に検索するために使われる特殊なインデックスの種類は何ですか？",
        "correct_answer": "全文検索インデックス",
        "explanation": "全文検索インデックス（Full-Text Index）は、文章を単語単位で分解して索引化することで、`LIKE '%word%'` よりもはるかに高速なテキスト検索を実現します。",
        "category": "高度な概念",
        "difficulty": "hard"
    },
    {
        "question_text": "【行から列へのピルエット】`PIVOT` の逆の操作で、`'あおぞら', 'ひかり', 'はなぞの'` のように列になっているデータを、`'都市名', '売上'` のような行形式に変換する操作を何と呼びますか？",
        "correct_answer": "UNPIVOT",
        "explanation": "`UNPIVOT` 演算子は、複数の列を複数の行に変換し、クロス集計されたデータを正規化された形式に戻すのに役立ちます。",
        "category": "高度なSQL",
        "difficulty": "hard"
    },
    {
        "question_text": "【INSERT OR UPDATE】レコードを挿入しようとした際に、主キーや一意キーが重複していたら、挿入する代わりに既存のレコードを更新する。このような操作の通称は何ですか？",
        "correct_answer": "UPSERT",
        "explanation": "`UPSERT` (UPdate or inSERT) は通称で、MySQLでは `ON DUPLICATE KEY UPDATE`、PostgreSQLでは `ON CONFLICT DO UPDATE`、標準SQLでは `MERGE` 文で実現されます。",
        "category": "高度なSQL",
        "difficulty": "hard"
    },
    {
        "question_text": "【データの窓から】ウィンドウ関数の一つで、現在のパーティション内での最初の値を返す関数は何ですか？",
        "correct_answer": "FIRST_VALUE()",
        "explanation": "`FIRST_VALUE()` は、現在のフレームまたはパーティション内の最初の行の式の値を返します。",
        "category": "高度な概念",
        "difficulty": "hard"
    },
    {
        "question_text": "【データの窓から】ウィンドウ関数の一つで、現在のパーティション内での最後の値を返す関数は何ですか？",
        "correct_answer": "LAST_VALUE()",
        "explanation": "`LAST_VALUE()` は、現在のフレームまたはパーティション内の最後の行の式の値を返します。",
        "category": "高度な概念",
        "difficulty": "hard"
    },
    {
        "question_text": "【日時の要素抽出】`timestamp` 型のデータから「月」の部分だけを数値で取り出したい。このような日付/時刻の特定の部分を抽出するための標準的な関数は何ですか？",
        "correct_answer": "EXTRACT()",
        "explanation": "`EXTRACT(part FROM source)` は、日付/時刻の値から年、月、日、時などの特定の部分を抽出します。例: `EXTRACT(MONTH FROM '2025-09-20')`",
        "category": "関数",
        "difficulty": "hard"
    },
    {
        "question_text": "【ロックの悲劇】トランザクションAがロックした資源をトランザクションBが待っており、同時にトランザクションBがロックした資源をAが待っている。このようにお互いが相手のロック解除を待ち続け、処理が進まなくなる状態を何と呼びますか？",
        "correct_answer": "デッドロック",
        "explanation": "デッドロックが発生すると、データベース管理システムが一方のトランザクションを強制的にロールバックさせて解消する必要があります。",
        "category": "TCL",
        "difficulty": "hard"
    },
    {
        "question_text": "【SELECT句の住人】`WHERE`句や`GROUP BY`句では使えないが、`SELECT`句の中に直接`SELECT`文を書き、現在の行に関連する単一の値を返すサブクエリを何と呼びますか？",
        "correct_answer": "スカラサブクエリ",
        "explanation": "スカラサブクエリは、単一の列、単一の行（つまり単一の値）を返すサブクエリで、`SELECT`リストや`WHERE`句の値として使用できます。",
        "category": "サブクエリ",
        "difficulty": "hard"
    },
    {
        "question_text": "【FROM句のテーブル】`FROM`句に、物理的なテーブルの代わりに`SELECT`文を書き、その結果セットをあたかも一つのテーブルのように扱えます。この`FROM`句内に書かれたサブクエリを何と呼びますか？",
        "correct_answer": "インラインビュー",
        "explanation": "インラインビュー（または派生テーブル）は、クエリ内で動的に生成される一時的なテーブルとして機能し、複雑なデータ加工を可能にします。",
        "category": "サブクエリ",
        "difficulty": "hard"
    },
    {
        "question_text": "【幻の読み込み】あるトランザクションが複数回同じ`SELECT`文を実行する間に、別のトランザクションが新しい行を`INSERT`したため、後から実行した`SELECT`で「幻の行」が見えてしまう現象を何と呼びますか？",
        "correct_answer": "ファントムリード",
        "explanation": "ファントムリードは、`REPEATABLE READ` 分離レベルでは防げず、`SERIALIZABLE` 分離レベルで防ぐことができる同時実行の問題の一つです。",
        "category": "TCL",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】`quests` テーブルと `quest_takers` テーブルがあります。まだ誰も受注していない、つまり `quest_takers` テーブルに対応する `quest_id` が存在しないクエストを探したい。この時、どちらのテーブルを左側に置いて `LEFT JOIN` を使い、どの列が `NULL` であるかをチェックしますか？",
        "correct_answer": "quest_takers の列",
        "explanation": "`SELECT q.* FROM quests q LEFT JOIN quest_takers qt ON q.id = qt.quest_id WHERE qt.quest_id IS NULL;` のように、左側のテーブルにしか存在しない行は、右側のテーブルの列が `NULL` になります。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】プレイヤー全員のレベルの「合計値」を計算するための集約関数は何ですか？",
        "correct_answer": "SUM()",
        "explanation": "`SUM()` は、指定された列の数値の合計値を計算する集約関数です。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】ゲームマスターとして、全プレイヤーのパスワード `password` 列を、より安全な `hashed_password` 列に置き換えたい。`players` テーブルの `password` 列を削除するためのDDLコマンドは何ですか？",
        "correct_answer": "ALTER TABLE",
        "explanation": "`ALTER TABLE players DROP COLUMN password;` のように、`ALTER TABLE` コマンドはテーブルの構造を変更するために使用します。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】魔法 `spells` テーブルに、新しい列 `element` (属性) を `VARCHAR(10)` 型で追加したい。このテーブル構造の変更を行うコマンドは何ですか？",
        "correct_answer": "ALTER TABLE",
        "explanation": "`ALTER TABLE spells ADD COLUMN element VARCHAR(10);` のように、`ALTER TABLE` コマンドを使って既存のテーブルに新しい列を追加できます。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【相関サブクエリ】外側のクエリで処理中の行の値を、内側のサブクエリの`WHERE`句で参照する。このように、内側と外側が密接に関連し、外側の行ごとに実行されるサブクエリを何と呼びますか？",
        "correct_answer": "相関サブクエリ",
        "explanation": "相関サブクエリは、通常のサブクエリと異なり、単独では実行できません。処理が重くなる傾向がありますが、複雑な条件指定が可能です。",
        "category": "サブクエリ",
        "difficulty": "hard"
    },
    {
        "question_text": "【SQLの分類】`SELECT`, `INSERT`, `UPDATE`, `DELETE` のように、データベース内のデータを直接操作するコマンド群を、その役割から何と呼びますか？（アルファベット3文字）",
        "correct_answer": "DML",
        "explanation": "DMLは Data Manipulation Language（データ操作言語）の略です。",
        "category": "その他",
        "difficulty": "hard"
    },
    {
        "question_text": "【SQLの分類】`CREATE`, `ALTER`, `DROP` のように、テーブルやインデックスといったデータベースの構造（スキーマ）を定義・変更するコマンド群を、その役割から何と呼びますか？（アルファベット3文字）",
        "correct_answer": "DDL",
        "explanation": "DDLは Data Definition Language（データ定義言語）の略です。",
        "category": "その他",
        "difficulty": "hard"
    },
    {
        "question_text": "【SQLの分類】`GRANT`, `REVOKE` のように、データベースへのアクセス権限を管理するコマンド群を、その役割から何と呼びますか？（アルファベット3文字）",
        "correct_answer": "DCL",
        "explanation": "DCLは Data Control Language（データ制御言語）の略です。",
        "category": "その他",
        "difficulty": "hard"
    },
    {
        "question_text": "【SQLの分類】`COMMIT`, `ROLLBACK`, `SAVEPOINT` のように、トランザクションを制御するコマンド群を、その役割から何と呼びますか？（アルファベット3文字）",
        "correct_answer": "TCL",
        "explanation": "TCLは Transaction Control Language（トランザクション制御言語）の略です。",
        "category": "その他",
        "difficulty": "hard"
    },
    {
        "question_text": "【スキーマの探検家】現在接続しているデータベースに、どのようなテーブルが存在するかの一覧を表示したい。多くの対話型クライアントで使われる共通のコマンドは何ですか？",
        "correct_answer": "SHOW TABLES",
        "explanation": "これはSQL標準ではありませんが、MySQLの `SHOW TABLES;` や PostgreSQLの `\\dt` など、データベース製品ごとにテーブル一覧を確認するコマンドが用意されています。",
        "category": "その他",
        "difficulty": "hard"
    },
    {
        "question_text": "【テーブルの設計図】あるテーブルがどのような列で構成され、各列のデータ型や制約がどうなっているか、その定義情報を確認するためのコマンドは何ですか？（いずれか1つ）",
        "correct_answer": "DESCRIBE",
        "explanation": "`DESCRIBE table_name;` (または `DESC table_name;`) は、テーブルの構造を表示します。`SHOW CREATE TABLE table_name;` を使うと、より詳細なDDL文を確認できます。",
        "category": "その他",
        "difficulty": "hard"
    },
    {
        "question_text": "【データ型の選択】日本の郵便番号「123-4567」のように、計算には使わないが桁数が固定されている番号を格納するのに最も適した文字列データ型は何ですか？",
        "correct_answer": "CHAR",
        "explanation": "`CHAR` 型は固定長文字列です。長さが常に同じデータを格納する場合、`VARCHAR` よりも効率が良いことがあります。",
        "category": "DDL",
        "difficulty": "hard"
    },
    {
        "question_text": "【データ型の選択】ブログの記事本文のように、長さが数千、数万文字になる可能性のある非常に長いテキストを格納するのに適したデータ型は何ですか？（いずれか1つ）",
        "correct_answer": "TEXT",
        "explanation": "`TEXT` 型や `CLOB` (Character Large Object) 型は、`VARCHAR` の上限を超える長文テキストを格納するために使用されます。",
        "category": "DDL",
        "difficulty": "hard"
    },
    {
        "question_text": "【データ型の選択】画像や音声ファイルなど、バイナリデータをデータベースに直接格納する場合に使用されるデータ型は何ですか？（いずれか1つ）",
        "correct_answer": "BLOB",
        "explanation": "`BLOB` (Binary Large Object) 型は、画像、音声、動画などのバイナリデータを格納するためのデータ型です。",
        "category": "DDL",
        "difficulty": "hard"
    },
    {
        "question_text": "【条件分岐】`CASE` 式で、`WHEN` 条件のいずれにも一致しなかった場合に返される値を指定する句は何ですか？",
        "correct_answer": "ELSE",
        "explanation": "`CASE WHEN ... THEN ... ELSE ... END` のように、`ELSE` 句はデフォルトの値を指定します。`ELSE` を省略してどの条件にも一致しない場合、`NULL` が返されます。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "【JOINと集計】`departments` テーブルと `employees` テーブルを結合し、部署ごとに「最高給与」を求めたい。この場合、`GROUP BY` 句で指定すべき列はどちらのテーブルの列ですか？",
        "correct_answer": "departments テーブルの列",
        "explanation": "「部署ごと」に集計するため、`GROUP BY departments.department_name` のように、部署を一意に識別する列でグループ化します。",
        "category": "JOIN",
        "difficulty": "hard"
    },
    {
        "question_text": "【あいまい検索・改】`LIKE` 演算子で、「aで始まりcで終わる、ちょうど3文字の文字列」を検索したい。`'a%c'` では長さが不定です。1文字を表すワイルドカード `_` を使って、この条件をどう表現しますか？",
        "correct_answer": "'a_c'",
        "explanation": "`_`（アンダースコア）は、任意の一文字を表すワイルドカードです。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "【順序が大事】`UNION` 演算子で2つの`SELECT`文を結合する場合、結果セット全体の並び順を制御する `ORDER BY` 句は、どこに記述すべきですか？",
        "correct_answer": "最後のSELECT文の後",
        "explanation": "`ORDER BY` 句は、`UNION` で結合された最終的な結果セットに対して適用されるため、一番最後に一度だけ記述します。",
        "category": "高度な概念",
        "difficulty": "hard"
    },
    {
        "question_text": "【文字列の連結】'Hello' と 'World' という2つの文字列を連結して 'HelloWorld' という1つの文字列にしたい。SQL標準で定められている連結演算子は何ですか？",
        "correct_answer": "||",
        "explanation": "`'Hello' || 'World'` のように `||` を使います。一部のデータベース（SQL Serverなど）では `+` 演算子、MySQLでは `CONCAT()` 関数が使われます。",
        "category": "関数",
        "difficulty": "hard"
    },
    {
        "question_text": "【大文字小文字の区別】多くのデータベースでは、文字列比較の際に大文字と小文字を区別しません。この区別の有無や、文字の並び順などを制御するデータベースオブジェクトの設定を何と呼びますか？",
        "correct_answer": "照合順序 (Collation)",
        "explanation": "照合順序は、文字列データのソートと比較ルールを定義します。例えば `_ci` は Case Insensitive（大文字小文字を区別しない）、`_cs` は Case Sensitive（区別する）を意味します。",
        "category": "その他",
        "difficulty": "hard"
    },
    {
        "question_text": "【値のキャスト】`CAST(value AS type)` と同じ働きをする、SQL Serverでよく使われる型変換関数は何ですか？",
        "correct_answer": "CONVERT()",
        "explanation": "`CONVERT(type, value, style)` は、`CAST` と同様の型変換機能に加え、日付の書式設定など、より詳細なスタイル指定が可能です。",
        "category": "関数",
        "difficulty": "hard"
    },
    {
        "question_text": "【トップN問題】部署ごとに給与が高いトップ3の社員を抽出したい。`RANK()` や `DENSE_RANK()` のようなウィンドウ関数を使い、その結果が3以下であるという条件は、どの句に書くべきですか？",
        "correct_answer": "WHERE",
        "explanation": "ウィンドウ関数の結果をサブクエリやCTEで一度計算した後、外側のクエリの `WHERE` 句で `WHERE rank_column <= 3` のようにフィルタリングします。",
        "category": "高度な概念",
        "difficulty": "hard"
    },
    {
        "question_text": "【遅延実行】ユーザーが `DELETE` 文を実行してもすぐには物理的に削除せず、「削除済み」というマークを付けるだけでデータを残しておく。このような削除方法を何と呼びますか？",
        "correct_answer": "論理削除",
        "explanation": "論理削除は、`is_deleted`のようなフラグ列を用意して`UPDATE`で状態を変更する方法です。対義語は、実際にレコードを削除する「物理削除」です。",
        "category": "その他",
        "difficulty": "hard"
    },
    {
        "question_text": "【データベースの正規化】第1正規形とは、「一つのセルには一つの値しか含まない」というルールです。このルールに違反している、一つのセルにカンマ区切りで複数の値が入っている状態を何と呼びますか？",
        "correct_answer": "繰り返しグループ",
        "explanation": "繰り返しグループはリレーショナルデータベースの設計原則に反しており、正規化の過程で解消されるべき対象です。",
        "category": "その他",
        "difficulty": "hard"
    },
    {
        "question_text": "【データベースの正規化】主キーの一部にのみ依存している列を、別のテーブルに分離する。このプロセスは、正規化のどの段階に当たりますか？",
        "correct_answer": "第2正規形",
        "explanation": "第2正規形（2NF）は、複合主キーを持つテーブルにおいて、主キーの一部にしか関数従属しない列が存在しない状態を指します。",
        "category": "その他",
        "difficulty": "hard"
    },
    {
        "question_text": "【データベースの正規化】主キー以外の列に関数従属している列（推移的関数従属性）を、別のテーブルに分離する。このプロセスは、正規化のどの段階に当たりますか？",
        "correct_answer": "第3正規形",
        "explanation": "第3正規形（3NF）は、2NFであり、かつ主キー以外の列への推移的関数従属が存在しない状態を指します。",
        "category": "その他",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】`players` テーブルから、レベルが99の「勇者」のレコードを1件だけ取得したい。SQL Serverで使われる、`SELECT`の直後に記述して取得件数を制限するキーワードは何ですか？",
        "correct_answer": "TOP",
        "explanation": "`SELECT TOP 1 * FROM players WHERE job = '勇者' AND level = 99;` のように `TOP` を使います。標準SQLでは `FETCH FIRST 1 ROWS ONLY` が使われます。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】アイテム `items` テーブルと、アイテムのカテゴリ `item_categories` テーブルがあります。すべてのアイテムについて、アイテム名とそのカテゴリ名を表示したい。どんな `JOIN` を使いますか？",
        "correct_answer": "INNER JOIN",
        "explanation": "カテゴリが設定されているアイテムのみ表示する場合、両方のテーブルに存在するレコードを結合する `INNER JOIN` が適しています。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】まだカテゴリが設定されていないアイテムも含め、すべてのアイテムを一覧表示し、カテゴリ名が存在すれば表示したい。どんな `JOIN` を使いますか？",
        "correct_answer": "LEFT JOIN",
        "explanation": "主テーブル（この場合は `items`）の全レコードを残したい場合、`LEFT JOIN` を使います。対応するカテゴリがないアイテムは、カテゴリ名の列が `NULL` になります。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】ボスモンスターとの戦闘ログ `battle_logs` を保存するテーブルを作成します。このテーブルは非常に多くの行が追加されるため、自動で連番が振られるID列を用意したい。多くのDBで使える、列定義に付けるこの自動採番の属性は何ですか？",
        "correct_answer": "AUTO_INCREMENT",
        "explanation": "`AUTO_INCREMENT` (MySQL) や `IDENTITY` (SQL Server)、またはデータ型として `SERIAL` (PostgreSQL) を使うことで、`INSERT` 時に自動で連番を生成できます。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【制約違反】主キーが重複するレコードを `INSERT` しようとしたり、存在しない外部キーを参照しようとしたりすると、データベースはエラーを返します。このような、データの整合性を保つためのルール違反を何と呼びますか？",
        "correct_answer": "制約違反",
        "explanation": "主キー制約、外部キー制約、一意キー制約、CHECK制約、NOT NULL制約などに違反すると、操作は失敗しエラーとなります。",
        "category": "その他",
        "difficulty": "hard"
    },
    {
        "question_text": "【テーブルの別名】`SELECT e.name, d.name FROM employees e JOIN departments d ON e.dept_id = d.id;` のように、テーブル名が長かったり、自己結合したりする際に使う、`e` や `d` のような短い別名を何と呼びますか？",
        "correct_answer": "エイリアス",
        "explanation": "テーブルや列に `AS` キーワード（省略可能）を使ってエイリアス（別名）を付けることで、クエリの可読性を向上させることができます。",
        "category": "DQL",
        "difficulty": "hard"
    },
    {
        "question_text": "【バックアップからの復元】データベース全体が破損してしまいました。幸い、昨夜取得したバックアップファイルがあります。このバックアップファイルを使って、データベースを昨夜の状態に戻す操作を一般的に何と呼びますか？",
        "correct_answer": "リストア",
        "explanation": "リストア（Restore）は、バックアップからデータを復元する操作です。障害復旧計画において非常に重要なプロセスです。",
        "category": "その他",
        "difficulty": "hard"
    },
    {
        "question_text": "【SQLインジェクション】Webアプリケーションの入力フォームに `' OR '1'='1` のような悪意のある文字列を入力し、SQL文の構造を不正に書き換えてデータベースを攻撃する手法を何と呼びますか？",
        "correct_answer": "SQLインジェクション",
        "explanation": "SQLインジェクションは深刻な脆弱性の一つです。これを防ぐためには、プレースホルダ（バインド変数）を使った静的プレースホルダの実装が必須です。",
        "category": "その他",
        "difficulty": "hard"
    },
    {
        "question_text": "【クエリの再利用】よく使う複雑な `SELECT` 文の結果を、あたかも読み取り専用のテーブルのように見せるためのデータベースオブジェクトは何ですか？",
        "correct_answer": "ビュー (VIEW)",
        "explanation": "ビューは実データを持たず、ビューへの問い合わせがあった際に定義された `SELECT` 文が実行されます。複雑なクエリを単純化し、セキュリティを高める効果もあります。",
        "category": "高度な概念",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】`monsters` テーブルには、`family`（系統）という列があります。スライム系、ドラゴン系など、系統ごとのモンスターの平均HPを求めたい。この「系統ごと」の集計を実現する句は何ですか？",
        "correct_answer": "GROUP BY",
        "explanation": "`SELECT family, AVG(hp) FROM monsters GROUP BY family;` のように、`GROUP BY` 句で指定した列の値が同じ行をグループ化し、集約関数を適用します。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】パーティメンバー `party_members` テーブルから、職業(job)が '戦士' または '魔法使い' のメンバーを全員リストアップしたい。`WHERE` 句で、2つの条件を「または」で結ぶ論理演算子は何ですか？",
        "correct_answer": "OR",
        "explanation": "`WHERE job = '戦士' OR job = '魔法使い'` または `WHERE job IN ('戦士', '魔法使い')` のように記述します。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】プレイヤー `players` テーブルから、レベルが50以上「かつ」職業が '賢者' であるプレイヤーを探したい。`WHERE` 句で、2つの条件を「かつ」で結ぶ論理演算子は何ですか？",
        "correct_answer": "AND",
        "explanation": "`WHERE level >= 50 AND job = '賢者'` のように、`AND` を使うと複数の条件をすべて満たす行を絞り込めます。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】新しく「ギルドマスター」という役割 `ROLE` を作成し、その役割にギルドメンバーテーブルへの全権限を与えたい。`GRANT ALL PRIVILEGES ON guild_members TO ?` の `?` に入るべきものは何ですか？",
        "correct_answer": "ギルドマスター",
        "explanation": "`GRANT` 文では、権限を付与する対象として、ユーザー名だけでなくロール（役割）名も指定できます。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】`items` テーブルの `price` 列のデータ型を、整数（`INTEGER`）から、より精度の高い少数も扱える `DECIMAL(10, 2)` に変更したい。この列の定義を変更するDDLコマンドは何ですか？",
        "correct_answer": "ALTER TABLE",
        "explanation": "`ALTER TABLE items MODIFY COLUMN price DECIMAL(10, 2);` のように、`ALTER TABLE` を使って既存の列のデータ型や定義を変更します。（構文はDB製品により多少異なります）",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】冒険の記録 `adventure_log` テーブルには、もう不要になった古いデータが大量に溜まっています。テーブルの構造はそのままに、中身のデータをすべて高速に削除するコマンドは何ですか？",
        "correct_answer": "TRUNCATE TABLE",
        "explanation": "`TRUNCATE TABLE adventure_log;` は、`DELETE FROM adventure_log;` よりも高速に全件削除を行いますが、トランザクションログをほとんど記録しないため、通常ロールバックできません。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】ギルド対抗戦の結果 `guild_battles` テーブルと、ギルド `guilds` テーブルがあります。勝利ギルドIDと敗北ギルドIDが記録されているテーブルから、勝利ギルド名と敗北ギルド名を表示したい。この時、`guilds` テーブルを2回 `JOIN` する必要がありますが、2回目の `JOIN` で使う `guilds` テーブルには何が必要ですか？",
        "correct_answer": "別名 (エイリアス)",
        "explanation": "`... FROM guild_battles gb JOIN guilds winner ON gb.winner_id = winner.id JOIN guilds loser ON gb.loser_id = loser.id` のように、同じテーブルを複数回JOINする際は、エイリアスで区別する必要があります。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】プレイヤーのインベントリ `inventory` テーブルに、アイテムを追加しようとしました。しかし、その `item_id` が `items` テーブルに存在しなかったため、エラーになりました。これはどの制約に違反していますか？",
        "correct_answer": "外部キー制約",
        "explanation": "外部キー制約は、`inventory` テーブルの `item_id` が、必ず親である `items` テーブルの `id` に存在することを保証し、データの整合性を保ちます。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】一時的に強力な効果を付与する魔法の効果時間を記録するため、トランザクションの分離レベルを一時的に変更したい。この分離レベルを設定するためのコマンドは何ですか？",
        "correct_answer": "SET TRANSACTION",
        "explanation": "`SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;` のように、`SET TRANSACTION` コマンドで、現在のトランザクションに限り分離レベルを変更できます。",
        "category": "RPG-DB",
        "difficulty": "hard"
    },
    {
        "question_text": "【RPG風問題】`players` テーブルには、`name` 列に `UNIQUE` 制約がかかっています。すでに '勇者' という名前のプレイヤーがいる状態で、別のプレイヤーの名前を '勇者' に `UPDATE` しようとすると、何というエラーが発生しますか？",
        "correct_answer": "一意制約違反",
        "explanation": "一意制約（UNIQUE constraint）違反は、`UNIQUE` または `PRIMARY KEY` が設定された列に、すでに存在する値を挿入または更新しようとしたときに発生します。",
        "category": "RPG-DB",
        "difficulty": "hard"
    }
];
