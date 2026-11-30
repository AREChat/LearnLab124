/* クイズの問題集「Python_easy」（index2.js から分けたもの。選んだときだけ読み込みます） */
var Python_easy =
[
  {
    "question_text": "Python 3.13で新たに導入されたJIT (Just-In-Time) コンパイラは、デフォルトで有効になっていますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "Python 3.13のJITコンパイラは実験的な機能であり、デフォルトでは無効です。`-X jit` オプションや環境変数 `PYTHONJIT=1` を使って手動で有効にする必要があります。",
    "category": "JIT",
    "difficulty": "easy"
  },
  {
    "question_text": "Python 3.13のf-string内では、f-stringを定義しているクォートと同じ種類のクォートを再利用できますか？ (例: `f\"{'hello'}\"`)",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "Python 3.13ではf-stringの構文が緩和され、式の中で外側と同じクォートを使えるようになりました。",
    "category": "構文",
    "difficulty": "easy"
  },
  {
    "question_text": "Pythonのリストは、一度作成するとその要素を変更できないイミュータブルなデータ型ですか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "リストはミュータブル（変更可能）なデータ型です。要素の追加、削除、変更が可能です。イミュータブルなシーケンス型はタプルです。",
    "category": "データ型",
    "difficulty": "easy"
  },
  {
    "question_text": "Python 3.13では、長らく非推奨であった `imp` モジュールは完全に削除されましたか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "Python 3.4から非推奨だった `imp` モジュールは、Python 3.13で完全に削除されました。代替として `importlib` を使用します。",
    "category": "標準ライブラリ",
    "difficulty": "easy"
  },
  {
    "question_text": "`is` 演算子は、2つの変数が参照しているオブジェクトがメモリ上で同一であるかを確認するために使われますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`is` 演算子はオブジェクトの同一性（IDが同じか）を比較します。一方、`==` 演算子は値の等価性を比較します。",
    "category": "演算子",
    "difficulty": "easy"
  },
  {
    "question_text": "Python 3.13の新しい `typing.TypeIs` は、型ガード関数を定義し、型チェッカーによる型の絞り込みをより明確に行うために導入されましたか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`TypeIs` を関数の戻り値の型ヒントとして使うことで、その関数が型ガードとして機能することを静的型チェッカーに伝えることができます。",
    "category": "型ヒント",
    "difficulty": "easy"
  },
  {
    "question_text": "Pythonのタプルは、リストと同様に `append()` メソッドを使って要素を追加できますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "タプルはイミュータブル（変更不能）なデータ型なので、要素を追加、変更、削除することはできません。",
    "category": "データ型",
    "difficulty": "easy"
  },
  {
    "question_text": "Python 3.13では、`NameError` が発生した際の提案機能が改善され、標準ライブラリのモジュール名も提案に含まれるようになりましたか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "例えば `sys` をインポートし忘れて `sys.version` と書いた場合、「`sys` をインポートし忘れていませんか？」といった、より親切なエラーメッセージが表示されるようになりました。",
    "category": "エラー処理",
    "difficulty": "easy"
  },
  {
    "question_text": "`pass` 文は、プログラムの実行を1秒間停止させるために使われますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`pass` 文は何も行わないプレースホルダーです。構文的に文が必要な場所で使われます。実行を停止させるのは `time.sleep()` です。",
    "category": "構文",
    "difficulty": "easy"
  },
  {
    "question_text": "Python 3.9で導入された `@functools.cache` デコレータは、関数の結果をメモ化（キャッシュ）するために使われますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`@cache` デコレータを関数に適用すると、同じ引数での呼び出し結果がキャッシュされ、2回目以降の実行が高速になります。",
    "category": "標準ライブラリ",
    "difficulty": "easy"
  },
  {
    "question_text": "Pythonの辞書は、Python 3.7以降、挿入された順序を保持するデータ構造ですか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "CPython 3.6での実装詳細を経て、Python 3.7で言語仕様として辞書が挿入順序を保持することが保証されました。",
    "category": "データ型",
    "difficulty": "easy"
  },
  {
    "question_text": "Python 3.13では、デッドコード（到達不能なコード）がコンパイル時に削除されるようになりましたか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`return`, `break`, `continue`, `raise` の後にあるような到達不能なコードは、コンパイル時にバイトコードから除去され、コードのサイズと実行時パフォーマンスがわずかに改善されます。",
    "category": "パフォーマンス",
    "difficulty": "easy"
  },
  {
    "question_text": "`lambda` キーワードは、複数行にわたる複雑な関数を定義するために使われますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`lambda` は単一の式で構成される小さな無名関数を作成するために使われます。",
    "category": "関数",
    "difficulty": "easy"
  },
  {
    "question_text": "Pythonの `set` （集合）は、重複する要素を持つことができますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "集合は数学的な集合と同様に、重複しないユニークな要素のコレクションです。",
    "category": "データ型",
    "difficulty": "easy"
  },
  {
    "question_text": "Python 3.13のf-string内では、`#` を使ってコメントを記述できますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "3.13ではf-stringの式部分を複数行にわたって記述でき、その中にコメントを含めることも可能になりました。",
    "category": "構文",
    "difficulty": "easy"
  },
  {
    "question_text": "`try...except` ブロックの `finally` 節は、例外が発生した場合にのみ実行されますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`finally` 節は、例外の発生有無にかかわらず、`try` ブロックを抜ける前に必ず実行されます。",
    "category": "エラー処理",
    "difficulty": "easy"
  },
  {
    "question_text": "Python 3.13では、`wsgiref` モジュール全体が非推奨になりましたか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`wsgiref.validate` のような一部のAPIが非推奨になりましたが、モジュール自体はまだ利用可能です。",
    "category": "標準ライブラリ",
    "difficulty": "easy"
  },
  {
    "question_text": "リスト内包表記は、既存のリストから新しいリストを効率的に作成するための構文ですか？ (例: `[x*2 for x in range(5)]`)",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "リスト内包表記は、forループとif文を一行で簡潔に記述し、新しいリストを生成するための強力な機能です。",
    "category": "構文",
    "difficulty": "easy"
  },
  {
    "question_text": "Pythonの文字列はミュータブル（変更可能）ですか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "文字列はイミュータブル（変更不能）です。`replace()` のようなメソッドは、元の文字列を変更するのではなく、新しい文字列を返します。",
    "category": "データ型",
    "difficulty": "easy"
  },
  {
    "question_text": "Python 3.13のJITコンパイラは、型ヒントが書かれているコードでのみ動作しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "JITコンパイラは型ヒントがなくても動作します。実行時の型情報に基づいて最適化を行いますが、型ヒントがあるとより効果的な最適化が期待できます。",
    "category": "JIT",
    "difficulty": "easy"
  },
  {
    "question_text": "`if __name__ == '__main__':` という構文は、そのファイルがモジュールとしてインポートされた場合にのみ実行されるブロックを定義しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "このブロックは、そのファイルがスクリプトとして直接実行された場合にのみ実行されます。",
    "category": "構文",
    "difficulty": "easy"
  },
  {
    "question_text": "Python 3.13の新しいCLI `python -m venv --upgrade-deps` は、作成された仮想環境内の `pip` を最新バージョンに更新しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "この新しいオプションは仮想環境作成時に `pip` と `setuptools` を最新バージョンにアップグレードする便利な方法を提供します。",
    "category": "ツール",
    "difficulty": "easy"
  },
  {
    "question_text": "`*args` 構文は、任意の数のキーワード引数を関数に渡すために使いますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`*args` は任意の数の「位置引数」をタプルとして受け取ります。キーワード引数を受け取るのは `**kwargs` です。",
    "category": "関数",
    "difficulty": "easy"
  },
  {
    "question_text": "Pythonの `range(5)` は `[1, 2, 3, 4, 5]` と等価ですか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`range(5)` は 0 から 4 までの数値を生成します (`0, 1, 2, 3, 4`)。",
    "category": "組み込み関数",
    "difficulty": "easy"
  },
  {
    "question_text": "Python 3.13では、`os.path.normpath` のような一部の `os.path` 関数で、シンボリックリンクをデフォルトで追跡しないようになりましたか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "セキュリティ上の理由から、いくつかの `os.path` 関数はデフォルトでシンボリックリンクを解決しなくなりました。これはパス操作の安全性を高めるための変更です。",
    "category": "標準ライブラリ",
    "difficulty": "easy"
  },
  {
    "question_text": "デコレータは、既存の関数の動作を変更したり、機能を追加したりするために使われる構文ですか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "デコレータは高階関数の一種で、関数を引数に取り、変更または拡張された新しい関数を返すという形で使われます。",
    "category": "関数",
    "difficulty": "easy"
  },
  {
    "question_text": "Pythonでは `and`, `or`, `not` が論理演算子として使われますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "Pythonは `&&` や `||` のような記号ではなく、`and`, `or`, `not` というキーワードを論理演算子として使用します。",
    "category": "演算子",
    "difficulty": "easy"
  },
  {
    "question_text": "`with open(...) as f:` 構文は、ブロックを抜ける際に自動的にファイルを閉じるために使われますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`with` 文はコンテキストマネージャと呼ばれ、リソースの安全な確保と解放を保証します。これにより `f.close()` の呼び出し忘れを防げます。",
    "category": "ファイル操作",
    "difficulty": "easy"
  },
  {
    "question_text": "Python 3.13で、`__dir__` 特殊メソッドは文字列のリストだけでなく、インデックス可能なオブジェクト（タプルなど）も返せるようになりましたか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "これにより `__dir__` の実装がより柔軟になり、パフォーマンスが向上する可能性があります。",
    "category": "データモデル",
    "difficulty": "easy"
  },
  {
    "question_text": "Pythonのインデント（字下げ）は、コードの見た目を整えるためのもので、プログラムの動作には影響しませんか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "Pythonではインデントが非常に重要で、コードのブロック構造を定義する文法の一部です。インデントが正しくないとエラーになります。",
    "category": "構文",
    "difficulty": "easy"
  },
  {
    "question_text": "セイウチ演算子 `:=` は、式の中で変数に値を代入するために使われますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "Python 3.8で導入されたセイウチ演算子は、`if` 文の条件式内などで、値の評価と変数への代入を同時に行うことを可能にします。",
    "category": "構文",
    "difficulty": "easy"
  },
  {
    "question_text": "`IndexError` は、辞書に存在しないキーでアクセスしようとしたときに発生しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`IndexError` はリストなどのシーケンスで範囲外のインデックスにアクセスした場合に発生します。辞書の場合は `KeyError` が発生します。",
    "category": "エラー処理",
    "difficulty": "easy"
  },
  {
    "question_text": "Python 3.13のJITコンパイラは、C言語で書かれた拡張モジュールのコードも最適化しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "JITコンパイラはPythonのバイトコードをネイティブコードに変換して最適化するもので、Cで書かれたコードは対象外です。",
    "category": "JIT",
    "difficulty": "easy"
  },
  {
    "question_text": "ジェネレータは、`yield` キーワードを使って値を一つずつ生成するイテレータを作成する機能ですか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "ジェネレータはメモリを効率的に使いながら、大規模なデータシーケンスを処理するのに適しています。",
    "category": "関数",
    "difficulty": "easy"
  },
  {
    "question_text": "`json.loads()` 関数は、PythonオブジェクトをJSON形式の文字列に変換するために使われますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`json.loads()` (load string) はJSON文字列をPythonオブジェクトに変換します。逆の変換を行うのは `json.dumps()` です。",
    "category": "標準ライブラリ",
    "difficulty": "easy"
  },
  {
    "question_text": "`None` は `0` や `False` と同じ値ですか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`None` は「値が存在しないこと」を表す特別なオブジェクトです。ブール評価では偽 (False) として扱われますが、`None == 0` や `None == False` は `False` です。",
    "category": "データ型",
    "difficulty": "easy"
  },
  {
    "question_text": "クラスの `__init__` メソッドは、そのクラスのインスタンスが生成されるときに自動的に呼び出されますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`__init__` はコンストラクタとして機能し、インスタンスの初期化処理（属性の設定など）を行います。",
    "category": "クラス",
    "difficulty": "easy"
  },
  {
    "question_text": "Python 3.13の `glob` モジュールでは、`follow_symlinks` という新しい引数が追加されましたか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`glob()` と `iglob()` 関数に `follow_symlinks` 引数が追加され、シンボリックリンクを追跡するかどうかを明示的に制御できるようになりました。",
    "category": "標準ライブラリ",
    "difficulty": "easy"
  },
  {
    "question_text": "`continue` 文は、ループ全体を即座に終了させるために使われますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`continue` は現在の反復処理を中断し、次の反復処理に進むために使われます。ループ全体を終了させるのは `break` 文です。",
    "category": "構文",
    "difficulty": "easy"
  },
  {
    "question_text": "Pythonの `math.inf` は、正の無限大を表すために使われますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`math.inf` は浮動小数点数の正の無限大を表します。同様に `-math.inf` は負の無限大を表します。",
    "category": "標準ライブラリ",
    "difficulty": "easy"
  },
  {
    "question_text": "`del` キーワードは、変数やリストの要素などを削除するために使われますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`del` は変数束縛を削除したり、リストや辞書から要素を削除したりするために使用できる文です。",
    "category": "構文",
    "difficulty": "easy"
  },
  {
    "question_text": "Python 3.13でGIL (Global Interpreter Lock) は削除されましたか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "Python 3.13ではGILは削除されていません。GILをオプションで無効にするFree-threadingモードの導入は将来のバージョンで計画されています。",
    "category": "インタープリタ",
    "difficulty": "easy"
  },
  {
    "question_text": "`self` キーワードは、クラスのインスタンスメソッド内で、そのインスタンス自身を参照するために慣習的に使われる名前ですか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "インスタンスメソッドの第一引数には、そのメソッドを呼び出したインスタンスへの参照が渡され、慣習として `self` という名前が使われます。",
    "category": "クラス",
    "difficulty": "easy"
  },
  {
    "question_text": "Pythonは静的型付け言語ですか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "Pythonは動的型付け言語です。変数の型はコンパイル時ではなく、実行時に決定されます。型ヒントは静的解析のための機能であり、言語の性質を変えるものではありません。",
    "category": "基本",
    "difficulty": "easy"
  },
  {
    "question_text": "PEP 8は、Pythonの公式なスタイルガイドですか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "PEP 8はPythonコードの可読性を高めるためのコーディング規約であり、多くのPythonプロジェクトで標準的なスタイルとして採用されています。",
    "category": "その他",
    "difficulty": "easy"
  },
  {
    "question_text": "`str.strip()` メソッドは、文字列の途中にある空白文字をすべて削除しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`strip()` は文字列の先頭と末尾にある空白文字のみを削除します。途中の空白は削除されません。",
    "category": "文字列",
    "difficulty": "easy"
  },
  {
    "question_text": "Pythonの `venv` モジュールは、プロジェクトごとに独立したPython環境を作成するために使われますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`venv` は仮想環境を作成するための標準モジュールで、プロジェクトの依存関係が他のプロジェクトに影響を与えないようにするために不可欠です。",
    "category": "ツール",
    "difficulty": "easy"
  },
  {
    "question_text": "`isinstance()` 関数は、あるオブジェクトが特定のクラスのインスタンスであるかどうかを判定するために使われますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`isinstance(object, classinfo)` は、`object` が `classinfo` のインスタンス（またはそのサブクラスのインスタンス）であれば `True` を返します。",
    "category": "組み込み関数",
    "difficulty": "easy"
  },
  {
    "question_text": "Pythonの `//` 演算子は、通常の浮動小数点数除算を行いますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`//` 演算子は「切り捨て除算」を行い、結果の小数点以下を切り捨てた整数を返します。通常の除算は `/` 演算子を使います。",
    "category": "演算子",
    "difficulty": "easy"
  },
  {
    "question_text": "Python 3.13では、`int` から `str` への変換速度が大幅に向上しましたか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "特に大きな整数を文字列に変換する際のアルゴリズムが改善され、パフォーマンスが大幅に向上しています。",
    "category": "パフォーマンス",
    "difficulty": "easy"
  }
,
  {
    "question_text": "新しい関数を定義するには `def` というキーワードを使いますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "Pythonで新しい関数を定義する際には `def function_name():` のように `def` キーワードを使用します。",
    "category": "ユーザー定義関数",
    "difficulty": "easy"
  },
  {
    "question_text": "関数を定義しただけで、その中のコードは自動的に実行されますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "関数は定義しただけでは実行されません。`関数名()` のように呼び出すことで初めて実行されます。",
    "category": "ユーザー定義関数",
    "difficulty": "easy"
  },
  {
    "question_text": "関数の中で定義した変数は、その関数の外からでも直接使えますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "関数の中で定義された変数は「ローカル変数」といい、その関数の中だけで有効です。",
    "category": "ローカル変数",
    "difficulty": "easy"
  },
  {
    "question_text": "クラスを定義するには `class` というキーワードを使いますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "オブジェクトの設計図となるクラスは `class ClassName:` のように `class` キーワードを使って定義します。",
    "category": "クラス",
    "difficulty": "easy"
  },
  {
    "question_text": "クラスから作られた個々のオブジェクトのことを「インスタンス」と呼びますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "クラスという設計図をもとに作られた実体のことをインスタンス（またはオブジェクト）と呼びます。",
    "category": "クラス",
    "difficulty": "easy"
  },
  {
    "question_text": "関数の引数（ひきすう）とは、関数に渡す値のことですか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`my_function(10)` のように関数を呼び出す際の `10` のような値が引数で、関数側で処理に利用されます。",
    "category": "ユーザー定義関数",
    "difficulty": "easy"
  },
  {
    "question_text": "クラスのメソッドを定義するとき、最初の引数には慣習として `self` を書きますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "インスタンスメソッドの最初の引数には、そのメソッドを呼び出したインスタンス自身が渡されるため、慣習的に `self` という名前を使います。",
    "category": "クラス",
    "difficulty": "easy"
  },
  {
    "question_text": "`self` は、クラスそのものを指す言葉ですか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`self` はクラスから作られた個々のインスタンス自身を指します。",
    "category": "クラス",
    "difficulty": "easy"
  },
  {
    "question_text": "関数の外（トップレベル）で定義された変数は「グローバル変数」ですか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "どの関数にも属さずに定義された変数はグローバル変数となり、プログラムの様々な場所から参照できます。",
    "category": "グローバル変数",
    "difficulty": "easy"
  },
  {
    "question_text": "グローバル変数は、どの関数の中からでも自由に値を変更できますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "関数内でグローバル変数の値を変更（代入）するには、`global` キーワードを使って `global 変数名` と宣言する必要があります。",
    "category": "グローバル変数",
    "difficulty": "easy"
  },
  {
    "question_text": "クラスの `__init__` メソッドは、インスタンスが作られるときに自動的に一度だけ呼ばれる特別なメソッドですか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`__init__` は初期化メソッド（コンストラクタ）で、インスタンスが生成される際に必要な初期設定などを行います。",
    "category": "クラス",
    "difficulty": "easy"
  },
  {
    "question_text": "関数は `return` キーワードを使って、処理の結果を呼び出し元に返すことができますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`return` を使うことで、関数の計算結果などを変数に代入して再利用できます。",
    "category": "ユーザー定義関数",
    "difficulty": "easy"
  },
  {
    "question_text": "関数を定義するとき、`return` は必ず書かなければなりませんか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`return` は必須ではありません。`return` がない関数は、処理が終わると自動的に `None` という値を返します。",
    "category": "ユーザー定義関数",
    "difficulty": "easy"
  },
  {
    "question_text": "関数内で定義された「ローカル変数」は、関数が終了すると消えてしまいますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "ローカル変数の寿命は、その関数が実行されている間だけです。関数が終了すると、その変数はメモリから解放されます。",
    "category": "ローカル変数",
    "difficulty": "easy"
  },
  {
    "question_text": "クラスの中で定義された関数のことを「メソッド」と呼びますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "クラスに属している関数は、特にメソッドと呼ばれ、そのクラスのインスタンスを操作するために使われます。",
    "category": "クラス",
    "difficulty": "easy"
  },
  {
    "question_text": "`self.name = 'Pico'` のように、インスタンスに保存される変数を「インスタンス変数」と呼びますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`self` を使って代入される変数は、そのインスタンス固有のデータとなり、インスタンス変数（または属性）と呼ばれます。",
    "category": "クラス",
    "difficulty": "easy"
  },
  {
    "question_text": "関数の引数は、その関数の中ではローカル変数として扱われますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "関数に渡された引数は、その関数内でのみ有効なローカル変数として機能します。",
    "category": "ローカル変数",
    "difficulty": "easy"
  },
  {
    "question_text": "ある関数の中で、別の関数を呼び出すことはできますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "関数の中から他のユーザー定義関数や組み込み関数を自由に呼び出すことができます。",
    "category": "関数",
    "difficulty": "easy"
  },
  {
    "question_text": "関数内で `global` キーワードを使わずにグローバル変数と同じ名前の変数に値を代入すると、グローバル変数の値が更新されますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "その場合、グローバル変数が変更されるのではなく、同じ名前の新しい「ローカル変数」が作成されます。",
    "category": "グローバル変数",
    "difficulty": "easy"
  },
  {
    "question_text": "同じクラスから、複数の異なるインスタンスを作成することはできますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "一つのクラス（設計図）から、`car1 = Car()`、`car2 = Car()` のように、たくさんの独立したインスタンスを作ることができます。",
    "category": "クラス",
    "difficulty": "easy"
  },
  {
    "question_text": "引数を一つも取らない関数を定義することはできますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`def say_hello():` のように、引数リストの括弧 `()` を空にすることで、引数を取らない関数を定義できます。",
    "category": "ユーザー定義関数",
    "difficulty": "easy"
  },
  {
    "question_text": "ローカル変数とグローバル変数が同じ名前を持つことは可能ですか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "可能です。その場合、関数の中ではローカル変数が優先して使われます。",
    "category": "ローカル変数",
    "difficulty": "easy"
  },
  {
    "question_text": "クラスのメソッドを呼び出すとき、`self` 引数に値を渡す必要はありますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`instance.method()` のように呼び出すと、Pythonが自動的にインスタンス自身を `self` 引数として渡してくれます。",
    "category": "クラス",
    "difficulty": "easy"
  },
  {
    "question_text": "すべての関数は、何らかの値を `return` しなければなりませんか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`return` 文はオプションです。画面に何かを表示するだけの関数のように、値を返す必要がない関数も多くあります。",
    "category": "関数",
    "difficulty": "easy"
  },
  {
    "question_text": "クラス名は、慣習として小文字のスネークケース（例: `my_class`）で命名しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "クラス名はPEP 8というスタイルガイドで、各単語の先頭を大文字にするキャメルケース（例: `MyClass`）で命名することが推奨されています。",
    "category": "クラス",
    "difficulty": "easy"
  },
  {
    "question_text": "関数定義で `def greet(name='Guest'):` のように、引数にデフォルト値を設定できますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "デフォルト引数を設定すると、関数呼び出し時にその引数を省略した場合に、設定されたデフォルト値が使われます。",
    "category": "ユーザー定義関数",
    "difficulty": "easy"
  },
  {
    "question_text": "異なる関数の中で、同じ名前のローカル変数を定義することはできますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "ローカル変数はその関数の中だけで有効なので、別の関数で同じ名前を使っても互いに影響しません。",
    "category": "ローカル変数",
    "difficulty": "easy"
  },
  {
    "question_text": "インスタンス変数 `self.value` は、同じクラスから作られた他のインスタンスと共有されますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "インスタンス変数は各インスタンスが個別に保持するデータです。一方のインスタンスの値を変更しても、他方には影響しません。",
    "category": "クラス",
    "difficulty": "easy"
  },
  {
    "question_text": "関数は、複数の値を `return` できますか？ (例: `return a, b`)",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "カンマで区切って複数の値を返すと、それらは一つのタプルとしてまとめられて返されます。",
    "category": "ユーザー定義関数",
    "difficulty": "easy"
  },
  {
    "question_text": "グローバル変数を多用することは、一般的に良いプログラミング習慣とされていますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "グローバル変数を多用すると、どこで値が変更されたか追跡が難しくなり、プログラムが複雑になるため、避けるべきとされています。",
    "category": "グローバル変数",
    "difficulty": "easy"
  },
  {
    "question_text": "クラスの `__init__` メソッドの引数として、インスタンス作成時に値を渡すことはできますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`user = User('Pico')` のように引数を渡すと、`__init__(self, name)` の `name` 引数に値が渡され、インスタンスの初期化に使えます。",
    "category": "クラス",
    "difficulty": "easy"
  },
  {
    "question_text": "組み込み関数 `print()` や `len()` も、関の一種ですか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "これらはPythonが最初から用意してくれている「組み込み関数」です。自分で作る関数は「ユーザー定義関数」と呼ばれます。",
    "category": "関数",
    "difficulty": "easy"
  },
  {
    "question_text": "`if` 文や `for` ループの中で定義された変数は、ローカル変数ですか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "Pythonにはブロックスコープはないため、`if` 文や `for` ループの中で定義された変数は、それらを含む関数のローカル変数（またはグローバル変数）となります。",
    "category": "ローカル変数",
    "difficulty": "easy"
  },
  {
    "question_text": "あるクラスが持つ機能を、別のクラスが引き継ぐ「継承」という仕組みはありますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "継承を使うと、既存のクラスの機能（メソッドなど）を再利用して、新しいクラスを効率的に作ることができます。",
    "category": "クラス",
    "difficulty": "easy"
  },
  {
    "question_text": "関数を呼び出すとき、引数の順番は常に無視しても良いですか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "通常は `def func(a, b):` で定義された関数を `func(1, 2)` のように順番通りに呼び出す必要があります。キーワード引数を使えば順番を変えることも可能です。",
    "category": "ユーザー定義関数",
    "difficulty": "easy"
  },
  {
    "question_text": "プログラムが実行を開始するとき、最初にグローバル変数が作成されますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "Pythonインタープリタがコードを読み込む際、関数定義の外にあるコード（グローバル変数の定義など）が最初に実行されます。",
    "category": "グローバル変数",
    "difficulty": "easy"
  },
  {
    "question_text": "すべてのメソッドは `__init__` のように、アンダースコア2つで名前が始まりますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "アンダースコア2つで始まって終わるメソッドは、Pythonが特別な目的で使う「特殊メソッド」です。自分で作るメソッドは通常の名前を付けます。",
    "category": "クラス",
    "difficulty": "easy"
  },
  {
    "question_text": "`return` 文は、一つの関数の中に複数書くことができますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`if` 文などを使って条件分岐させ、`if condition: return A else: return B` のように、状況に応じて異なる値を返すことが可能です。",
    "category": "ユーザー定義関数",
    "difficulty": "easy"
  },
  {
    "question_text": "関数が呼び出されるたびに、その関数のローカル変数は新しく作られますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "関数を呼び出すたびに、その関数専用のローカルスコープ（変数の置き場所）が新しく用意されます。",
    "category": "ローカル変数",
    "difficulty": "easy"
  },
  {
    "question_text": "インスタンスを作らずに、クラスから直接メソッドを呼び出すことはできますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`self` を取る通常のインスタンスメソッドは、インスタンスを作ってから `instance.method()` のように呼び出す必要があります。（`@staticmethod` など特殊な場合は除きます）",
    "category": "クラス",
    "difficulty": "easy"
  },
  {
    "question_text": "関数は、他の関数を引数として受け取ることはできますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "Pythonでは関数もオブジェクトの一種なので、他の関数に引数として渡したり、変数に代入したりできます。",
    "category": "関数",
    "difficulty": "easy"
  },
  {
    "question_text": "クラスの `__init__` メソッドは、値を `return` するべきですか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`__init__` メソッドの役割はインスタンスを初期化することであり、`None` 以外の値を `return` してはいけません。",
    "category": "クラス",
    "difficulty": "easy"
  },
  {
    "question_text": "`def` を使わずに、新しい関数を定義する方法はありますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`lambda` キーワードを使うと、一行で書けるような簡単な無名関数を定義できます。",
    "category": "関数",
    "difficulty": "easy"
  },
  {
    "question_text": "グローバル変数は、プログラムが終了するまでその値を保持し続けますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "グローバル変数はプログラムの実行期間中ずっと存在し、どこからでもアクセスできる状態にあります。",
    "category": "グローバル変数",
    "difficulty": "easy"
  },
  {
    "question_text": "あるクラスで定義したメソッドを、別のクラスで使うことはできますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "原則として、メソッドはそのクラスのインスタンスから呼び出すものであり、関係のない別のクラスで直接使うことはできません。（継承などの仕組みは除きます）",
    "category": "クラス",
    "difficulty": "easy"
  },
  {
    "question_text": "関数名や変数名は、数字から始めることができますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "Pythonの命名規則では、変数名、関数名、クラス名などを数字から始めることはできません。",
    "category": "ユーザー定義関数",
    "difficulty": "easy"
  },
  {
    "question_text": "クラス定義の中で、さらに別のクラスを定義することは可能ですか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "「ネストしたクラス」として、クラスの中にクラスを定義することも文法的には可能です。",
    "category": "クラス",
    "difficulty": "easy"
  },
  {
    "question_text": "関数の中で作ったリストを `return` した場合、そのリストは関数の外でも使えますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`return` された値（この場合はリスト）は、関数の呼び出し元で変数に受け取ることができ、関数の外で引き続き利用できます。",
    "category": "関数",
    "difficulty": "easy"
  },
  {
    "question_text": "クラスも変数の一種ですか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "クラスは変数ではなく、intやstrのような「型」を自分で定義するものです。変数は、クラスから作ったインスタンスなどを入れておくための箱です。",
    "category": "クラス",
    "difficulty": "easy"
  },
  {
    "question_text": "関数を再帰的に（関数の中から自分自身を）呼び出すことはできますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "「再帰関数」として、関数が自分自身を呼び出すことで、繰り返し処理を実現するテクニックがあります。",
    "category": "関数",
    "difficulty": "easy"
  }
,

  {
    "question_text": "`try...except` 構文の `try` ブロックには、エラーが発生する可能性のあるコードを書きますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`try` ブロックにエラーが発生するかもしれない処理を記述し、エラーが発生した場合の処理を `except` ブロックに記述します。",
    "category": "例外処理",
    "difficulty": "easy"
  },
  {
    "question_text": "`except` ブロックは、エラーが発生しなかった場合にのみ実行されますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`except` ブロックは、`try` ブロック内でエラー（例外）が発生した場合にのみ実行されます。",
    "category": "例外処理",
    "difficulty": "easy"
  },
  {
    "question_text": "`finally` 節に書かれたコードは、エラーの発生に関わらず、必ず最後に実行されますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`finally` 節は、例外が発生しても発生しなくても、`try...except` ブロックを抜ける前に常に実行されることが保証されています。",
    "category": "例外処理",
    "difficulty": "easy"
  },
  {
    "question_text": "`ZeroDivisionError` は、存在しない辞書のキーにアクセスしようとしたときに発生しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`ZeroDivisionError` は数値を0で割ろうとしたときに発生します。辞書のキーが存在しない場合は `KeyError` が発生します。",
    "category": "例外処理",
    "difficulty": "easy"
  },
  {
    "question_text": "`IndexError` は、リストやタプルの範囲外のインデックスにアクセスしようとしたときに発生しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "例えば3つの要素しか持たないリスト `my_list` に対して `my_list[3]` とアクセスすると `IndexError` が発生します。",
    "category": "例外処理",
    "difficulty": "easy"
  },
  {
    "question_text": "`raise` キーワードを使うと、プログラムの中で意図的に例外を発生させることができますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`raise ValueError('不適切な値です')` のように、特定の条件下でエラーを発生させたい場合に使用します。",
    "category": "例外処理",
    "difficulty": "easy"
  },
  {
    "question_text": "`try...except...else` 構文の `else` 節は、`try` ブロックで例外が発生した場合に実行されますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`else` 節は `try` ブロックで例外が発生「しなかった」場合にのみ実行されます。",
    "category": "例外処理",
    "difficulty": "easy"
  },
  {
    "question_text": "`except Exception:` と書くと、`SystemExit` のようなプログラム終了時の例外も含め、すべての例外をキャッチしますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`except Exception:` は `SystemExit` や `KeyboardInterrupt` などを除く、ほとんどの一般的なエラーをキャッチします。すべてをキャッチするのは `except BaseException:` ですが、通常は推奨されません。",
    "category": "例外処理",
    "difficulty": "easy"
  },
  {
    "question_text": "リストのインデックスは、0から始まりますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "Pythonのリストやタプル、文字列などのインデックスは常に0から始まります。",
    "category": "リスト",
    "difficulty": "easy"
  },
  {
    "question_text": "リストは「ミュータブル（変更可能）」なので、一度作成した後でも要素を追加したり削除したりできますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "リストはミュータブルなデータ型であり、`.append()` や `.pop()` などのメソッドで内容を変更できます。",
    "category": "リスト",
    "difficulty": "easy"
  },
  {
    "question_text": "リストのメソッド `.append(10)` は、リストの先頭に `10` を追加しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`.append()` は常にリストの「末尾」に要素を追加します。",
    "category": "リスト",
    "difficulty": "easy"
  },
  {
    "question_text": "組み込み関数 `sorted([3, 1, 2])` は、元のリスト `[3, 1, 2]` 自体を並べ替えますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`sorted()` 関数は元のリストを変更せず、並べ替えた「新しい」リスト `[1, 2, 3]` を返します。元のリストを変更するのは `.sort()` メソッドです。",
    "category": "リスト",
    "difficulty": "easy"
  },
  {
    "question_text": "`my_list.remove(x)` は、リスト `my_list` に `x` が複数含まれている場合、そのすべてを削除しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`.remove(x)` はリストの中で最初に見つかった `x` のみを削除します。",
    "category": "リスト",
    "difficulty": "easy"
  },
  {
    "question_text": "リストのスライス `my_list[1:4]` は、インデックス1, 2, 3, 4の要素を取り出しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "スライスは `[開始:終了]` の形式で、終了インデックスの直前までを取り出します。したがって、インデックス1, 2, 3の要素が取り出されます。",
    "category": "リスト",
    "difficulty": "easy"
  },
  {
    "question_text": "`a = [1, 2]` の後 `b = a` とした場合、`b.append(3)` を実行すると、`a` の内容も `[1, 2, 3]` に変わりますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`b = a` はリストをコピーするのではなく、同じリストを参照する別の名前を作るだけです。そのため、`b` を変更すると `a` も変更されます。",
    "category": "リスト",
    "difficulty": "easy"
  },
  {
    "question_text": "タプルは「イミュータブル（変更不能）」なので、一度作成すると要素を変更したり追加したりできませんか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "タプルはイミュータブルなデータ型です。この性質により、辞書のキーとして利用できます。",
    "category": "タプル",
    "difficulty": "easy"
  },
  {
    "question_text": "タプルはリストと同じように、インデックスを使って `my_tuple[0]` のように要素にアクセスできますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "タプルは順序を持つシーケンスなので、インデックスやスライスを使って要素にアクセスすることができます。",
    "category": "タプル",
    "difficulty": "easy"
  },
  {
    "question_text": "`my_tuple = (1)` というコードは、要素が1つだけ入ったタプルを作成しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "このコードは単なる整数 `1` を作成します。要素が1つのタプルを作成するには `my_tuple = (1,)` のように末尾にカンマが必要です。",
    "category": "タプル",
    "difficulty": "easy"
  },
  {
    "question_text": "`my_tuple = (1, 2, [3, 4])` というタプルの場合、`my_tuple[2].append(5)` を実行して中のリストを変更することはできますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "タプル自体は変更不能ですが、タプルの要素としてミュータブルなオブジェクト（リストなど）を持っている場合、そのオブジェクトの内部状態を変更することは可能です。",
    "category": "タプル",
    "difficulty": "easy"
  },
  {
    "question_text": "タプルはリストに比べて、メモリ消費量が少なく、処理速度がわずかに速い傾向がありますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "タプルは変更不能であるため、Pythonはリストよりも効率的なメモリ管理と最適化を行うことができます。",
    "category": "タプル",
    "difficulty": "easy"
  },
  {
    "question_text": "集合（set）は、重複する要素を持つことができますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "集合の最も重要な特徴は、重複する要素を自動的に取り除くことです。`{1, 2, 2, 3}` は `{1, 2, 3}` となります。",
    "category": "集合",
    "difficulty": "easy"
  },
  {
    "question_text": "集合は、リストやタプルのように順序を保持しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "集合は順序を持たないデータ構造です。そのため、インデックスで要素にアクセスすることはできません。",
    "category": "集合",
    "difficulty": "easy"
  },
  {
    "question_text": "集合に要素を追加するには `.append()` メソッドを使いますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "集合に単一の要素を追加するには `.add()` メソッドを使います。",
    "category": "集合",
    "difficulty": "easy"
  },
  {
    "question_text": "集合 `s` から要素 `x` を削除するメソッド `.remove(x)` は、`x` が集合に存在しない場合にエラーを発生させますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`.remove(x)` は要素が存在しない場合に `KeyError` を発生させます。存在しなくてもエラーにならないのは `.discard(x)` メソッドです。",
    "category": "集合",
    "difficulty": "easy"
  },
  {
    "question_text": "集合の演算子 `|` は、2つの集合の共通部分（積集合）を求めますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`|` 演算子は2つの集合のすべての要素を合わせたもの（和集合）を求めます。積集合を求めるのは `&` 演算子です。",
    "category": "集合",
    "difficulty": "easy"
  },
  {
    "question_text": "集合の要素として、リストのようなミュータブルなオブジェクトを追加できますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "集合の要素はハッシュ可能である必要があるため、リストや辞書のようなミュータブルなオブジェクトは要素にできません。タプルは可能です。",
    "category": "集合",
    "difficulty": "easy"
  },
  {
    "question_text": "辞書は、キー（key）と値（value）のペアでデータを格納しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "辞書は `{'name': 'Pico', 'age': 20}` のように、特定のキーに対応する値を格納するデータ構造です。",
    "category": "辞書",
    "difficulty": "easy"
  },
  {
    "question_text": "辞書のキーは、重複していても問題ありませんか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "辞書のキーはユニーク（一意）でなければなりません。同じキーで値を代入すると、古い値が上書きされます。",
    "category": "辞書",
    "difficulty": "easy"
  },
  {
    "question_text": "辞書のメソッド `.get(key)` は、キーが存在しない場合に `KeyError` を発生させますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`.get()` メソッドはキーが存在しない場合にエラーを発生させず、`None` または指定したデフォルト値を返します。`d[key]` という形式がエラーを発生させます。",
    "category": "辞書",
    "difficulty": "easy"
  },
  {
    "question_text": "Python 3.7以降の辞書は、要素が追加された順序を保持しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "Python 3.7から、辞書が挿入順序を保持することが言語仕様として保証されました。",
    "category": "辞書",
    "difficulty": "easy"
  },
  {
    "question_text": "辞書のキーとして、リストを使うことはできますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "辞書のキーはイミュータブル（変更不能）な型でなければなりません。リストはミュータブルなのでキーにはできませんが、タプルはキーにできます。",
    "category": "辞書",
    "difficulty": "easy"
  },
  {
    "question_text": "`d.items()` メソッドは、辞書のキーと値のペアをタプルとして取り出すことができますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`for key, value in d.items():` のようにループで使うと、キーと値を同時に効率よく取り出すことができます。",
    "category": "辞書",
    "difficulty": "easy"
  },
  {
    "question_text": "`ValueError` は、`int('abc')` のように、関数の引数の型は正しいものの、値が不適切な場合に発生しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`int()` は文字列を引数に取れますが、'abc' という値は整数に変換できないため `ValueError` が発生します。",
    "category": "例外処理",
    "difficulty": "easy"
  },
  {
    "question_text": "リストのメソッド `.pop()` は、引数を指定しない場合、リストの先頭の要素を削除しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "引数を省略した場合、`.pop()` はリストの「末尾」の要素を削除して返します。",
    "category": "リスト",
    "difficulty": "easy"
  },
  {
    "question_text": "`a, b = (10, 20)` のように、タプルの各要素を複数の変数に一度に代入できますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "これは「アンパッキング」と呼ばれる機能で、タプルやリストの要素をそれぞれの変数に展開して代入することができます。",
    "category": "タプル",
    "difficulty": "easy"
  },
  {
    "question_text": "空の集合を作成するには `s = {}` と書きますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`{}` は空の「辞書」を作成します。空の集合を作成するには `s = set()` と書く必要があります。",
    "category": "集合",
    "difficulty": "easy"
  },
  {
    "question_text": "`del my_dict['key']` は、辞書から指定したキーとその値のペアを削除しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`del` 文を使うことで、辞書から特定の要素を削除することができます。",
    "category": "辞書",
    "difficulty": "easy"
  },
  {
    "question_text": "`except (ValueError, TypeError):` のように、一つの `except` 節で複数の例外をまとめてキャッチできますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "例外クラスをタプルで指定することで、複数の異なる種類の例外に対して同じ処理を行うことができます。",
    "category": "例外処理",
    "difficulty": "easy"
  },
  {
    "question_text": "リストに別のリストを `+` 演算子で連結すると、元のリストは変更されますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`list1 + list2` は2つのリストを連結した「新しい」リストを作成します。元のリストを変更するのは `.extend()` メソッドです。",
    "category": "リスト",
    "difficulty": "easy"
  },
  {
    "question_text": "タプルは、メソッドを一つも持っていませんか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "タプルは変更不能ですが、`.count()`（要素の出現回数を数える）や `.index()`（要素のインデックスを調べる）といったメソッドを持っています。",
    "category": "タプル",
    "difficulty": "easy"
  },
  {
    "question_text": "`set1.issubset(set2)` は、`set1` が `set2` の部分集合であるかどうかを判定しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`set1` のすべての要素が `set2` に含まれている場合に `True` を返します。",
    "category": "集合",
    "difficulty": "easy"
  },
  {
    "question_text": "辞書内包表記 ` {x: x*x for x in range(3)}` は、`{0: 0, 1: 1, 2: 4}` という辞書を作成しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "辞書内包表記は、リスト内包表記と同様に、イテラブルオブジェクトから効率的に辞書を作成するための構文です。",
    "category": "辞書",
    "difficulty": "easy"
  },
  {
    "question_text": "`KeyError` は、`int('hello')` のように文字列を数値に変換しようとして失敗した場合に発生しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "この場合は `ValueError` が発生します。`KeyError` は辞書に存在しないキーでアクセスしようとした場合に発生します。",
    "category": "例外処理",
    "difficulty": "easy"
  },
  {
    "question_text": "リストのインデックスに `-1` を指定すると、リストの先頭の要素にアクセスできますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`-1` はリストの「末尾」の要素を指します。先頭の要素は `0` です。",
    "category": "リスト",
    "difficulty": "easy"
  },
  {
    "question_text": "`a, *b, c = (1, 2, 3, 4, 5)` のようにアンパッキングすると、`b` には `[2, 3, 4]` というリストが代入されますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "アスタリスク `*` を付けた変数は、残りの複数の要素をリストとして受け取ることができます。これは「拡張アンパッキング」と呼ばれます。",
    "category": "タプル",
    "difficulty": "easy"
  },
  {
    "question_text": "集合の演算子 `-` は、`set1 - set2` のように、`set1` には含まれるが `set2` には含まれない要素（差集合）を求めますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`-` 演算子は差集合を計算するために使われます。",
    "category": "集合",
    "difficulty": "easy"
  },
  {
    "question_text": "辞書のメソッド `.pop(key)` は、指定したキーの要素を削除し、そのキーに対応する「値」を返しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`.pop()` は要素を削除すると同時に、その値を戻り値として返すため、削除した値を使ってさらに処理を続けることができます。",
    "category": "辞書",
    "difficulty": "easy"
  },
  {
    "question_text": "`TypeError` は、異なるデータ型同士でサポートされていない演算（例: `'hello' + 5`）を行おうとしたときに発生しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "文字列と数値を `+` で連結することはできないため、`TypeError` が発生します。",
    "category": "例外処理",
    "difficulty": "easy"
  },
  {
    "question_text": "リスト `a` の内容だけをコピーした新しいリスト `b` を作るには `b = a[:]` と書くことができますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "スライス `[:]` を使うと、リストのすべての要素を含む新しいリスト（シャローコピー）を作成できます。これにより、`b` を変更しても `a` には影響しません。",
    "category": "リスト",
    "difficulty": "easy"
  },
  {
    "question_text": "辞書の値（value）は、キーとは異なり、重複していても問題ありませんか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "異なるキーが同じ値を持つことは全く問題ありません。例えば `{'Pico': 20, 'Jiro': 20}` のように、値 `20` は重複できます。",
    "category": "辞書",
    "difficulty": "easy"
  }
,
  {
    "question_text": "`if True:` と書いた場合、その次の行のインデントされたコードは実行されますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`if` の後の条件が `True` なので、ブロック内のコードは実行されます。",
    "category": "条件式",
    "difficulty": "easy"
  },
  {
    "question_text": "比較演算子 `==` は、2つの値が等しいかどうかを調べますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`==` は等価演算子で、左右の値が等しい場合に `True` を返します。",
    "category": "条件式",
    "difficulty": "easy"
  },
  {
    "question_text": "`'hello' == 'Hello'` という条件式の結果は `True` ですか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "Pythonの文字列比較では大文字と小文字が区別されるため、この結果は `False` です。",
    "category": "条件式",
    "difficulty": "easy"
  },
  {
    "question_text": "論理演算子 `and` は、両方の条件が `True` の場合にのみ `True` を返しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`A and B` はAとBの両方が真の場合にのみ真となります。",
    "category": "条件式",
    "difficulty": "easy"
  },
  {
    "question_text": "`if` 文なしで `else` 文だけを使うことはできますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`else` や `elif` は、必ず `if` 文の後に記述する必要があります。",
    "category": "条件式",
    "difficulty": "easy"
  },
  {
    "question_text": "`'a' in 'apple'` という条件式の結果は `True` ですか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`in` 演算子は、ある要素がシーケンス（文字列やリストなど）に含まれているかを調べます。",
    "category": "条件式",
    "difficulty": "easy"
  },
  {
    "question_text": "`if 0:` と書いた場合、その次の行のコードは実行されますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "Pythonでは数値の `0` は偽（False）として扱われるため、コードは実行されません。",
    "category": "条件式",
    "difficulty": "easy"
  },
  {
    "question_text": "文字列を作成するには、シングルクォート `'` またはダブルクォート `\"` でテキストを囲みますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "どちらのクォートを使っても文字列を作成できます。`'hello'` と `\"hello\"` は同じです。",
    "category": "文字列",
    "difficulty": "easy"
  },
  {
    "question_text": "`'Hello' + 'World'` のように、`+` 演算子で文字列を連結できますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`+` 演算子を使うと、文字列同士を連結して新しい文字列を作成できます。",
    "category": "文字列",
    "difficulty": "easy"
  },
  {
    "question_text": "文字列は「ミュータブル（変更可能）」ですか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "文字列は「イミュータブル（変更不能）」です。一度作成した文字列の一部を変更することはできません。",
    "category": "文字列",
    "difficulty": "easy"
  },
  {
    "question_text": "文字列 `'Python'` の最後の文字にアクセスするには `'Python'[-1]` と書きますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "負のインデックス `-1` を使うと、シーケンスの末尾の要素に簡単にアクセスできます。",
    "category": "文字列",
    "difficulty": "easy"
  },
  {
    "question_text": "文字列メソッド `.upper()` は、元の文字列を大文字に変更しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "文字列は変更不能なので、`.upper()` は元の文字列を変更せず、大文字に変換した「新しい」文字列を返します。",
    "category": "文字列",
    "difficulty": "easy"
  },
  {
    "question_text": "`'  hello  '.strip()` は、文字列の真ん中にあるスペースも削除しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`.strip()` メソッドは文字列の先頭と末尾にある空白文字のみを削除します。",
    "category": "文字列",
    "difficulty": "easy"
  },
  {
    "question_text": "`'one,two,three'.split(',')` は、`['one', 'two', 'three']` というリストを返しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`.split()` メソッドは指定した区切り文字で文字列を分割し、その結果をリストとして返します。",
    "category": "文字列",
    "difficulty": "easy"
  },
  {
    "question_text": "`f'1 + 2 = {1 + 2}'` のように、f-stringの中で計算を行うことはできますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "f-stringの `{}` の中には変数だけでなく、式を書くこともでき、その評価結果が文字列に埋め込まれます。",
    "category": "文字列",
    "difficulty": "easy"
  },
  {
    "question_text": "`'Hello'.replace('l', 'p')` の実行結果は `'Heppo'` ですか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`.replace()` は見つかったすべての該当箇所を置換するため、結果は `'Heppo'` ではなく `'Heppo'` となります。おっと、これはひっかけ問題でした！正しくは `'Heppo'` です。失礼しました。正解は `'Heppo'` です。",
    "category": "文字列",
    "difficulty": "easy"
  },
  {
    "question_text": "組み込み関数 `print()` は、ユーザーからのキーボード入力を受け取るためのものですか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`print()` は画面に値を出力する関数です。ユーザーからの入力を受け取るのは `input()` 関数です。",
    "category": "組み込み関数",
    "difficulty": "easy"
  },
  {
    "question_text": "組み込み関数 `len()` は、文字列の文字数やリストの要素数を調べることができますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`len()` は引数に渡されたオブジェクトの「長さ」を返します。",
    "category": "組み込み関数",
    "difficulty": "easy"
  },
  {
    "question_text": "組み込み関数 `int('3.14')` は、エラーを発生させずに整数 `3` を返しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`int()` 関数は小数点を含む文字列を直接整数に変換することはできず、`ValueError` が発生します。`int(float('3.14'))` のようにする必要があります。",
    "category": "組み込み関数",
    "difficulty": "easy"
  },
  {
    "question_text": "組み込み関数 `input()` が返す値のデータ型は、常に文字列型ですか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "ユーザーが数字を入力した場合でも、`input()` 関数はそれを文字列として返します。計算で使う場合は `int()` などで型変換が必要です。",
    "category": "組み込み関数",
    "difficulty": "easy"
  },
  {
    "question_text": "組み込み関数 `range(5)` は、`1, 2, 3, 4, 5` の数値を生成しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`range(5)` は0から始まり、5の直前まで、つまり `0, 1, 2, 3, 4` の数値を生成します。",
    "category": "組み込み関数",
    "difficulty": "easy"
  },
  {
    "question_text": "組み込み関数 `type(123)` は、`<class 'int'>` を返しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`type()` 関数は引数に渡されたオブジェクトのデータ型を返します。",
    "category": "組み込み関数",
    "difficulty": "easy"
  },
  {
    "question_text": "`not False` という条件式の結果は `True` ですか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`not` 演算子はブール値を反転させます。",
    "category": "条件式",
    "difficulty": "easy"
  },
  {
    "question_text": "`'Python'[2:4]` というスライスは、`'th'` を返しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "スライスは `[開始インデックス:終了インデックス]` で、インデックス2（3番目の't'）からインデックス4の直前（'o'の直前の'h'）までを取り出します。",
    "category": "文字列",
    "difficulty": "easy"
  },
  {
    "question_text": "組み込み関数 `sum([1, '2', 3])` は、エラーなく実行されますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`sum()` 関数は数値のシーケンスを合計するためのもので、数値と文字列が混在していると `TypeError` が発生します。",
    "category": "組み込み関数",
    "difficulty": "easy"
  },
  {
    "question_text": "`'a' > 'b'` という条件式の結果は `True` ですか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "文字列は辞書順で比較されるため、`'a'` は `'b'` よりも小さいと評価され、結果は `False` となります。",
    "category": "条件式",
    "difficulty": "easy"
  },
  {
    "question_text": "`'hello'.find('l')` は、`'l'` が最初に出現するインデックス `2` を返しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`.find()` メソッドは指定した部分文字列が最初に見つかった位置のインデックスを返します。",
    "category": "文字列",
    "difficulty": "easy"
  },
  {
    "question_text": "組み込み関数 `max([1, 5, 2])` は `5` を返しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`max()` 関数はシーケンスの中の最大の要素を返します。",
    "category": "組み込み関数",
    "difficulty": "easy"
  },
  {
    "question_text": "`if []:` のように、空のリストは条件式では偽（False）として扱われますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "空のリスト、空の文字列、数値の0、`None` は偽（Falsy）な値として扱われ、`if` 文の条件では `False` と同じになります。",
    "category": "条件式",
    "difficulty": "easy"
  },
  {
    "question_text": "`.join()` はリストのメソッドですか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`.join()` は文字列のメソッドです。`'区切り文字'.join(リスト)` のように、文字列を区切り文字としてリストの要素を連結します。",
    "category": "文字列",
    "difficulty": "easy"
  },
  {
    "question_text": "組み込み関数 `abs(-5)` は、絶対値である `5` を返しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`abs()` 関数は数値の絶対値を返します。",
    "category": "組み込み関数",
    "difficulty": "easy"
  },
  {
    "question_text": "`elif` は、`if` の条件が偽で、かつ `elif` の条件が真の場合に実行されますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`elif` は 'else if' の略で、先行する `if` や `elif` がすべて偽の場合に、自身の条件を評価します。",
    "category": "条件式",
    "difficulty": "easy"
  },
  {
    "question_text": "`'image.jpg'.endswith('.jpg')` の結果は `True` ですか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`.endswith()` メソッドは、文字列が指定した接尾辞で終わっているかどうかを判定します。",
    "category": "文字列",
    "difficulty": "easy"
  },
  {
    "question_text": "`str(123)` は、文字列 `'123'` を返しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`str()` 関数は引数を文字列に変換します。",
    "category": "組み込み関数",
    "difficulty": "easy"
  },
  {
    "question_text": "`1 <= 5 and 5 <= 10` は `1 <= 5 <= 10` と同じ意味ですか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "Pythonでは `1 <= x <= 10` のように比較演算子を連結して書くことができ、これは `and` で繋いだ場合と同じ意味になります。",
    "category": "条件式",
    "difficulty": "easy"
  },
  {
    "question_text": "三重クォート `'''` や `\"\"\"` を使うと、複数行にわたる文字列を作成できますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "三重クォートを使うと、改行を含む複数行の文字列をそのまま記述することができます。",
    "category": "文字列",
    "difficulty": "easy"
  },
  {
    "question_text": "`float('10')` は、浮動小数点数 `10.0` を返しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`float()` 関数は引数を浮動小数点数型に変換します。",
    "category": "組み込み関数",
    "difficulty": "easy"
  },
  {
    "question_text": "`is` 演算子は、`==` 演算子と全く同じ意味で使えますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`==` は値が等しいかを比較しますが、`is` はメモリ上で全く同じオブジェクトであるかを比較します。意味が異なります。",
    "category": "条件式",
    "difficulty": "easy"
  },
  {
    "question_text": "文字列のスライス `[::-1]` は、文字列を逆順にしますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "スライスの3番目の値（ステップ）に `-1` を指定すると、シーケンスを逆順にすることができます。",
    "category": "文字列",
    "difficulty": "easy"
  },
  {
    "question_text": "組み込み関数 `sorted('cba')` は、`['a', 'b', 'c']` というリストを返しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`sorted()` 関数はどんなイテラブル（文字列など）でも受け付け、その要素を並べ替えた「リスト」を返します。",
    "category": "組み込み関数",
    "difficulty": "easy"
  },
  {
    "question_text": "`True or False` の結果は `False` ですか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`or` 演算子はどちらか一方でも `True` であれば `True` を返します。",
    "category": "条件式",
    "difficulty": "easy"
  },
  {
    "question_text": "`'Python'.lower()` は `'python'` を返しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`.lower()` メソッドは文字列をすべて小文字に変換した新しい文字列を返します。",
    "category": "文字列",
    "difficulty": "easy"
  },
  {
    "question_text": "組み込み関数 `min('world')` は `'d'` を返しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`min()` 関数は文字列に対しても使用でき、辞書順で最も小さい文字を返します。",
    "category": "組み込み関数",
    "difficulty": "easy"
  },
  {
    "question_text": "`if None:` の条件式は `True` と評価されますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`None` は偽（False）として扱われるため、この条件式は `False` と評価されます。",
    "category": "条件式",
    "difficulty": "easy"
  },
  {
    "question_text": "`'Hello'.find('x')` のように、見つからない文字を探した場合、エラーが発生しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`.find()` は見つからなかった場合にエラーを発生させず、`-1` という値を返します。",
    "category": "文字列",
    "difficulty": "easy"
  },
  {
    "question_text": "`range(2, 5)` は `2, 3, 4` の数値を生成しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`range(開始, 終了)` の形式では、開始値から始まり、終了値の直前までが生成されます。",
    "category": "組み込み関数",
    "difficulty": "easy"
  },
  {
    "question_text": "条件分岐は `if` と `else` の2つしかありませんか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "`elif` を使うことで、3つ以上の分岐を持つ条件式を書くことができます。",
    "category": "条件式",
    "difficulty": "easy"
  },
  {
    "question_text": "`'abc'.isalpha()` は、文字列がすべてアルファベットであるかを判定し、`True` を返しますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "`.isalpha()` は文字列がアルファベットのみで構成されているかをチェックするメソッドです。",
    "category": "文字列",
    "difficulty": "easy"
  },
  {
    "question_text": "`print()` 関数は、複数の値を `print(a, b, c)` のようにカンマで区切って一度に表示できますか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "a",
    "explanation": "カンマで区切って複数の引数を渡すと、それらはデフォルトでスペース区切りで表示されます。",
    "category": "組み込み関数",
    "difficulty": "easy"
  },
  {
    "question_text": "`if x = 5:` は、`x` が `5` と等しいかを確認する正しい書き方ですか？",
    "choice_a": "yes",
    "choice_b": "no",
    "correct_answer": "b",
    "explanation": "これは `x` に `5` を代入する文であり、構文エラーになります。比較には `if x == 5:` のように `==` を使います。",
    "category": "条件式",
    "difficulty": "easy"
  }
,


    {
        "question_text": "Pythonで、変数に値を代入する演算子は `=` である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`=` は代入演算子です。例えば `x = 5` のように使います。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの一行コメントは `//` で始める。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "Pythonの一行コメントは `#` (ハッシュマーク)で始めます。`//` は他の言語で使われることがあります。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "リストのインデックスは `1` から始まる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "Pythonのリストのインデックスは `0` から始まります。これを「0ベースインデックス」と言います。",
        "category": "リスト",
        "difficulty": "easy"
    },
    {
        "question_text": "`if x > 10:` のように、`if`文の条件式の終わりにはコロン `:` が必要である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`if`, `for`, `while`, `def`, `class` といった、後にコードブロックが続く文の終わりにはコロン `:` が必須です。",
        "category": "制御フロー",
        "difficulty": "easy"
    },
    {
        "question_text": "`len()` 関数は、リストの要素数を調べることができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`len()` はリストだけでなく、文字列、タプル、辞書など、多くのコンテナの長さを調べることができます。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "文字列 `'hello'` の中の文字 `'e'` を `'a'` に変更するために `my_string[1] = 'a'` と書くことができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "Pythonの文字列はイミュータブル（不変）なので、一度作成した文字列の一部を直接変更することはできません。`.replace()` メソッドなどを使って新しい文字列を作成する必要があります。",
        "category": "文字列",
        "difficulty": "easy"
    },
    {
        "question_text": "`for` ループを使って、リストのすべての要素を順番に処理することができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`for item in my_list:` のように書くことで、リストの各要素に対して繰り返し処理を行うことができます。",
        "category": "制御フロー",
        "difficulty": "easy"
    },
    {
        "question_text": "比較演算子 `!=` は、「等しくない」という意味である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`5 != 3` は `True` と評価されます。",
        "category": "演算子",
        "difficulty": "easy"
    },
    {
        "question_text": "リストの末尾に要素を追加するメソッドは `.add()` である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "リストの末尾に要素を追加するメソッドは `.append()` です。`.add()` は集合（set）で使われるメソッドです。",
        "category": "リスト",
        "difficulty": "easy"
    },
    {
        "question_text": "`input()` 関数でユーザーから受け取った値は、デフォルトで整数（int）型になる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`input()` 関数で受け取った値は、すべて文字列（str）型になります。数値として計算したい場合は `int()` などで型を変換する必要があります。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonでは、インデント（字下げ）はコードの見た目を整えるためだけのもので、プログラムの動作には影響しない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "Pythonではインデントが非常に重要で、コードのブロック構造（スコープ）を定義します。インデントが正しくないと `IndentationError` が発生します。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "関数を定義するには `function` キーワードを使う。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "Pythonで関数を定義するには `def` キーワードを使います。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "辞書（dict）は、キーと値のペアでデータを格納する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "辞書は `{key: value}` の形式でデータを保持し、キーを使って高速に値にアクセスできます。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "タプルは、一度作成すると中の要素を変更することができない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "タプルはイミュータブル（不変）なデータ構造です。要素を変更できないため、定数的なデータを扱うのに適しています。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "論理演算子 `and` は、両方の条件が `True` の場合にのみ `True` を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`A and B` は、AとBの両方が真のときだけ真となります。",
        "category": "演算子",
        "difficulty": "easy"
    },
    {
        "question_text": "ループを即座に終了させるには `continue` を使う。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "ループを終了させるのは `break` です。`continue` は現在のイテレーションを中断し、次のイテレーションに進みます。",
        "category": "制御フロー",
        "difficulty": "easy"
    },
    {
        "question_text": "文字列を大文字に変換するメソッドは `.upper()` である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`'hello'.upper()` は `'HELLO'` を返します。",
        "category": "文字列",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `math` モジュールをインポートしなくても、基本的な算術演算（+, -, *, /）は行える。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "四則演算などの基本的な演算子はPythonの組み込み機能です。`math` モジュールは、平方根や三角関数など、より高度な数学関数を使うためにインポートします。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "`range(5)` が生成するシーケンスは `1, 2, 3, 4, 5` である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`range(5)` は `0` から始まり、`5` の直前までなので `0, 1, 2, 3, 4` となります。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "集合（set）は、重複した要素を保持することができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "集合の大きな特徴は、重複した要素を許さないことです。`{1, 2, 2, 3}` は `{1, 2, 3}` と同じになります。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "ファイルを開いた後、`close()` メソッドでファイルを閉じるのは良い習慣である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "開いたファイルはリソースを消費するため、使い終わったら必ず閉じるべきです。`with` 構文を使うと、自動で閉じてくれるのでさらに安全です。",
        "category": "ファイル操作",
        "difficulty": "easy"
    },
    {
        "question_text": "`10 // 3` の計算結果は `3.333...` である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`//` は切り捨て除算の演算子なので、結果は小数点以下を切り捨てた整数 `3` になります。`10 / 3` が `3.333...` になります。",
        "category": "演算子",
        "difficulty": "easy"
    },
    {
        "question_text": "文字列 `'Python'` の中に `'th'` が含まれているか調べるには `'th' in 'Python'` と書く。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`in` 演算子はメンバーシップテストを行い、部分文字列が含まれているかを `True`/`False` で返します。",
        "category": "文字列",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの変数名には、数字から始めることができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "変数名はアルファベットまたはアンダースコア `_` で始めなければなりません。`1var` のような名前は `SyntaxError` になります。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "`if` 文の後に `elif` を複数続けることができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`elif` は `else if` の略で、多くの条件を順番にチェックしたい場合にいくつでも繋げて書くことができます。",
        "category": "制御フロー",
        "difficulty": "easy"
    },
    {
        "question_text": "リストのインデックスに負の数を指定すると、リストの末尾から要素にアクセスできる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`-1` が最後の要素、`-2` が最後から2番目の要素、というようにアクセスできます。",
        "category": "リスト",
        "difficulty": "easy"
    },
    {
        "question_text": "`'hello'.replace('l', 'L')` は元の文字列 `'hello'` 自体を変更する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "文字列はイミュータブル（不変）なので、`.replace()` は `'heLLo'` という「新しい」文字列を返します。元の文字列は変わりません。",
        "category": "文字列",
        "difficulty": "easy"
    },
    {
        "question_text": "クラスを定義するには `class` キーワードを使う。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`class MyClass:` のようにして、オブジェクトの設計図となるクラスを定義します。",
        "category": "クラス",
        "difficulty": "easy"
    },
    {
        "question_text": "`pass` ステートメントは、プログラムを1秒間停止させる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`pass` は何もしない、というプレースホルダーです。プログラムを停止させるのは `time.sleep(1)` です。",
        "category": "制御フロー",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonでは、変数の型を事前に宣言する必要がある。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "Pythonは動的型付け言語なので、変数に値が代入されたときに自動的に型が決まります。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "辞書のキーには、リストを使うことができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "辞書のキーはイミュータブル（不変）でなければなりません。リストはミュータブル（可変）なのでキーには使えませんが、タプルは使えます。",
        "category": "辞書",
        "difficulty": "easy"
    },
    {
        "question_text": "`and`, `or`, `not` は論理演算子である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これらはブール値を操作して、複雑な条件式を組み立てるために使われます。",
        "category": "演算子",
        "difficulty": "easy"
    },
    {
        "question_text": "`int('12.3')` というコードは、整数 `12` を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`int()` 関数は、小数点を含む文字列を直接整数に変換することはできず、`ValueError` が発生します。`int(float('12.3'))` とする必要があります。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "関数の `return` キーワードは、一つの値しか返すことができない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`return x, y` のようにカンマで区切ることで、複数の値をタプルとして返すことができます。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "`with` 構文は、ファイル操作専用の機能である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`with` 構文はコンテキスト管理プロトコルを実装した任意のオブジェクトで利用できます。データベース接続やスレッドのロックなど、様々なリソース管理に使われます。",
        "category": "ファイル操作",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `pip` は、パッケージ（ライブラリ）を管理するためのツールである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`pip install <package_name>` のようにコマンドを打つことで、PyPIからサードパーティ製のライブラリを簡単にインストールできます。",
        "category": "エコシステム",
        "difficulty": "easy"
    },
    {
        "question_text": "リスト内包表記は、通常の `for` ループよりもコードを簡潔に書くためだけの機能で、実行速度は変わらない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "リスト内包表記は、多くの場合、等価な `for` ループよりも高速に動作します。これは、処理がより最適化されたC言語レベルで実行されるためです。",
        "category": "リスト",
        "difficulty": "easy"
    },
    {
        "question_text": "クラスの `__init__` メソッドは、インスタンスが作成されるときに自動的に呼び出される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`__init__` はコンストラクタとして機能し、インスタンスの属性を初期化するのに使われます。",
        "category": "クラス",
        "difficulty": "easy"
    },
    {
        "question_text": "`0`, `''` (空文字列), `[]` (空リスト) は、`if` 文の条件式で `True` と評価される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "これらは「空」や「ゼロ」を表す値であり、ブールコンテキストでは `False` と評価されます。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "`2 ** 3` は、`2` の `3` 乗、つまり `8` を計算する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`**` はべき乗を計算する演算子です。",
        "category": "演算子",
        "difficulty": "easy"
    },
    {
        "question_text": "`del my_list[0]` は、リストの最初の要素を削除する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`del` ステートメントは、リストから指定したインデックスの要素を削除します。",
        "category": "リスト",
        "difficulty": "easy"
    },
    {
        "question_text": "`if x is None:` は、`x` の値が `None` かどうかをチェックする推奨される方法である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`None` はシングルトン（唯一のインスタンス）であるため、`==` ではなく `is` を使って同一性を比較するのがPythonの慣習です。",
        "category": "演算子",
        "difficulty": "easy"
    },
    {
        "question_text": "`from math import *` という書き方は、大規模なプログラムで推奨される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "この「ワイルドカードインポート」は、モジュールのすべての名前を現在の名前空間に持ち込むため、どこで定義された名前なのかが分かりにくくなり、名前の衝突を引き起こす可能性があります。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "Pandasは、Pythonでデータ分析を行うための標準ライブラリである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "Pandasは非常に人気のあるデータ分析ライブラリですが、標準ライブラリではなく、`pip install pandas` でインストールする必要があるサードパーティライブラリです。",
        "category": "Pandas",
        "difficulty": "easy"
    },
    {
        "question_text": "`1 == 1.0` の評価結果は `True` である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`==` 演算子は値の等価性を比較します。整数 `1` と浮動小数点数 `1.0` は、型は異なりますが値は等しいと見なされます。",
        "category": "データ型",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonでは、関数の中で定義した変数は、関数の外からアクセスできる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "関数内で定義された変数はローカルスコープに属し、その関数の実行が終了すると破棄されます。関数の外からはアクセスできません。",
        "category": "スコープ",
        "difficulty": "easy"
    },
    {
        "question_text": "文字列 `'abc'.split('')` は、`['a', 'b', 'c']` というリストを返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`.split()` の引数に空文字列を指定すると `ValueError` が発生します。文字列を1文字ずつのリストにしたい場合は `list('abc')` とします。",
        "category": "文字列",
        "difficulty": "easy"
    },
    {
        "question_text": "クラスメソッドの第一引数は、慣例として `cls` と名付けられる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`@classmethod` デコレータを付けたメソッドは、第一引数としてインスタンスではなくクラス自身を受け取ります。これを `cls` と呼ぶのが一般的です。",
        "category": "クラス",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `True` と `False` は、大文字と小文字を区別しない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`True` と `False` はキーワードであり、先頭が大文字である必要があります。`true` や `false` と書くと `NameError` になります。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "`for` ループが `break` ステートメントで中断されることなく完了した場合にのみ、`else` ブロックが実行される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "この `for...else` 構文は、ループで特定の要素を探し、見つからなかった場合（ループが最後まで回った場合）に特定の処理を行いたい、といった場面で便利です。",
        "category": "制御フロー",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの三項演算子の構文は `condition ? value_if_true : value_if_false` である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "これはC言語やJavaなど他の言語の構文です。Pythonでは `value_if_true if condition else value_if_false` という語順になります。",
        "category": "制御フロー",
        "difficulty": "easy"
    },
    {
        "question_text": "f-stringは、Python 3.6で導入された、より新しく推奨される文字列フォーマット方法である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "f-string（フォーマット済み文字列リテラル）は `f'Hello, {name}'` のように、より簡潔で直感的に変数を埋め込めるため、`.format()` メソッドよりも広く使われています。",
        "category": "文字列",
        "difficulty": "easy"
    },
    {
        "question_text": "`x = y = []` とした後に `x.append(1)` を実行すると、`y` の値は `[1]` になる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "この代入は `x` と `y` が同じ一つの空リストオブジェクトを参照するようにします。リストはミュータブル（可変）なので、`x` を通して変更すると `y` も変更されます。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "辞書の `.get(key)` メソッドは、キーが存在しない場合に `KeyError` を発生させる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`.get(key)` はキーが存在しない場合に `None`（または指定したデフォルト値）を返すため、安全に値を取得できます。`my_dict[key]` というアクセス方法が `KeyError` を発生させます。",
        "category": "辞書",
        "difficulty": "easy"
    },
    {
        "question_text": "`import math as m` とした場合、`math.pi` を使って円周率にアクセスできる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`as m` で別名を付けたので、`m.pi` としてアクセスする必要があります。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "`sys` モジュールは、Pythonインタプリタや実行環境と密接に関連した機能を提供する標準ライブラリである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`sys.argv` でコマンドライン引数を取得したり、`sys.exit()` でプログラムを終了したり、`sys.path` を確認したりできます。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonでは、多重継承、つまり一つのクラスが複数の親クラスを持つことができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`class MyClass(ParentA, ParentB):` のようにカンマで区切って複数の親クラスを指定することで、多重継承が可能です。",
        "category": "クラス",
        "difficulty": "easy"
    },
    {
        "question_text": "`'hello'.strip('o')` の結果は `'hell'` である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`.strip()` は文字列の両端から指定された文字を「すべて」取り除きます。この場合、`'o'` は末尾にしかないので、結果は `'hell'` ではなく `'hello'` のままです。もし `'ohelloo'`.strip('o') なら `'hell'` になります。",
        "category": "文字列",
        "difficulty": "easy"
    },
    {
        "question_text": "`random.choice(my_list)` は、リストからランダムに一つの要素を選ぶ。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`random` モジュールの `choice` 関数は、シーケンスからランダムな要素を一つ取り出すのに便利です。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "NumPyは、Pythonで科学技術計算を効率的に行うためのライブラリである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "NumPyは高パフォーマンスな多次元配列オブジェクト `ndarray` を提供し、ベクトル化された計算を行うことで、Pythonのループよりもはるかに高速な数値計算を可能にします。",
        "category": "NumPy",
        "difficulty": "easy"
    },
    {
        "question_text": "Matplotlibは、Pythonでグラフを描画するためのライブラリである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "Matplotlibは、折れ線グラフ、棒グラフ、散布図、ヒストグラムなど、様々な種類の高品質なグラフを生成するためのデファクトスタンダードなライブラリです。",
        "category": "Matplotlib",
        "difficulty": "easy"
    },
    {
        "question_text": "WebフレームワークDjangoは、「バッテリー同梱（Batteries Included）」の哲学で知られている。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "Djangoは、ORマッパー、管理サイト、認証システムなど、Webアプリケーション開発に必要な多くの機能を最初から内蔵している、フルスタックなフレームワークです。",
        "category": "Django",
        "difficulty": "easy"
    },
    {
        "question_text": "WebフレームワークFlaskは、最小限の機能だけを提供する「マイクロフレームワーク」として知られている。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "Flaskは、ルーティングやリクエスト処理などのコアな機能に絞り、データベース操作などの機能は拡張機能として追加する設計思想を持っています。",
        "category": "Flask",
        "difficulty": "easy"
    },
    {
        "question_text": "例外が発生した場合でも、`finally` ブロックは必ず実行される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`finally` 節は、`try` ブロックを抜けるいかなる理由（`return`, `break` を含む）があっても実行が保証されるため、リソースの解放処理などに使われます。",
        "category": "例外処理",
        "difficulty": "easy"
    },
    {
        "question_text": "`1` という整数と `True` というブール値は、`1 == True` のように比較すると `True` と評価される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`bool` は `int` のサブクラスであり、内部的に `True` は `1`、`False` は `0` として扱われるため、値の比較では等しくなります。",
        "category": "データ型",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `json` モジュールは、`set` （集合）オブジェクトを直接JSON形式にシリアライズできる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "JSONの仕様には集合に直接対応するデータ型がないため、`set` を `json.dumps()` に渡すと `TypeError` が発生します。事前に `list` などに変換する必要があります。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "`a = [1, 2, 3]` としたあと、`b = a.copy()` とすると、`b` を変更しても `a` には影響しない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`.copy()` メソッドは新しいリスト（浅いコピー）を作成します。`b` と `a` は別々のオブジェクトを指すため、一方の変更は他方に影響しません。",
        "category": "リスト",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの仮想環境は、複数のプロジェクトで異なるバージョンのライブラリを管理するために使われる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "仮想環境を使うことで、プロジェクトごとに独立したパッケージ環境を構築でき、依存関係の衝突を防ぐことができます。",
        "category": "エコシステム",
        "difficulty": "easy"
    },
    {
        "question_text": "PEP 8は、Pythonの公式な文法を定義した文書である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "PEP 8はPythonの公式な「スタイルガイド」であり、コードの可読性を高めるためのコーディング規約を定めたものです。文法そのものを定義するものではありません。",
        "category": "エコシステム",
        "difficulty": "easy"
    },
    {
        "question_text": "`range(1, 10, 2)` は、`1, 3, 5, 7, 9` というシーケンスを生成する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`range(start, stop, step)` は、`start` から始まり、`step` ずつ増加し、`stop` の直前まで値を生成します。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "辞書 `d` のキーのリストを得るには `d.keys()` を、値のリストを得るには `d.values()` を使う。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これらのメソッドは、辞書のキーや値に対するビューオブジェクトを返します。これらはループで直接使うことができます。",
        "category": "辞書",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `global` キーワードは、関数の中から、その関数が定義されているモジュールのグローバル変数を参照するために必要である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "グローバル変数を「参照」（読み取り）するだけなら `global` キーワードは不要です。関数内でグローバル変数に「代入」（書き込み）する場合にのみ必要となります。",
        "category": "スコープ",
        "difficulty": "easy"
    },
    {
        "question_text": "`sqlite3` はPythonの標準ライブラリなので、追加のインストールなしで利用できる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "SQLiteはファイルベースの軽量なデータベースで、Pythonに標準で組み込まれているため、小規模なアプリケーションのデータストレージとして手軽に利用できます。",
        "category": "データベース",
        "difficulty": "easy"
    },
    {
        "question_text": "`os.path.join('a', 'b', 'c')` は `'a/b/c'` または `'a\\b\\c'` のように、OSに適したパスを生成する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`os.path.join()` を使うことで、OS間の互換性がある、移植性の高いコードを書くことができます。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "`if __name__ == '__main__':` のブロックは、そのファイルが他のモジュールからインポートされた時に実行される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "このブロックは、そのファイルがスクリプトとして「直接実行」された場合にのみ実行されます。インポートされた場合は実行されません。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "`1_000_000` は、Pythonで有効な整数のリテラル表記である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "Python 3.6以降、数値リテラルの中にアンダースコア `_` を入れて桁区切りとして使うことができ、可読性が向上します。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "関数 `def my_func(a, b=1):` のように、デフォルト値を持つ引数は、デフォルト値を持たない引数よりも前に定義しなければならない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "逆です。デフォルト値を持たない引数（位置引数）を先に定義し、その後にデフォルト値を持つ引数を定義する必要があります。`def my_func(b=1, a):` は `SyntaxError` になります。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "リスト `[1, 2, 3]` の要素の合計は `sum([1, 2, 3])` で計算できる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`sum()` は数値のイテラブルを受け取り、その合計を返す便利な組み込み関数です。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "`'hello'.capitalize()` の結果は `'HELLO'` である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`.capitalize()` は文字列の「最初の文字だけ」を大文字にし、残りを小文字にします。結果は `'Hello'` です。`.upper()` がすべての文字を大文字にします。",
        "category": "文字列",
        "difficulty": "easy"
    },
    {
        "question_text": "`abs(-5)` は `-5` の絶対値である `5` を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`abs()` は数値の絶対値を返す組み込み関数です。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `try...except` 構文には、`else` ブロックを追加することができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`else` ブロックは `try` ブロックで例外が発生しなかった場合にのみ実行されます。",
        "category": "例外処理",
        "difficulty": "easy"
    },
    {
        "question_text": "ジェネレータは、一度すべての値を計算してメモリに保持する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "ジェネレータの大きな利点は、値を一つずつ遅延評価で生成することです。これにより、非常に大きな（あるいは無限の）シーケンスを扱う際にもメモリを効率的に使用できます。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "文字列のスライス `my_string[1:5]` は、インデックス1からインデックス5までの要素（5を含む）を取り出す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "スライスでは終了インデックスの要素は含まれません。`[1:5]` はインデックス1, 2, 3, 4の要素を取り出します。",
        "category": "文字列",
        "difficulty": "easy"
    },
    {
        "question_text": "`*args` と `**kwargs` は、関数が任意の数の引数を受け取れるようにするために使われる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`*args` は任意の数の位置引数をタプルとして、`**kwargs` は任意の数のキーワード引数を辞書として受け取ります。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "`is` 演算子は、2つの変数が同じ値を持つかどうかを比較する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`is` 演算子は、2つの変数がメモリ上の「同じオブジェクト」を指しているかどうか（同一性）を比較します。値の比較（等価性）には `==` を使います。",
        "category": "演算子",
        "difficulty": "easy"
    },
    {
        "question_text": "`round(2.5)` の結果は `3` である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "Python 3の `round` 関数は、ちょうど中間の値（.5）の場合、「偶数への丸め」（銀行家の丸め）を行います。したがって `round(2.5)` は `2` に、`round(3.5)` は `4` になります。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "`__` (ダブルアンダースコア)で始まるクラス属性は、名前修飾（name mangling）の対象となる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これにより、サブクラスで意図せず属性をオーバーライドしてしまうことを防ぎます。例えば、クラス `C` の `__x` は `_C__x` のように変換されます。",
        "category": "クラス",
        "difficulty": "easy"
    },
    {
        "question_text": "`sys.argv[0]` には、実行されたスクリプトの名前が格納される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`sys.argv` はコマンドライン引数を格納したリストで、その最初の要素 `[0]` は常にスクリプトファイル名自身です。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "WebスクレイピングライブラリBeautiful Soupは、Pythonの標準ライブラリである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "Beautiful Soupは非常に人気のあるサードパーティライブラリですが、`pip install beautifulsoup4` で別途インストールする必要があります。",
        "category": "ライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonでは、ラムダ関数の中に `if...else` を含めることができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`lambda x: 'OK' if x > 10 else 'NG'` のように、三項演算子を使うことで、ラムダ関数内に条件分岐を含めることができます。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "`set.add()` メソッドは、元の集合を変更せずに、新しい要素が追加された新しい集合を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`.add()` メソッドは、元の集合自体を「インプレースで」（その場で）変更し、戻り値は `None` です。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "`zip(list_a, list_b)` は、2つのリストの要素をペアにしたタプルのリストを返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "惜しいですが、`zip` はリストではなく、タプルの「イテレータ」を返します。結果をリストとして得たい場合は `list(zip(...))` のように変換する必要があります。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "デコレータは、既存の関数やクラスの動作を変更したり、機能を追加したりするために使われる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`@my_decorator` のような構文で、関数を別の関数でラップする（包む）ことで、元のコードを変更せずに機能を追加する強力なデザインパターンです。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "`all([True, True, 0])` の評価結果は `True` である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`all()` 関数は、イテラブルのすべての要素が真（truthy）である場合に `True` を返します。数値の `0` は偽（falsy）と評価されるため、結果は `False` になります。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `venv` を使って作成した仮想環境は、作成時に使用したPythonのバージョンに固定される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "仮想環境は、特定のPythonインタプリタへのシンボリックリンク（またはコピー）を含みます。そのため、異なるバージョンのPythonでプロジェクトを管理したい場合は、それぞれのPythonインタプリタを使って仮想環境を作成する必要があります。",
        "category": "エコシステム",
        "difficulty": "easy"
    },
    {
        "question_text": "`.pyi` という拡張子を持つファイルは、Pythonのスタブファイルと呼ばれ、型ヒント情報を保持するために使われる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`.pyi` ファイルには関数のシグネチャと型情報だけを記述し、実際のコード実装は含みません。これにより、既存のライブラリに後から型情報を追加したり、実装と型定義を分離したりできます。",
        "category": "型ヒント",
        "difficulty": "easy"
    },
    {
        "question_text": "正規表現において、`*` 量指定子は「直前の要素の0回以上の繰り返し」にマッチする。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`+` は1回以上、`?` は0回または1回の繰り返しにマッチします。",
        "category": "正規表現",
        "difficulty": "easy"
    },
    {
        "question_text": "静的メソッドは `@staticmethod` デコレータを使って定義され、インスタンス化せずにクラスから直接呼び出すことができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "静的メソッドは、インスタンスの状態 `self` にアクセスする必要がない、クラスに関連したユーティリティ関数などを定義するのに使われます。",
        "category": "クラス",
        "difficulty": "easy"
    },
    {
        "question_text": "`try...except` ブロックでは、複数の `except` ブロックを記述して、異なる種類の例外を個別に処理することができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`except ValueError: ...` や `except TypeError: ...` のように、発生する可能性のある例外ごとに異なる処理を記述することが可能です。",
        "category": "例外処理",
        "difficulty": "easy"
    },
    {
        "question_text": "`ord('A')` は、文字 'A' のUnicodeコードポイントを返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`ord('A')` は `65` を返します。逆の操作、つまりコードポイントから文字を取得するのは `chr()` 関数です。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "Python 3.10で導入された構造的パターンマッチングは `switch...case` 構文を使う。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "Pythonでは `match...case` というキーワードを使います。値の比較だけでなく、オブジェクトの構造に対するマッチングも可能な、より強力な機能です。",
        "category": "制御フロー",
        "difficulty": "easy"
    },
    {
        "question_text": "`any([False, 0, ''])` の評価結果は `True` である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`any()` 関数は、イテラブルの要素の中に一つでも真（truthy）の値があれば `True` を返します。`False`, `0`, `''` はすべて偽（falsy）なので、結果は `False` になります。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "リスト `a` と `b` の内容が同じでも、`a is b` が `False` になることがある。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`a = [1]; b = [1]` とした場合、`a` と `b` は値は同じですがメモリ上では別々のオブジェクトなので、`a is b` は `False` になります。",
        "category": "演算子",
        "difficulty": "easy"
    },
    {
        "question_text": "PandasのDataFrame `df` から、`'name'` という名前の列だけを選択して、新しいDataFrameまたはSeriesとして取り出すには `df['name']` と書く。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "DataFrameから単一の列を選択するには、辞書のように `df['column_name']` と角括弧の中に列名を文字列で指定します。",
        "category": "Pandas",
        "difficulty": "easy"
    },
    {
        "question_text": "リスト `a = [1, 2, 3]` と `b = [4, 5, 6]` があります。`a + b` は、新しいリスト `[1, 2, 3, 4, 5, 6]` を作成する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "リストに対して `+` 演算子を使うと、2つのリストの要素をすべて含む新しいリストが作成されます。",
        "category": "リスト",
        "difficulty": "easy"
    },
    {
        "question_text": "`dir()` 関数は、オブジェクトが持つ属性やメソッドの一覧をリストとして返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`dir()` 関数は、デバッグの際にオブジェクトがどのような操作が可能かを探るのに非常に便利です。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": " `'*'.join('hello')` は `'h*e*l*l*o'` という文字列を生成する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`.join()` メソッドは、引数として受け取ったイテラブル（文字列もイテラブルです）の各要素の間に、その文字列を挿入して連結します。",
        "category": "文字列",
        "difficulty": "easy"
    },
    {
        "question_text": "`round(3.14159, 2)` は、小数点以下2桁に丸めた値 `3.14` を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`round()` 関数の第2引数に桁数を指定することで、指定した桁数に丸めることができます。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "`__file__` は、現在実行中のスクリプトのファイル名を保持する特殊な変数である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`__file__` 変数を使うと、スクリプト自身の場所を基準に他のファイルへのパスを組み立てることができます。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "複数の条件分岐で、どの `if` や `elif` の条件にも一致しなかった場合に `else` ブロックが実行される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`if...elif...else` 構文の最後の `else` は、先行するどの条件も満たされなかった場合の「その他すべて」のケースを処理します。",
        "category": "制御フロー",
        "difficulty": "easy"
    },
    {
        "question_text": "`b = a` と代入した後、ミュータブルなオブジェクト `a` を変更すると、`b` も変更される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`b = a` は参照の代入なので、`a` と `b` は同じオブジェクトを指します。そのため、一方を変更すると他方も変更されます。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "`'th' in 'Python'` という式は `True` と評価される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`in` 演算子は、文字列に対しても使用でき、部分文字列が含まれているかを判定します。",
        "category": "文字列",
        "difficulty": "easy"
    },
    {
        "question_text": "`raise` キーワードは、手動で例外を発生させるために使われる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`raise ValueError('Invalid value')` のようにして、特定の種類の例外を意図的に送出することができます。",
        "category": "例外処理",
        "difficulty": "easy"
    },
    {
        "question_text": "リストの `.insert(index, value)` メソッドは、指定した位置に要素を挿入する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`.insert(1, 'a')` は、リストのインデックス1の位置に `'a'` を挿入します。",
        "category": "リスト",
        "difficulty": "easy"
    },
    {
        "question_text": "`os.path.join()` は、OSに依存しない方法でパス文字列を結合する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "Windowsでは `\\`、macOS/Linuxでは `/` を区切り文字として自動的に使い分けてくれるため、移植性の高いコードが書けます。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "インスタンスの属性にアクセスするには `インスタンス名.属性名` のようにドット `.` を使う。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "このドット表記法で、オブジェクトの属性値を取得したり、新しい値を設定したりします。",
        "category": "クラス",
        "difficulty": "easy"
    },
    {
        "question_text": "WebフレームワークFlaskでは `@app.route('/')` のようなデコレータでURLのルーティングを定義する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "このデコレータは、特定のURLと、それを処理するビュー関数とを関連付けます。",
        "category": "Flask",
        "difficulty": "easy"
    },
    {
        "question_text": "NumPy配列 `arr` の形状は `.shape` 属性で取得できる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`.shape` 属性は、配列の各次元の要素数をタプルとして返します。",
        "category": "NumPy",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの三項演算子は `value_if_true if condition else value_if_false` という構文である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`if...else` を一行で簡潔に書くことができます。",
        "category": "制御フロー",
        "difficulty": "easy"
    },
    {
        "question_text": "`del` ステートメントは、辞書からキーと値のペアを削除するために使える。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`del my_dict['key']` のようにして、指定したキーの項目を辞書から削除します。",
        "category": "辞書",
        "difficulty": "easy"
    },
    {
        "question_text": "クラスのインスタンスは、クラス名に関数を呼び出すように `()` を付けて作成する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`my_instance = MyClass()` のようにしてインスタンス化します。このとき、`__init__` メソッドが呼び出されます。",
        "category": "クラス",
        "difficulty": "easy"
    },
    {
        "question_text": "文字列メソッド `.startswith()` は、文字列が指定した接頭辞で始まっているかを判定する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`'apple'.startswith('ap')` は `True` を返します。",
        "category": "文字列",
        "difficulty": "easy"
    },
    {
        "question_text": "文字列の `.format()` メソッドは、文字列中のプレースホルダを特定の値で置き換えるために使われる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`'Hello, {}'.format('World')` のように使います。Python 3.6以降はf-stringがより推奨されています。",
        "category": "文字列",
        "difficulty": "easy"
    },
    {
        "question_text": "`for item in my_dict:` のように辞書を直接ループ処理すると、`item` にはキーが順番に代入される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "値を取得したい場合は `my_dict.values()`、キーと値のペアを取得したい場合は `my_dict.items()` を使います。",
        "category": "辞書",
        "difficulty": "easy"
    },
    {
        "question_text": "`abs(-10)` は絶対値である `10` を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`abs()` は数値の絶対値を返す組み込み関数です。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": " `%` は、除算の余りを求める剰余演算子である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`10 % 3` は `1` を返します。偶数奇数の判定などによく使われます。",
        "category": "演算子",
        "difficulty": "easy"
    },
    {
        "question_text": "リスト `a` の浅いコピー（シャローコピー）を作成するには `b = a[:]` と書くことができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "フルスライス `[:]` は、リストのシャローコピーを作成するための簡単で一般的な方法です。",
        "category": "リスト",
        "difficulty": "easy"
    },
    {
        "question_text": "Matplotlibでグラフを表示するには `plt.show()` を呼び出す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`plot` や `scatter` などでグラフを構築した後、最後に `plt.show()` を呼び出すことでウィンドウにグラフが表示されます。",
        "category": "Matplotlib",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonでは、`if` や `for` などのブロックの終わりを示す `end` キーワードが必要である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "Pythonではブロックの範囲をインデント（字下げ）のレベルで表現するため、`end` のような明示的な終了キーワードは必要ありません。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "整数 `1` と浮動小数点数 `1.0` は、型は異なるが値は等しい。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`1 == 1.0` は `True` になりますが、`type(1) == type(1.0)` は `False` です。",
        "category": "データ型",
        "difficulty": "easy"
    },
    {
        "question_text": "ブール値 `True` は、数値としては `1` と等価である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`bool` は `int` のサブクラスであり、`True` は `1`、`False` は `0` として計算に使えます。`True + True` は `2` になります。",
        "category": "データ型",
        "difficulty": "easy"
    },
    {
        "question_text": "`None` は `0` や `False` と等価である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`None` は `NoneType` という独自の型を持つ特別なオブジェクトです。`None == 0` や `None == False` は `False` と評価されます。",
        "category": "データ型",
        "difficulty": "easy"
    },
    {
        "question_text": "リストの `.clear()` メソッドは、リストのすべての要素を削除する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`.clear()` はリストをインプレースで（その場で）空にします。",
        "category": "リスト",
        "difficulty": "easy"
    },
    {
        "question_text": "`range(1, 5)` は `1, 2, 3, 4` というシーケンスを生成する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`range(start, stop)` は `start` から `stop` の直前まで（`stop` は含まない）の整数を生成します。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "ファイルから内容をすべて読み込むには `.read()` メソッドを使う。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`.read()` は、ファイルの内容を最初から最後まで一つの文字列として読み込みます。",
        "category": "ファイル操作",
        "difficulty": "easy"
    },
    {
        "question_text": "タプルはイミュータブル（不変）なので、辞書のキーとして使用できる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "辞書のキーはハッシュ可能である必要があり、イミュータブルなオブジェクト（数値、文字列、タプルなど）がその条件を満たします。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "リストはミュータブル（可変）である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "リストは作成後も要素の追加、変更、削除が可能です。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "SQLインジェクションを防ぐためには、文字列フォーマットでSQL文を組み立てるべきではない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "プレースホルダ（`?`など）を使って値を渡すことで、データベースドライバが安全に値を処理してくれます。",
        "category": "データベース",
        "difficulty": "easy"
    },
    {
        "question_text": "`.replace()` メソッドの第3引数で、置換を行う最大回数を指定できる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`'hello'.replace('l', 'L', 1)` は、最初の `'l'` だけを置換して `'heLlo'` を返します。",
        "category": "文字列",
        "difficulty": "easy"
    },
    {
        "question_text": "リストの `.index(value)` メソッドは、指定した値がリスト内に見つからない場合に `-1` を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`.index()` は値が見つからない場合に `ValueError` を発生させます。文字列の `.find()` メソッドが `-1` を返します。",
        "category": "リスト",
        "difficulty": "easy"
    },
    {
        "question_text": "隣接する文字列リテラルは、コンパイル時に自動的に連結される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`'Py' 'thon'` は `'Python'` と評価されます。長い文字列を複数行に分けて書くときに便利です。",
        "category": "文字列",
        "difficulty": "easy"
    },
    {
        "question_text": "`datetime.date.today()` は、現在の日付（時刻は含まない）を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "日付と時刻の両方が必要な場合は `datetime.datetime.now()` を使います。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "DjangoのModelは、データベースのテーブル構造をPythonのクラスとして定義するものである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これにより、SQLを書かずにPythonコードでデータベースを操作するORマッパー（ORM）機能を実現します。",
        "category": "Django",
        "difficulty": "easy"
    },
    {
        "question_text": "CSVファイルからデータを読み込む際、最初の行をヘッダーとして扱いたい場合は `csv.DictReader` を使うと便利である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`DictReader` を使うと、各行を辞書として読み込めるため、`row['column_name']` のように列名でデータにアクセスできます。",
        "category": "ファイル操作",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `print()` 関数は、複数の引数をカンマで区切って渡すことができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`print('Hello', 'World')` のように渡すと、デフォルトではスペースで区切られて `'Hello World'` と表示されます。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "リスト `[1, 2, 3]` とタプル `(1, 2, 3)` は、どちらも `for` ループで要素を一つずつ取り出すことができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "リストもタプルもイテラブル（反復可能）なオブジェクトなので、`for` ループで使うことができます。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "空の辞書は `{}` で作成できる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`my_dict = {}` または `my_dict = dict()` で空の辞書を作成できます。",
        "category": "辞書",
        "difficulty": "easy"
    },
    {
        "question_text": "空の集合を作成するには `{}` を使う。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`{}` は空の辞書を作成します。空の集合を作成するには `set()` を使う必要があります。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "`try...except` ブロックは、プログラムのクラッシュを防ぐためにエラーを処理する仕組みである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`try` ブロックで発生した例外を `except` ブロックで捕捉することで、プログラムを終了させずにエラー処理を続けることができます。",
        "category": "例外処理",
        "difficulty": "easy"
    },
    {
        "question_text": "新しいファイルに書き込むためにファイルを開くモードは `'r'` である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "書き込みモードは `'w'` (write) です。`'r'` は読み込み (read) モードです。",
        "category": "ファイル操作",
        "difficulty": "easy"
    },
    {
        "question_text": "`def` キーワードは、クラスのメソッドを定義するためにも使われる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "クラスブロックの中で `def` を使って定義された関数は、そのクラスのメソッドになります。",
        "category": "クラス",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `math.sqrt(16)` は、16の平方根である `4.0` を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`math` モジュールの `sqrt` 関数は、数値の平方根を浮動小数点数で返します。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "リスト `my_list` を逆順に変更するには `my_list.reverse()` を使う。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`.reverse()` メソッドはリストをインプレースで（その場で）逆順にします。戻り値は `None` です。",
        "category": "リスト",
        "difficulty": "easy"
    },
    {
        "question_text": "文字列 `'Python'[::-1]` は、文字列を逆順にした `'nohtyP'` を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "スライスのステップに `-1` を指定するのは、シーケンスを逆順にするための一般的なイディオムです。",
        "category": "文字列",
        "difficulty": "easy"
    },
    {
        "question_text": "辞書 `d` のキーと値のペアをすべて削除するには `d.clear()` を使う。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`.clear()` メソッドは、辞書をインプレースで（その場で）空にします。",
        "category": "辞書",
        "difficulty": "easy"
    },
    {
        "question_text": "`'a' * 3` の結果は `'aaa'` となる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "文字列に対して `*` 演算子と整数を使うと、その文字列を指定された回数だけ繰り返した新しい文字列が作成されます。",
        "category": "文字列",
        "difficulty": "easy"
    },
    {
        "question_text": "関数内で `global` キーワードを使うと、ローカル変数をグローバルスコープで使えるようにできる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`global` は、関数内で代入する変数が、ローカル変数ではなくグローバル変数であることを示すものです。ローカル変数をグローバル化する機能ではありません。",
        "category": "スコープ",
        "difficulty": "easy"
    },
    {
        "question_text": "数値計算を高速に行うためのライブラリNumPyは、`ndarray` という多次元配列オブジェクトを提供する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`ndarray` は、同じ型の要素をメモリの連続した領域に格納することで、高速なベクトル化計算を可能にします。",
        "category": "NumPy",
        "difficulty": "easy"
    },
    {
        "question_text": "PandasのDataFrameから、条件に合う行を抽出するにはブールインデックス参照が使える。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`df[df['age'] > 20]` のように、ブール値のSeriesをインデクサに渡すことで、`True` に対応する行だけを効率的に抽出できます。",
        "category": "Pandas",
        "difficulty": "easy"
    },
    {
        "question_text": "`if...elif...else` 構文において、`else` は必須である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`if` だけ、または `if...elif` だけで構文を完結させることができ、`else` はオプションです。",
        "category": "制御フロー",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `math.pi` は、円周率の近似値を保持する定数である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`math` モジュールには、`pi` (円周率) や `e` (自然対数の底) などの数学定数が含まれています。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "ジェネレータ関数は、`yield` キーワードを使って値を一つずつ返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`yield` が使われると、関数は一時停止し、値を返します。次に呼び出されたときに、その停止した場所から実行を再開します。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `str` 型は、内部的にはUnicodeを使ってテキストを表現している。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "Python 3のこの仕様により、日本語を含む世界中の様々な言語の文字を、エンコーディングをあまり意識せずに統一的に扱うことができます。",
        "category": "データ型",
        "difficulty": "easy"
    },
    {
        "question_text": "コマンドライン引数は `sys.argv` というリストに格納される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`sys.argv[0]` はスクリプト名、`sys.argv[1]` 以降がその後に続く引数となります。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "リスト `a = [1, 2]` があります。`a.extend([3, 4])` を実行すると `a` の値は `[1, 2, [3, 4]]` になる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`.extend()` はリストの「要素」を追加するので、結果は `[1, 2, 3, 4]` になります。`[1, 2, [3, 4]]` となるのは `.append([3, 4])` を実行した場合です。",
        "category": "リスト",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonでは、関数の引数として関数を渡すことができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "関数もオブジェクトの一種なので、変数に代入したり、他の関数の引数として渡したりできます。このような関数を高階関数と呼びます。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "Web APIからデータを取得する際、HTTPのGETメソッドを使うのが一般的である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`requests.get()` は、サーバーから情報を取得（Read）するための、最も基本的なHTTPメソッドです。",
        "category": "ライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "`requests` ライブラリで `response.status_code` が `200` であれば、リクエストは成功したと判断できる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "HTTPステータスコード `200` は「OK」を意味し、リクエストが正常に処理されたことを示します。",
        "category": "ライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "クラスのメソッドの第一引数は、`self` という名前にしなければならない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "技術的にはどんな名前でも（例えば `this` でも）動作しますが、`self` という名前にすることは、Pythonコミュニティにおける非常に強い慣習（お作法）です。",
        "category": "クラス",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `assert` 文は、`-O` オプションを付けて実行すると無効化される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`python -O script.py` のように最適化モードで実行すると、デバッグ用の `assert` 文は実行されなくなり、パフォーマンスへの影響がなくなります。",
        "category": "デバッグ",
        "difficulty": "easy"
    },
    {
        "question_text": "辞書 `d` のキー `k` に対応する値を削除するには `d.pop(k)` を使う。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`.pop(key)` はキーを指定して項目を削除し、その項目が持っていた値を返します。",
        "category": "辞書",
        "difficulty": "easy"
    },
    {
        "question_text": "PandasのDataFrame `df` のインデックスをリセットして、0から始まるデフォルトの整数インデックスに戻すには `df.reset_index()` を使う。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`.reset_index()` は、現在のインデックスを通常の列に戻し、新しいデフォルトのインデックスを振り直します。",
        "category": "Pandas",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `time.time()` は、現在時刻を人間が読みやすい文字列で返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`time.time()` は、エポック秒（1970年1月1日からの経過秒数）を浮動小数点数で返します。人間が読める形式にするには `datetime` モジュールなどを使う必要があります。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "`x = x + 1` と `x += 1` は、常に全く同じ動作をする。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "数値などのイミュータブルな型では同じ動作ですが、リストなどのミュータブルな型では異なります。`my_list += ...` はリストをインプレースで変更しますが、`my_list = my_list + ...` は新しいリストを作成します。",
        "category": "演算子",
        "difficulty": "easy"
    },
    {
        "question_text": "`is` 演算子は、`id(a) == id(b)` と等価である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`is` はオブジェクトの同一性、つまりメモリ上の同じオブジェクトであるかどうかをチェックします。これは、`id()` が返すオブジェクトの識別値が同じであることと同じです。",
        "category": "演算子",
        "difficulty": "easy"
    },
    {
        "question_text": "HTMLを解析する `BeautifulSoup` は、`pip` を使ってインストールする必要がある。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "Beautiful Soupはサードパーティライブラリなので、`pip install beautifulsoup4` のようにしてインストールします。",
        "category": "ライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `try` ブロックには、複数の `except` ブロックを繋げることができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これにより、`ValueError` や `TypeError` など、異なる種類の例外に対してそれぞれ異なる処理を記述することができます。",
        "category": "例外処理",
        "difficulty": "easy"
    },
    {
        "question_text": "すべてのクラスは、暗黙的に `object` クラスを継承している。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "Python 3では、すべてのクラスが `object` を頂点とするクラス階層の一部となります。これにより、すべてのオブジェクトが共通の基本メソッドを持つことが保証されます。",
        "category": "クラス",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `set` は順序を保持しないため、インデックスを使って要素にアクセスすることはできない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "集合には順序の概念がないため、`my_set[0]` のようなインデックスによるアクセスはできません。要素を取り出すには `for` ループなどを使います。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "f-stringの中で、`f'{3*5=}'` のように `=` を付けると、式とその評価結果の両方が文字列に含まれる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "このデバッグに便利な機能は Python 3.8で導入されました。`'3*5=15'` という文字列が生成されます。",
        "category": "文字列",
        "difficulty": "easy"
    },
    {
        "question_text": "NumPy配列の算術演算は、要素ごと（element-wise）に行われる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`np.array([1, 2]) + np.array([3, 4])` は `[4, 6]` という新しい配列を返します。このベクトル化された計算がNumPyの高速性の秘訣です。",
        "category": "NumPy",
        "difficulty": "easy"
    },
    {
        "question_text": "標準ライブラリ `heapq` は、Pythonのリストを最小ヒープとして扱うための関数を提供する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`heapq` モジュールを使うと、リストに対して `heappush` や `heappop` を行うことで、効率的に優先度付きキューを実装できます。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `Ellipsis` オブジェクト (`...`) は、NumPyで多次元配列の全次元を選択するスライスとして使える。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`arr[..., 0]` のように書くと、最後の次元のインデックス0の要素をすべての次元にわたって選択できます。",
        "category": "言語仕様",
        "difficulty": "easy"
    },
    {
        "question_text": "`tarfile` モジュールは、`.zip` 形式のアーカイブファイルを扱うために使われる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`tarfile` は `.tar` 形式のアーカイブを扱います。`.zip` 形式を扱うのは `zipfile` モジュールです。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "クラスの特殊メソッド `__radd__` は、`my_instance + other` のように、インスタンスが `+` 演算子の「左辺」に来たときに呼び出される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`__radd__` (reverse add) は、`other + my_instance` のようにインスタンスが「右辺」に来て、かつ左辺の `other` がその演算をサポートしていない場合に試みられます。",
        "category": "クラス",
        "difficulty": "easy"
    },
    {
        "question_text": "`warnings` モジュールは、プログラムの実行を中断させる致命的なエラーを報告するために使われる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`warnings` は実行を中断しない警告（例: 非推奨の機能の使用）を発するために使われます。致命的なエラーは例外（Exception）で扱われます。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "ネットワークプログラミングでTCPクライアントを実装する際、`socket` オブジェクトを作成した後に `connect()` メソッドでサーバーに接続する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "クライアント側の基本的な手順は `socket` -> `connect` -> `send`/`recv` -> `close` です。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "Pandasの `DataFrame.explode()` メソッドは、リストライクな要素を持つ列を、各要素が個別の行になるように展開する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これにより、1行に複数のタグが含まれているようなデータを、タグごとに1行の形式に正規化することができます。",
        "category": "Pandas",
        "difficulty": "easy"
    },
    {
        "question_text": "`slice(1, 10, 2)` というコードは、`[1:10:2]` というスライス操作と等価な `slice` オブジェクトを作成する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`slice` オブジェクトを事前に作成しておき、`my_list[s]` のように再利用することが可能です。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "`sys.path` は、Pythonインタプリタがモジュールを検索するディレクトリのパスを格納したリストである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`import` 文が実行されると、Pythonはこのリストに含まれるディレクトリを順番に探し、目的のモジュールを見つけます。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "`async for` ループは、非同期イテレータを処理するために使われる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "次の要素を取得する処理自体が非同期（I/O待ちなど）になる場合、`__aiter__` と `__anext__` を持つ非同期イテレータを `async for` でループします。",
        "category": "非同期処理",
        "difficulty": "easy"
    },
    {
        "question_text": "標準ライブラリ `bisect` は、ソート済みのシーケンスに対して二分探索を効率的に行うための関数を提供する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`bisect.insort` などを使うと、ソート順を維持したまま要素を高速に挿入できます。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの「ダックタイピング」とは、オブジェクトの型を明示的にチェックすることを重視する考え方である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "ダックタイピングは、「アヒルのように鳴き、アヒルのように歩くなら、それはアヒルである」という考え方で、オブジェクトの型そのものよりも、その振る舞い（メソッドや属性の有無）を重視します。",
        "category": "言語仕様",
        "difficulty": "easy"
    },
    {
        "question_text": "`tkinter` は、PythonでGUIアプリケーションを作成するための標準ライブラリである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`tkinter` を使えば、追加のインストールなしで、ウィンドウやボタンを持つデスクトップアプリケーションを作成できます。",
        "category": "ライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "`@functools.lru_cache` デコレータは、関数の結果をメモ化（キャッシュ）して、同じ引数での再計算を避けることで実行を高速化する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "フィボナッチ数列の計算のような、再帰呼び出しで同じ計算が何度も発生する関数に適用すると、劇的なパフォーマンス向上が見られます。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "Pandasで条件に合う行を削除するには、ループを使って一行ずつ `.drop()` するのが最も効率的である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "ブールインデックス参照 `df[~(df['age'] > 30)]` のように、条件を反転させて一括で選択し直す方がはるかに高速で効率的です。",
        "category": "Pandas",
        "difficulty": "easy"
    },
    {
        "question_text": "Python 3.10で導入された `match...case` 構文は、C言語の `switch` 文と同様に、デフォルトでフォールスルー（fall-through）する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "Pythonの `match...case` では、一度 `case` ブロックにマッチすると、そのブロックの実行後に `match` 文全体が終了します。`break` は必要ありません。",
        "category": "制御フロー",
        "difficulty": "easy"
    },
    {
        "question_text": "`threading` モジュールで新しいスレッドを開始するには、`Thread` オブジェクトの `.start()` メソッドを呼び出す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`.start()` を呼び出すと新しいスレッドが生成され、ターゲット関数が実行されます。`.run()` を直接呼び出すと、新しいスレッドは作られません。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "`divmod(10, 3)` は、商と剰余のタプル `(3, 1)` を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`divmod()` は、`10 // 3` と `10 % 3` の両方を一度の関数呼び出しで効率的に計算します。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "クラスのインスタンスが辞書のキーになれるためには、`__hash__` と `__eq__` メソッドを適切に実装する必要がある。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "辞書のキーはハッシュ可能である必要があります。`__hash__` はハッシュ値を、`__eq__` は等価性を定義します。",
        "category": "クラス",
        "difficulty": "easy"
    },
    {
        "question_text": "文字列メソッド `.isspace()` は、文字列が空白文字だけで構成されている場合に `True` を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "ただし、空文字列 `''` に対しては `False` を返す点に注意が必要です。",
        "category": "文字列",
        "difficulty": "easy"
    },
    {
        "question_text": "`multiprocessing.Pool` は、CPUバウンドな処理を複数のプロセスで並列実行するのに適している。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`multiprocessing` はGILの制約を受けないため、複数のCPUコアをフルに活用した計算処理の並列化が可能です。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "正規表現の肯定先読み `(?=...)` は、マッチングの位置を進めずに、その先の文字列をチェックするだけである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これを「ゼロ幅アサーション」と呼びます。例えば `q(?=u)` は、`u` が続く `q` にマッチしますが、`u` 自体はマッチ結果に含まれません。",
        "category": "正規表現",
        "difficulty": "easy"
    },
    {
        "question_text": "`dataclasses` の `field(default_factory=list)` は、インスタンスごとに新しい空のリストを生成するために使われる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`default=[]` と書くとすべてのインスタンスで同じリストが共有されてしまうという罠を避けるための、安全な方法です。",
        "category": "クラス",
        "difficulty": "easy"
    },
    {
        "question_text": "`typing.NewType` は、静的型チェッカに対して、概念的に異なる新しい型を導入する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`UserId = NewType('UserId', int)` とすると、型チェッカは `UserId` と `int` を区別して扱います。ランタイムでは `UserId` は `int` として振る舞います。",
        "category": "型ヒント",
        "difficulty": "easy"
    },
    {
        "question_text": "`os.path.splitext('file.tar.gz')` は `('file', '.tar.gz')` を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`.splitext()` は最後のピリオドでしか分割しないため、`('file.tar', '.gz')` を返します。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "ジェネレータの `.throw()` メソッドは、ジェネレータの外部から内部へ例外を注入するために使われる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "ジェネレータ側で `try...except` を使ってその例外を捕捉し、処理を制御することが可能です。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "Pandasの時系列データに対する `.resample('M').mean()` は、データを月ごとにグループ化し、各月の平均値を計算する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`.resample()` は時系列データを異なる頻度に変換するための強力なメソッドです。",
        "category": "Pandas",
        "difficulty": "easy"
    },
    {
        "question_text": "ループの `break` が実行されると、`try...finally` 構文の `finally` 節は実行されない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`finally` 節は、`break` を含め、ブロックを抜けるいかなる理由があっても常に実行が保証されます。",
        "category": "制御フロー",
        "difficulty": "easy"
    },
    {
        "question_text": "文字列の `.format_map()` メソッドは、存在しないキーを扱える `defaultdict` などと連携しやすい。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`.format(**mapping)` と異なり、キーが存在しない場合にマッピングオブジェクトの `__missing__` メソッドを呼び出すことができるため、より柔軟なキー処理が可能です。",
        "category": "文字列",
        "difficulty": "easy"
    },
    {
        "question_text": "クラスの `__del__` メソッドは、プログラム終了時に必ず呼び出されることが保証されている。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`__del__` (デストラクタ) が呼び出されるタイミングは保証されておらず、特にプログラム終了時には呼び出されないことがあります。重要なクリーンアップ処理は `with` 文などに任せるべきです。",
        "category": "クラス",
        "difficulty": "easy"
    },
    {
        "question_text": "`textwrap.fill()` は、長いテキストを、指定した幅で適切に改行を挿入して整形する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`textwrap` モジュールは、長いテキストをコンソールなどで見やすく整形するのに便利です。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "`zip(*zipped)` は、`zip` オブジェクトを行列の転置のように操作するイディオムである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`*` で `zip` オブジェクト（イテレータ）を展開し、再度 `zip` に渡すことで、行と列を入れ替えたような結果を得られます。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "NumPyで `arr.sum(axis=1)` は、配列の各「行」の合計を計算する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`axis=1` は2番目の次元（列）に沿って操作を行うことを意味し、結果として各行の集計値が得られます。`axis=0` は列ごとの合計です。",
        "category": "NumPy",
        "difficulty": "easy"
    },
    {
        "question_text": "辞書のサブクラスで `__missing__(key)` を実装すると、存在しないキーでアクセスされた際の挙動を定義できる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`my_dict[key]` で `KeyError` が発生する代わりに、このメソッドが呼び出されます。`collections.defaultdict` はこの仕組みを利用しています。",
        "category": "クラス",
        "difficulty": "easy"
    },
    {
        "question_text": "`logging` モジュールの `Handler` は、ログメッセージの出力先（コンソール、ファイルなど）を決定する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`StreamHandler` や `FileHandler` などを使い分けることで、ログの出力先を柔軟に制御できます。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "`requests` の `response.raise_for_status()` は、HTTPステータスコードが4xxまたは5xxの場合に例外を発生させる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "このメソッドは、リクエストが成功したかどうかを簡単にチェックするためのもので、エラー時に `HTTPError` を送出します。",
        "category": "ライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "関数の引数で、単独の `*` は、それ以降の引数がキーワード専用であることを示す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`def func(a, *, b):` のように定義すると、`b` は `func(1, b=2)` のようにキーワード引数としてのみ渡せます。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "`connection.row_factory = sqlite3.Row` と設定すると、カーソルから取得する行を辞書のように列名でアクセスできるようになる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "インデックス番号と列名の両方でアクセスできる `sqlite3.Row` オブジェクトが返されるようになり、コードの可読性が向上します。",
        "category": "データベース",
        "difficulty": "easy"
    },
    {
        "question_text": "`sys.getsizeof(my_list)` は、リスト `my_list` とその中の全要素が消費するメモリの合計サイズを返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`getsizeof` はオブジェクト自体の「浅い」サイズを返し、コンテナが含む要素のサイズは含みません。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "親クラスが `__slots__` を持ち、サブクラスが `__slots__` に `__dict__` を追加した場合、そのサブクラスのインスタンスは動的な属性追加が可能になる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これにより、`__slots__` によるメモリ最適化と、動的な属性割り当ての柔軟性を両立させることができます。",
        "category": "クラス",
        "difficulty": "easy"
    },
    {
        "question_text": "`filter(None, iterable)` は、`iterable` の中から真（truthy）と評価される要素だけを取り出す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`filter` の第1引数に `None` を指定すると、恒等関数が指定されたのと同じように扱われ、偽（falsy）な値が除外されます。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "パスワードを安全に入力させるには、エコーバックしない `getpass.getpass()` を使うのが良い。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "この関数は、ユーザーが入力した文字をコンソールに表示しないため、パスワードなどの機密情報を安全に入力させることができます。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "`with` ステートメントは、コンテキスト管理プロトコルを実装したコンテキストマネージャと共に使われる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`__enter__` と `__exit__` メソッドを持つオブジェクトがコンテキストマネージャであり、リソースの安全な取得と解放を保証します。",
        "category": "言語仕様",
        "difficulty": "easy"
    },
    {
        "question_text": "Pandasの `.str` アクセサは、Seriesの各要素に対して文字列メソッドを効率的に適用する機能を提供する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`.str.lower()` のように、Series全体に対して一括で文字列操作を行うことができ、Pythonのループよりもはるかに高速です。",
        "category": "Pandas",
        "difficulty": "easy"
    },
    {
        "question_text": "`itertools.cycle('AB')` は、'A', 'B', 'A', 'B', ... という無限シーケンスを生成する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`cycle` は、与えられたイテラブルの要素を無限に繰り返し循環させるイテレータを返します。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "Seleniumライブラリは、Webブラウザの操作をプログラムで自動化するために使われる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "JavaScriptで動的に生成されるコンテンツがあるWebページのテストやスクレイピングに強力なツールとなります。",
        "category": "ライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonでは、クラス自身もオブジェクトである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "すべてのクラスは `type` というメタクラスのインスタンスです。`isinstance(MyClass, type)` は `True` を返します。",
        "category": "言語仕様",
        "difficulty": "easy"
    },
    {
        "question_text": "`reprlib.repr()` は、巨大なコンテナの表現を、省略形を使ってサイズ制限付きで生成する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "デバッグ目的で巨大なデータ構造を表示しようとして、コンソールが大量の出力で埋め尽くされるのを防ぐのに役立ちます。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonのキーワード（予約語）は、変数名として使用できない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`if`, `for`, `class` などのキーワードは言語の構文で特別な意味を持つため、変数名にすると `SyntaxError` が発生します。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "クラスに `__bool__` メソッドが定義されていない場合、`__len__` メソッドの戻り値が `0` であれば、そのインスタンスは `False` と評価される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "オブジェクトの真偽値評価では、まず `__bool__` が探され、なければ `__len__` が探されます。両方なければ、そのオブジェクトは常に `True` と見なされます。",
        "category": "クラス",
        "difficulty": "easy"
    },
    {
        "question_text": "f-stringで `=` を使うと、`f'{3*5=}'` は `'15'` ではなく `'3*5=15'` という文字列を生成する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "このデバッグに便利な機能は Python 3.8で導入されました。式とその評価結果の両方が文字列に含まれます。",
        "category": "文字列",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `http.cookies` モジュールは、ブラウザのクッキーストレージに直接アクセスできる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "このモジュールは、HTTPヘッダで送受信されるクッキー文字列を解析・生成するためのもので、ブラウザの内部ストレージを直接操作する機能はありません。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "`itertools.takewhile(lambda x: x<5, [1, 3, 5, 2])` は `[1, 3, 2]` を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`takewhile` は、最初に条件が `False` になった時点（この場合は `5`）で処理を打ち切ります。したがって、返すのは `[1, 3]` です。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "クラスの属性アクセス `obj.x` は、まず `obj.__getattribute__('x')` を呼び出す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`__getattribute__` は属性アクセスのたびに無条件に呼び出されます。属性が見つからなかった場合にのみ、`__getattr__` が呼び出されます。",
        "category": "クラス",
        "difficulty": "easy"
    },
    {
        "question_text": "`select` モジュールは、高パフォーマンスなネットワークサーバーなどで、低レベルなI/O多重化機能を提供する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "複数のソケットなどを効率的に監視し、いずれかが準備完了になるまで待機することができます。`asyncio` などの基盤となっています。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "`typing.Literal['r', 'w']` は、引数が `'r'` または `'w'` という特定の文字列値でなければならないことを静的型チェッカに伝える。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`Literal` を使うと、変数が取りうる具体的な値を列挙でき、`str` のような広い型よりも厳密な型チェックが可能になります。",
        "category": "型ヒント",
        "difficulty": "easy"
    },
    {
        "question_text": "Python 2 の `print` は文であったが、Python 3 では関数になった。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これはPython 2と3の間の最も大きな非互換な変更点の一つです。Python 2では `print 'hello'`、Python 3では `print('hello')` と書きます。",
        "category": "言語仕様",
        "difficulty": "easy"
    },
    {
        "question_text": "Pandasの `DataFrame.applymap(func)` は、DataFrameのすべての要素に一つずつ関数を適用する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`.applymap()` はDataFrame内のすべてのセルに対して指定された関数を適用した、同じ形状の新しいDataFrameを返します。",
        "category": "Pandas",
        "difficulty": "easy"
    },
    {
        "question_text": "`platform.system()` は、macOSで実行すると `'macOS'` を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "macOSで実行すると、そのカーネル名である `'Darwin'` を返します。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "`zip(*[[1, 2], [3, 4]])` の結果は `[(1, 3), (2, 4)]` となる（リストに変換した場合）。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これは `zip` を使った行列転置のイディオムです。`*` でリストを展開し、`zip([1, 2], [3, 4])` と同じ呼び出しになります。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "`ABC`（抽象基底クラス）を継承したクラスは、`@abstractmethod` でマークされたすべてのメソッドを実装しないとインスタンス化できない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "実装しないままインスタンス化しようとすると `TypeError` が発生します。これにより、サブクラスが特定のインターフェースを持つことを保証します。",
        "category": "クラス",
        "difficulty": "easy"
    },
    {
        "question_text": "`ast` (Abstract Syntax Trees) モジュールは、Pythonのソースコードを解析し、その構造を木構造のオブジェクトとして表現する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "静的解析ツール、リンター、コードフォーマッターなどが、このモジュールを内部で利用してPythonコードをプログラム的に操作しています。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "静的メソッドは、インスタンス化せずにクラスから直接呼び出すことができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "静的メソッドはインスタンスの状態 `self` にアクセスする必要がないため、`MyClass.my_static_method()` のように呼び出せます。",
        "category": "クラス",
        "difficulty": "easy"
    },
    {
        "question_text": "`with` 文は、リソース管理のための `try...finally` パターンを、より簡潔で安全に書くための糖衣構文である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`with` 文を使うことで、リソースの解放処理（`__exit__`）が確実に呼び出されることが保証され、コードがクリーンになります。",
        "category": "言語仕様",
        "difficulty": "easy"
    },
    {
        "question_text": "Pandasの `df.iloc[:, -1]` は、DataFrameの最後の「行」を選択する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`:` ですべての行を、`-1` で最後の「列」を選択しています。最後の行を選択するのは `df.iloc[-1, :]` または `df.iloc[-1]` です。",
        "category": "Pandas",
        "difficulty": "easy"
    },
    {
        "question_text": "`reversed()` 関数は、元のリスト自体を逆順に変更する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`reversed()` は、要素を逆順で返す「イテレータ」を返します。元のリストは変更されません。リスト自体を変更するのは `.reverse()` メソッドです。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "正規表現の `re.IGNORECASE` フラグは、大文字と小文字を区別しないマッチングを行う。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "このフラグを使うと、例えば `re.search('a', 'A', re.IGNORECASE)` がマッチするようになります。",
        "category": "正規表現",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `pickle` プロトコルのより高いバージョンは、古いPythonバージョンと互換性がない場合がある。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "より高いバージョンは効率的ですが、異なるPythonバージョン間でデータをやり取りする必要がある場合は、両方がサポートするバージョンを明示的に指定する必要があります。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "クラスに `__bool__` メソッドがない場合、`__len__` メソッドが `0` を返せば、そのインスタンスは `False` と評価される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "オブジェクトの真偽値評価では、まず `__bool__` が探され、なければ `__len__` が探されます。両方なければ、オブジェクトは常に `True` と見なされます。",
        "category": "言語仕様",
        "difficulty": "easy"
    },
    {
        "question_text": "標準ライブラリ `gettext` は、プログラムの国際化（i18n）のために使われる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`gettext` は、プログラム中のメッセージを、ユーザーの使用言語に合わせて翻訳するためのサービスを提供します。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "`os.environ` は、OSの環境変数を表す、辞書のようなオブジェクトである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`os.environ` を通して値を変更すると、実際の環境変数も変更されます。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "Djangoフレームワークは、MVT（Model-View-Template）アーキテクチャパターンを採用している。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "URL Conf, Views, Templatesが連携してリクエストを処理します。（Modelはデータベース層を指します）",
        "category": "Django",
        "difficulty": "easy"
    },
    {
        "question_text": "関数のデフォルト引数に `[]` のようなミュータブルなオブジェクトを使うと、意図しない挙動の原因となることがある。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "デフォルト引数は関数定義時に一度だけ評価されるため、すべての呼び出しで同じリストオブジェクトが共有されてしまいます。デフォルト値には `None` を使い、関数内でリストを作成するのが安全です。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "`threading.Timer` は、指定した間隔で関数を「繰り返し」実行する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`Timer` は指定した時間が経過した後に、関数を「一度だけ」実行します。定期的な実行には、関数内で再度 `Timer` をスケジュールするなどの工夫が必要です。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "`__pycache__` ディレクトリは、コンパイル済みのバイトコード（.pycファイル）を格納するために生成される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これにより、ソースディレクトリが `.pyc` ファイルで散らかるのを防ぎ、モジュールのインポートを高速化します。",
        "category": "エコシステム",
        "difficulty": "easy"
    },
    {
        "question_text": "`from module import name as alias` とすると、`module` から `name` を `alias` という別名でインポートできる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "名前の衝突を避けたり、長い名前を短くしたりするのに便利です。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "ORマッパーにおける「N+1問題」とは、非効率なデータベースアクセスを引き起こすパフォーマンス問題のことである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "1回のクエリでN個の親オブジェクトを取得した後、ループ内で関連する子オブジェクトを取得するためにN回の追加クエリが発行されてしまう問題です。",
        "category": "データベース",
        "difficulty": "easy"
    },
    {
        "question_text": "`sys.stdout.write()` は、自動的に文字列の末尾に改行を追加する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`write` は文字列をそのままストリームに書き込みます。改行を自動で追加するのは高水準な `print()` 関数です。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "NumPyの `np.nansum()` は、配列内の `np.nan` を無視して合計を計算する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`np.sum()` は `nan` があると結果も `nan` になりますが、`np.nansum()` は欠損値を無視して集計したい場合に便利です。",
        "category": "NumPy",
        "difficulty": "easy"
    },
    {
        "question_text": "Pydanticは、Pythonの型ヒントを利用して、ランタイムでデータのバリデーションを行うライブラリである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "Pydanticは、外部データ（APIリクエストなど）を厳密に型付けされたPythonオブジェクトに変換するのに非常に強力です。",
        "category": "ライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "抽象基底クラス（ABC）のインスタンスは、直接作成することができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`@abstractmethod` を持つABCを直接インスタンス化しようとすると `TypeError` が発生します。必ず継承して抽象メソッドを実装する必要があります。",
        "category": "クラス",
        "difficulty": "easy"
    },
    {
        "question_text": "`ast` モジュールは、Pythonのソースコードを抽象構文木として解析・操作するために使われる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "リンターやコードフォーマッターなど、コードをプログラム的に扱うツールが内部で利用しています。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "静的メソッドは、第一引数としてインスタンス(`self`)もクラス(`cls`)も受け取らない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "静的メソッドは、単にクラスに名前空間的に関連付けられただけの通常の関数のように振る舞います。",
        "category": "クラス",
        "difficulty": "easy"
    },
    {
        "question_text": "`reversed()` 関数は、リストなどのシーケンスを逆順にした「リスト」を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`reversed()` は、要素を逆順で返す「イテレータ」を返します。リストとして得たい場合は `list(reversed(...))` と変換する必要があります。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "`pickle` モジュールは、PythonオブジェクトをJSON形式でシリアライズする。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`pickle` はPython専用のバイナリ形式でシリアライズします。JSON形式を扱うのは `json` モジュールです。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "リスト `a = [[]] * 3` の後に `a[0].append(1)` を実行すると、`a` は `[[1], [1], [1]]` になる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`*` 演算子はミュータブルなオブジェクトの参照をコピーするため、3つの要素はすべて同じ一つのリストオブジェクトを指します。一つの要素を変更すると、他もすべて変更されます。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "`argparse` モジュールの `action='store_true'` は、引数が存在する場合に `True` を格納するフラグを作成する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`--verbose` のような、引数がないスイッチ（フラグ）を実装する際の一般的な方法です。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの集合（set）は、ミュータブル（可変）なデータ構造である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`set` には `.add()` や `.remove()` といった要素を変更するメソッドがあります。イミュータブルな集合としては `frozenset` があります。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "DB-API 2仕様では、SQLインジェクションを防ぐためにプレースホルダの使用を推奨している。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`cursor.execute` の第二引数に値のタプルを渡すことで、データベースドライバが安全に値をエスケープしてくれます。",
        "category": "データベース",
        "difficulty": "easy"
    },
    {
        "question_text": "HTTPリクエストの `timeout` 引数は、サーバーからの応答を待つ最大時間を指定する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`requests.get(url, timeout=5)` のように指定すると、5秒以内に応答がない場合に `Timeout` 例外が発生します。",
        "category": "ライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "`memoryview` は、データのコピーを作成せずに、大規模なデータの内部メモリにアクセスする仕組みである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これにより、巨大なデータの断片を扱う際に、不要なデータのコピーを避けることができ、パフォーマンスが向上します。",
        "category": "データ型",
        "difficulty": "easy"
    },
    {
        "question_text": "関数に渡された引数の数が、関数の定義と一致しない場合に発生するのは `ValueError` である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "この場合に発生するのは `TypeError` です。",
        "category": "例外処理",
        "difficulty": "easy"
    },
    {
        "question_text": "ジェネレータオブジェクトから次の値を取り出すには、組み込み関数 `next()` を使う。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`next(my_generator)` のようにして、ジェネレータから次の要素を一つずつ取り出すことができます。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "正規表現の `^` は、文字列の末尾にマッチする。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`^` は文字列の先頭にマッチします。末尾にマッチするのは `$` です。",
        "category": "正規表現",
        "difficulty": "easy"
    },
    {
        "question_text": "Python 3.5+ で導入された `@` 演算子は、行列乗算のために予約されている。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "NumPy配列などで `A @ B` と書くことで、`numpy.matmul(A, B)` と同じ行列乗算を実行できます。",
        "category": "演算子",
        "difficulty": "easy"
    },
    {
        "question_text": "型ヒント `Optional[str]` は `Union[str, None]` と等価である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`Optional[X]` は `Union[X, None]` のショートカットであり、どちらも同じ意味を持ちます。",
        "category": "型ヒント",
        "difficulty": "easy"
    },
    {
        "question_text": "モジュールのトップレベルに書かれたコードは、そのモジュールがインポートされたときに一度だけ実行される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "この性質を利用して、モジュールレベルの変数の初期化や設定の読み込みなどが行われます。",
        "category": "モジュール",
        "difficulty": "easy"
    },

    {
        "question_text": "`a = [1, 2]; b = a; a.append(3)` とした場合、`b` の内容は `[1, 2]` のままである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`b = a` は参照の代入なので、`a` と `b` は同じリストオブジェクトを指します。`a` を変更すると `b` も `[1, 2, 3]` に変更されます。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "`sorted()` 関数は、元のリストを直接ソート（インプレースソート）する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`sorted()` はソート済みの「新しい」リストを返します。元のリストを直接変更するのは `.sort()` メソッドです。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "`x = 10; x += 1` と `y = [10]; y += [1]` は、どちらも新しいオブジェクトを生成する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`x += 1` は新しい整数オブジェクトを生成して再代入しますが、リストに対する `+=` はインプレースで（その場で）元のリストオブジェクトを変更します。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "タプル `my_tuple = ([1], [2])` があります。`my_tuple[0].append(3)` という操作は `TypeError` を発生させる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "タプル自体はイミュータブル（不変）ですが、その要素であるリストはミュータブル（可変）です。この操作はリストを変更するだけなので成功し、`my_tuple` は `([1, 3], [2])` となります。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "関数のデフォルト引数 `def func(arg=[])` は、関数が呼び出されるたびに新しい空のリストが作成される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "デフォルト引数は関数が「定義」された時に一度だけ評価されます。そのため、すべての呼び出しで同じリストオブジェクトが共有されてしまいます。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "`1.1 + 2.2 == 3.3` は `True` と評価される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "浮動小数点数は2進数で正確に表現できないため、誤差が生じます。この比較は `False` となります。浮動小数点数の比較には `math.isclose()` を使うべきです。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "`is` 演算子と `==` 演算子は、常に同じ結果を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`is` は同一性（同じオブジェクトか）、`==` は等価性（同じ値か）を比較します。`a = [1]; b = [1]` の場合、`a == b` は `True` ですが `a is b` は `False` です。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "`round(2.5)` の結果は `3` である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "Python 3では、ちょうど中間の値は「偶数への丸め」が行われるため、結果は `2` になります。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "空の集合を作成するには `my_set = {}` と書く。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`{}` は空の「辞書」を作成します。空の集合を作成するには `my_set = set()` と書く必要があります。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "ジェネレータは、一度すべての要素を消費すると、再度 `for` ループで使うことはできない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "ジェネレータはイテレータであり、要素を一度しか生成できません。再度使いたい場合は、ジェネレータをもう一度作り直す必要があります。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "文字列の `.find()` メソッドは、部分文字列が見つからない場合に `KeyError` を発生させる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`.find()` は見つからない場合に `-1` を返します。例外を発生させるのは `.index()` メソッドです。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "Python 2では `xrange()` という関数がありましたが、Python 3の `range()` はPython 2の `xrange()` と同様のメモリ効率の良い動作をします。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "Python 3の `range()` は、実際にすべての数値をメモリ上に作るのではなく、必要に応じて数値を生成するオブジェクトを返します。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "クラス `A` があり、`a1 = A(); a2 = A()` とした場合、`a1` のインスタンス変数を変更すると `a2` の同じ名前のインスタンス変数も変更される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "インスタンス変数は各インスタンスに固有のものです。変更が共有されるのはクラス変数です。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "`a = 1; b = 1` とした場合、`a is b` は常に `True` である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "CPythonの実装では、-5から256までの小さな整数はキャッシュされているため `True` になりますが、これは保証された挙動ではありません。より大きな整数では `False` になる可能性があります。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "スライス `my_list[1:1]` は、リストのインデックス1の要素を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "開始インデックスと終了インデックスが同じスライスは、空のリスト `[]` を返します。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "論理演算子 `or` は、常に `True` または `False` のブール値を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`or` は短絡評価を行い、最後に評価したオブジェクトそのものを返します。例えば `'a' or 'b'` は `'a'` を、`0 or 5` は `5` を返します。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `global` キーワードは、関数の中からグローバル変数を「読み取る」ために必要である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "グローバル変数の読み取りはキーワードなしで可能です。`global` が必要なのは、グローバル変数に「書き込み（代入）」する場合です。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "`zip(list_a, list_b)` は、2つのリストをペアにした「リスト」を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`zip` はリストではなく、`zip` オブジェクトという「イテレータ」を返します。結果をリストとして得たい場合は `list(zip(...))` と変換する必要があります。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "正規表現 `re.match('a', 'bca')` はマッチに成功する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`re.match()` は文字列の「先頭」でしかマッチを試みません。文字列の任意の位置で検索するには `re.search()` を使います。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "辞書は順序を保持しないため、Python 3.6以前のバージョンではキーを追加した順序で取り出せるとは限らなかった。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "Python 3.7以降では、辞書が挿入順序を保持することが言語仕様として保証されました（CPython 3.6では実装の詳細として順序が保持されていました）。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "すべてのオブジェクトは、`bool()` 関数で評価すると `True` または `False` のどちらかになる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`0` や空のコンテナなど一部のオブジェクトが `False` と評価され、それ以外はすべて `True` と評価されます。これを「真偽値テスト」と呼びます。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "`set.union()` は元の集合を変更し、`set.update()` は新しい集合を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "逆です。`.union()` (または `|` 演算子) が新しい集合を返し、`.update()` (または `|=` 演算子) が元の集合をインプレースで変更します。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `os` モジュールと `os.path` モジュールは同じものである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`os.path` は `os` モジュールの中のサブモジュールで、パス文字列の操作に特化した関数（`join`, `split`, `exists`など）を提供します。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "`int()` 関数は、任意の文字列を整数に変換できる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`int()` は数値として解釈できる文字列（例: `'123'`, `'-5'`）しか変換できません。`'hello'` のような文字列を渡すと `ValueError` が発生します。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "ファイルモード `'r+'` は、ファイルの読み込みと「追記」の両方を可能にする。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`'r+'` は読み込みと「書き込み（上書き）」を可能にします。ファイルポインタは先頭に置かれます。読み込みと「追記」を行うのは `'a+'` モードです。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "`if x:` という条件式は `if x is not None:` と常に同じ意味である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`if x:` は `x` の真偽値テストを行います。`0` や `''` (空文字列) や `[]` (空リスト) も `False` と評価されますが、これらは `None` ではありません。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonでは、関数もオブジェクトの一種である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "そのため、関数を変数に代入したり、リストの要素にしたり、他の関数の引数として渡したりすることができます。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "スレッドのロックを獲得するには `.lock()`、解放するには `.unlock()` メソッドを使う。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "ロックの獲得は `.acquire()`、解放は `.release()` メソッドで行います。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `async` / `await` 構文は、コードを複数のCPUコアで並列に実行させるためのものである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`async`/`await` は、単一のスレッド内でI/O待ちなどの処理を効率的に切り替えて「並行」処理を行うためのものです。CPUの並列実行には `multiprocessing` モジュールを使います。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "`__` (ダブルアンダースコア) で始まるメソッドは、Pythonによって特別な意味を持つことが多く、「マジックメソッド」と呼ばれる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`__init__`, `__str__`, `__add__` などがあり、これらを実装することで、クラスのインスタンスがPythonの組み込みの振る舞い（演算子など）を模倣できるようになります。",
        "category": "クラス",
        "difficulty": "easy"
    },
    {
        "question_text": "Pydanticは、Pythonの型ヒントをランタイム（実行時）で強制し、データのバリデーションを行うライブラリである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "通常の型ヒントは静的解析ツール向けですが、Pydanticはそれを実行時に活用して、データの正しさを保証します。",
        "category": "ライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonのパッケージを管理する `pip` は、`Python Install Packages` の略である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "公式ドキュメントなどでは再帰的頭字語として `Pip Installs Packages` と説明されることもありますが、元々はこの名前でした。",
        "category": "エコシステム",
        "difficulty": "easy"
    },
    {
        "question_text": "`sys.exit()` を呼び出すと、プログラムは即座に終了し、`finally` ブロックは実行されない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`sys.exit()` は `SystemExit` という例外を送出します。`finally` ブロックは、この例外が発生しても実行されます。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `decimal` モジュールは、`float` よりも高速な計算を提供する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`decimal` は正確な10進数計算を提供しますが、その分 `float` よりも計算速度は遅くなります。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "`.pyi` ファイルは、Pythonインタプリタによって直接実行されることを意図している。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`.pyi` (スタブファイル) は、実装を含まず、静的型チェッカ（mypyなど）が型情報を読み取るためにだけ使われます。",
        "category": "型ヒント",
        "difficulty": "easy"
    },
    {
        "question_text": "クラスの `__slots__` を定義すると、インスタンスの属性アクセスが少し高速化される可能性がある。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "主な目的はメモリ削減ですが、`__dict__` を経由せずに直接メモリアドレスにアクセスできるため、属性アクセスが高速化されるという副次的な効果もあります。",
        "category": "クラス",
        "difficulty": "easy"
    },
    {
        "question_text": "`a, b = b, a` という構文は、変数 `a` と `b` の値を一時変数なしで交換するイディオムである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "右辺のタプル `(b, a)` が先に評価され、その結果が左辺の変数にアンパッキングされるため、値がうまく交換されます。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "`lambda` 関数の中では、変数の代入文（例: `x = 5`）を書くことができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "ラムダ関数の本体には、単一の「式」しか書くことができません。代入は「文」なので、ラムダの中には書けません。（Python 3.8のセイウチ演算子 `:=` は例外です）",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "`json.dumps()` は、PythonのタプルをJSONの配列（リスト）としてシリアライズする。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "JSONにはタプル型がないため、PythonのタプルはJSONの配列（`[]`で囲まれたもの）に変換されます。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "`'a' < 'B'` の評価結果は `True` である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "文字列の比較は、文字のUnicodeコードポイントの順序で行われます。ASCIIコードでは、大文字 (`A`-`Z`) は小文字 (`a`-`z`) よりも前に（つまり小さく）配置されています。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `deque` は `collections` モジュールからインポートする必要がある。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`deque` は両端での追加・削除が高速なリストライクなデータ構造で、`from collections import deque` として使います。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "`open()` 関数のエンコーディングのデフォルトは、常に `UTF-8` である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "エンコーディングのデフォルトはOSに依存します（例: Windowsでは `cp932` になることがある）。そのため、特にテキストファイルを扱う際は `encoding='utf-8'` と明示的に指定することが強く推奨されます。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "`@classmethod` で修飾されたメソッドは、インスタンスからも呼び出すことができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "インスタンスから呼び出した場合でも、第一引数にはインスタンス(`self`)ではなく、そのインスタンスのクラス(`cls`)が渡されます。",
        "category": "クラス",
        "difficulty": "easy"
    },
    {
        "question_text": "`os.system('command')` は、コマンドの実行結果（標準出力）を文字列として返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`os.system()` はコマンドの終了ステータスコード（通常は成功で0）を返します。標準出力を取得するには `subprocess` モジュールを使うべきです。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "NumPyの `ndarray` は、異なるデータ型の要素を同じ配列の中に混在させることができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "`ndarray` の大きな特徴は、すべての要素が同じ型であることです。これにより、メモリレイアウトが効率的になり、高速な計算が可能になります。",
        "category": "NumPy",
        "difficulty": "easy"
    },
    {
        "question_text": "`try...except Exception as e:` と書くと、`SystemExit` や `KeyboardInterrupt` を除くほとんどの例外を捕捉できる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これらの例外は `BaseException` を直接継承しているため、`except Exception:` では捕捉されません。これにより、Ctrl+Cなどでプログラムを意図的に終了させるのを妨げません。",
        "category": "例外処理",
        "difficulty": "easy"
    },
    {
        "question_text": "`__init__.py` ファイルは、そのディレクトリがPythonのパッケージであることを示すために使われる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "このファイルは空でも構いません。Python 3.3以降では、暗黙的な名前空間パッケージとして `__init__.py` がなくてもパッケージとして認識されるようになりましたが、互換性のために置くのが一般的です。",
        "category": "エコシステム",
        "difficulty": "easy"
    },
    {
        "question_text": "ミュータブルなオブジェクトは、関数の引数として渡されると、関数内でそのオブジェクトが変更される可能性がある。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "Pythonでは引数は参照渡し（正確には「参照の代入渡し」）なので、関数は呼び出し元のオブジェクトと同じものを参照します。関数内でリストの `.append()` などを呼び出すと、呼び出し元のリストも変更されます。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "WebフレームワークFastAPIは、非同期処理を標準でサポートしている。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "FastAPIはASGI (Asynchronous Server Gateway Interface) に基づいており、`async def` を使って非常に高パフォーマンスな非同期APIを簡単に構築できます。",
        "category": "ライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "正規表現 `r'a.b'` は、文字列 `'a\\nb'` にマッチする。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "デフォルトでは、`.` (ドット) は改行文字 `\\n` 以外の任意の1文字にマッチします。改行にもマッチさせたい場合は `re.DOTALL` フラグを使います。",
        "category": "正規表現",
        "difficulty": "easy"
    },
    {
        "question_text": "`b'hello'` というリテラルは、文字列ではなくバイト列オブジェクトを作成する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "プレフィックス `b` を付けることで、バイナリデータを表現する `bytes` 型のオブジェクトを作成します。",
        "category": "データ型",
        "difficulty": "easy"
    },
    {
        "question_text": "`type(lambda: None)` は `<class 'function'>` を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "ラムダ式は、`def` で定義された関数と同じ `function` 型のオブジェクトを生成します。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "`*` を単独で関数の引数に使うと、それ以降の引数をキーワード専用にすることができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`def func(a, *, b):` とすると、`b` は `func(1, b=2)` のようにキーワード引数としてのみ渡すことができます。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `math.fsum()` は、`sum()` よりも浮動小数点数の合計をより正確に計算する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`fsum()` は、計算の途中で失われる精度を追跡するアルゴリズムを使っており、情報落ちによる誤差を最小限に抑えます。",
        "category": "モジュール",
        "difficulty": "easy"
    },
    {
        "question_text": "Matplotlibの `pyplot` は、ステートフルなインターフェースである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`plt.plot()` などの関数は、現在アクティブなFigureやAxesといった「状態」を暗黙的に変更します。これは手軽ですが、複雑なグラフではオブジェクト指向インターフェースの方が管理しやすくなります。",
        "category": "Matplotlib",
        "difficulty": "easy"
    },
    {
        "question_text": "デコレータは、複数の関数に対して同じ前処理や後処理を適用するのに便利である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "ロギング、実行時間の計測、アクセス制御など、横断的な関心事をデコレータとして実装することで、コードの重複を減らし、保守性を高めることができます。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "Pandasで `df.dropna()` を実行すると、元のDataFrame `df` 自体が変更される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "デフォルトでは、`dropna()` は欠損値を含む行を削除した「新しい」DataFrameを返します。元のDataFrameを直接変更するには `inplace=True` を指定する必要があります。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "標準ライブラリ `typing` は、静的型チェッカのためのヒントを提供するが、Pythonの実行時の動作には直接影響しない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "型ヒントは主に `mypy` などの静的解析ツールによってコードの品質を向上させるために使われ、CPythonインタプリタ自体は（Pydanticなどのライブラリを使わない限り）型を強制しません。",
        "category": "型ヒント",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonでは、クラスを動的に（コードの実行中に）作成することができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`type()` を3引数で呼び出す `MyClass = type('MyClass', (object,), {})` のような方法で、動的にクラスオブジェクトを生成できます。",
        "category": "クラス",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `walrus` オペレータは `:=` である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "コロンとイコールがセイウチの目と牙に似ていることからこの愛称が付きました。代入式を作成します。",
        "category": "演算子",
        "difficulty": "easy"
    },
    {
        "question_text": "Python 3.9で導入された `|` 演算子は、2つの辞書をマージするために使える。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`d1 | d2` は、2つの辞書を結合した新しい辞書を返します。同じキーが存在する場合、右側の辞書の値が優先されます。",
        "category": "演算子",
        "difficulty": "easy"
    },
    {
        "question_text": "すべてのイテラブルオブジェクトはイテレータである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "イテラブル（リストなど）は `__iter__` メソッドを持ち、イテレータを返すことができます。イテレータは `__next__` メソッドを持ち、値を一つずつ生成します。イテレータはイテラブルですが、その逆は真ではありません。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "`with` ステートメントは、複数のコンテキストマネージャをカンマで区切って同時に管理できる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`with open('a') as f1, open('b') as f2:` のように書くことで、ネストを深くせずに複数のリソースを安全に扱えます。",
        "category": "ファイル操作",
        "difficulty": "easy"
    },
    {
        "question_text": "ORマッパー（ORM）は、オブジェクト指向のクラスとリレーショナルデータベースのテーブルとの間の変換を自動化する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "SQLAlchemyやDjango ORMなどが代表的で、これによりプログラマはSQLを直接書かずに、Pythonオブジェクトを通してデータベースを操作できます。",
        "category": "データベース",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `do...while` ループは、ループ本体が少なくとも一度は実行されることを保証する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "Pythonには `do...while` ループは存在しません。同様の挙動は `while True: ... if not condition: break` のようなイディオムで実現します。",
        "category": "ひっかけ",
        "difficulty": "easy"
    },
    {
        "question_text": "`mmap` モジュールは、巨大なファイルをメモリにすべて読み込むことなく、配列のようにアクセスする仕組みを提供する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "メモリマップドファイルを利用すると、OSの仮想記憶システムを介してファイルの内容に効率的にアクセスできます。",
        "category": "モジュール",
        "difficulty": "easy"
    },

    {
        "question_text": "Pythonで、変数に値を代入する演算子は `=` である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`=` は代入演算子です。例えば `x = 5` のように使います。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの文字列は一度作成すると変更できない（イミュータブルである）。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "Pythonの文字列はイミュータブルなオブジェクトであり、一度作成するとその内容を変更することはできません。",
        "category": "データ型",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonのリストのインデックスは1から始まる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。Pythonのリストのインデックスは0から始まります。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの`if`文の条件式を囲む括弧 `()` は省略できない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。Pythonの`if`文の条件式を囲む括弧は省略可能です。",
        "category": "制御構文",
        "difficulty": "easy"
    },
    {
        "question_text": "`for` ループは、指定した回数だけ処理を繰り返すためにのみ使用される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。`for` ループはリストやタプルなどのイテラブルなオブジェクトの要素を順番に取り出して処理を繰り返すためにも使用されます。",
        "category": "制御構文",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの関数を定義するには `function` キーワードを使用する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。Pythonの関数は `def` キーワードを使用して定義します。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonでは、関数の引数にデフォルト値を与えることができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "関数の引数にデフォルト値を与えることで、引数を省略した場合にそのデフォルト値が使用されます。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonのクラスのメソッドの第一引数は、そのインスタンス自身を表す `self` である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "インスタンスメソッドの第一引数には、そのインスタンスへの参照が自動的に渡されます。慣例的に `self` という名前が使われます。",
        "category": "オブジェクト指向",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonには、クラスの継承という概念は存在しない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。Pythonはオブジェクト指向言語であり、クラスの継承をサポートしています。",
        "category": "オブジェクト指向",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの標準ライブラリをインポートするには `include` キーワードを使用する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。モジュールをインポートするには `import` キーワードを使用します。",
        "category": "モジュールとライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonのリストとタプルはどちらもミュータブル（変更可能）である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。リストはミュータブルですが、タプルはイミュータブル（変更不可能）です。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの辞書型は、キーと値のペアを格納するデータ構造である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "辞書はキーを使って値にアクセスすることができます。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `while` ループは、条件式が `True` の間、処理を繰り返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`while` 文は指定された条件が真である限り、ブロック内のコードを繰り返し実行します。",
        "category": "制御構文",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `break` 文は、現在のループを中断し、次の繰り返しに進む。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。`break` 文はループ全体を終了させます。次の繰り返しに進むのは `continue` 文です。",
        "category": "制御構文",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonでは、`try...except` ブロックを使って例外処理を行うことができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`try` ブロック内のコードでエラーが発生した場合、`except` ブロックでそれを補足して処理することができます。",
        "category": "エラー処理",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `lambda` 式は、無名の関数を作成するために使用される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`lambda` を使うと、小さな単一の式からなる匿名関数を簡潔に定義できます。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `//` 演算子は、浮動小数点数の除算を行う。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。`//` 演算子は整数の除算（切り捨て除算）を行い、結果は整数になります。浮動小数点数の除算は `/` 演算子を使います。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `**` 演算子は、べき乗を計算する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "例えば `2 ** 3` は `8` となります。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `and` `or` `not` は論理演算子である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これらの演算子はブール値に対する論理演算を行います。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの文字列を複数行にわたって記述するには、シングルクォーテーションを3つ `'''` またはダブルクォーテーションを3つ `\"\"\"` で囲む。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これにより、改行を含む文字列を直接記述することができます。",
        "category": "データ型",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `len()` 関数は、文字列やリストなどのオブジェクトの長さを返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "例えば `len(\"hello\")` は `5` を返します。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `range(5)` は `[1, 2, 3, 4, 5]` というリストを生成する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。`range(5)` は `0` から `4` までの連続した数値を生成します。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `append()` メソッドは、リストの先頭に要素を追加する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。`append()` メソッドはリストの末尾に要素を追加します。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `pop()` メソッドは、リストから指定したインデックスの要素を削除し、その要素を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "インデックスを指定しない場合は、末尾の要素を削除して返します。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの辞書型のキーには、リストを使用することができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。辞書のキーはイミュータブル（変更不可能）なオブジェクトでなければならず、リストはミュータブル（変更可能）なためキーとして使用できません。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの集合（set）は、重複する要素を持つことができない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "集合は順序を持たず、重複した要素を格納することはできません。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `pass` 文は、何も処理を行わない文である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "文法的に文が必要だが、何も処理をしたくない場合に使用されます。",
        "category": "制御構文",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonでは、クラスのコンストラクタは `__init__` という名前で定義される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "この特殊メソッドは、クラスのインスタンスが生成される際に呼び出されます。",
        "category": "オブジェクト指向",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonのプライベート変数は、変数名の先頭にアンダースコアを2つ `__` つけることで定義できる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これにより、クラスの外部から直接アクセスすることが難しくなります。",
        "category": "オブジェクト指向",
        "difficulty": "easy"
    },
    {
        "question_text": "`math` モジュールは、Pythonの標準ライブラリに含まれている。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`import math` とすることで、数学的な計算を行うための様々な関数を利用できます。",
        "category": "モジュールとライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `is` 演算子は、2つの変数が同じオブジェクトを参照しているかどうかを判定する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "値が同じかどうかを比較する `==` とは異なります。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `in` 演算子は、ある要素がシーケンス（リストや文字列など）に含まれているかどうかを判定する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "例えば `\"a\" in \"apple\"` は `True` を返します。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `global` キーワードは、関数内でグローバル変数を変更するために使用される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "このキーワードがないと、関数内でグローバル変数と同じ名前のローカル変数が作成されてしまいます。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "リスト内包表記は、既存のリストから新しいリストを生成するための簡潔な方法である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`[x * 2 for x in range(5)]` のように記述できます。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonのジェネレータは、イテレータを生成するための簡単な方法であり、一度にすべての値をメモリに保持しない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`yield` キーワードを使うことでジェネレータ関数を定義でき、メモリ効率の良いプログラミングが可能です。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonのデコレータは、既存の関数やメソッドに機能を追加するために使用される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`@` 記号を使って関数に適用します。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "`pip` は、Pythonのパッケージをインストールおよび管理するためのツールである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "Python Package Index (PyPI) からパッケージをインストールする際によく使用されます。",
        "category": "ツール",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonでは、多重継承はサポートされていない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。Pythonは複数のクラスから継承する多重継承をサポートしています。",
        "category": "オブジェクト指向",
        "difficulty": "easy"
    },
    {
        "question_text": "マジックメソッド（特殊メソッド）は、アンダースコア2つで囲まれた名前を持つ。例：`__add__`",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これらのメソッドを定義することで、`+` 演算子などの組み込みの振る舞いをカスタマイズできます。",
        "category": "オブジェクト指向",
        "difficulty": "easy"
    },
    {
        "question_text": "ファイルを開くには `open()` 関数を使用し、ファイルを閉じるには `close()` メソッドを使用する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`with open(...) as f:` 構文を使うと、ブロックを抜ける際に自動的にファイルが閉じられるため推奨されます。",
        "category": "ファイル操作",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `str()` 関数は、オブジェクトを文字列に変換する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "数値などを文字列として扱いたい場合に使用します。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `int()` 関数は、文字列や浮動小数点数を整数に変換する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "ただし、変換できない文字列を渡すと `ValueError` が発生します。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `float()` 関数は、文字列や整数を浮動小数点数に変換する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `input()` 関数は、ユーザーからの入力を文字列として受け取る。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "受け取った入力は常に文字列型になるため、数値として扱いたい場合は型変換が必要です。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonのコメントは `#` 記号で始まる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`#` からその行の終わりまでがコメントとして扱われます。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonのインデントは、コードの見た目を整えるためだけのもので、プログラムの動作には影響しない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。Pythonではインデントがコードのブロック構造を定義するため、非常に重要です。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonでは、変数を使用する前に型を宣言する必要がある。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。Pythonは動的型付け言語であり、変数に値を代入した時点で型が自動的に決まります。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `else` 節は `if` 文と組み合わせてしか使えない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。`else` 節は `for` ループや `while` ループ、`try...except` ブロックと組み合わせて使うこともできます。",
        "category": "制御構文",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonのスライス表記 `[1:3]` は、インデックス1, 2, 3の要素を取得する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。スライス表記 `[start:end]` では `start` から `end-1` までの要素を取得します。したがって `[1:3]` はインデックス1と2の要素を取得します。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "`None` はPythonにおけるnull値を表す特別な定数である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "値が存在しないことを示すために使われます。",
        "category": "データ型",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `sorted()` 関数は、元のリストを直接ソートする。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。`sorted()` 関数はソートされた新しいリストを返します。元のリストを直接ソートするのは `sort()` メソッドです。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "辞書からキーと値のペアを削除するには `remove()` メソッドを使用する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。辞書からキーと値のペアを削除するには `del` 文または `pop()` メソッドを使用します。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "`F-string` (フォーマット済み文字列リテラル) は、文字列の中に変数や式を埋め込むための便利な方法である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "文字列の前に `f` を付け、`{}` の中に変数名などを記述します。",
        "category": "データ型",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonでは、関数はオブジェクトとして扱うことができ、変数に代入したり他の関数の引数として渡したりできる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これはPythonが第一級関数をサポートしていることを意味します。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "`sys` モジュールを使うと、Pythonインタプリタが使用する設定や関数にアクセスできる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "例えば、コマンドライン引数は `sys.argv` で取得できます。",
        "category": "モジュールとライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "`os` モジュールは、オペレーティングシステムに依存する機能を提供し、ファイルシステムの操作などを行うことができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "ディレクトリの作成、ファイル名の変更、パスの操作などが可能です。",
        "category": "モジュールとライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "`datetime` モジュールは、日付や時刻を扱うために使用される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "現在の日時を取得したり、日付の計算を行ったりすることができます。",
        "category": "モジュールとライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "`random` モジュールは、暗号学的に安全な乱数を生成するために常に推奨される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。`random` モジュールは一般的なシミュレーションなどには適していますが、セキュリティが重要な用途には `secrets` モジュールを使用するべきです。",
        "category": "モジュールとライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `True` と `False` は、それぞれ整数 `1` と `0` として扱うことができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`True + True` は `2` となります。",
        "category": "データ型",
        "difficulty": "easy"
    },
    {
        "question_text": "クラス変数とインスタンス変数は同じものである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。クラス変数はそのクラスの全てのインスタンスで共有されますが、インスタンス変数は各インスタンスに固有のものです。",
        "category": "オブジェクト指向",
        "difficulty": "easy"
    },
    {
        "question_text": "静的メソッドは `@staticmethod` デコレータを使って定義され、インスタンスやクラスへのアクセスが不要なメソッドである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`self` や `cls` を引数に取りません。",
        "category": "オブジェクト指向",
        "difficulty": "easy"
    },
    {
        "question_text": "クラスメソッドは `@classmethod` デコレータを使って定義され、第一引数としてクラス自身 (`cls`) を受け取る。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "インスタンスを生成せずにクラスに関連する操作を行いたい場合に使用されます。",
        "category": "オブジェクト指向",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `json` モジュールは、JSON形式のデータを扱うために使用される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "PythonのオブジェクトをJSON文字列に変換したり、その逆を行ったりすることができます。",
        "category": "モジュールとライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `raise` 文は、意図的に例外を発生させるために使用される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "特定のエラー条件をプログラムで明示的に示すことができます。",
        "category": "エラー処理",
        "difficulty": "easy"
    },
    {
        "question_text": "`*args` と `**kwargs` は、関数が可変長の引数を受け取ることを可能にする。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`*args` は位置引数をタプルとして、`**kwargs` はキーワード引数を辞書として受け取ります。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `assert` 文は、プログラムのデバッグを助けるためのものである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "条件が `False` の場合に `AssertionError` を発生させます。",
        "category": "エラー処理",
        "difficulty": "easy"
    },
    {
        "question_text": "docstring（ドキュメンテーション文字列）は、関数やクラスなどの定義の直後に置かれる文字列リテラルである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "そのオブジェクトの説明を記述するために使われ、`help()` 関数などで参照できます。",
        "category": "その他",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `__name__` 変数は、モジュールが直接実行された場合に `\"__main__\"` という値を持つ。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これにより、モジュールがインポートされた場合と直接実行された場合で処理を分けることができます。",
        "category": "モジュールとライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonでは、文字列の連結に `+` 演算子を使用できる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`\"hello\" + \" \" + \"world\"` は `\"hello world\"` となります。",
        "category": "データ型",
        "difficulty": "easy"
    },
    {
        "question_text": "タプルアンパッキングを使うと、タプルの各要素を複数の変数に一度に代入できる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "例えば `x, y = (1, 2)` のように使います。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `isinstance()` 関数は、オブジェクトが指定されたクラスのインスタンスであるかどうかを判定する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "継承関係も考慮されます。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `super()` 関数は、親クラスのメソッドを呼び出すために使用される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "オーバーライドしたメソッド内から親クラスの同じメソッドを呼び出す際などに使われます。",
        "category": "オブジェクト指向",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `bytes` 型は、イミュータブルなバイトシーケンスである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "ミュータブルなバイトシーケンスは `bytearray` 型です。",
        "category": "データ型",
        "difficulty": "easy"
    },
    {
        "question_text": "`any()` 関数は、イテラブルの要素のいずれかが `True` であれば `True` を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "すべての要素が `False` の場合のみ `False` を返します。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "`all()` 関数は、イテラブルの要素のいずれかが `False` であれば `False` を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "すべての要素が `True` の場合のみ `True` を返します。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "仮想環境 (virtual environment) は、プロジェクトごとに独立したPython環境を作成するための仕組みである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "プロジェクト間の依存関係の衝突を防ぐのに役立ちます。",
        "category": "ツール",
        "difficulty": "easy"
    },
    {
        "question_text": "`PEP 8` は、Pythonの公式なスタイルガイドである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "読みやすく一貫性のあるコードを書くための規約がまとめられています。",
        "category": "その他",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの三項演算子の構文は `condition ? value_if_true : value_if_false` である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。Pythonの三項演算子（条件式）の構文は `value_if_true if condition else value_if_false` です。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `eval()` 関数は、文字列をPythonの式として評価し実行する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "ただし、信頼できないソースからの文字列を `eval()` に渡すことはセキュリティ上のリスクがあります。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "辞書の `get()` メソッドは、キーが存在しない場合に `KeyError` を発生させる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。`get()` メソッドはキーが存在しない場合にデフォルト値（指定がなければ `None`）を返します。`KeyError` を発生させるのは `[]` でアクセスした場合です。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonでは、メソッドのオーバーロード（同じ名前で引数の型や数が異なるメソッドを複数定義すること）が直接サポートされている。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。Pythonでは、同じ名前でメソッドを定義すると、後から定義されたものが前のものを上書きします。デフォルト引数や可変長引数を使って同様の機能を実現します。",
        "category": "オブジェクト指向",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `zip()` 関数は、複数のイテラブルから要素をまとめてタプルにするイテレータを返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "最も短いイテラブルの長さに合わせて処理が止まります。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `enumerate()` 関数は、イテラブルの要素とそのインデックスをペアにしたイテレータを返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "ループ内でインデックスと要素の両方が必要な場合に便利です。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `map()` 関数は、関数とイテラブルを受け取り、イテラブルの各要素に関数を適用した結果を返すイテレータを生成する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `filter()` 関数は、関数とイテラブルを受け取り、関数が `True` を返す要素のみを抽出するイテレータを生成する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `GIL` (Global Interpreter Lock) は、一度に複数のネイティブスレッドがPythonバイトコードを実行することを防ぐための排他ロックである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これにより、CPythonではマルチスレッドプログラムがCPUバウンドなタスクで必ずしも高速化しない原因となっています。",
        "category": "その他",
        "difficulty": "easy"
    },
    {
        "question_text": "抽象基底クラス (ABC) は、`abc` モジュールを使って作成できる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "共通のインターフェースを定義するために使用されます。",
        "category": "オブジェクト指向",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `collections.deque` は、リストよりも両端での要素の追加や削除が高速なデータ構造である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "キューやスタックを実装するのに適しています。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "`pathlib` モジュールは、ファイルシステムのパスをオブジェクト指向的に扱うためのモダンな方法を提供する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "従来の `os.path` よりも直感的で使いやすいとされています。",
        "category": "モジュールとライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "`requests` は、HTTPリクエストを簡単に行うためのPythonの標準ライブラリである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。`requests` は非常に人気のあるサードパーティ製のライブラリであり、標準ライブラリではありません。別途インストールが必要です。",
        "category": "モジュールとライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `finally` 節は、例外が発生したかどうかに関わらず、`try...except` ブロックの最後に必ず実行される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "リソースの解放など、後片付け処理を記述するのに適しています。",
        "category": "エラー処理",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの文字列の `strip()` メソッドは、文字列の途中にある空白文字をすべて取り除く。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。`strip()` メソッドは文字列の先頭と末尾にある空白文字を取り除きます。",
        "category": "データ型",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `id()` 関数は、オブジェクトのメモリ上のアドレスを返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "オブジェクトの一意な識別子として利用できます。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `type()` 関数は、オブジェクトの型を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `f-string` 内で `=` を変数の後につけると、変数名とその値を表示することができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "例えば `f'{x=}'` は `x=5` のような文字列になります (xが5の場合)。デバッグに便利です。",
        "category": "データ型",
        "difficulty": "easy"
    },
    {
        "question_text": "PythonのWalrus演算子 `:=` は、式の中で変数に値を代入することができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "Python 3.8で導入され、コードをより簡潔にすることができます。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonでは、数値の間にアンダースコア `_` を入れて桁区切りとして使うことができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`1_000_000` は `1000000` と同じです。可読性の向上に役立ちます。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `__slots__` をクラスで定義すると、インスタンスが持つことができる属性を制限し、メモリ使用量を削減できる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "大量のインスタンスを生成する場合に効果的です。",
        "category": "オブジェクト指向",
        "difficulty": "easy"
    },
    {
        "question_text": "`yield from` 構文は、別のジェネレータやイテラブルに処理を委譲するために使われる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "ジェネレータをネストする際にコードを簡潔にすることができます。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `asyncio` は、非同期I/Oを扱うための標準ライブラリである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`async/await` 構文と共に使用し、効率的な並行処理を実現します。",
        "category": "モジュールとライブラリ",
        "difficulty": "easy"
    },

    {
        "question_text": "Pythonの `re` モジュールの `match()` 関数は、文字列の任意の位置からパターンがマッチするかどうかを調べる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。文字列の先頭からパターンがマッチするかを調べるのが `match()` 関数です。任意の位置から調べるのは `search()` 関数です。",
        "category": "モジュールとライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "コンテキストマネージャを自作するには、クラスに `__enter__` と `__exit__` メソッドを実装する必要がある。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`with` 文で使用できるオブジェクトを作成するためのプロトコルです。",
        "category": "オブジェクト指向",
        "difficulty": "easy"
    },
    {
        "question_text": "`\"-\".join([\"a\", \"b\", \"c\"])` の実行結果は `\"a-b-c-\"` である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。実行結果は `\"a-b-c\"` となります。`join()` メソッドは要素の間にのみ区切り文字を挿入します。",
        "category": "データ型",
        "difficulty": "easy"
    },
    {
        "question_text": "`1 < x < 10` という式は、Pythonでは `(1 < x) and (x < 10)` と同じ意味になる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "Pythonでは比較演算子をこのように連鎖させて記述することができます。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの型ヒントは、プログラムの実行時に自動的に型チェックを行うための機能である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。型ヒントは主に静的解析ツールやIDEがコードの可読性や品質を向上させるために利用するもので、実行時の型強制力はありません。",
        "category": "その他",
        "difficulty": "easy"
    },
    {
        "question_text": "ファイルを開く際のモード `'a'` は、ファイルが存在しない場合にエラーとなる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。モード `'a'` (追記) は、ファイルが存在しない場合には新規に作成します。",
        "category": "ファイル操作",
        "difficulty": "easy"
    },
    {
        "question_text": "`del my_list[1:4]` は、リスト `my_list` のインデックス1, 2, 3の要素を削除する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "スライス表記に対して `del` を使うことで、複数の要素を一度に削除できます。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "`collections.Counter` は、ハッシュ可能なオブジェクトをカウントするための辞書のサブクラスである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "要素をキー、その出現回数を値とする辞書を効率的に作成できます。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "`unittest` は、Pythonで単体テストを書くためのサードパーティ製ライブラリである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。`unittest` はPythonの標準ライブラリに含まれています。",
        "category": "モジュールとライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "`nonlocal` キーワードは、関数内でグローバル変数を変更するために使用する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。`nonlocal` は、ネストされた関数内で、グローバルスコープではなく、直近の（ローカルでもグローバルでもない）外側のスコープの変数を変更するために使います。グローバル変数を変更するのは `global` です。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "タプルの中にリストを入れることはできない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。タプルはイミュータブルですが、その要素としてリストなどのミュータブルなオブジェクトを持つことは可能です。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "タプルの中にあるリストの要素を変更しても、タプル自体は変更されていないと見なされる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "タプルが保持しているのはリストへの参照であり、その参照自体は変わらないため、タプルはイミュータブルな性質を保っています。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "`pickle` モジュールを使えば、Pythonのどのようなオブジェクトでもシリアライズ（バイト列化）できる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。ファイルハンドルやネットワーク接続など、シリアライズできないオブジェクトも存在します。",
        "category": "モジュールとライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "`set` 型のオブジェクトを `set` の要素にすることはできない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`set` はミュータブル（変更可能）であるため、ハッシュ化できず、`set` の要素にはなれません。イミュータブルな `frozenset` なら要素にできます。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "`frozenset` は、要素の追加や削除ができないイミュータブルな集合である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "イミュータブルなため、辞書のキーや集合の要素として使用できます。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "`__init__.py` という空のファイルは、そのディレクトリがPythonのパッケージであることを示すために常に必要である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。Python 3.3以降では、`__init__.py` がなくてもディレクトリをパッケージとして扱える「名前空間パッケージ」が導入されましたが、互換性や明示性のために配置することが依然として一般的です。",
        "category": "モジュールとライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "関数の引数として `*` を単独で使うと、それ以降の引数はキーワード専用引数となる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "例えば `def func(a, *, b):` のように定義すると、`b` は `b=value` のようにキーワードを指定して渡す必要があります。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "`dict.keys()` が返すオブジェクトはリストである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。`dict.keys()` は、辞書のキーのビューオブジェクトを返します。これは元の辞書の変更を動的に反映しますが、リストではありません。リストにするには `list(d.keys())` のように変換が必要です。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの文字列はUnicodeをネイティブでサポートしている。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "Python 3では、文字列はデフォルトでUnicode文字列として扱われます。",
        "category": "データ型",
        "difficulty": "easy"
    },
    {
        "question_text": "`sys.exit()` は、Pythonスクリプトをどこからでも終了させることができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "この関数を呼び出すと `SystemExit` 例外が発生し、プログラムが終了します。",
        "category": "モジュールとライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonには `do-while` ループが存在する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。Pythonには `do-while` ループに相当する構文はありませんが、`while True` と `break` を使って同様の処理を実現できます。",
        "category": "制御構文",
        "difficulty": "easy"
    },
    {
        "question_text": "抽象メソッドを持つクラスは、インスタンス化することができない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`abc` モジュールを使って定義された抽象基底クラス (ABC) で、実装されていない抽象メソッドがある場合、そのクラスのインスタンスを生成しようとすると `TypeError` が発生します。",
        "category": "オブジェクト指向",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `time.sleep(1)` は、CPU時間を1秒間消費する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。`time.sleep(1)` は、プログラムの実行を1秒間中断（スリープ）させるだけで、CPUリソースを積極的に消費するわけではありません。",
        "category": "モジュールとライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "`[1, 2, 3] * 3` の結果は `[3, 6, 9]` である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。リストと整数の乗算は、リストの要素を繰り返します。結果は `[1, 2, 3, 1, 2, 3, 1, 2, 3]` となります。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonには、変数のスコープをブロックレベル（`if`文や`for`ループ内など）に限定する機能がある。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。Pythonのスコープは、主にローカル（関数内）、エンクロージング（ネストした関数）、グローバル、ビルトインの4種類であり、他の多くの言語のようなブロックレベルのスコープはありません。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "`is` 演算子は、`==` 演算子と常に同じ結果を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。`is` は2つの変数が同じオブジェクトを指しているか（同一性）を比較し、`==` は2つの変数の値が等しいか（等価性）を比較します。結果が異なる場合があります。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "`logging` モジュールは、`print()` 文よりも柔軟で高機能なログ出力機能を提供する標準ライブラリである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "ログレベルの設定、フォーマットのカスタマイズ、ファイルへの出力など、デバッグや運用に役立つ多くの機能を備えています。",
        "category": "モジュールとライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonでは、関数定義の中に関数定義をネストすることができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これにより、クロージャを作成したり、ヘルパー関数をカプセル化したりすることができます。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "`x += 1` は、常に `x = x + 1` と全く同じ動作をする。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。リストのようなミュータブルなオブジェクトの場合、`+=` (インプレース加算) はオブジェクト自体を変更しますが、`x = x + ...` は新しいオブジェクトを生成して再代入します。そのため、動作が異なる場合があります。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `decimal` モジュールは、2進浮動小数点数よりも正確な10進数の算術演算を提供する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "金融計算など、高い精度が求められる場合に `float` の代わりに使用されます。",
        "category": "モジュールとライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "メタクラスは、クラスのインスタンスを作成するための「設計図」である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。クラスのインスタンスを作成するための設計図は「クラス」自身です。メタクラスは、その「クラス」自体を作成するための設計図です。",
        "category": "オブジェクト指向",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの正規表現では、`?` は直前の文字が0回または1回出現することを示す量指定子である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "例えば、`colou?r` は `color` と `colour` の両方にマッチします。",
        "category": "モジュールとライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonでは、1つの `try` ブロックに対して複数の `except` ブロックを記述できる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これにより、異なる種類の例外に対してそれぞれ異なる処理を記述することができます。",
        "category": "エラー処理",
        "difficulty": "easy"
    },
    {
        "question_text": "`functools.lru_cache` デコレータは、関数の戻り値をメモ化（キャッシュ）して、同じ引数での再計算を高速化する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "再帰関数や、同じ引数で何度も呼び出される重い処理のパフォーマンスを向上させるのに役立ちます。",
        "category": "モジュールとライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "`argparse` は、コマンドライン引数をパースするためのサードパーティ製ライブラリである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。`argparse` はPythonの標準ライブラリです。",
        "category": "モジュールとライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "辞書内包表記を使って、既存の辞書から新しい辞書を生成できる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`{k: v*2 for k, v in my_dict.items()}` のように記述できます。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `...` (Ellipsis) オブジェクトは、主にNumPyなどのライブラリで多次元配列のスライスに使われるが、言語の構文としても存在する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`...` は単独のオブジェクトであり、型ヒントで未実装の関数本体を示すスタブとしても使われます。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "文字列の `split()` メソッドに引数を指定しない場合、連続する空白文字は1つの区切り文字として扱われる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "例えば `\"a  b   c\".split()` は `['a', 'b', 'c']` となります。",
        "category": "データ型",
        "difficulty": "easy"
    },
    {
        "question_text": "`hasattr(obj, 'name')` は、`obj` が `name` という属性を持っているかどうかを調べる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "動的にオブジェクトの属性の有無を確認する際に便利です。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "`None`, `False`, `0`, `[]`, `{}`, `()` はすべてブールコンテキストでは偽 (False) と評価される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これらはPythonにおける「偽」と見なされる代表的な値です。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonでは、`a, b = b, a` という一行のコードで変数 `a` と `b` の値を交換できる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これはタプルのパッキングとアンパッキングを利用した、Pythonで一般的なイディオムです。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "`threading` モジュールを使って作成したスレッドは、GIL (Global Interpreter Lock) の影響を受けない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。CPythonの `threading` モジュールはGILの影響を受けるため、CPUバウンドな処理ではマルチスレッドによる並列化の恩恵を受けにくいです。I/Oバウンドな処理には有効です。",
        "category": "モジュールとライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "`multiprocessing` モジュールは、GILをバイパスして複数のCPUコアでPythonコードを並列実行するためのモジュールである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "プロセスごとに独自のメモリ空間とPythonインタプリタを持つため、GILの制約を受けません。",
        "category": "モジュールとライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "クラスの `__str__` メソッドは、`print()` 関数などでオブジェクトを人間が読みやすい文字列として表現するために定義される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "",
        "category": "オブジェクト指向",
        "difficulty": "easy"
    },
    {
        "question_text": "クラスの `__repr__` メソッドは、`eval(repr(obj)) == obj` が成立するような、オブジェクトを再現可能な公式な文字列表現を返すことを目指すべきである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "主にデバッグ目的で、開発者がオブジェクトの状態を正確に把握するために使用されます。",
        "category": "オブジェクト指向",
        "difficulty": "easy"
    },
    {
        "question_text": "`__str__` が定義されておらず `__repr__` が定義されているクラスのインスタンスを `print()` すると、`__repr__` の結果が使われる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`__str__` が見つからない場合のフォールバックとして `__repr__` が使用されます。",
        "category": "オブジェクト指向",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `operator` モジュールは、`+` や `*` といった組み込み演算子に相当する関数を提供する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "例えば `operator.add(x, y)` は `x + y` と同じです。高階関数と組み合わせて使う場合に便利です。",
        "category": "モジュールとライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "タプルの要素が1つだけの場合、`t = (1)` と書く。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。`t = (1)` は単なる整数 `1` と解釈されます。要素が1つのタプルを定義するには、カンマが必要です: `t = (1,)`。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "`set` は順序を保持しないため、要素を取り出す順序は保証されない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "Python 3.7以降のCPython実装では挿入順が保持されるようになりましたが、これは実装の詳細であり、言語仕様としては順序に依存すべきではありません。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "`ord()` 関数は文字を、`chr()` 関数は数値をそれぞれ対応するUnicodeコードポイントと文字に変換する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`ord('A')` は 65 を返し、`chr(65)` は 'A' を返します。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "`from module import *` という構文は、モジュール内のすべての名前を現在の名前空間にインポートするため、推奨される方法である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。この方法は、どの名前がインポートされたか不明確になり、名前の衝突を引き起こす可能性があるため、一般的には避けるべきとされています。",
        "category": "モジュールとライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonでは、ガベージコレクションは主に参照カウント方式で行われる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "Pythonでは、各オブジェクトへの参照数を追跡し、それが0になったオブジェクトを解放する参照カウントが主要なガベージコレクションの仕組みです。循環参照を検出するために補助的に世代別GCも使われます。",
        "category": "その他",
        "difficulty": "easy"
    },
    {
        "question_text": "`@property` デコレータは、メソッドをクラスの属性のようにアクセスできるようにするためのものである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これにより、ゲッターメソッドを `instance.value` のように括弧なしで呼び出すことができます。",
        "category": "オブジェクト指向",
        "difficulty": "easy"
    },
    {
        "question_text": "`if __name__ == \"__main__\":` ブロック内のコードは、そのファイルが他のモジュールからインポートされた時に実行される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。このブロック内のコードは、そのファイルがスクリプトとして直接実行された場合にのみ実行されます。",
        "category": "モジュールとライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `//` 演算子は、常に整数を返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。オペランドに浮動小数点数が含まれている場合、結果も浮動小数点数になります。例えば `7.0 // 2.0` は `3.0` となります。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `divmod(a, b)` 関数は、`(a // b, a % b)` と同じ結果のタプルを返す。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "商と剰余を同時に効率的に計算できます。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "クラス継承において、子クラスで親クラスと同じ名前のメソッドを定義することをオーバーロードという。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。これはオーバーライド（上書き）です。オーバーロードは、一般的に同じ名前で引数の型や数が異なる複数のメソッドを定義することを指しますが、Pythonでは直接サポートされていません。",
        "category": "オブジェクト指向",
        "difficulty": "easy"
    },
    {
        "question_text": "`\"abc\".encode('utf-8')` は、文字列を `bytes` オブジェクトに変換する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "エンコーディングは、テキストデータをバイナリデータとして表現するプロセスです。",
        "category": "データ型",
        "difficulty": "easy"
    },
    {
        "question_text": "`b'abc'.decode('utf-8')` は、`bytes` オブジェクトを文字列に変換する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "デコーディングは、バイナリデータをテキストデータとして解釈するプロセスです。",
        "category": "データ型",
        "difficulty": "easy"
    },
    {
        "question_text": "`with` 文は、ファイルのオープンやクローズだけでなく、スレッドのロック獲得や解放など、リソース管理全般に利用できる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "コンテキストマネージャプロトコルを実装していれば、どのようなオブジェクトでも `with` 文で利用できます。",
        "category": "制御構文",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonのキーワード（予約語）は、変数名として使用できる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。`if`, `for`, `def` などのキーワードは、言語の構文として特別な意味を持つため、変数名には使えません。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "`[::-1]` というスライス表記は、シーケンス（文字列やリスト）を逆順にする。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これはPythonでシーケンスを逆順にするための一般的なイディオムです。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "`any()` と `all()` は、ジェネレータ式と組み合わせることでメモリ効率の良い評価ができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これらの関数は短絡評価（結果が確定した時点で評価を打ち切る）を行うため、ジェネレータと非常に相性が良いです。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "データクラス (`@dataclasses.dataclass`) は、主にデータを保持することを目的としたクラスを簡単に作成するためのデコレータである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`__init__` や `__repr__` などの特殊メソッドを自動的に生成してくれます。",
        "category": "オブジェクト指向",
        "difficulty": "easy"
    },
    {
        "question_text": "`%` 演算子は、数値に対しては剰余を計算し、文字列に対しては文字列フォーマットを行う。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "このように演算子が使われるオブジェクトの型によって動作が変わることを、演算子オーバーロードと呼びます。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "`import a.b.c` という文は、モジュール `a` と `b` の名前を現在の名前空間に束縛する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。この文は、トップレベルのモジュール `a` のみを現在の名前空間に束縛します。`a.b.c` としてアクセスする必要があります。",
        "category": "モジュールとライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "`from a.b import c` という文は、モジュール `c` を現在の名前空間に直接束縛する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "この場合、`a` や `b` を介さずに `c` を直接使用できます。",
        "category": "モジュールとライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "`Enum` (`enum` モジュール) は、シンボリックな名前（メンバー）を定数値に束縛する方法を提供する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これにより、マジックナンバーを排除し、コードの可読性を向上させることができます。",
        "category": "モジュールとライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `continue` 文は、現在のループの残りの処理をスキップし、ループ全体を終了する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。`continue` は次のイテレーション（繰り返し）に進みます。ループ全体を終了するのは `break` 文です。",
        "category": "制御構文",
        "difficulty": "easy"
    },
    {
        "question_text": "辞書は挿入順を保持する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "Python 3.7以降では、辞書が挿入順を保持することが言語仕様として保証されるようになりました。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "`sys.argv` は、実行されたスクリプトの名前を含む、コマンドライン引数のリストである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`sys.argv[0]` がスクリプト名、`sys.argv[1]` 以降が引数となります。",
        "category": "モジュールとライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "文字列の `zfill()` メソッドは、文字列が指定した幅になるように、右側にゼロ `0` を埋める。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。`zfill()` は左側にゼロを埋めます。例えば `\"42\".zfill(5)` は `\"00042\"` となります。",
        "category": "データ型",
        "difficulty": "easy"
    },
    {
        "question_text": "`async def` を使って定義された関数は、コルーチン関数となる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "この関数を呼び出すとコルーチンオブジェクトが返され、イベントループで実行することができます。",
        "category": "非同期処理",
        "difficulty": "easy"
    },
    {
        "question_text": "コルーチン関数内で、時間のかかるI/O処理などを待つ間、他の処理に制御を渡すには `yield` キーワードを使う。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。`async/await` 構文では `await` キーワードを使って制御をイベントループに渡します。",
        "category": "非同期処理",
        "difficulty": "easy"
    },
    {
        "question_text": "`itertools.islice()` は、リストのスライス `[start:stop:step]` と同様の機能を持つが、元のイテラブルをすべてメモリに読み込むことなく動作する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "巨大なファイルや無限のシーケンスなど、イテレータに対してスライスを行いたい場合に便利です。",
        "category": "モジュールとライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "`namedtuple` (`collections` モジュール) は、タプルのようにアクセスできるだけでなく、フィールド名でも要素にアクセスできるクラスを生成するファクトリ関数である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "可読性の高いタプルを作成するのに役立ちます。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `set` は、和集合 `|`、積集合 `&`、差集合 `-`、対称差 `^` といった集合演算をサポートしている。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これらの演算子または対応するメソッド (`union()`, `intersection()`など) を使って集合演算を行えます。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonには、C言語の `switch` や `case` に直接相当する構文がある。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。Python 3.10で構造的パターンマッチング (`match...case`) が導入されるまで、直接相当する構文はなく、`if-elif-else` や辞書を使って同様の処理を実装していました。",
        "category": "制御構文",
        "difficulty": "easy"
    },
    {
        "question_text": "Python 3.10で導入された `match...case` 文は、値のマッチングだけでなく、シーケンスやオブジェクトの構造に対するマッチングも可能である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "より複雑な条件分岐を簡潔に記述できる、強力な機能です。",
        "category": "制御構文",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `round()` 関数は、常に四捨五入を行う。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。Python 3の `round()` は、ちょうど中間にある値 (例: 2.5) を丸める際に、結果が偶数になる方に丸める「銀行家の丸め（偶数への丸め）」を採用しています。`round(2.5)`は2、`round(3.5)`は4となります。",
        "category": "組み込み関数",
        "difficulty": "easy"
    },
    {
        "question_text": "`sqlite3` は、SQLデータベースエンジンをPythonアプリケーションに組み込むための標準ライブラリである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "サーバー不要で手軽に利用できるリレーショナルデータベース機能を提供します。",
        "category": "モジュールとライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "関数に渡されたリストを関数内で変更すると、呼び出し元のリストも変更される。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "Pythonでは引数は「参照渡し」のように振る舞うため（正しくはpass-by-object-reference）、関数に渡されるのはオブジェクトへの参照です。そのため、ミュータブルなオブジェクト（リストなど）を変更すると、呼び出し元にも影響が及びます。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonのソースファイルのエンコーディングは、ファイルの先頭に `# -*- coding: utf-8 -*-` のように記述して指定できる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "Python 3ではデフォルトがUTF-8ですが、それ以外のエンコーディングを使用する場合にはこのマジックコメントが必要です。",
        "category": "その他",
        "difficulty": "easy"
    },
    {
        "question_text": "文字列の `startswith()` メソッドは、文字列が指定した接頭辞で始まるかどうかを判定する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "同様に、末尾を判定する `endswith()` メソッドもあります。",
        "category": "データ型",
        "difficulty": "easy"
    },
    {
        "question_text": "ジェネレータは、一度最後まで実行されると、再度そこから値を取り出すことはできない。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "ジェネレータは使い捨てのイテレータです。再度値が必要な場合は、ジェネレータを生成し直す必要があります。",
        "category": "関数",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `set` は、ミュータブル（変更可能）なオブジェクトである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`add()` や `remove()` といったメソッドで要素を変更できます。変更不可能なセットは `frozenset` です。",
        "category": "データ構造",
        "difficulty": "easy"
    },
    {
        "question_text": "クラスの属性に外部からアクセスできないようにするには、属性名の先頭にアンダースコアを1つ付けるのが慣習である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "これはあくまで「内部利用を意図したものであり、直接の変更は避けるべき」というプログラマ間の紳士協定であり、文法的にアクセスを禁止するものではありません。",
        "category": "オブジェクト指向",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonの `turtle` モジュールは、グラフィックスを描画するための標準ライブラリである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "特にプログラミング教育の分野で、視覚的にプログラムの動作を理解するために広く使われています。",
        "category": "モジュールとライブラリ",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonでは、`try...except` ブロックに `else` 節を追加することができる。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`else` 節は、`try` ブロックで例外が発生しなかった場合にのみ実行されます。",
        "category": "エラー処理",
        "difficulty": "easy"
    },
    {
        "question_text": "すべてのPythonオブジェクトは、ユニークなIDと型を持っている。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`id()` 関数でIDを、`type()` 関数で型を取得できます。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "Pythonは静的型付け言語である。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。Pythonは、プログラムの実行時に変数の型を決定する動的型付け言語です。",
        "category": "基本構文",
        "difficulty": "easy"
    },
    {
        "question_text": "`PyPI` (Python Package Index) は、サードパーティ製のPythonパッケージをホストする公式のソフトウェアリポジトリである。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "a",
        "explanation": "`pip` はこのリポジトリからパッケージをダウンロードしてインストールします。",
        "category": "ツール",
        "difficulty": "easy"
    },
    {
        "question_text": "`'hello'.upper()` は、元の文字列 `'hello'` を大文字に変更する。",
        "choice_a": "YES",
        "choice_b": "NO",
        "correct_answer": "b",
        "explanation": "間違いです。文字列はイミュータブル（変更不可能）なため、`upper()` メソッドは元の文字列を変更せず、大文字に変換した新しい文字列 `\"HELLO\"` を返します。",
        "category": "データ型",
        "difficulty": "easy"
    }
];
