/* クイズの問題集「SQL_easy」（index2.js から分けたもの。選んだときだけ読み込みます） */
var SQL_easy =
[
    {
        "question_text": "テーブルからデータを検索（取得）するために使用する基本的なSQL文は `SELECT` である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`SELECT` 文は、データベースからデータを取得するための最も基本的な命令です。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQL文の終わりには、常にセミコロン `;` を付けなければならない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "多くのデータベースクライアントではセミコロンが文の区切りとして推奨されますが、文が1つだけの場合は省略可能なことが多いです。ただし、複数の文を連続して実行する場合は必須です。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "`UPDATE` 文は、テーブルに新しい行を追加するために使用する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`UPDATE` 文は、テーブル内の「既存の」行のデータを更新するために使用します。新しい行を追加するのは `INSERT` 文です。",
        "category": "DML",
        "difficulty": "easy"
    },
    {
        "question_text": "`WHERE` 句は、`SELECT` 文で取得する行を特定の条件でフィルタリング（絞り込み）するために使用する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`WHERE` 句を使うことで、`age > 20` のような条件に一致する行だけを抽出できます。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "テーブルのすべての列を取得するには `SELECT ALL FROM table_name;` と書く。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "すべての列を取得するにはアスタリスク `*` を使い、`SELECT * FROM table_name;` と書きます。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "`DELETE FROM users;` のように `WHERE` 句を省略して `DELETE` 文を実行すると、テーブル内のすべての行が削除される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`WHERE` 句を省略すると、テーブル内の全行が削除対象となるため、非常に危険な操作です。注意しましょう。",
        "category": "DML",
        "difficulty": "easy"
    },
    {
        "question_text": "`ORDER BY` 句は、検索結果を指定した列の値に基づいて並べ替えるために使用する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`ORDER BY column_name ASC` (昇順) や `ORDER BY column_name DESC` (降順) のように使います。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "`INSERT` 文は、テーブルの構造（列の定義など）を変更するために使用する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`INSERT` 文はテーブルにデータを「追加」するためのものです。テーブルの構造を変更するのは `ALTER TABLE` 文です。",
        "category": "DML",
        "difficulty": "easy"
    },
    {
        "question_text": "`NULL` は、`0`（ゼロ）や空文字列 `''` と同じ意味である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`NULL` は「値が存在しない」という特別な状態を表します。`0` や空文字列は具体的な値ですが、`NULL` は値がないことを示します。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "ある列の値が `NULL` である行を検索するには `WHERE column_name = NULL` と書く。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`NULL` との比較には `=` 演算子は使えず、`IS NULL` または `IS NOT NULL` を使う必要があります。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "`LIKE` 演算子は、文字列の部分一致検索（パターンマッチング）を行うために使用する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`%` (0文字以上の任意の文字列) や `_` (任意の1文字) といったワイルドカードと組み合わせて使います。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "`BETWEEN` 演算子は、値が指定した範囲内にあるかどうかを判定する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`WHERE age BETWEEN 20 AND 30` は `WHERE age >= 20 AND age <= 30` と同じ意味になります。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "`IN` 演算子は、値が指定したリストのいずれかの値と一致するかどうかを判定する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`WHERE country IN ('Japan', 'USA')` のように、複数の `OR` 条件を簡潔に書くことができます。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "`DISTINCT` キーワードは、検索結果から重複する行をすべて表示するために使う。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`DISTINCT` は、検索結果から重複する行を「除外」し、一意な値のリストを取得するために使います。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "`COUNT(*)` は、テーブル内のすべての行数を数える集計関数である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`COUNT(column_name)` とすると、その列で `NULL` でない値の数を数えます。",
        "category": "集計関数",
        "difficulty": "easy"
    },
    {
        "question_text": "`SUM()` と `AVG()` は、それぞれ数値列の合計値と平均値を計算する集計関数である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これらは `GROUP BY` 句と組み合わせて使うことで、グループごとの集計値を求めることができます。",
        "category": "集計関数",
        "difficulty": "easy"
    },
    {
        "question_text": "`GROUP BY` 句は、指定した列の値が同じ行をグループ化し、集計関数を適用するために使用する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "例えば、部署ごとに平均給与を計算する、といった使い方ができます。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "`HAVING` 句は、`GROUP BY` でグループ化する「前」の行をフィルタリングするために使用する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`HAVING` 句は、`GROUP BY` でグループ化された「後」の結果に対して、集計関数の結果を使ってフィルタリングを行います。グループ化する前の行をフィルタリングするのは `WHERE` 句です。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "2つのテーブルを結合するには `JOIN` 句を使用する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`INNER JOIN`, `LEFT JOIN` などの種類があり、`ON` 句で結合条件を指定します。",
        "category": "JOIN",
        "difficulty": "easy"
    },
    {
        "question_text": "`INNER JOIN` は、両方のテーブルに結合条件を満たす行が存在する場合にのみ、その行を結果に含める。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これは最も一般的な結合方法で、両方のテーブルに関連するデータのみを抽出します。",
        "category": "JOIN",
        "difficulty": "easy"
    },
    {
        "question_text": "`LEFT JOIN` は、右側のテーブルに一致する行がなくても、左側のテーブルのすべての行を結果に含める。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "このとき、右側のテーブルに対応するデータがない行では、その列の値は `NULL` になります。",
        "category": "JOIN",
        "difficulty": "easy"
    },
    {
        "question_text": "`UNION` 演算子は、2つの `SELECT` 文の結果を縦に結合（和集合）する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "デフォルトでは重複する行は除外されます。重複を含めたい場合は `UNION ALL` を使います。",
        "category": "集合演算子",
        "difficulty": "easy"
    },
    {
        "question_text": "`CREATE TABLE` 文は、新しいデータベースを作成するために使用する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`CREATE TABLE` は新しい「テーブル」を作成します。新しい「データベース」を作成するのは `CREATE DATABASE` です。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "`DROP TABLE` 文は、テーブルからすべての行を削除するが、テーブルの構造は残す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`DROP TABLE` は、テーブルのデータと構造の両方を完全に削除します。データだけを削除するのは `DELETE` や `TRUNCATE` です。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "`ALTER TABLE` 文は、既存のテーブルに列を追加したり、削除したりするために使用する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`ALTER TABLE ... ADD COLUMN ...` や `ALTER TABLE ... DROP COLUMN ...` のようにして、テーブルの構造を変更します。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "主キー（PRIMARY KEY）制約は、テーブル内で列の値が重複することを許可する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "主キーは、テーブル内の各行を一意に識別するためのもので、重複する値や `NULL` 値は許可されません。",
        "category": "制約",
        "difficulty": "easy"
    },
    {
        "question_text": "外部キー（FOREIGN KEY）制約は、2つのテーブル間の参照関係を定義するために使用する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "外部キーは、参照先のテーブルに存在する値（通常は主キー）しか持つことができず、データの整合性を保ちます。",
        "category": "制約",
        "difficulty": "easy"
    },
    {
        "question_text": "`NOT NULL` 制約は、列に `NULL` 値が入ることを防ぐ。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "この制約が設定された列には、必ず何らかの値を挿入する必要があります。",
        "category": "制約",
        "difficulty": "easy"
    },
    {
        "question_text": "ビュー（VIEW）は、`SELECT` 文の結果を元に作られる、実体のない仮想的なテーブルである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "複雑なクエリを単純化したり、セキュリティのために特定の列や行だけをユーザーに見せたりするのに使われます。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "インデックス（INDEX）は、テーブルへのデータ挿入を高速化するために作成される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "インデックスは、データの「検索」（SELECT文）を高速化するために作成されます。データ挿入や更新の際にはインデックスの更新も必要になるため、逆にわずかに遅くなる可能性があります。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "`AS` キーワードは、列名やテーブル名に別名（エイリアス）を付けるために使用する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`SELECT user_name AS name FROM users AS u` のように、結果の列名を分かりやすくしたり、クエリを短くしたりするのに使われます。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLでは、文字列を囲むのにシングルクォーテーション `'` のみを使用できる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "標準SQLではシングルクォーテーション `'` を使いますが、多くのデータベースシステムではダブルクォーテーション `\"` も許容しています（ただし、`\"` は識別子を囲むのに使われることもあり、挙動が異なる場合があります）。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "`TRUNCATE TABLE` は `DELETE FROM` と同じく、一行ずつ行を削除するため、実行速度は変わらない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`TRUNCATE` はテーブルを一度初期化するような操作で、トランザクションログを最小限にしか使わないため、`DELETE` よりもはるかに高速に全行を削除できます。",
        "category": "DML",
        "difficulty": "easy"
    },
    {
        "question_text": "サブクエリ（副問い合わせ）とは、`SELECT` 文の中にネストされた別の `SELECT` 文のことである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "サブクエリは `WHERE` 句、`FROM` 句、`SELECT` 句など、様々な場所で使うことができ、複雑な条件でのデータ抽出を可能にします。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "`MAX()` と `MIN()` は、それぞれ数値列の最大値と最小値を求める集計関数である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これらの関数は数値だけでなく、文字列や日付に対しても辞書順や時系列順で最大・最小を求めることができます。",
        "category": "集計関数",
        "difficulty": "easy"
    },
    {
        "question_text": "`LIMIT` 句は、検索結果の行数を指定した数に制限するために使用する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`LIMIT 10` は最初の10行だけを取得します。SQL Serverでは `TOP 10`、Oracleでは `FETCH FIRST 10 ROWS ONLY` が同様の機能です。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "`OFFSET` 句は、検索結果の先頭から指定した行数分をスキップするために使用する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`LIMIT 10 OFFSET 20` は、最初の20行をスキップして、次の10行（21行目から30行目）を取得します。ページネーションの実装によく使われます。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "`CASE` 式は、`if...then...else` のように、条件に応じて返す値を分岐させるために使用する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`SELECT CASE WHEN score >= 80 THEN 'A' ELSE 'B' END` のように、データの内容に基づいて新しい値を生成するのに便利です。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "トランザクションは、`BEGIN`, `COMMIT`, `ROLLBACK` といったコマンドで制御される、一連の処理のまとまりである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "トランザクション内の処理は、すべて成功するか（`COMMIT`）、すべて失敗する（`ROLLBACK`）かのどちらかであり、データの整合性を保証します（ACID特性）。",
        "category": "TCL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `GRANT` 文は、ユーザーから権限を剥奪するために使用する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`GRANT` はユーザーに権限を「与える」ために使用します。権限を剥奪するのは `REVOKE` 文です。",
        "category": "DCL",
        "difficulty": "easy"
    },
    {
        "question_text": "`UNIQUE` 制約は、列の値がテーブル内で一意であることを保証するが、`NULL` 値は複数許可される場合がある。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "主キー（PRIMARY KEY）は `UNIQUE` と `NOT NULL` の両方の性質を持ちますが、`UNIQUE` 制約だけの場合は、データベースシステムによって `NULL` が複数許可されることがあります。",
        "category": "制約",
        "difficulty": "easy"
    },
    {
        "question_text": "`FULL OUTER JOIN` は、左右両方のテーブルのすべての行を結果に含め、一致しない部分は `NULL` で埋める。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これは、`LEFT JOIN` と `RIGHT JOIN` の結果を合わせたものと考えることができます。",
        "category": "JOIN",
        "difficulty": "easy"
    },
    {
        "question_text": "`CONCAT()` 関数は、複数の文字列を連結するために使用する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`CONCAT('Hello', ' ', 'World')` は `'Hello World'` を返します。データベースによっては `+` や `||` といった演算子が使える場合もあります。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "`LENGTH()` または `LEN()` 関数は、文字列の文字数を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "関数名はデータベースシステムによって `LENGTH` だったり `LEN` だったりします。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "`UPPER()` と `LOWER()` は、それぞれ文字列を大文字と小文字に変換する関数である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "検索の際に大文字・小文字を区別しないようにするため、`WHERE UPPER(name) = 'TARO'` のように使われることがあります。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "`SUBSTRING()` または `SUBSTR()` 関数は、文字列の一部を抽出するために使用する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`SUBSTRING('Python', 1, 3)` は `'Pyt'` を返します（開始位置が1か0かはデータベースによります）。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "`REPLACE()` 関数は、文字列内のある部分文字列を別の部分文字列に置換する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`REPLACE('Hello', 'l', 'L')` は `'HeLLo'` を返します。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "`NOW()` や `CURRENT_TIMESTAMP` は、現在の日付と時刻を取得する関数である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "レコードが作成・更新された時刻を記録するためによく使われます。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "`CAST()` 関数は、データ型を別の型に変換するために使用する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`CAST('123' AS INTEGER)` のように、文字列を数値に変換したり、数値を文字列に変換したりするのに使います。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "`COALESCE()` 関数は、引数リストの中で最初に見つかった `NULL` でない値を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`COALESCE(column_a, column_b, 'default')` のように、`NULL` の場合に代替値を表示するのに非常に便利です。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "ウィンドウ関数は、現在の行に関連する行のセットに対して計算を行う、高度な分析機能を提供する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`ROW_NUMBER() OVER (ORDER BY ...)` や `SUM(sales) OVER (PARTITION BY ...)` のように、行のランキング付けや移動平均の計算などが、`GROUP BY` を使わずにできます。",
        "category": "高度なSQL",
        "difficulty": "easy"
    },
    {
        "question_text": "共通テーブル式（CTE）は、`WITH` 句を使って、クエリ内で一時的な名前付き結果セットを定義する機能である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "複雑なクエリを複数の論理的なステップに分割し、可読性を向上させるのに役立ちます。再帰的なクエリも可能です。",
        "category": "高度なSQL",
        "difficulty": "easy"
    },
    {
        "question_text": "DMLはデータ操作言語（Data Manipulation Language）の略である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`INSERT`, `UPDATE`, `DELETE` がこれに分類されます。",
        "category": "SQLの分類",
        "difficulty": "easy"
    },
    {
        "question_text": "DDLはデータ定義言語（Data Definition Language）の略である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`CREATE`, `ALTER`, `DROP` がこれに分類されます。",
        "category": "SQLの分類",
        "difficulty": "easy"
    },
    {
        "question_text": "DQLはデータ問い合わせ言語（Data Query Language）の略である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`SELECT` がこれに分類されます。（DMLの一部とされることもあります）",
        "category": "SQLの分類",
        "difficulty": "easy"
    },
    {
        "question_text": "DCLはデータ制御言語（Data Control Language）の略である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`GRANT`, `REVOKE` がこれに分類されます。",
        "category": "SQLの分類",
        "difficulty": "easy"
    },
    {
        "question_text": "TCLはトランザクション制御言語（Transaction Control Language）の略である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`BEGIN`, `COMMIT`, `ROLLBACK` がこれに分類されます。",
        "category": "SQLの分類",
        "difficulty": "easy"
    },
    {
        "question_text": "`SELECT` 句に書かれた列のエイリアスは、同じ `SELECT` 文の `WHERE` 句で直接使用できる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "SQL文の論理的な評価順序では `WHERE` 句が `SELECT` 句より先に評価されるためです。`ORDER BY` 句では使用できます。",
        "category": "高度なSQL",
        "difficulty": "easy"
    },
    {
        "question_text": "`EXCEPT` 演算子は、最初の `SELECT` 文の結果から、2番目の `SELECT` 文の結果に含まれる行を除外する（差集合）。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`UNION` (和集合)、`INTERSECT` (積集合) と合わせて集合演算子と呼ばれます。",
        "category": "集合演算子",
        "difficulty": "easy"
    },
    {
        "question_text": "`INTERSECT` 演算子は、両方の `SELECT` 文の結果に共通して存在する行のみを返す（積集合）。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`UNION` (和集合)、`EXCEPT` (差集合) と合わせて集合演算子と呼ばれます。",
        "category": "集合演算子",
        "difficulty": "easy"
    },
    {
        "question_text": "`LIKE 'a%b'` というパターンは、`a` で始まり `b` で終わる、任意の長さの文字列にマッチする。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`%` は0文字以上の任意の文字列にマッチするワイルドカードです。`'acb'` や `'a_super_long_string_b'` などにマッチします。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "`LIKE 'a_b'` というパターンは、`'acb'` にはマッチするが `'accb'` にはマッチしない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`_` は任意の「1文字」にマッチするワイルドカードです。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "自己結合（Self Join）とは、同じテーブルを2つの異なるエイリアスで扱い、自分自身と結合することである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "例えば、従業員テーブルで、各従業員とその上司（同じテーブル内にいる）の情報を取得する、といった場合に使われます。",
        "category": "JOIN",
        "difficulty": "easy"
    },
    {
        "question_text": "`GROUP BY` 句を使用する場合、`SELECT` 句に含めることができるのは、`GROUP BY` で指定した列か、集計関数（`SUM`, `COUNT`など）だけである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これはSQLの重要なルールです。グループ化されていない列を `SELECT` 句に含めると、どの行の値を返すべきかデータベースが判断できず、エラーになります。（一部のDBでは例外的な動作をすることがあります）",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "`ON` 句はテーブルの結合条件を指定し、`WHERE` 句は結合後の結果全体をフィルタリングする。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`INNER JOIN` では両者の結果は同じですが、`OUTER JOIN` では `ON` と `WHERE` で条件を指定する場所によって、結果が大きく異なる場合があります。",
        "category": "JOIN",
        "difficulty": "easy"
    },
    {
        "question_text": "`UPDATE users SET age = age + 1` という文は、`users` テーブルのすべてのユーザーの年齢を1つ増やす。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`WHERE` 句が省略されているため、テーブルのすべての行が更新対象となります。",
        "category": "DML",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLインジェクションは、Webアプリケーションの脆弱性の一種で、不正なSQL文を実行させられる攻撃である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "ユーザーからの入力を適切に処理（エスケープ）せずにSQL文に埋め込むことで発生します。プレースホルダの使用が基本的な対策です。",
        "category": "セキュリティ",
        "difficulty": "easy"
    },
    {
        "question_text": "正規化とは、データベースのテーブル設計において、データの冗長性を減らし、一貫性を高めるためのプロセスである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "第一正規形、第二正規形、第三正規形など、複数の段階があり、データの重複をなくし、更新時の不整合を防ぐことを目的とします。",
        "category": "データベース設計",
        "difficulty": "easy"
    },
    {
        "question_text": "`DEFAULT` 制約は、`INSERT` 時に列の値が指定されなかった場合に、自動的に設定される値を定義する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`CREATE TABLE ... ( created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP )` のように、登録日時を自動で記録するのによく使われます。",
        "category": "制約",
        "difficulty": "easy"
    },
    {
        "question_text": "`CHECK` 制約は、列に入る値が特定の条件を満たすことを保証する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`CREATE TABLE ... ( age INT CHECK (age >= 0) )` のように、`age` が負の値にならないようにする、といったデータの整合性を保つルールを定義できます。",
        "category": "制約",
        "difficulty": "easy"
    },
    {
        "question_text": "`RIGHT JOIN` は、`LEFT JOIN` の左右のテーブルを入れ替えたものと等価である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`A LEFT JOIN B` は `B RIGHT JOIN A` と同じ結果を返します。一般的には、読みやすさから `LEFT JOIN` が好まれることが多いです。",
        "category": "JOIN",
        "difficulty": "easy"
    },
    {
        "question_text": "ストアドプロシージャとは、データベースサーバー上に保存され、実行可能な一連のSQL文の集まりである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "複雑な処理をデータベース側でカプセル化し、アプリケーションからの呼び出しを単純化したり、ネットワークトラフィックを削減したりするのに使われます。",
        "category": "高度なSQL",
        "difficulty": "easy"
    },
    {
        "question_text": "トリガーとは、テーブルに対して `INSERT`, `UPDATE`, `DELETE` が行われた際に、自動的に実行される処理のことである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "例えば、「商品が購入されたら、在庫テーブルの在庫数を減らす」といった関連する処理を自動的に実行させ、データの整合性を保つのに使われます。",
        "category": "高度なSQL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLでは、`--` で始まる行はコメントとして扱われる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`--` から行末までがコメントになります。`/* ... */` で複数行のコメントを書くこともできます。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "`SELECT` 文の実行順序において、`FROM` 句は `SELECT` 句よりも先に評価される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "論理的な評価順序は、大まかに `FROM` -> `WHERE` -> `GROUP BY` -> `HAVING` -> `SELECT` -> `ORDER BY` となります。このため、`WHERE` 句で `SELECT` 句のエイリアスは使えません。",
        "category": "高度なSQL",
        "difficulty": "easy"
    },
    {
        "question_text": "シーケンス（SEQUENCE）は、主キーなどで使うための一意な連続番号を生成するデータベースオブジェクトである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "MySQLの `AUTO_INCREMENT` と似た機能ですが、シーケンスはテーブルから独立したオブジェクトとして存在します。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "`ROLLBACK` を実行すると、トランザクション開始前の状態にデータベースが復元される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "トランザクション内で行われた変更がすべて取り消され、処理がなかったことになります。",
        "category": "TCL",
        "difficulty": "easy"
    },
    {
        "question_text": "`COMMIT` を実行すると、トランザクション内で行われた変更がデータベースに恒久的に保存される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`COMMIT` されると、変更は永続化され、後から `ROLLBACK` することはできません。",
        "category": "TCL",
        "difficulty": "easy"
    },
    {
        "question_text": "`CROSS JOIN` は、2つのテーブルのすべての行の組み合わせ（デカルト積）を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`ON` 句による結合条件がないため、結果の行数は `(テーブルAの行数) * (テーブルBの行数)` となります。通常、意図しない限り使うことは少ないです。",
        "category": "JOIN",
        "difficulty": "easy"
    },
    {
        "question_text": "`ANY` 演算子は、サブクエリが返す複数の値の「いずれか」と条件が一致すれば `True` を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "例えば `> ANY (サブクエリ)` は、サブクエリが返す値の最小値より大きい、という意味になります。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "`ALL` 演算子は、サブクエリが返す複数の値の「すべて」と条件が一致すれば `True` を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "例えば `> ALL (サブクエリ)` は、サブクエリが返す値の最大値より大きい、という意味になります。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "`VARCHAR(50)` というデータ型は、最大50文字の可変長の文字列を格納できることを意味する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`CHAR(50)` が常に50文字分の領域を確保するのに対し、`VARCHAR` は実際のデータ長に応じてストレージを消費します。",
        "category": "データ型",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLは、大文字と小文字を常に区別する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "SQLキーワード（`SELECT`, `FROM`など）は通常、大文字と小文字を区別しません。テーブル名や列名については、データベースの設定（照合順序）によって区別されたりされなかったりします。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "データベースの分離レベル（ISOLATION LEVEL）は、トランザクションの同時実行性を制御するための設定である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "ダーティリードやファントムリードといった問題をどこまで許容するかを、`READ COMMITTED` や `SERIALIZABLE` といったレベルで設定します。",
        "category": "TCL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLでは、`AND` は `OR` よりも演算子の優先順位が高い。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`A OR B AND C` は `A OR (B AND C)` と解釈されます。意図しない結果を避けるため、括弧 `()` を使って評価順序を明示するのが良い習慣です。",
        "category": "演算子",
        "difficulty": "easy"
    },
    {
        "question_text": "テーブルのすべてのデータを高速に削除する `TRUNCATE` は、DML（データ操作言語）に分類される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`TRUNCATE` は `ROLLBACK` できない、暗黙的な `COMMIT` を伴うなどの性質から、DDL（データ定義言語）に分類されることが多いです。",
        "category": "SQLの分類",
        "difficulty": "easy"
    },

    {
        "question_text": "相関サブクエリは、外側のクエリの値に依存しない、独立して実行可能なサブクエリである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "相関サブクエリは、外側のクエリの各行に対して、その行の値を参照しながら実行されます。そのため、外側のクエリの行数分だけ繰り返し実行される可能性があり、パフォーマンスに注意が必要です。",
        "category": "高度なSQL",
        "difficulty": "easy"
    },
    {
        "question_text": "`EXISTS` 演算子は、サブクエリが1行以上の行を返す場合に `True` を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`WHERE EXISTS (SELECT ...)` のように使い、関連するデータが存在するかどうかを効率的にチェックするのに便利です。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "`COUNT(DISTINCT column_name)` は、指定した列に含まれる一意な（重複を除いた）値の数を数える。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "例えば、サイトを訪れたユニークユーザーの数を数える、といった場合に利用します。",
        "category": "集計関数",
        "difficulty": "easy"
    },
    {
        "question_text": "ストアドファンクションは、値を返すことができる、データベース内に保存されたプログラムである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "ストアドプロシージャと似ていますが、ファンクションは必ず値を返し、`SELECT` 文の中などで式の一部として呼び出すことができます。",
        "category": "高度なSQL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLにおいて、`NULL` と `NULL` を `+` で足し算した結果は `0` になる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`NULL` を含む算術演算の結果は、基本的にすべて `NULL` になります。値が不明なので、計算結果も不明である、という考え方です。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "マテリアライズドビュー（実体化ビュー）は、ビューの定義だけでなく、その実行結果（データ）も物理的に保存する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これにより、複雑で時間のかかるクエリの結果を事前に計算・保存しておくことで、ビューへのアクセスを高速化できます。ただし、元データが更新された際にはリフレッシュが必要です。",
        "category": "高度なSQL",
        "difficulty": "easy"
    },
    {
        "question_text": "`DECIMAL(5, 2)` というデータ型は、全体で最大5桁、そのうち小数点以下が2桁の固定小数点数を格納できる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これは `-999.99` から `999.99` までの値を正確に表現できます。金融計算など、誤差が許されない場合に `FLOAT` の代わりに使用されます。",
        "category": "データ型",
        "difficulty": "easy"
    },
    {
        "question_text": "`SELECT` 文において、`WHERE` 句は `GROUP BY` 句の後に記述する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "構文上の記述順序は `WHERE` -> `GROUP BY` -> `HAVING` -> `ORDER BY` となります。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "複合主キーとは、複数の列を組み合わせて、テーブルの主キーとすることである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "例えば、中間テーブル（関連テーブル）で、2つの外部キーの組み合わせを主キーとすることがよくあります。",
        "category": "制約",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLでは、`IF-THEN-ELSE` という構文で条件分岐を行うことができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "標準SQLでは `CASE WHEN ... THEN ... ELSE ... END` という構文を使います。`IF-THEN-ELSE` はストアドプロシージャなどの手続き型言語の中で使われることがあります。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "`NATURAL JOIN` は、両方のテーブルに存在する同じ名前の列を自動的に見つけて、それらを結合条件として使用する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "便利ですが、意図しない列同士が結合される危険性があるため、`ON` 句で結合列を明示する方が安全で推奨されます。",
        "category": "JOIN",
        "difficulty": "easy"
    },
    {
        "question_text": "ASCIIコードにおいて、`'a'` は `'A'` よりも大きい。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "多くの文字コードでは、小文字のアルファベットは、大文字のアルファベットよりも後の（大きい）コードポイントに配置されています。そのため、文字列の比較では `'a' > 'A'` は `True` になります。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "ロック（LOCK）は、複数のトランザクションが同時に同じデータにアクセスする際の整合性を保つための仕組みである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "共有ロック（読み取り用）や排他ロック（書き込み用）などがあり、データベースが暗黙的に管理しますが、明示的にロックをかけることもできます。",
        "category": "TCL",
        "difficulty": "easy"
    },
    {
        "question_text": "データベースのカーソルは、結果セットを一行ずつ反復処理するための仕組みである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "アプリケーション側でSQLの結果を一行ずつ処理する際に、内部的にカーソルが使われています。ストアドプロシージャ内でも明示的にカーソルを使うことがあります。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "`SELECT ... FOR UPDATE` は、読み取った行に対して排他ロックをかけ、他のトランザクションによる更新や削除を防ぐ。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "「読み取ってから更新する」という一連の処理の間で、他のトランザクションに割り込まれたくない場合（残高の確認と引き落としなど）に使われます。",
        "category": "高度なSQL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `MOD()` 関数は、除算の余りを計算する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`MOD(10, 3)` は `1` を返します。`%` 演算子が使えるデータベースも多いです。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "`CREATE INDEX` 文の実行は、テーブルの検索パフォーマンスに影響を与えない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "インデックスは、特定の列の値から行の物理的な位置を素早く見つけるためのもので、`WHERE` 句や `JOIN` での検索パフォーマンスを劇的に向上させます。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLでは、`1 / 0` のようにゼロで除算しようとすると、結果は `NULL` になる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "ゼロ除算はエラーを引き起こし、クエリの実行が失敗します。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `ESCAPE` 句は、`LIKE` 演算子の中で、ワイルドカード文字（`%` や `_`）自体を検索対象の文字として扱うために使用する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`LIKE '100\\%' ESCAPE '\\'` のように、エスケープ文字を定義して、その直後のワイルドカードを無効化します。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "すべての`JOIN`は、`WHERE`句で同じ結果を書き換えることができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`INNER JOIN`は`WHERE`句で等価な表現が可能ですが、`OUTER JOIN`（`LEFT JOIN`など）は`WHERE`句だけでは同じ結果を再現できません。",
        "category": "JOIN",
        "difficulty": "easy"
    },
    {
        "question_text": "`SELECT`句に集計関数を使う場合、`GROUP BY`句は常に必須である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`SELECT COUNT(*) FROM users;` のように、テーブル全体の集計を行う場合は`GROUP BY`句は必要ありません。",
        "category": "集計関数",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `DATE` 型は、日付と時刻の両方の情報を格納する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`DATE`型は日付（年、月、日）のみを格納します。時刻も含む場合は`DATETIME`や`TIMESTAMP`といった型を使います。",
        "category": "データ型",
        "difficulty": "easy"
    },
    {
        "question_text": "ORマッパー（ORM）を使うと、SQLインジェクションの脆弱性が完全になくなる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "ORMはプレースホルダを適切に使い、多くのインジェクションを防ぎますが、生のSQLクエリを文字列結合で組み立てる機能などを使った場合、脆弱性が生まれる可能性があります。",
        "category": "セキュリティ",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `MERGE` (または `UPSERT`) 文は、行が存在すれば `UPDATE` し、存在しなければ `INSERT` するという操作を一つの文で行う。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "この操作は非常に一般的で、`MERGE`文は標準SQLで定義されています。多くのデータベースが `ON DUPLICATE KEY UPDATE` などの方言で同様の機能を提供しています。",
        "category": "DML",
        "difficulty": "easy"
    },
    {
        "question_text": "テーブルに列を追加する `ALTER TABLE ... ADD COLUMN` 操作は、常に高速で、テーブルのサイズに影響されない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`DEFAULT`値を持つ列を追加する場合など、データベースによってはテーブルの全行を書き換える必要があり、非常に時間とリソースを消費する可能性があります。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "`CHAR` 型は可変長の文字列、`VARCHAR` 型は固定長の文字列を格納する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "逆です。`CHAR`が固定長（常に指定された長さの領域を確保）、`VARCHAR`が可変長（実際のデータ長に応じて領域を確保）です。",
        "category": "データ型",
        "difficulty": "easy"
    },
    {
        "question_text": "主キーは、1つのテーブルに複数設定することができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "主キーはテーブルに1つしか設定できません。ただし、複数の列を組み合わせた複合主キーを設定することは可能です。",
        "category": "制約",
        "difficulty": "easy"
    },
    {
        "question_text": "`SELECT` 文の実行計画（Execution Plan）とは、データベースがクエリをどのように実行するか（どのインデックスを使うかなど）の内部的な手順のことである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "クエリのパフォーマンスチューニングを行う際、`EXPLAIN` などのコマンドで実行計画を確認し、非効率な部分を特定することが重要です。",
        "category": "高度なSQL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLでは、`--` で始まる一行コメントと、`/* ... */` で囲む複数行コメントの両方が使える。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これらは標準SQLで定義されており、多くのデータベースシステムでサポートされています。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "Collation（照合順序）は、文字列の比較やソートのルール（大文字小文字の区別、アクセントの区別など）を定義する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "データベースや列ごとに照合順序を設定することで、`_ci` (case-insensitive) や `_cs` (case-sensitive) のように、大文字小文字を区別するかどうかなどを制御できます。",
        "category": "データベース設計",
        "difficulty": "easy"
    },
    {
        "question_text": "`TRIM()` 関数は、文字列の先頭と末尾の両方から空白文字を取り除く。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "先頭だけを取り除く `LTRIM()` と、末尾だけを取り除く `RTRIM()` もあります。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "NoSQLデータベースは、SQL言語を使ってデータを操作する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "NoSQL (Not only SQL) データベースは、リレーショナルモデルとは異なるデータモデル（ドキュメント、キーバリューなど）を持ち、通常はSQLとは異なる独自のクエリ言語やAPIを使用します。",
        "category": "データベースの種類",
        "difficulty": "easy"
    },
    {
        "question_text": "`DROP DATABASE` 文は、データベース内のすべてのテーブルを削除するが、データベース自体は残す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`DROP DATABASE` は、データベースとその中のすべてのオブジェクト（テーブル、ビューなど）を完全に削除する、非常に強力で危険なコマンドです。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQL文では、`FROM` 句を省略して `SELECT 1 + 1;` のように計算を行うことができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "多くのデータベースシステムでは、テーブルを指定せずに単純な式を評価できます。（Oracleなど一部のDBでは `FROM dual` のようなダミーテーブルが必要です）",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "主キーに設定された列には、自動的にインデックスが作成される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "主キーは行を一意に特定し、高速に検索する必要があるため、ほとんどのデータベースシステムでは主キー制約を付けると自動的にユニークインデックスが作成されます。",
        "category": "制約",
        "difficulty": "easy"
    },
    {
        "question_text": "トランザクションのACID特性の「C」は、一貫性（Consistency）を表す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "ACIDは、原子性(Atomicity)、一貫性(Consistency)、独立性(Isolation)、永続性(Durability)の頭文字です。",
        "category": "TCL",
        "difficulty": "easy"
    },
    {
        "question_text": "すべての `SELECT` 文には `WHERE` 句が必須である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`WHERE` 句はオプションです。省略すると、テーブルのすべての行が取得対象となります。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "`UNION` は2つのクエリ結果を結合するが、`JOIN` は2つのテーブルを結合する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`UNION` は行を「縦」に、`JOIN` は列を「横」に結合するイメージです。",
        "category": "JOIN",
        "difficulty": "easy"
    },
    {
        "question_text": "ビューの元になっているテーブルのデータが変更されると、ビューを通して見るデータも変更される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "ビューは実データを持たず、アクセスされるたびに定義された `SELECT` 文を実行するため、常に最新のデータが反映されます。（マテリアライズドビューは例外です）",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "`SELECT` 文の列リストに `*` を使うことは、本番環境のアプリケーションコードで推奨される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`*` を使うと、将来テーブルに列が追加された場合に意図せず大量のデータを取得してしまったり、列の順序に依存したコードが壊れたりする可能性があるため、必要な列名を明示することが推奨されます。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `ROUND()` 関数は、常に四捨五入を行う。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`ROUND` 関数の挙動（四捨五入、五捨五入、銀行家の丸めなど）は、データベースシステムによって異なる場合があります。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `VALUES` 句は、`INSERT` 文で挿入する値を指定するためだけに使われる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`VALUES` 句は、`SELECT * FROM (VALUES (1, 'a'), (2, 'b')) AS t(id, name)` のように、テーブルコンストラクタとして、一時的なインメモリのテーブルを作成するためにも使えます。",
        "category": "DML",
        "difficulty": "easy"
    },
    {
        "question_text": "データベーススキーマとは、データベースの構造（テーブル、列、制約、リレーションシップなど）を定義したものである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "スキーマは、データベースの「設計図」と考えることができます。",
        "category": "データベース設計",
        "difficulty": "easy"
    },
    {
        "question_text": "SQL文は、DML, DDL, DQL, DCL, TCLの5つに分類されることがある。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "それぞれ、データ操作、データ定義、データ問い合わせ、データ制御、トランザクション制御の役割を担っています。",
        "category": "SQLの分類",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLは、プログラミング言語ではなく、データベースを操作するための問い合わせ言語である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "SQLは問い合わせ言語であると同時に、手続き型言語の要素（ストアドプロシージャなど）も持つ、チューリング完全なプログラミング言語でもあります。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "デッドロックとは、2つ以上のトランザクションが、互いに相手が保持しているロックの解放を待ち、永遠に処理が進まなくなる状態のことである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "デッドロックが発生すると、データベースシステムは一方のトランザクションを強制的にロールバックして、この膠着状態を解消します。",
        "category": "TCL",
        "difficulty": "easy"
    },
    {
        "question_text": "`LIMIT` と `OFFSET` は標準SQLで定められている。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "これらはMySQLやPostgreSQLの方言です。標準SQLでは `OFFSET ... FETCH FIRST ... ROWS ONLY` という構文がこれに相当します。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `AND` 演算子は、`OR` 演算子よりも優先順位が高い。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`WHERE A OR B AND C` は `WHERE A OR (B AND C)` と解釈されます。意図しない結果を避けるため、括弧で評価順序を明示するのが良い習慣です。",
        "category": "演算子",
        "difficulty": "easy"
    },
    {
        "question_text": "`GROUP_CONCAT()` は、グループ化された複数の行の文字列を、一つの文字列に連結する集計関数である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これはMySQLやSQLiteで使える便利な関数です。PostgreSQLでは `STRING_AGG()` が同様の機能を提供します。",
        "category": "集計関数",
        "difficulty": "easy"
    },
    {
        "question_text": "`SAVEPOINT` は、トランザクション内に中間的な復帰ポイントを設定するコマンドである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "長いトランザクションの一部だけを取り消したい場合に `ROLLBACK TO SAVEPOINT` を使うことで、トランザクション全体をロールバックせずに済みます。",
        "category": "TCL",
        "difficulty": "easy"
    },
    {
        "question_text": "`ISNULL()` や `IFNULL()` は、`COALESCE()` と同様に、値が `NULL` の場合に代替値を返す関数である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これらの関数名はデータベースシステムによって異なりますが、`COALESCE` は標準SQLで定義されており、より多くの引数を取れるため汎用性が高いです。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `EXPLAIN` コマンドは、クエリの実行結果を表示する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`EXPLAIN` は、データベースがそのクエリをどのように実行するかという「実行計画」を表示します。パフォーマンスチューニングに不可欠なツールです。",
        "category": "高度なSQL",
        "difficulty": "easy"
    },
    {
        "question_text": "ミミはユーザーテーブルから自分の情報だけを取得できます。これはDCL（データ制御言語）によって実現されています。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`GRANT` や `REVOKE` といったDCLを使って、ユーザーごとにテーブルや列へのアクセス権限を細かく制御します。",
        "category": "DCL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLでは、`!=` と `<>` は、どちらも「等しくない」を意味する演算子として使える。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`<>` は標準SQLで定義されていますが、多くのデータベースシステムでは `!=` も同じ意味でサポートされています。",
        "category": "演算子",
        "difficulty": "easy"
    },
    {
        "question_text": "NoSQLデータベースは、スキーマレスであることが多く、柔軟なデータ構造を持つことができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "リレーショナルデータベースのように事前に厳密なテーブル定義（スキーマ）を必要としないため、アジャイルな開発や、構造が変化しやすいデータに適しています。",
        "category": "データベースの種類",
        "difficulty": "easy"
    },
    {
        "question_text": "`INSERT INTO ... SELECT ...` という構文は、あるテーブルへの問い合わせ結果を、別のテーブルに直接挿入することができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "バックアップテーブルの作成や、データの集計結果を新しいテーブルに保存する際などに便利です。",
        "category": "DML",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `CURRENT_DATE` は、現在の日付と時刻の両方を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`CURRENT_DATE` は日付のみを返します。日付と時刻の両方を返すのは `CURRENT_TIMESTAMP` や `NOW()` です。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "ビューに対して `INSERT` や `UPDATE` を行うことは、常に可能である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "ビューが単一のテーブルに基づき、集計やDISTINCTを含まないなど、特定の条件を満たす場合にのみ更新可能です。これを更新可能ビューと呼びます。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "すべてのテーブルには、必ず主キーを設定しなければならない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "主キーを設定しなくてもテーブルは作成できますが、リレーショナルデータベースの設計上、各行を一意に識別できる主キーを設定することが強く推奨されます。",
        "category": "制約",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `HAVING` 句は、`WHERE` 句なしで使用することはできない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`HAVING` 句は `GROUP BY` 句に依存しますが、`WHERE` 句は必須ではありません。テーブル全体を一つのグループとして集計し、その結果でフィルタリングすることも可能です。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "ウィンドウ関数の `PARTITION BY` 句は、`GROUP BY` 句と同じように、結果セットの行数を減らす。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`PARTITION BY` は計算の対象となる行の範囲（窓）を区切るだけで、元の行数は維持されます。これが `GROUP BY` との大きな違いです。",
        "category": "高度なSQL",
        "difficulty": "easy"
    },
    {
        "question_text": "`UNION` 演算子は、デフォルトで結果セットから重複行を除外する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "重複行を含めたい場合は、より高速な `UNION ALL` を使用します。",
        "category": "集合演算子",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLでは、`NULL` は他のどの `NULL` とも等しくないため、`NULL = NULL` は `False` (または `UNKNOWN`) と評価される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "値が不明なもの同士を比較しても、結果は不明であるという考え方に基づきます。`NULL` の判定には `IS NULL` を使う必要があります。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "すべてのデータベースシステムで、テーブル名や列名の大文字と小文字は区別される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "これはデータベースシステムや設定に依存します。例えば、PostgreSQLはデフォルトで小文字に変換して区別しませんが、ダブルクォーテーションで囲むと区別します。MySQLはOSに依存することがあります。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "トランザクションの分離レベルを高くすると（例: `SERIALIZABLE`）、同時実行性は低下するが、データの一貫性は向上する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "分離レベルは、一貫性とパフォーマンスのトレードオフの関係にあります。最も厳しい `SERIALIZABLE` では、トランザクションが一つずつ実行されるのと等価な結果が保証されます。",
        "category": "TCL",
        "difficulty": "easy"
    },
    {
        "question_text": "`DROP VIEW` はビューの定義を削除するが、ビューが参照している元のテーブルのデータには影響しない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "ビューはあくまで保存されたクエリであり、実データは持たないため、ビューを削除しても元のデータは安全です。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "`LIKE` 演算子で使用するワイルドカード文字 `%` と `_` は、標準SQLで定義されている。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`%` は0文字以上の任意の文字列、`_` は任意の1文字にマッチし、多くのデータベースシステムでサポートされています。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "外部キー制約は、参照先のテーブルの行が削除された場合、参照元のテーブルの対応する行も自動的に削除するように設定できる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`ON DELETE CASCADE` というオプションを指定することで、親レコードが削除されたときに、関連する子レコードも自動的に削除され、参照整合性が保たれます。",
        "category": "制約",
        "difficulty": "easy"
    },
    {
        "question_text": "`SELECT` 文の `FROM` 句には、複数のテーブルをカンマで区切って指定できる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これは古い形式の結合（暗黙的なCROSS JOIN）であり、`WHERE` 句で結合条件を指定します。現在は `JOIN` 句で結合条件を明示する方が推奨されます。",
        "category": "JOIN",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `ANY` や `ALL` 演算子は、サブクエリと共に使用されることが多い。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "サブクエリが返す複数の値のいずれか（ANY）またはすべて（ALL）と条件が一致するかどうかを判定します。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "すべてのSQL関数は、どのデータベースシステムでも同じ名前で利用できる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`SUM`, `COUNT` などの標準的な集計関数は共通ですが、文字列操作や日付関数など、多くの関数はデータベースごとに独自の方言（異なる名前や引数）を持っています。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "インデックスが設定されている列を更新するコストは、インデックスがない列を更新するコストよりも高い。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "データを更新する際には、テーブル本体だけでなく、関連するインデックスのデータ構造も更新する必要があるため、その分のオーバーヘッドが発生します。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `BETWEEN A AND B` は、`A` と `B` の値を含む範囲を指定する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`BETWEEN` は境界値を含む閉区間（`>= A AND <= B`）です。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "再帰CTE（共通テーブル式）は、組織階層や部品表のような階層構造データを扱うのに使える。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`WITH RECURSIVE` 構文を使い、初期メンバーと、それに続く再帰的メンバーを `UNION ALL` で結合することで、階層をたどることができます。",
        "category": "高度なSQL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLでは、`AVG(DISTINCT column_name)` のように、集計関数の中で `DISTINCT` を使うことができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "この場合、指定した列の重複する値を除外した上で、平均値が計算されます。",
        "category": "集計関数",
        "difficulty": "easy"
    },
    {
        "question_text": "SQL文法では、`HAVING` 句は `GROUP BY` 句なしで使用できる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`HAVING` 句は、`GROUP BY` によって作成されたグループに対してフィルタリングを行うため、`GROUP BY` 句が存在することが前提となります。（一部のDBではテーブル全体を単一グループと見なして許容しますが、標準的ではありません）",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "`UNION ALL` は `UNION` よりも高速に動作する傾向がある。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`UNION` は結果セットから重複行を除外するための処理を行いますが、`UNION ALL` はその処理を行わないため、その分のオーバーヘッドがなく高速です。",
        "category": "集合演算子",
        "difficulty": "easy"
    },
    {
        "question_text": "データベースにおける「カーディナリティ」とは、ある列に含まれる一意な値の数のことである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "性別列のようにカーディナリティが低い（値の種類が少ない）列と、ID列のようにカーディナリティが高い（値の種類が多い）列では、インデックスの効率などが異なります。",
        "category": "データベース設計",
        "difficulty": "easy"
    },
    {
        "question_text": "`DELETE` 文はテーブルから行を削除するが、`TRUNCATE` 文はテーブルそのものを削除する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "どちらもテーブルから「行」を削除します。`TRUNCATE` は全行を高速に削除し、`DELETE` は特定の行を削除できます。テーブルそのものを削除するのは `DROP TABLE` です。",
        "category": "DML",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLでは、浮動小数点数を格納する `FLOAT` 型と、固定小数点数を格納する `DECIMAL` 型がある。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`FLOAT` は近似値であり高速ですが、`DECIMAL` は正確な値を保持するため、金融計算などに適しています。",
        "category": "データ型",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `CASE` 式は、必ず `ELSE` 句を含まなければならない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`ELSE` 句はオプションです。省略した場合、どの `WHEN` 条件にも一致しない行では `NULL` が返されます。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "`SELECT` 文の `ORDER BY` 句には、複数の列を指定できる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`ORDER BY department ASC, salary DESC` のように指定すると、まず部署で昇順に並べ、同じ部署内では給与で降順に並べます。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `NOT` 演算子は、`NOT LIKE`, `NOT IN`, `IS NOT NULL` のように、他の演算子と組み合わせて使われる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`NOT` は条件の真偽を反転させるために、様々な場面で利用されます。",
        "category": "演算子",
        "difficulty": "easy"
    },
    {
        "question_text": "テーブルの列に `AUTO_INCREMENT` (または `IDENTITY`) を設定すると、`INSERT` 時に自動で連番が振られる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これは主キー列に設定することが多く、手動で一意なIDを管理する手間を省きます。キーワードはデータベースによって異なります。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `JOIN` は、常に2つのテーブル間でしか行えない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`FROM A JOIN B ON ... JOIN C ON ...` のように、3つ以上のテーブルを連続して結合することができます。",
        "category": "JOIN",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `GROUP BY` 句では、列の番号（例: `GROUP BY 1`）を指定することができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`SELECT` 句の1番目の列でグループ化する、という意味になります。ただし、可読性が低くなるため、列名を明示する方が推奨されます。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `UPDATE` 文では、`SET` 句で複数の列を一度に更新できる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`SET column1 = value1, column2 = value2` のように、カンマで区切って複数の代入を指定します。",
        "category": "DML",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `INSERT` 文では、`VALUES` 句で複数の行を一度に挿入できる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`VALUES (1, 'a'), (2, 'b')` のように、値のタプルをカンマで区切ることで、効率的に複数行を挿入できます。",
        "category": "DML",
        "difficulty": "easy"
    },
    {
        "question_text": "データウェアハウス（DWH）は、主にオンラインのトランザクション処理（OLTP）のために設計されている。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "DWHは、主に分析目的のクエリ（OLAP）のために設計・最適化されています。日々のトランザクションを処理するのはOLTPデータベースです。",
        "category": "データベースの種類",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLは、構造化問い合わせ言語（Structured Query Language）の略である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "リレーショナルデータベースを操作するための標準的な言語です。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `||` 演算子は、多くのデータベースで文字列の連結を行うために使われる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これは標準SQLで定義されています。MySQLではデフォルトでは使えず `CONCAT()` を、SQL Serverでは `+` を使います。",
        "category": "演算子",
        "difficulty": "easy"
    },
    {
        "question_text": "`SELECT * FROM users` の `*` は、`users` テーブルの主キー列のみを意味する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`*` (アスタリスク) は、そのテーブルに定義されている「すべての列」を意味します。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `CREATE VIEW` 文で作成したビューは、削除するまで永続的にデータベースに保存される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "ビューはテーブルと同様にデータベースオブジェクトとして保存され、`DROP VIEW` 文で削除できます。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `HAVING` 句は、集計関数を含まない条件式を記述することができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "技術的には可能ですが、集計関数を含まない条件は `WHERE` 句でフィルタリングする方が、グループ化の前に行われるため効率的です。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `BLOB` (Binary Large Object) データ型は、画像や音声などのバイナリデータを格納するために使用する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "大量のテキストデータを格納する `CLOB` (Character Large Object) と対比されます。",
        "category": "データ型",
        "difficulty": "easy"
    },
    {
        "question_text": "外部キーの値として `NULL` を設定することは、常に許可されている。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "外部キー列に `NOT NULL` 制約が付いていなければ `NULL` を設定できます。これは「まだ関連がない」状態を表すのに使われます。",
        "category": "制約",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `DELETE` 文は、削除した行数を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`DELETE` 文自体は値を返しません。多くのデータベースAPIでは、コマンド実行後に影響を受けた行数を取得する別の方法が提供されています。",
        "category": "DML",
        "difficulty": "easy"
    },
    {
        "question_text": "`SELECT COUNT(column_name)` は、指定した列の `NULL` 値を含めて行数を数える。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`COUNT(column_name)` は、その列の値が `NULL` でない行の数を数えます。`NULL` を含めてすべての行数を数えたい場合は `COUNT(*)` を使います。",
        "category": "集計関数",
        "difficulty": "easy"
    },
    {
        "question_text": "`ROLLBACK` コマンドは、直前の `COMMIT` までに行われたすべての変更を取り消す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`ROLLBACK` は、トランザクションの「開始点」（`BEGIN` など）までに行われた変更を取り消します。一度 `COMMIT` された変更は取り消せません。",
        "category": "TCL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `ORDER BY` 句では、`SELECT` 句で指定していない列も並べ替えのキーとして使用できる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`FROM` 句で指定したテーブルに存在する列であれば、`SELECT` 句で結果に含めていなくても、並べ替えの基準として使用することができます。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "ACID特性の「I」は独立性（Isolation）を表し、複数のトランザクションが互いに干渉しないことを保証する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これにより、あたかも各トランザクションがシステム上で単独で実行されているかのように見えます。",
        "category": "TCL",
        "difficulty": "easy"
    },
    {
        "question_text": "`DROP INDEX` はインデックスを削除し、`DROP TABLE` はテーブルを削除する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "どちらもDDL（データ定義言語）に分類されるコマンドです。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `EXCEPT` と `MINUS` は、同じ差集合の演算を行うキーワードである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "標準SQLでは `EXCEPT` が定義されていますが、Oracleなど一部のデータベースでは `MINUS` というキーワードが使われます。",
        "category": "集合演算子",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `AS` キーワードは、エイリアスを付ける際に常に省略可能である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "多くのデータベースでは、`SELECT column_name alias` のように列のエイリアスでは省略可能ですが、`FROM table_name alias` のようにテーブルのエイリアスでは省略できない（または推奨されない）ことが多いです。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `DEFAULT` 値は、定数だけでなく、`CURRENT_TIMESTAMP` のような関数も指定できる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これにより、行が挿入された時刻を自動的に記録する、といった動的なデフォルト値を設定できます。",
        "category": "制約",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLで `WHERE column = ''` と `WHERE column IS NULL` は同じ意味である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`''` は長さが0の文字列という「値」ですが、`NULL` は「値が存在しない」という状態であり、これらは明確に区別されます。（Oracleでは例外的に同じと扱われます）",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `ALTER TABLE ... RENAME TO ...` は、テーブルの名前を変更する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "テーブル名を変更するための標準的なDDLコマンドです。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `FETCH` 句は、`OFFSET` 句と組み合わせて、結果セットの特定の範囲の行を取得するために使用する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`OFFSET 10 ROWS FETCH NEXT 5 ROWS ONLY` は、11行目から15行目までの5行を取得します。これは `LIMIT` / `OFFSET` の標準SQL版です。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `BOOLEAN` (または `BOOL`) データ型は、`TRUE`, `FALSE`, `UNKNOWN` の3つの値を取ることができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "SQLの論理体系は、`NULL` の存在により三値論理に基づいています。`UNKNOWN` は `NULL` との比較の結果として生じます。",
        "category": "データ型",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `REVOKE` 文は、ユーザーに与えられた権限を取り消すために使用する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`GRANT` で権限を与え、`REVOKE` で権限を剥奪します。これらはDCL（データ制御言語）です。",
        "category": "DCL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `JOIN` は、常に2つのテーブルを結合する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`JOIN` 句を連結させることで、3つ以上のテーブルを一度の `SELECT` 文で結合することができます。",
        "category": "JOIN",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `CURRENT_USER` は、現在データベースに接続しているユーザーの名前を返す関数である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "監査ログなどで、誰が操作を行ったかを記録するのに使われます。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "すべてのリレーショナルデータベースは、SQLを唯一の問い合わせ言語として使用する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "SQLがデファクトスタンダードですが、一部のデータベースは独自の問い合わせ言語もサポートしています。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "`GROUP BY`句でグループ化された結果に対して、さらに細かいグループに分けることはできない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`GROUP BY ROLLUP`や`GROUP BY CUBE`といった拡張機能を使うと、小計や総計を含む階層的な集計結果を一度に得ることができます。",
        "category": "高度なSQL",
        "difficulty": "easy"
    },
    {
        "question_text": "`ON DELETE SET NULL` は、外部キー制約で、参照先の親レコードが削除された場合に、参照元の外部キー列の値を `NULL` に設定する動作を定義する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これにより、親レコードがなくなっても子レコード自体は残し、「関連先がなくなった」状態としてデータを保持できます。",
        "category": "制約",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `THEN` は `CASE` 式の中でのみ使われるキーワードである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`WHEN (条件) THEN (結果)` の形式で、条件が満たされた場合に返す値を指定します。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `||` 演算子は、`OR` と同じ論理和を意味する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`||` は多くのデータベースで文字列連結を意味します。論理和は `OR` キーワードです。",
        "category": "演算子",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLは手続き型言語である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "SQLは主に宣言型言語です。つまり、「何をするか(What)」を記述し、「どのようにするか(How)」はデータベース管理システムが決定します。ただし、ストアドプロシージャなどでは手続き的な記述も可能です。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLで、`INTEGER` 型の列と `FLOAT` 型の列を足し算すると、結果は `INTEGER` 型になる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "異なる数値型を演算する場合、通常はより表現範囲の広い（精度の高い）型に暗黙的に変換されます。この場合、結果は `FLOAT` またはそれに類する型になります。",
        "category": "データ型",
        "difficulty": "easy"
    },
    {
        "question_text": "ウィンドウ関数の `LAG()` は、現在の行より「後」の行の値を取得する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`LAG()` は現在の行より「前」の行のデータを取得します。「後」の行のデータを取得するのは `LEAD()` 関数です。",
        "category": "高度なSQL",
        "difficulty": "easy"
    },
    {
        "question_text": "`UNION` で結合する2つの `SELECT` 文は、同じ数の列を同じデータ型（または互換性のある型）で返す必要がある。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "列の数やデータ型が一致していないと、結果セットを正しく縦に結合できないため、エラーになります。",
        "category": "集合演算子",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLでは、`NULL` 値は `COUNT(*)` の集計に含まれる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`COUNT(*)` は行そのものを数えるため、列の値が `NULL` かどうかに関わらずカウントされます。`COUNT(column)` は `NULL` を除外します。",
        "category": "集計関数",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `LEFT JOIN` は、`LEFT OUTER JOIN` と完全に同じ意味である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`OUTER` キーワードはオプションであり、省略可能です。同様に `RIGHT JOIN` と `RIGHT OUTER JOIN`、`FULL JOIN` と `FULL OUTER JOIN` も同じです。",
        "category": "JOIN",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `PIVOT` 演算子は、行指向のデータを列指向のデータ（クロス集計表）に変換する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "一部のデータベースシステム（SQL Server, Oracleなど）でサポートされており、行の値を列の見出しに変換する強力な機能です。逆の操作は `UNPIVOT` です。",
        "category": "高度なSQL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `DELETE` 文は、トリガーを起動させることがある。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "テーブルに対して `ON DELETE` トリガーが定義されている場合、`DELETE` 文が実行されると、そのトリガーも自動的に起動します。",
        "category": "DML",
        "difficulty": "easy"
    },
    {
        "question_text": "`TRUNCATE` 文は、`DELETE` 文と同様に、`WHERE` 句を使って特定の行だけを削除できる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`TRUNCATE` は常にテーブルの「すべての行」を削除し、`WHERE` 句は使えません。",
        "category": "DML",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `LIKE` 演算子では、大文字と小文字は常に区別される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "大文字と小文字を区別するかどうかは、データベースや列の照合順序（Collation）の設定に依存します。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "インデックスは、テーブル内のデータの物理的な格納順序を決定する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "これはクラスタ化インデックス（Clustered Index）の説明です。非クラスタ化インデックス（一般的なインデックス）は、データとは別の場所にキーとポインタの構造を保持します。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `MOD` 関数と `%` 演算子は、どちらも剰余を計算するために使える。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "どちらが使えるかはデータベースシステムによりますが、同じ機能を提供します。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "すべての`SELECT`文は、データベースの状態を変更しない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "通常はデータを読み取るだけですが、`SELECT ... INTO new_table` のように新しいテーブルを作成したり、ストアドファンクションを呼び出してその中でデータ変更が行われたりする可能性があります。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "`PRIMARY KEY` 制約と `UNIQUE` 制約は、どちらも列の値の一意性を保証する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "主な違いは、`PRIMARY KEY` はテーブルに1つしか設定できず、`NULL` を許さない点です。`UNIQUE` は複数設定でき、`NULL` を許す場合があります。",
        "category": "制約",
        "difficulty": "easy"
    },
    {
        "question_text": "SQL文において、スペースや改行は、文法的に意味を持つ場所（キーワードや識別子の途中など）を除き、任意に入れることができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "SQLは自由形式の言語なので、可読性を高めるために適切にインデントや改行を入れるのが良い習慣です。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "`ROLLUP` 演算子は `GROUP BY` 句と共に使い、小計や総計の行を結果セットに追加する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`GROUP BY ROLLUP (A, B)` は、`(A, B)`ごとの集計、`(A)`ごとの小計、そして全体の総計を一度に計算します。",
        "category": "高度なSQL",
        "difficulty": "easy"
    },
    {
        "question_text": "テーブルの別名（エイリアス）は、同じテーブルを自己結合（Self Join）する際に必須である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "同じテーブルを区別するために、`FROM employees AS e JOIN employees AS m ON e.manager_id = m.id` のように、必ず異なるエイリアスを付ける必要があります。",
        "category": "JOIN",
        "difficulty": "easy"
    },
    {
        "question_text": "`CHECK` 制約は、複数の列にまたがる条件を定義することができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`CREATE TABLE ... ( start_date DATE, end_date DATE, CHECK (start_date <= end_date) )` のように、行レベルでの複雑な整合性ルールを定義できます。",
        "category": "制約",
        "difficulty": "easy"
    },
    {
        "question_text": "`SELECT` 句の評価順序は、`FROM` 句や `WHERE` 句よりも後である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "このため、`WHERE` 句で `SELECT` 句で付けた列のエイリアスを直接使うことはできません。",
        "category": "高度なSQL",
        "difficulty": "easy"
    },
    {
        "question_text": "`ALTER TABLE ... MODIFY COLUMN ...` は、既存の列のデータ型を変更するために使われる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "キーワードはデータベースによって異なり、`ALTER COLUMN` や `CHANGE COLUMN` が使われることもあります。データ損失のリスクがあるため、注意が必要な操作です。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "`INTERSECT` で結合する2つのクエリは、列の数とデータ型が一致している必要がある。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`UNION` や `EXCEPT` と同じく、集合演算子は互換性のある結果セットに対してのみ機能します。",
        "category": "集合演算子",
        "difficulty": "easy"
    },
    {
        "question_text": "`ORDER BY` 句に数値を指定すると、`SELECT` 句のその番号に対応する列でソートされる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`ORDER BY 2` は `SELECT` 句の2番目の列でソートします。ただし、可読性が低くなるため、列名を明示する方が推奨されます。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "すべてのSQL文は、トランザクションの中で実行される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`BEGIN` を明示しない場合でも、多くのデータベースでは自動コミットモードが有効になっており、各文がそれぞれ独立したトランザクションとして実行されています。",
        "category": "TCL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `DATE`, `TIME`, `TIMESTAMP` は、すべての日付・時刻を扱うための標準的なデータ型である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "それぞれ、日付のみ、時刻のみ、日付と時刻の両方を格納するために使い分けられます。",
        "category": "データ型",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `NOT (A OR B)` は `(NOT A) AND (NOT B)` と等価である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これはド・モルガンの法則として知られており、複雑な否定の条件式を単純化するのに役立ちます。",
        "category": "演算子",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLでは、`NULL` 値は集計関数 `AVG()` の計算から除外される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`SUM()`, `AVG()`, `MAX()`, `MIN()`, `COUNT(column)` など、ほとんどの集計関数は `NULL` 値を無視して計算を行います。",
        "category": "集計関数",
        "difficulty": "easy"
    },
    {
        "question_text": "`SELECT *` を使うと、常にテーブル定義の物理的な列順序で列が返される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "リレーショナルモデルでは列の順序は保証されません。特定の順序が必要な場合は、`SELECT` 句で列名を明示的に指定する必要があります。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `CREATE SEQUENCE` 文は、一意な連番を生成するオブジェクトを作成する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`AUTO_INCREMENT` とは異なり、テーブルから独立しているため、複数のテーブルで共有することも可能です。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `LIKE` 演算子は、正規表現によるパターンマッチングをサポートしている。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`LIKE` は `%` と `_` を使うシンプルなパターンマッチングです。正規表現を使うには、`REGEXP` や `SIMILAR TO` といった、データベースごとに異なる演算子や関数を使う必要があります。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `INSERT` 文は、一度に1つのテーブルにしかデータを挿入できない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "標準SQLの `INSERT` 文は、単一のターゲットテーブルを指定します。複数のテーブルに挿入するには、複数の `INSERT` 文を実行する必要があります。",
        "category": "DML",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `TABLESAMPLE` 句は、テーブルからランダムにサンプリングした行を取得するために使われる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "巨大なテーブルのデータ分布を高速に把握したい場合などに便利です。ただし、すべてのデータベースでサポートされているわけではありません。",
        "category": "高度なSQL",
        "difficulty": "easy"
    },
    {
        "question_text": "すべてのSQLキーワードは、予約語として変数名やテーブル名に使用できない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "キーワードには予約語と非予約語があります。予約語は使えませんが、非予約語は使えます。ただし、紛らわしいため、キーワードを識別子として使うのは避けるべきです。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `SELECT` 文は、`FROM` 句なしでも実行できる場合がある。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`SELECT 1+1;` や `SELECT CURRENT_DATE;` のように、テーブルのデータを必要としない式や関数を評価する場合、多くのデータベースでは `FROM` 句を省略できます。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `UPDATE` 文で、他のテーブルの値を参照して更新することができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`FROM` 句やサブクエリを `UPDATE` 文の中で使うことで、別のテーブルの値に基づいて更新を行う、といった高度な操作が可能です（構文はデータベースによります）。",
        "category": "DML",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `DELETE` 文で、他のテーブルとの結合条件に基づいて行を削除することができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`USING` 句など（構文はデータベースによります）を使って他のテーブルを結合し、そのテーブルの値を `WHERE` 句の条件に使うことができます。",
        "category": "DML",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `HAVING` 句は、常に `GROUP BY` 句と共に使用しなければならない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`HAVING` はグループ化された結果セットをフィルタリングするためのものなので、`GROUP BY` が前提となります。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `PRIMARY KEY` は、複数の列で構成することができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これを複合主キーと呼び、複数の列の組み合わせで一意性が保証される場合に使われます。",
        "category": "制約",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `JOIN` の結合条件には、等価結合（`=`）だけでなく、不等号（`>` や `<`）も使用できる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これを非等価結合（Non-Equi Join）と呼び、例えば、ある値が別のテーブルの範囲内に収まっているかを判定する、といった場合に利用されます。",
        "category": "JOIN",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `ANY` は `>= ANY` のように使われ、サブクエリが返す値のいずれか以上であれば真となる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これは、サブクエリ結果の最小値以上であることと同じ意味になります。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "`UNION` と `UNION ALL` の違いは、重複行の扱いの有無だけである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`UNION` は重複を除外し、`UNION ALL` は重複を含めます。重複排除の必要がない場合、`UNION ALL` の方が高速です。",
        "category": "集合演算子",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `ALTER TABLE` は、テーブル名の変更も行うことができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`ALTER TABLE old_name RENAME TO new_name;` のような構文でテーブル名を変更します。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `TRUNCATE` は `DELETE` と異なり、トランザクションログに記録されないためロールバックできない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`TRUNCATE` は最小限のロギングしか行わないため非常に高速ですが、その代償として元に戻すことができません。（一部のDBではトランザクション内でロールバック可能な場合もあります）",
        "category": "DML",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `VIEW` は、それ自体はデータを持たない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "ビューは保存された `SELECT` クエリであり、アクセスされるたびにそのクエリが実行され、元テーブルから最新のデータが返されます。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `CREATE ASSERTION` は、データベース全体の状態が満たすべき条件を定義する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これは標準SQLで定義されていますが、非常に複雑でパフォーマンスへの影響が大きいため、ほとんどのデータベースシステムでは実装されていません。通常はトリガーなどで代替します。",
        "category": "高度なSQL",
        "difficulty": "easy"
    },
    {
        "question_text": "データベースの正規化を進めすぎると、テーブルの数が増え、クエリの際に多くの `JOIN` が必要になり、パフォーマンスが低下することがある。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "そのため、データの整合性とパフォーマンスのバランスを考え、意図的に正規化を崩す「非正規化」が行われることもあります。",
        "category": "データベース設計",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `SELECT` 文は、常に行を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`WHERE` 句の条件に一致する行が存在しない場合、結果セットは0行になります。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "インデックスが貼られた列に対する `LIKE` 検索で、前方一致（`'abc%'`）の場合はインデックスが有効に利用されるが、中間一致（`'%abc%'`）や後方一致（`'%abc'`）の場合は利用されにくい。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "B-Treeインデックスは先頭の文字から順にソートされているため、検索文字列の先頭がワイルドカードだと、インデックスを効率的にたどることができなくなります。",
        "category": "高度なSQL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `ROW_NUMBER()` は、結果セットの各行に一意の連番を振るウィンドウ関数である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`OVER (ORDER BY ...)` 句と組み合わせて、ランキング付けなどに使用されます。",
        "category": "高度なSQL",
        "difficulty": "easy"
    },
    {
        "question_text": "`RANK()` と `DENSE_RANK()` はどちらもランキングを計算するが、同じ値の次の順位の扱いが異なる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "例えば `1位, 2位, 2位, 4位` のように順位を飛ばすのが `RANK()` で、`1位, 2位, 2位, 3位` のように順位を詰めるのが `DENSE_RANK()` です。",
        "category": "高度なSQL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLでは、`NULL` 値はソートの際に最も小さい値として扱われる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`NULL` のソート順は標準SQLで定義されておらず、データベースシステムに依存します。`ORDER BY ... NULLS FIRST` や `NULLS LAST` で明示的に指定することができます。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "外部キー制約は、異なるデータベース間のテーブルを参照することができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "外部キー参照は、通常、同じデータベース内のテーブル間に限られます。",
        "category": "制約",
        "difficulty": "easy"
    },
    {
        "question_text": "`GROUPING SETS` は `GROUP BY` 句の拡張で、複数のグループ化の組み合わせを一度のクエリで集計できる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "例えば、`(部署, 役職)` ごとの集計と、`(部署)` ごとの集計を、別々のクエリを `UNION` する代わりに一度に取得できます。",
        "category": "高度なSQL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLは、1970年代にIBMによって開発された言語が元になっている。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "当初はSEQUEL（Structured English Query Language）と呼ばれていました。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `UNIQUE` 制約は、テーブルごとに1つしか設定できない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`UNIQUE` 制約は1つのテーブルに複数設定することができます。1つに限定されるのは `PRIMARY KEY` 制約です。",
        "category": "制約",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `TIMESTAMP WITH TIME ZONE` データ型は、タイムゾーン情報を含めて日時を格納する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "国際的なサービスなどで、異なるタイムゾーンのユーザーを扱う際に、正確な時刻を保持するために重要です。",
        "category": "データ型",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `OR` 演算子は、`AND` 演算子よりも優先して評価される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`AND` の方が優先順位が高いです。`WHERE A AND B OR C` は `(A AND B) OR C` と解釈されます。",
        "category": "演算子",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `CAST('2023-01-01' AS DATE)` は、文字列を日付型に変換する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`CAST` や `CONVERT` 関数は、データ型を明示的に変換する際に使用されます。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `NATURAL JOIN` は、結合する列を明示的に指定する必要がない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "両テーブルに存在する同名の列を自動的に結合キーとして使用しますが、意図しない結合が発生する可能性があるため、使用には注意が必要です。",
        "category": "JOIN",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `HAVING` 句は、`WHERE` 句の代わりとして使うことができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`WHERE` は行レベルでフィルタリングし、`HAVING` はグループ化後の集計結果でフィルタリングします。役割が明確に異なります。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `DELETE` 文は、`WHERE` 句を省略するとエラーになる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "エラーにはならず、テーブルのすべての行が削除されます。非常に危険な操作です。",
        "category": "DML",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `SELECT` 句に、`*` と特定の列名を同時に指定することはできない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`SELECT users.*, 'some_value' FROM users` のように、特定のテーブルのすべての列と、追加の列（リテラルや計算結果）を一緒に指定することは可能です。",
        "category": "DQL",
        "difficulty": "easy"
    },

    {
        "question_text": "`COUNT(column)` と `COUNT(*)` は、テーブルに `NULL` を含む行がない限り、常に同じ結果を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`COUNT(column)` は `NULL` を無視しますが、`NULL` がなければすべての行を数えるため、結果的に `COUNT(*)` と同じになります。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "`UNION` を使って結合する2つのクエリの `ORDER BY` 句は、それぞれのクエリの最後に書く必要がある。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`ORDER BY` 句は、`UNION` で結合された最終的な結果セットに対して適用されるため、最後の `SELECT` 文の後に一度だけ記述します。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "`WHERE age = 10 OR age = 20 AND gender = 'F'` という条件は、`age`が10または20で、かつ`gender`が'F'である行を抽出する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`AND` は `OR` より優先順位が高いため、この条件は `age = 10 OR (age = 20 AND gender = 'F')` と解釈されます。つまり、「年齢が10のすべての人」または「年齢が20の女性」を抽出します。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "テーブル `T` が空の場合、`SELECT COUNT(*) FROM T` は `NULL` を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`COUNT(*)` は常に数値を返し、空のテーブルに対しては `0` を返します。`SUM()` や `AVG()` などの他の集計関数は、空のセットに対して `NULL` を返すことがあります。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "`LEFT JOIN` を使ったクエリで、左側のテーブルの行をフィルタリングしたい場合、その条件は `WHERE` 句ではなく `ON` 句に書くべきである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`WHERE` 句に条件を書くと、結合が実行された「後」にフィルタリングがかかり、結果的に `INNER JOIN` と同じになってしまう場合があります。`ON` 句に書くと、結合する「前」に右側のテーブルをフィルタリングするため、意図通りに左側のテーブルの行がすべて残ります。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLでは、`'A' = 'a'` のように、文字列比較で大文字と小文字が区別されるかどうかは、データベースの照合順序（Collation）設定に依存する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`_ci` (case-insensitive) の照合順序では区別されず `True` に、`_cs` (case-sensitive) では区別されて `False` になります。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "サブクエリが複数の行を返す可能性がある場合、`=` 演算子で比較するとエラーになる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "単一の値を期待する `=` 演算子に対して、複数行の結果が返されるとエラーになります。このような場合は `IN` や `ANY`, `ALL` といった演算子を使う必要があります。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "`SELECT CASE WHEN NULL = NULL THEN 'Yes' ELSE 'No' END` の結果は `'Yes'` である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`NULL` は `NULL` と等しくないと評価されるため、この `WHEN` 条件は満たされず、`ELSE` 句の `'No'` が返されます。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "ビューはインデックスを持つことができない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "一部のデータベースシステム（SQL Serverなど）では、インデックス付きビュー（Indexed View）または実体化ビュー（Materialized View）という形で、ビューのパフォーマンスを向上させるためにインデックスを作成できます。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `TRUNCATE` 文は、`DELETE` と異なり、テーブルに対する `DELETE` 権限ではなく、`DROP` 権限などを必要とすることがある。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`TRUNCATE` は内部的にテーブルを再作成するような動作をすることがあるため、DDL（データ定義言語）と見なされ、より強い権限が必要になる場合があります。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `NOT IN (サブクエリ)` は、サブクエリの結果に `NULL` が含まれていると、常に空の結果セットを返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これは有名なSQLの罠です。`val NOT IN (1, 2, NULL)` は `val <> 1 AND val <> 2 AND val <> NULL` と展開されますが、`val <> NULL` の結果が常に `UNKNOWN` となるため、全体の条件が `True` になることはありません。代わりに `NOT EXISTS` を使うのが安全です。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "`ORDER BY` 句で指定した列が `SELECT` 句に存在しない場合、クエリは常にエラーになる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`FROM` 句で指定したテーブルに存在する列であれば、`SELECT` 句で結果に含めていなくても、並べ替えの基準として使用することができます。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "`GROUP BY` 句に主キー列を指定すると、そのテーブルの他のすべての列を `SELECT` 句に（集計関数なしで）含めることができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "主キーでグループ化すると、各グループは一意な1行に定まるため、その行の他の列の値も一意に決まります。この関係を関数従属性と呼び、PostgreSQLや最近のMySQLではこの書き方が許可されています。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "`SELECT 'abc' = ' abc'` のように、末尾の空白は文字列比較で無視されることがある。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "標準SQLでは、短い方の文字列が長い方の長さに合うように空白でパディングされてから比較されます。この挙動はデータベースシステムに依存することがあります。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "`UNION` で結合するクエリの列名は、最初のクエリの列名が最終的な結果セットの列名として使われる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "2番目以降のクエリの列名は無視されます。",
        "category": "集合演算子",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `ALTER TABLE` を使って、テーブルの主キーを変更することはできない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`DROP CONSTRAINT` で既存の主キーを削除し、`ADD CONSTRAINT` で新しい主キーを追加する、という手順で変更可能です。ただし、テーブルがロックされるなど、影響の大きな操作です。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "`SUM(column)` の結果のデータ型は、`column` のデータ型と同じか、より大きな表現範囲を持つ型になる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "例えば、`INTEGER` 型の列を合計した場合、結果が `INTEGER` の最大値を超える可能性があるため、`DECIMAL` や `BIGINT` のような、より大きな型で返されることがあります。",
        "category": "集計関数",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `CHAR` 型の列に、定義された長さより短い文字列を格納すると、残りの部分は空白で埋められる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`CHAR` は固定長文字列なので、常に定義された長さ分のストレージを消費します。これが可変長の `VARCHAR` との違いです。",
        "category": "データ型",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `EXISTS` は、サブクエリが返す実際の値を見ずに、行が存在するかどうかだけをチェックするため、`IN` よりも効率的な場合がある。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "特にサブクエリが返す結果セットが大きい場合、`EXISTS` は最初の1行が見つかった時点で評価を打ち切るため、パフォーマンス上有利になることが多いです。",
        "category": "高度なSQL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `CREATE TEMPORARY TABLE` で作成した一時テーブルは、データベースセッションが終了すると自動的に削除される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "複雑な処理の中間結果を一時的に保持するために使われ、他のセッションからは見えません。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "すべてのSQL文は、データベースサーバーに送信される前に、クライアント側で文法がチェックされる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "SQLの解析と実行はデータベースサーバー側で行われます。クライアントは基本的に文字列としてSQL文を送信するだけです。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `FOREIGN KEY` 制約は、自分自身のテーブルの別の列を参照することができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これを自己参照制約と呼び、例えば従業員テーブルで `manager_id` が同じテーブルの `employee_id` を参照する、といった階層構造を表現するのに使われます。",
        "category": "制約",
        "difficulty": "easy"
    },
    {
        "question_text": "`DELETE` 文よりも `TRUNCATE` 文の方が高速な理由の一つは、`TRUNCATE` が行ごとのトリガーを起動しないからである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`DELETE` は一行ずつ削除処理を行うため行トリガーが起動しますが、`TRUNCATE` はテーブル全体を一括で処理するため、通常トリガーは起動しません。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `GRANT SELECT ON my_table TO PUBLIC;` という文は、すべてのユーザーに `my_table` への `SELECT` 権限を与える。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`PUBLIC` は、現在および将来作成されるすべてのユーザーを表す特別なロールです。",
        "category": "DCL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `COALESCE(A, B, C)` は `CASE WHEN A IS NOT NULL THEN A WHEN B IS NOT NULL THEN B ELSE C END` と等価である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`COALESCE` は、この一般的な `CASE` 式をより簡潔に書くためのシンタックスシュガーと考えることができます。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `INTERSECT` 演算子は、`INNER JOIN` と同じ結果を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`INTERSECT` は重複を除いた行の集合を比較しますが、`INNER JOIN` は行の組み合わせを生成します。結果の構造も意味も異なります。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `LIKE` で `_` (アンダースコア) は、0文字または1文字の任意の一文字にマッチする。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`_` は厳密に「1文字」の任意の文字にマッチします。0文字にはマッチしません。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLにおいて `(1, 2) = (1, 2)` のような行値コンストラクタ（タプル）の比較は、常にサポートされている。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "これは標準SQLでサポートされていますが、古いバージョンのデータベースや一部のシステムではサポートされていないことがあります。`WHERE (col1, col2) IN ((val1, val2), ...)` のような構文で便利です。",
        "category": "高度なSQL",
        "difficulty": "easy"
    },
    {
        "question_text": "データベースのトランザクションは、ネスト（入れ子に）することができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "多くのデータベースシステムは、`SAVEPOINT` を使って、ネストされたトランザクション（サブトランザクション）をサポートしています。",
        "category": "TCL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `FETCH FIRST 10 ROWS ONLY` は、`LIMIT 10` と同じ機能を持つ。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`FETCH` 句は標準SQLで定義されており、`LIMIT` はPostgreSQLやMySQLなどの方言です。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `CREATE DOMAIN` 文は、特定のデータ型に制約（例: `CHECK`）を追加した、ユーザー定義のデータ型を作成する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "例えば、「正の整数」や「有効なメールアドレス形式の文字列」といったドメインを定義することで、複数のテーブルで同じデータ整合性ルールを再利用できます。",
        "category": "高度なSQL",
        "difficulty": "easy"
    },
    {
        "question_text": "`UPDATE` 文の `WHERE` 句にサブクエリを使用することができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`UPDATE ... WHERE id IN (SELECT user_id FROM ...)` のように、別のテーブルの検索結果に基づいて更新対象の行を特定できます。",
        "category": "DML",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `CAST` と `CONVERT` は、どちらもデータ型変換の機能を持つが、`CONVERT` は日付の書式設定など、より高機能な場合がある。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`CAST` は標準SQLですが、`CONVERT` はSQL Serverなど特定の方言で、日付フォーマットの指定といった追加機能を提供します。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `AVG(column)` は、`SUM(column) / COUNT(*)` と常に同じ結果になる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`AVG(column)` は `NULL` を無視して計算しますが、`COUNT(*)` は `NULL` を含めて行数を数えるため、`NULL` が存在すると結果が異なります。`SUM(column) / COUNT(column)` と等価です。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `LEFT JOIN` では、`ON` 句の条件が必須である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`INNER JOIN` や `OUTER JOIN` では、どのようにテーブルを結合するかを指定する `ON` 句（または `USING` 句）が必ず必要です。`CROSS JOIN` では不要です。",
        "category": "JOIN",
        "difficulty": "easy"
    },
    {
        "question_text": "インデックスは、テーブル内のデータ量が多いほど、検索パフォーマンスの向上に貢献する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "データ量が少ないテーブルでは、インデックスをスキャンするコストがテーブル全体をスキャンするコストを上回ることがありますが、データ量が増えるにつれてインデックスの有効性が増します。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "ビューは、それ自体が物理的なデータを持っている。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "通常のビューは保存されたクエリ定義だけであり、データは持っていません。データを持つのは実体化ビュー（Materialized View）です。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "`SELECT` 文で `IN` 演算子のリストに `NULL` を含めた場合、`NULL` とのマッチングは行われない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`WHERE col IN (1, 2, NULL)` という条件は、`col = 1 OR col = 2 OR col = NULL` と展開されますが、`col = NULL` の部分は `UNKNOWN` と評価されるため、`NULL` である行はヒットしません。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `CUBE` 演算子は、`GROUP BY` で指定された列のすべての可能な組み合わせの小計を生成する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`GROUP BY CUBE (A, B)` は、`(A, B)`, `(A)`, `(B)`, `()` のすべての組み合わせで集計を行います。`ROLLUP` よりも多くの集計結果を生成します。",
        "category": "高度なSQL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLの `IS` 演算子は、`IS NULL` と `IS NOT NULL` という形式でのみ使用される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "標準SQLでは `IS TRUE`, `IS FALSE`, `IS UNKNOWN` のように、ブール値や三値論理の真理値との比較にも使用されます。",
        "category": "DQL",
        "difficulty": "easy"
    },

    {
        "question_text": "私は`WITH`という言葉から始まります。複雑なSELECT文に名前を付けて、クエリを部品のように扱えるようにします。私のおかげで、長くて読みにくいSQLがすっきりします。私の名前は共通テーブル式（CTE）ですか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "共通テーブル式（Common Table Expression, CTE）は、`WITH`句を使って一時的な名前付き結果セットを定義し、クエリの可読性と構造を向上させる機能です。",
        "category": "高度な概念",
        "difficulty": "easy"
    },
    {
        "question_text": "私は`OVER()`句と一緒に使われる特別な関数です。`GROUP BY`のように行をまとめずに、各行に対して集計（例えば、移動平均や累計）を計算できます。私のことをウィンドウ関数と呼びますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "ウィンドウ関数は`OVER()`句で定義された行のセット（ウィンドウ）に対して計算を行い、集約とは異なり元の行を保持したまま結果を返します。",
        "category": "高度な概念",
        "difficulty": "easy"
    },
    {
        "question_text": "私は`EXISTS`演算子。サブクエリを調べて、1行でも結果が返ってくれば「真（TRUE）」と判定します。私はサブクエリが返すデータの中身には興味がありません。この説明は正しいですか？",
        "choice_a": "正しいです",
        "choice_b": "間違っています",
        "correct_answer": "a",
        "explanation": "`EXISTS`はサブクエリの結果セットが空かどうかだけをチェックし、効率的な存在確認に使われます。データの中身自体は評価しません。",
        "category": "サブクエリ",
        "difficulty": "easy"
    },
    {
        "question_text": "`A`と`B`という2つのテーブルがあります。古い書き方のSQLで`FROM A, B WHERE A.id = B.id`と書かれていました。これは`FROM A INNER JOIN B ON A.id = B.id`と同じ意味ですか？",
        "choice_a": "同じです",
        "choice_b": "違います",
        "correct_answer": "a",
        "explanation": "同じです。`FROM`句でテーブルをカンマで区切り、`WHERE`句で結合条件を指定するのは、暗黙的な結合と呼ばれる古い構文ですが、`INNER JOIN`として機能します。",
        "category": "JOIN",
        "difficulty": "easy"
    },
    {
        "question_text": "私は2つのSELECT文の結果を比較します。1つ目の結果にあり、かつ2つ目の結果には【ない】行だけを抽出するのが私の仕事です。私の名前は`INTERSECT`ですか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "b",
        "explanation": "その操作を行うのは`EXCEPT`（または`MINUS`）です。`INTERSECT`は、両方の結果に共通して存在する行を抽出します。",
        "category": "高度な概念",
        "difficulty": "easy"
    },
    {
        "question_text": "姓（`last_name`）と名（`first_name`）を連結して氏名を表示したい。`CONCAT(last_name, first_name)`や`last_name || first_name`といった書き方が使えますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "多くのデータベースでは文字列を連結するために`CONCAT`関数や`||`演算子が提供されています。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "トランザクションの処理中に、コミットされていない変更を他のトランザクションが読み取ってしまう現象があります。この現象を「ダーティリード」と呼びますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "ダーティリードはトランザクションの分離レベルが低い場合に発生する可能性のある問題で、まだ確定していないデータを読み込んでしまう現象を指します。",
        "category": "TCL",
        "difficulty": "easy"
    },
    {
        "question_text": "テーブルから不要になった「備考」列を削除したい。`ALTER TABLE ... DROP COLUMN 備考;`という命令で、列だけを削除することはできますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "`ALTER TABLE`文に`DROP COLUMN`句を指定することで、テーブルの他のデータに影響を与えずに特定の列を削除できます。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "一つのテーブルに、`PRIMARY KEY`（主キー）を二つ以上設定することはできますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "b",
        "explanation": "一つのテーブルに設定できる`PRIMARY KEY`は一つだけです。ただし、複数の列を組み合わせて一つの主キー（複合主キー）とすることは可能です。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "ある列に`UNIQUE`制約を設定しました。これにより同じ値は複数登録できなくなりましたが、`NULL`であれば複数登録することはできますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "ほとんどのデータベースシステムでは、`UNIQUE`制約のある列でも`NULL`は複数登録できます。これは`NULL`同士は等しくない、という考え方に基づいています。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "`LIKE`演算子で使う`_`（アンダースコア）は、`%`（パーセント）と同じく、任意の長さの文字列を表すワイルドカードですか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "b",
        "explanation": "`_`は任意の一文字を表すワイルドカードです。任意の長さの文字列（0文字以上）を表すのは`%`です。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "部署ごとに給料の高い順で、社員に1位、2位、3位...と順位を付けたい。`RANK() OVER (PARTITION BY 部署 ORDER BY 給料 DESC)`のようなウィンドウ関数がこの目的のために使えますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "`RANK()`や`ROW_NUMBER()`、`DENSE_RANK()`といったウィンドウ関数は、まさにこのようなグループ内での順位付けを行うために設計されています。",
        "category": "高度な概念",
        "difficulty": "easy"
    },
    {
        "question_text": "データベースのデータ型について。`DATE`型は日付（年・月・日）だけを格納し、`DATETIME`型（または`TIMESTAMP`型）は日付と時刻の両方を格納します。この違いは正しいですか？",
        "choice_a": "正しいです",
        "choice_b": "間違っています",
        "correct_answer": "a",
        "explanation": "その通りです。日付だけが必要な場合は`DATE`型、時刻まで必要な場合は`DATETIME`や`TIMESTAMP`型を使い分けるのが一般的です。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "私は`NULLIF(A, B)`という関数です。もし`A`と`B`の値が同じなら、私は`A`を返します。この説明は正しいですか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "b",
        "explanation": "`NULLIF(A, B)`は、`A`と`B`が等しい場合に`NULL`を返します。等しくない場合に`A`を返します。ゼロ除算を防ぐためなどによく使われます。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "データベース設計において、データの重複をなくし、効率的に管理できるようにテーブルを整理していくプロセスを「正規化」と呼びますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "正規化はリレーショナルデータベース設計の基本原則であり、データの整合性を保ち、冗長性を排除することを目的としています。",
        "category": "その他",
        "difficulty": "easy"
    },
    {
        "question_text": "Webアプリケーションで、ユーザーが入力した文字列をそのままSQL文に埋め込むと、悪意のあるSQLが実行されてしまう危険があります。この攻撃を「SQLインジェクション」と呼びますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "SQLインジェクションは非常に危険な脆弱性の一つです。これを防ぐためには、プレースホルダ（バインド変数）を使用することが不可欠です。",
        "category": "その他",
        "difficulty": "easy"
    },
    {
        "question_text": "テーブルの列数には上限がなく、必要なだけいくらでも追加できますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "b",
        "explanation": "各データベース管理システムには、1つのテーブルに作成できる列の数に上限が定められています。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "`SELECT 社員名, 給料 FROM 社員 ORDER BY 2;`のように、`ORDER BY`句で列番号を指定して並べ替えることは、多くのデータベースで可能ですか？",
        "choice_a": "可能です",
        "choice_b": "不可能です",
        "correct_answer": "a",
        "explanation": "可能です。`SELECT`句で指定した列の順番（この場合は2番目の「給料」）でソートできます。ただし、可読性が下がるため、列名を明記することが推奨されます。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "長いトランザクションの途中に`SAVEPOINT`という印を付けておけば、トランザクション全体を取り消すことなく、その印を付けた時点まで`ROLLBACK`することができますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "`SAVEPOINT`はトランザクション内に中間的な復帰ポイントを設定する機能で、より細かいエラーハンドリングを可能にします。",
        "category": "TCL",
        "difficulty": "easy"
    },
    {
        "question_text": "検索パフォーマンスを上げるために、あえて正規化を崩し、テーブルに冗長なデータを持たせることがあります。この設計手法を「非正規化（Denormalization）」と呼びますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "非正規化は、JOINの回数を減らすなどして読み取り性能を向上させるために、意図的にデータの冗長性を許容するデータベース設計手法です。",
        "category": "その他",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLは標準化された言語なので、あるデータベース（例: Oracle）で書いたクエリは、他のどのデータベース（例: SQL Server, PostgreSQL）でも必ずそのまま動きますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "b",
        "explanation": "基本的な構文は標準化されていますが、多くのデータベースは独自の方言（関数やデータ型など）を持っており、完全な互換性はありません。",
        "category": "その他",
        "difficulty": "easy"
    },
    {
        "question_text": "`TRUNCATE TABLE`文は、テーブルの`DELETE`トリガーを起動させますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "b",
        "explanation": "`TRUNCATE`は行を個別に削除するのではなく、テーブルデータをまとめて高速に削除するDDL操作と見なされることが多く、通常、行レベルのDMLトリガー（`ON DELETE`など）は起動しません。",
        "category": "DDL/DML",
        "difficulty": "easy"
    },
    {
        "question_text": "部門ごとの合計売上と、全社の総合計売上を一つのクエリで取得したい。`GROUP BY`句で`ROLLUP`や`CUBE`といった拡張機能を使用できますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "`ROLLUP`や`CUBE`、`GROUPING SETS`は、`GROUP BY`句を拡張して、小計や総計を含む様々なレベルの集計を一度に行うための強力な機能です。",
        "category": "集約関数",
        "difficulty": "easy"
    },
    {
        "question_text": "私はデータベースの整合性を守る番人。テーブルへのデータ挿入や更新が行われるたびに、自動的に起動するように設定された特別な手続き（プログラム）です。私のことを「トリガー」と呼びますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "トリガーは、特定のテーブルに対するDML（`INSERT`, `UPDATE`, `DELETE`）操作をきっかけとして、自動的に実行されるストアドプロシージャの一種です。",
        "category": "高度な概念",
        "difficulty": "easy"
    },
    {
        "question_text": "私はデータベースの探偵です。テーブルから特定の情報を探し出すのが仕事で、いつも『SELECT』という言葉から話し始めます。私のこの始め方は正しいでしょうか？",
        "choice_a": "正しいです",
        "choice_b": "間違っています",
        "correct_answer": "a",
        "explanation": "`SELECT`文は、データベースからデータを取得（検索）するための最も基本的な命令です。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "テーブルのすべての列を一度に見たくなった私は、SELECTの隣に『*』（アスタリスク）という魔法のシンボルを書きました。このシンボルは「すべての列」を意味しますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "`*`（アスタリスク）は、テーブルのすべての列を指定するためのワイルドカードです。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "新しい社員のデータを『社員』テーブルに加えたい。私は『UPDATE』文を使って新しい行を追加しようとしています。この選択は正しいですか？",
        "choice_a": "正しいです",
        "choice_b": "間違っています",
        "correct_answer": "b",
        "explanation": "間違っています。新しい行を追加するには`INSERT`文を使用します。`UPDATE`文は既存の行のデータを更新するために使います。",
        "category": "DML",
        "difficulty": "easy"
    },
    {
        "question_text": "私はテーブルの設計者。新しい『商品』テーブルを作るため、『CREATE TABLE』という呪文を唱えました。この呪文はテーブルの定義（作成）に使いますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "`CREATE TABLE`文は、新しいテーブルをデータベース内に定義（作成）するためのDDL（データ定義言語）文です。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "『商品』テーブルから、価格が1000円以上のものだけを見つけたい。私は`SELECT * FROM 商品 WHERE 価格 > 1000;`と書きました。`WHERE`は行を絞り込むための呪文ですか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "`WHERE`句は、指定した条件に一致する行だけを結果として返すためのフィルタリング機能を持っています。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "もり木さんの電話番号を更新するため、私は`UPDATE 社員 SET 電話番号 = '新しい番号' WHERE 名前 = 'もり木';`と命令しました。もし`WHERE`句を書き忘れたら、もり木さんだけが更新されますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "b",
        "explanation": "`UPDATE`文で`WHERE`句を省略すると、テーブル内の【すべて】の行が更新されてしまうため、非常に危険です。",
        "category": "DML",
        "difficulty": "easy"
    },
    {
        "question_text": "もう使わなくなった『旧商品』テーブルをデータベースから完全に消し去りたい。私はテーブルの中身を空にする`DELETE`文を使おうとしています。これでテーブル自体が消えますか？",
        "choice_a": "消えます",
        "choice_b": "消えません",
        "correct_answer": "b",
        "explanation": "`DELETE`文はテーブル内の行を削除しますが、テーブルの構造（器）は残ります。テーブルごと削除するには`DROP TABLE`文を使います。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "『顧客』リストを名前のあいうえお順に並べたい。私は文の最後に`ORDER BY 名前`と付け加えました。この`ORDER BY`は結果を並べ替えるためのものでしょうか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "`ORDER BY`句は、指定した列の値に基づいて結果セットの行を昇順（ASC）または降順（DESC）に並べ替えます。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "私はデータベースの門番。特定のユーザーに『社員』テーブルを見る権限（`SELECT`）だけを与えたい。私は`GRANT`という言葉を使います。この選択は正しいですか？",
        "choice_a": "正しいです",
        "choice_b": "間違っています",
        "correct_answer": "a",
        "explanation": "`GRANT`文はユーザーにデータベースオブジェクトに対する特定の権限を付与するために使用します。",
        "category": "DCL",
        "difficulty": "easy"
    },
    {
        "question_text": "重要なデータ変更の最中に間違いに気づいた！私は作業を確定させる`COMMIT`の前に、`ROLLBACK`と叫びました。この呪文で作業は元に戻りますか？",
        "choice_a": "元に戻ります",
        "choice_b": "元には戻りません",
        "correct_answer": "a",
        "explanation": "`ROLLBACK`は、トランザクション（一連の作業）を開始してからまだ`COMMIT`していない変更を取り消し、元の状態に戻します。",
        "category": "TCL",
        "difficulty": "easy"
    },
    {
        "question_text": "『商品』テーブルには同じカテゴリの商品が複数あります。カテゴリの種類だけを知りたい私は`SELECT DISTINCT カテゴリ FROM 商品;`と書きました。`DISTINCT`は重複を取り除いてくれますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "`DISTINCT`キーワードは、`SELECT`文の結果から重複する行を取り除き、ユニークな値のリストを返します。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "『社員』テーブルと『部署』テーブルを、『部署ID』を使って合体させたい。私は`INNER JOIN`という接着剤を使いました。これは2つのテーブルを内部でつなぎ合わせるものでしょうか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "`INNER JOIN`は、両方のテーブルに存在する共通のキーを持つ行だけを結合します。",
        "category": "JOIN",
        "difficulty": "easy"
    },
    {
        "question_text": "社員が何人いるか数えるため、私は`COUNT(名前)`という関数を使いました。この`COUNT()`は行の数を数えるためのものでしょうか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "`COUNT()`は集約関数の一つで、指定した条件に一致する行の数を数えます。",
        "category": "集約関数",
        "difficulty": "easy"
    },
    {
        "question_text": "部署ごとに社員が何人いるか知りたくなった。私は`GROUP BY 部署名`を使って、社員を部署名のグループに分けました。`GROUP BY`のこの使い方は正しいですか？",
        "choice_a": "正しいです",
        "choice_b": "間違っています",
        "correct_answer": "a",
        "explanation": "`GROUP BY`句は、指定した列の値が同じ行をグループにまとめ、`COUNT()`などの集約関数を各グループに適用するために使います。",
        "category": "集約関数",
        "difficulty": "easy"
    },
    {
        "question_text": "『商品』テーブルで、名前に『シャツ』という文字を含む商品を探したい。`WHERE 名前 = 'シャツ'`と書けば見つかりますか？",
        "choice_a": "見つかります",
        "choice_b": "見つかりません",
        "correct_answer": "b",
        "explanation": "`=`は完全一致を意味します。部分一致を検索するには`LIKE`演算子とワイルドカード（`%`）を使い、`WHERE 名前 LIKE '%シャツ%'`のように記述します。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "すべての部署を知りたいが、『社員』テーブルに所属していない部署も知りたい。私は`INNER JOIN`を使いました。これで目的は達成できますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "b",
        "explanation": "`INNER JOIN`は両方に存在するデータしか取得しません。この場合、部署テーブルを基準にすべての部署を表示する`LEFT JOIN`（または`RIGHT JOIN`）を使う必要があります。",
        "category": "JOIN",
        "difficulty": "easy"
    },
    {
        "question_text": "グループ分けした結果に対して、「人数が10人以上の部署」という条件を加えたい。私は`WHERE COUNT(*) >= 10`と書きました。この書き方は正しいですか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "b",
        "explanation": "`GROUP BY`で集約した結果に対する条件指定には`WHERE`ではなく`HAVING`句を使います。正しくは`HAVING COUNT(*) >= 10`です。",
        "category": "集約関数",
        "difficulty": "easy"
    },
    {
        "question_text": "テーブルを作成する際、すべての行で絶対に値が重複してはいけない「社員番号」列に`PRIMARY KEY`という称号を与えました。この称号は「主キー」を意味しますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "`PRIMARY KEY`（主キー）制約は、その列の値がテーブル内で一意（ユニーク）であり、かつ`NULL`であってはならないことを保証します。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "まだ住所が登録されていない顧客を探すため、`WHERE 住所 = NULL`と書きました。これで`NULL`のデータを見つけられますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "b",
        "explanation": "`NULL`は特殊な値であり、`=`で比較することはできません。`NULL`である行を探すには`WHERE 住所 IS NULL`と記述する必要があります。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "結果の列名を`product_name`から分かりやすく`商品名`に変えたい。`SELECT product_name AS 商品名`と書きました。`AS`はこのように別名を付けるために使いますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "`AS`キーワードは、列やテーブルに一時的な別名（エイリアス）を付けるために使用します。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "私は2つのSELECT文の結果を合体させたい。片方の結果にしかないデータも、両方にあるデータもすべて表示したい。私は`UNION`を使いました。これで重複は自動的に取り除かれますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "`UNION`は2つのSELECT文の結果を結合し、その際に重複する行を自動的に取り除きます。重複を含めたい場合は`UNION ALL`を使用します。",
        "category": "高度な概念",
        "difficulty": "easy"
    },
    {
        "question_text": "一番価格が高い商品の値段を知りたい。私は`MAX(価格)`という関数を使いました。これは最大値を見つける関数ですか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "`MAX()`は集約関数の一つで、指定した列の最大値を取得します。同様に最小値は`MIN()`、合計は`SUM()`、平均は`AVG()`を使います。",
        "category": "集約関数",
        "difficulty": "easy"
    },
    {
        "question_text": "テーブルの構造を変更して、新しく「メールアドレス」列を追加したくなった。私は`CREATE TABLE`をもう一度使おうとしています。この方法は正しいですか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "b",
        "explanation": "既存のテーブルの構造を変更するには`ALTER TABLE`文を使用します。`CREATE TABLE`は新しいテーブルを作成するためのものです。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "平均点より高い得点の学生だけをリストアップしたい。`WHERE 得点 > (SELECT AVG(得点) FROM 学生)`と書きました。このように`WHERE`句の中で`SELECT`文を使うことはできますか？",
        "choice_a": "できます",
        "choice_b": "できません",
        "correct_answer": "a",
        "explanation": "このように別の`SELECT`文の結果を条件式の一部として利用するクエリをサブクエリと呼び、強力な絞り込みが可能です。",
        "category": "サブクエリ",
        "difficulty": "easy"
    },
    {
        "question_text": "`DELETE FROM 社員;`と`TRUNCATE TABLE 社員;`はどちらもテーブルの全行を削除する呪文です。`TRUNCATE`の方が動作が速いと言われていますが、それは本当ですか？",
        "choice_a": "本当です",
        "choice_b": "同じです",
        "correct_answer": "a",
        "explanation": "本当です。`DELETE`は1行ずつ削除ログを記録しますが、`TRUNCATE`はテーブルを再作成するのに近い処理を行うため、ログが少なく高速です。ただし、ロールバックできないなどの制約もあります。",
        "category": "DML/DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "価格が1000円から3000円の間の商品を探したい。`WHERE 価格 >= 1000 AND 価格 <= 3000`と書く代わりに、`WHERE 価格 BETWEEN 1000 AND 3000`と書けますか？",
        "choice_a": "書けます",
        "choice_b": "書けません",
        "correct_answer": "a",
        "explanation": "`BETWEEN`演算子は指定した範囲内（両端の値を含む）の値を抽出するために使うことができ、コードを簡潔に記述できます。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "あおぞら、ゆうやけ、にじに住む顧客を抽出したい。`WHERE 都道府県 IN ('あおぞら', 'ゆうやけ', 'にじ')`と書きました。`IN`はリストの中のいずれかの値と一致するかを調べる演算子ですか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "`IN`演算子は、指定した値のリストの中に一致するものがある行を効率的に検索できます。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "よく使う複雑なSELECT文に「優良顧客リスト」という名前を付けて保存しておきたい。私は`VIEW`という仕組みを使いました。これは仮想的なテーブルを作るものですか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "`VIEW`は1つ以上のテーブルから作られたSELECT文の結果セットを元にした仮想的なテーブルです。実データは持たず、呼び出されるたびにクエリが実行されます。",
        "category": "高度な概念",
        "difficulty": "easy"
    },
    {
        "question_text": "『注文』テーブルに商品IDを登録するとき、必ず『商品』テーブルに存在する商品IDしか登録できないようにしたい。私は`FOREIGN KEY`という制約を使いました。これはテーブル間の関係を守るためのものですか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "`FOREIGN KEY`（外部キー）制約は、別のテーブルの主キーを参照することで、データの整合性・一貫性を保つための重要な仕組みです。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQL文の中に`--`から始まる行があります。これはデータベースへの命令ですか？",
        "choice_a": "命令です",
        "choice_b": "命令ではありません",
        "correct_answer": "b",
        "explanation": "`--`から行末まではコメント（注釈）として扱われ、SQLエンジンによって無視されます。クエリの説明などを記述するために使います。",
        "category": "その他",
        "difficulty": "easy"
    },
    {
        "question_text": "社員の給料を降順（高い順）に並べたい。私は`ORDER BY 給料 DESC`と書きました。`DESC`は降順を意味しますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "`DESC`は降順（Descending）を意味します。昇順（Ascending）の場合は`ASC`と書きますが、`ASC`はデフォルトなので省略可能です。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "結果を上位5件だけ表示したい。私は`SELECT ... LIMIT 5;`と書きました。この`LIMIT`は表示件数を制限しますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "`LIMIT`句は、クエリ結果の行数を指定した数に制限します。データベース製品によっては`TOP 5`や`FETCH FIRST 5 ROWS ONLY`といった構文も使われます。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "テーブルの定義を確認したくなったら、`SELECT`文を使いますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "b",
        "explanation": "`SELECT`はデータを取得する文です。テーブル定義を確認するには、`DESCRIBE テーブル名`や`SHOW CREATE TABLE テーブル名`のような、各データベースシステム固有のコマンドを使います。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "私は`LEFT JOIN`。私を`A LEFT JOIN B`のように使うと、Aテーブルのすべての行が表示され、Bテーブルに対応するデータがない場合はその部分が`NULL`になります。この説明は正しいですか？",
        "choice_a": "正しいです",
        "choice_b": "間違っています",
        "correct_answer": "a",
        "explanation": "その通りです。`LEFT JOIN`は左側のテーブルを基準とし、右側のテーブルに一致するデータがなくても左側の行はすべて結果に含まれます。",
        "category": "JOIN",
        "difficulty": "easy"
    },
    {
        "question_text": "テーブル作成時に、メールアドレス列には必ず一意の値が入るようにしたいが、`NULL`の入力は許可したい。この場合、`PRIMARY KEY`制約が最適ですか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "b",
        "explanation": "`PRIMARY KEY`は`NULL`を許可しません。重複を許さず、かつ`NULL`を許可したい場合は`UNIQUE`制約を使用するのが適切です。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "`HAVING`句は、`GROUP BY`句なしで単独で使えますか？",
        "choice_a": "使えます",
        "choice_b": "使えません",
        "correct_answer": "b",
        "explanation": "`HAVING`句は`GROUP BY`句によってグループ化された結果セットに対してフィルタをかけるために設計されているため、原則として`GROUP BY`句と一緒に使用します。",
        "category": "集約関数",
        "difficulty": "easy"
    },
    {
        "question_text": "全社員の給料を10%アップさせたい。`UPDATE 社員 SET 給料 = 給料 * 1.1;`と書きました。このように、`SET`句の中で計算式を使うことはできますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "`UPDATE`文の`SET`句では、既存の列の値を使った計算式を記述して、その結果で列を更新することができます。",
        "category": "DML",
        "difficulty": "easy"
    },
    {
        "question_text": "`SELECT`文の実行順序として、データベースはまず`FROM`句でテーブルを特定し、次に`SELECT`句で列を選ぶ。この順番は正しいですか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "b",
        "explanation": "SQLの論理的な実行順序では、`FROM`でテーブルを特定した後、`WHERE`で絞り込み、`GROUP BY`で集約し、`HAVING`でさらに絞り込み、その後に`SELECT`で列を選択し、最後に`ORDER BY`で並べ替えます。書く順番と実行順序は異なります。",
        "category": "その他",
        "difficulty": "easy"
    },
    {
        "question_text": "社員テーブルの上司IDが、同じ社員テーブルの社員IDを参照している。このように同じテーブル同士を結合することを自己結合（Self Join）と呼びますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "テーブルが階層構造（例：社員と上司、カテゴリと親カテゴリ）を持つ場合に、同じテーブルに異なる別名を付けて結合することを自己結合と呼びます。",
        "category": "JOIN",
        "difficulty": "easy"
    },
    {
        "question_text": "`UNION`と`UNION ALL`の違いは、パフォーマンスに影響しますか？",
        "choice_a": "影響します",
        "choice_b": "影響しません",
        "correct_answer": "a",
        "explanation": "影響します。`UNION`は重複行を排除するためのソート処理が入るため、重複を気にしなくてよい場合は`UNION ALL`を使った方が高速に動作します。",
        "category": "高度な概念",
        "difficulty": "easy"
    },
    {
        "question_text": "テーブルからランダムに1件のデータを取り出したい。`ORDER BY RAND()`（または`RANDOM()`）という書き方は、そのための一般的な方法ですか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "`RAND()`や`RANDOM()`といった乱数を生成する関数を`ORDER BY`句で使うことで、行をランダムに並べ替え、`LIMIT 1`で先頭の1件を取得するのが一般的な手法です。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "テーブルに`INDEX`（索引）を付けると、`SELECT`文による検索が常に速くなりますか？",
        "choice_a": "常に速くなります",
        "choice_b": "そうとは限りません",
        "correct_answer": "b",
        "explanation": "そうとは限りません。`INDEX`は`SELECT`文のパフォーマンスを大幅に向上させることが多いですが、`INSERT`や`UPDATE`などの更新処理の際には`INDEX`の更新コストがかかるため、逆に遅くなることもあります。また、データの量や検索条件によっても効果は変わります。",
        "category": "高度な概念",
        "difficulty": "easy"
    },
    {
        "question_text": "`A CROSS JOIN B`という結合方法は、Aテーブルの各行とBテーブルの各行の全ての組み合わせ（直積）を作りますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "`CROSS JOIN`（交差結合）は、2つのテーブルの全ての行の組み合わせを生成します。結果の行数は「Aの行数 × Bの行数」となります。",
        "category": "JOIN",
        "difficulty": "easy"
    },
    {
        "question_text": "私は`CASE`文。`SELECT CASE 性別 WHEN '1' THEN '男性' ELSE '女性' END`のように、値によって表示を切り替えることができます。この使い方は正しいですか？",
        "choice_a": "正しいです",
        "choice_b": "間違っています",
        "correct_answer": "a",
        "explanation": "`CASE`式を使うと、SQLクエリ内で条件分岐を行い、列の値を動的に変換することができます。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "新しくデータを`INSERT`する際、値を指定しなかった列には自動的に`0`が入りますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "b",
        "explanation": "自動的に`0`が入るとは限りません。テーブル定義時に`DEFAULT`値が設定されていればその値が、そうでなければ`NULL`が設定されます（`NOT NULL`制約がある場合はエラーになります）。",
        "category": "DML",
        "difficulty": "easy"
    },
    {
        "question_text": "私はトランザクション。私の中の一連の処理は、「すべて成功」するか「すべて失敗（元通り）」するかのどちらかであることが保証されます。この性質を原子性（Atomicity）と呼びますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "トランザクションが持つべき4つの性質（ACID）の一つである原子性（Atomicity）は、処理が全体として一つの不可分な単位であることを保証するものです。",
        "category": "TCL",
        "difficulty": "easy"
    },
    {
        "question_text": "`char(10)`と`varchar(10)`という2つのデータ型があります。どちらも最大10文字の文字列を格納できますが、`char(10)`に'abc'と入れると、残りはスペースで埋められますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "`char`型は固定長文字列で、格納するデータが指定長より短い場合、残りの領域がスペースで埋められます。一方、`varchar`型は可変長文字列で、データの実サイズ分の領域しか使用しません。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "サブクエリが外側のクエリの列を参照することがあります。これを相関サブクエリと呼び、行ごとにサブクエリが再実行されるため、パフォーマンスが低下することがありますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "その通りです。相関サブクエリは外側のクエリの各行に対して内部のクエリを実行するため、データ量が多いとパフォーマンスの問題を引き起こす可能性があります。",
        "category": "サブクエリ",
        "difficulty": "easy"
    },
    {
        "question_text": "`!=` と `<>` は、どちらも「等しくない」を意味する比較演算子として使えますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "多くのSQLデータベースでは、`!=`と`<>`の両方が「非等価」を表す演算子としてサポートされています。`<>`の方が標準SQLではより一般的です。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "テーブルのすべての行を削除したい場合、`WHERE`句なしの`DELETE`文は、テーブルの行数が1億行あっても一瞬で終わりますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "b",
        "explanation": "`DELETE`文は行ごとに削除処理を行い、そのログも記録するため、行数が多ければ多いほど時間がかかります。高速に全件削除したい場合は`TRUNCATE TABLE`が使われます。",
        "category": "DML",
        "difficulty": "easy"
    },
    {
        "question_text": "`FULL OUTER JOIN`は、`LEFT JOIN`の結果と`RIGHT JOIN`の結果を合わせたものと考えることができますか？",
        "choice_a": "できます",
        "choice_b": "できません",
        "correct_answer": "a",
        "explanation": "そのように考えることができます。`FULL OUTER JOIN`は、どちらかのテーブルにしか存在しないデータも含め、両方のテーブルのすべての行を結果として返します。",
        "category": "JOIN",
        "difficulty": "easy"
    },
    {
        "question_text": "テーブル作成時に`CHECK (年齢 >= 20)`という制約を追加しました。これは、年齢列に20未満の値を挿入しようとするとエラーになるようにするためのものですか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "`CHECK`制約は、列の値が満たすべき条件を定義し、その条件に合わないデータの挿入や更新を防ぐために使用します。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "私は`COALESCE`関数。私に複数の値`COALESCE(A, B, C)`を渡すと、私は最初の`NULL`ではない値を返します。この説明は正しいですか？",
        "choice_a": "正しいです",
        "choice_b": "間違っています",
        "correct_answer": "a",
        "explanation": "その通りです。`COALESCE`関数は、引数リストの中から最初の非NULL値を返すのに便利で、`NULL`の場合のデフォルト値を設定するのによく使われます。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "SQL文は、`select * from users;`のようにすべて小文字で書いても、`SELECT * FROM USERS;`のようにすべて大文字で書いても、同じように動作しますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "SQLキーワード（`SELECT`, `FROM`, `WHERE`など）の大文字と小文字は区別されません。ただし、テーブル名や列名が区別されるかどうかは、データベースのシステムや設定に依存します。",
        "category": "その他",
        "difficulty": "easy"
    },
    {
        "question_text": "`INSERT INTO users (id, name) VALUES (1, 'そらまめ'), (2, 'ぱんだ');`のように、1つの`INSERT`文で複数行のデータを追加することはできますか？",
        "choice_a": "できます",
        "choice_b": "できません",
        "correct_answer": "a",
        "explanation": "多くのSQLデータベースでは、VALUES句にカンマ区切りで複数の値リストを指定することで、一度に複数の行を挿入することができ、効率的です。",
        "category": "DML",
        "difficulty": "easy"
    },
    {
        "question_text": "`SELECT`文において、`WHERE`句は`ORDER BY`句よりも先に評価されますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "SQLの論理的な処理順序では、まず`WHERE`句で対象となる行をフィルタリングし、その結果セットに対して`ORDER BY`句で並べ替えが行われます。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "私は`REVOKE`。`GRANT`の反対の言葉です。ユーザーから権限を剥奪するのが私の仕事です。この説明は正しいですか？",
        "choice_a": "正しいです",
        "choice_b": "間違っています",
        "correct_answer": "a",
        "explanation": "`REVOKE`文は、`GRANT`文によってユーザーに与えられた権限を取り消す（剥奪する）ために使用されるDCL（データ制御言語）のコマンドです。",
        "category": "DCL",
        "difficulty": "easy"
    },
    {
        "question_text": "NULLを含む列の平均値を`AVG()`関数で計算すると、NULLは`0`として計算されますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "b",
        "explanation": "`AVG()`、`SUM()`、`COUNT(列名)`などのほとんどの集約関数は、計算の対象から`NULL`値を無視します。したがって、`0`として扱われるわけではありません。",
        "category": "集約関数",
        "difficulty": "easy"
    },
    {
        "question_text": "`SELECT`句にサブクエリを書くことはできますか？ 例えば、`SELECT 名前, (SELECT COUNT(*) FROM 注文 WHERE 注文.顧客ID = 顧客.ID) AS 注文回数 FROM 顧客;` のように。",
        "choice_a": "できます",
        "choice_b": "できません",
        "correct_answer": "a",
        "explanation": "できます。このように`SELECT`句内で使われるサブクエリはスカラ・サブクエリと呼ばれ、必ず単一の値を返す必要があります。",
        "category": "サブクエリ",
        "difficulty": "easy"
    },
    {
        "question_text": "一度`COMMIT`したトランザクションは、`ROLLBACK`で取り消すことができますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "b",
        "explanation": "`COMMIT`は変更をデータベースに恒久的に保存（確定）する命令です。一度`COMMIT`されると、そのトランザクションの変更を`ROLLBACK`で取り消すことはできません。",
        "category": "TCL",
        "difficulty": "easy"
    },
    {
        "question_text": "列のデータ型を`INT`（整数）から`VARCHAR`（文字列）に変更したい。`ALTER TABLE`を使えば、データを保持したまま変更することは可能ですか？",
        "choice_a": "可能です",
        "choice_b": "不可能で、一度列を削除して作り直す必要があります",
        "correct_answer": "a",
        "explanation": "可能です。`ALTER TABLE`文を使って列のデータ型を変更できます。ただし、既存のデータが新しいデータ型に変換できない場合（例：文字列を数値に）はエラーになります。整数から文字列への変換は通常問題ありません。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "私は`COUNT(*)`。兄弟の`COUNT(列名)`と似ていますが、私は`NULL`の行も数えます。この自己紹介は正しいですか？",
        "choice_a": "正しいです",
        "choice_b": "間違っています",
        "correct_answer": "a",
        "explanation": "正しいです。`COUNT(*)`は単純に行の数を数えるため`NULL`を含むすべての行をカウントします。一方、`COUNT(列名)`はその列の値が`NULL`でない行のみをカウントします。",
        "category": "集約関数",
        "difficulty": "easy"
    },
    {
        "question_text": "すべてのSQL文の最後には、必ずセミコロン（`;`）を付けなければなりませんか？",
        "choice_a": "必ず必要です",
        "choice_b": "必須ではありません",
        "correct_answer": "b",
        "explanation": "必須ではありません。多くのデータベースクライアントツールでは、セミコロンは文の区切り文字として機能し、複数の文を一度に実行する場合に必要となりますが、単一の文を実行する場合は省略できることが多いです。",
        "category": "その他",
        "difficulty": "easy"
    },
    {
        "question_text": "`DROP TABLE`という命令は、間違えて実行しても`ROLLBACK`で元に戻せますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "b",
        "explanation": "`DROP TABLE`はDDL（データ定義言語）であり、多くのデータベースでは自動的にコミットされるため、トランザクションの対象外です。そのため、`ROLLBACK`で取り消すことはできません。",
        "category": "DDL",
        "difficulty": "easy"
    },
    {
        "question_text": "`WHERE句`で列の別名（エイリアス）を使うことはできますか？ 例えば、`SELECT name AS 名前 FROM users WHERE 名前 = 'そらまめ';` のように。",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "b",
        "explanation": "できません。SQLの論理的な実行順序では`WHERE`句が`SELECT`句よりも先に評価されるため、`WHERE`句の時点ではまだ別名は定義されていません。`ORDER BY`句では使用できます。",
        "category": "DQL",
        "difficulty": "easy"
    },
    {
        "question_text": "新しい行を挿入する`INSERT`文で、主キー（PRIMARY KEY）の値を省略することはできますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "b",
        "explanation": "原則としてできません。主キーは`NOT NULL`かつ`UNIQUE`でなければならないため、値を指定する必要があります。ただし、`AUTO_INCREMENT`などの自動採番機能が設定されている場合は省略可能です。",
        "category": "DML",
        "difficulty": "easy"
    },
    {
        "question_text": "`RIGHT JOIN`は、`LEFT JOIN`のテーブルの左右を入れ替えたものと同じ結果を返しますか？ 例えば、`A RIGHT JOIN B`は`B LEFT JOIN A`と同じ結果になりますか？",
        "choice_a": "同じです",
        "choice_b": "違います",
        "correct_answer": "a",
        "explanation": "同じです。どちらの結合も`B`テーブルを基準として、`A`テーブルのデータを結合します。どちらを使うかはクエリの可読性や文脈によって選ばれます。",
        "category": "JOIN",
        "difficulty": "easy"
    },
    {
        "question_text": "データベースの世界で、行は「レコード」、列は「フィールド」と呼ばれることがありますか？",
        "choice_a": "はい",
        "choice_b": "いいえ",
        "correct_answer": "a",
        "explanation": "リレーショナルデータベースの用語では、行（row）はレコード（record）やタプル（tuple）と、列（column）はフィールド（field）や属性（attribute）と呼ばれることもあります。",
        "category": "その他",
        "difficulty": "easy"
    }
];
