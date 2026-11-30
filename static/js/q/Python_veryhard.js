/* クイズの問題集「Python_veryhard」（index2.js から分けたもの。選んだときだけ読み込みます） */
var Python_veryhard = 
[
  {
    "question_text": "Pythonで、計算機能をまとめた「math」という便利な道具箱（モジュール）を使いたいとき、最初に書くおまじないはどれでしょう？",
    "choice_a": "import math",
    "choice_b": "download math",
    "choice_c": "get math",
    "choice_d": "open math",
    "correct_answer": "a",
    "explanation": "`import`は、Pythonに「このモジュールを使いますよ」と教えてあげるためのキーワードです。これを書くことで、そのモジュール内の機能が使えるようになります。",
    "category": "Python (モジュール)",
    "difficulty": "basic"
  },
  {
    "question_text": "`import numpy as np` のように書いたとき、「as np」の部分は何を意味しているでしょう？",
    "choice_a": "`numpy`という名前を`np`というあだ名で呼べるようにする",
    "choice_b": "`numpy`のバージョンを`np`にする",
    "choice_c": "`numpy`を印刷（print）する",
    "choice_d": "`numpy`は使わない（not python）",
    "correct_answer": "a",
    "explanation": "`as` を使うと、長いモジュール名に短い別名（あだ名）をつけることができます。これによって、コードを書くのが少し楽になります。",
    "category": "Python (モジュール)",
    "difficulty": "basic"
  },
  {
    "question_text": "`random`という道具箱から、`randint`という道具だけを取り出して使いたい場合、どのように書くのが正しいでしょう？",
    "choice_a": "from random import randint",
    "choice_b": "import random and randint",
    "choice_c": "random.get(randint)",
    "choice_d": "import randint",
    "correct_answer": "a",
    "explanation": "`from [モジュール名] import [機能名]`と書くことで、モジュールの中から特定の機能だけを直接使えるように準備できます。",
    "category": "Python (モジュール)",
    "difficulty": "basic"
  },
  {
    "question_text": "1から6までの数字の中から、ランダムに1つだけ整数を選びたいです。どのコードを使いますか？",
    "choice_a": "random.randint(1, 6)",
    "choice_b": "random.pick(1-6)",
    "choice_c": "random.number(1, 6)",
    "choice_d": "random.integer(6)",
    "correct_answer": "a",
    "explanation": "`random.randint(A, B)`は、AからBまでの範囲に含まれる整数をランダムに1つ生成してくれます。サイコロのように使えます。",
    "category": "Python (標準ライブラリ)",
    "difficulty": "basic"
  },
  {
    "question_text": "['りんご', 'みかん', 'バナナ']というリストの中から、ランダムに1つ果物を選びたいときに使うのはどれでしょう？",
    "choice_a": "random.choice()",
    "choice_b": "random.select()",
    "choice_c": "random.pick()",
    "choice_d": "random.shuffle()",
    "correct_answer": "a",
    "explanation": "`random.choice()`は、リストなどの集まりの中から要素をランダムに1つ選んでくれます。くじ引きのような機能です。",
    "category": "Python (標準ライブラリ)",
    "difficulty": "basic"
  },
  {
    "question_text": "トランプのカードが入ったリストを、順番がバラバラになるようにかき混ぜたい（シャッフルしたい）ときに使うのはどれでしょう？",
    "choice_a": "random.shuffle()",
    "choice_b": "random.mix()",
    "choice_c": "random.sort()",
    "choice_d": "random.change()",
    "correct_answer": "a",
    "explanation": "`random.shuffle()`は、リストの要素の順序をランダムに並べ替えます。元のリストが直接変更されるのが特徴です。",
    "category": "Python (標準ライブラリ)",
    "difficulty": "basic"
  },
  {
    "question_text": "プログラムの実行を3秒間だけ一時停止させたい場合、どう書けばいいでしょう？",
    "choice_a": "time.sleep(3)",
    "choice_b": "time.stop(3)",
    "choice_c": "time.wait(3)",
    "choice_d": "time.pause(3)",
    "correct_answer": "a",
    "explanation": "`time.sleep(秒数)` を使うと、指定した秒数だけプログラムの処理を止めることができます。",
    "category": "Python (標準ライブラリ)",
    "difficulty": "basic"
  },
  {
    "question_text": "Pythonに新しい便利な機能（パッケージ）を追加でインストールしたいときに使うコマンドはどれですか？",
    "choice_a": "pip install パッケージ名",
    "choice_b": "pip get パッケージ名",
    "choice_c": "pip download パッケージ名",
    "choice_d": "pip add パッケージ名",
    "correct_answer": "a",
    "explanation": "`pip`はPythonのパッケージ管理ツールです。`pip install`コマンドで、世界中の開発者が作った便利なパッケージを簡単に自分の環境に追加できます。",
    "category": "Python (pip)",
    "difficulty": "basic"
  },
  {
    "question_text": "一度インストールしたけれど、もう使わなくなったパッケージを削除（アンインストール）するときのコマンドはどれでしょう？",
    "choice_a": "pip uninstall パッケージ名",
    "choice_b": "pip remove パッケージ名",
    "choice_c": "pip delete パッケージ名",
    "choice_d": "pip clean パッケージ名",
    "correct_answer": "a",
    "explanation": "`pip uninstall`コマンドを使うと、不要になったパッケージをきれいに削除することができます。",
    "category": "Python (pip)",
    "difficulty": "basic"
  },
  {
    "question_text": "自分のパソコンに、今どんなPythonパッケージがインストールされているか一覧で確認したいときに使うコマンドはどれですか？",
    "choice_a": "pip list",
    "choice_b": "pip showall",
    "choice_c": "pip check",
    "choice_d": "pip info",
    "correct_answer": "a",
    "explanation": "`pip list`コマンドを実行すると、現在インストールされているパッケージの名前とバージョンの一覧が表示され、環境の管理に役立ちます。",
    "category": "Python (pip)",
    "difficulty": "basic"
  }
,

  {
    "question_text": "ファイルに「Hello」という文字を書き込みたいです。`with open('a.txt', 'w')` のように書きますが、この 'w' は何を意味するでしょう？",
    "choice_a": "書き込み (write)",
    "choice_b": "待つ (wait)",
    "choice_c": "警告 (warning)",
    "choice_d": "広い (wide)",
    "correct_answer": "a",
    "explanation": "'w'は書き込みモードを意味します。ファイルがなければ新しく作り、もし既にファイルがあれば中身をすべて消して上書きします。",
    "category": "Python (ファイル操作)",
    "difficulty": "basic"
  },
  {
    "question_text": "ファイルに書かれている内容を、すべて読み込んで表示したいです。どの命令を使いますか？",
    "choice_a": "f.read()",
    "choice_b": "f.write()",
    "choice_c": "f.get()",
    "choice_d": "f.open()",
    "correct_answer": "a",
    "explanation": "`f.read()` は、ファイルの中身を最初から最後まで、一つの文字列として読み込むための命令です。",
    "category": "Python (ファイル操作)",
    "difficulty": "basic"
  },
  {
    "question_text": "既にあるファイルの中身を消さずに、末尾に新しい行を追加したいです。ファイルを開くとき、どのモードを使いますか？",
    "choice_a": "'a' (append)",
    "choice_b": "'w' (write)",
    "choice_c": "'r' (read)",
    "choice_d": "'n' (new)",
    "correct_answer": "a",
    "explanation": "'a'は追記モードです。このモードでファイルを開くと、既存の内容はそのままに、新しい内容をファイルの最後に追加することができます。",
    "category": "Python (ファイル操作)",
    "difficulty": "basic"
  },
  {
    "question_text": "CSVファイルに、['a', 'b', 'c'] という1行のデータを書き込むための命令はどれでしょう？",
    "choice_a": "writer.writerow()",
    "choice_b": "writer.write()",
    "choice_c": "csv.add_line()",
    "choice_d": "writer.add()",
    "correct_answer": "a",
    "explanation": "`csv`ライブラリでは、`writerow()`という命令を使って、リスト形式のデータをCSVファイルの1行として書き込みます。",
    "category": "Python (CSV)",
    "difficulty": "basic"
  },
  {
    "question_text": "JSON形式のファイルに、Pythonのデータ（辞書など）を書き込むための命令はどれでしょう？",
    "choice_a": "json.dump()",
    "choice_b": "json.load()",
    "choice_c": "json.write()",
    "choice_d": "json.save()",
    "correct_answer": "a",
    "explanation": "`json.dump()`は、PythonのデータをJSON形式の文字列に変換して、ファイルに保存（書き込み）する機能です。",
    "category": "Python (JSON)",
    "difficulty": "basic"
  },
  {
    "question_text": "JSONファイルを読み込んで、Pythonのデータ（辞書など）として扱えるようにする命令はどれでしょう？",
    "choice_a": "json.load()",
    "choice_b": "json.dump()",
    "choice_c": "json.read()",
    "choice_d": "json.open()",
    "correct_answer": "a",
    "explanation": "`json.load()`は、JSONファイルの中身を読み込んで、Pythonで扱いやすい辞書などのデータ形式に変換してくれます。",
    "category": "Python (JSON)",
    "difficulty": "basic"
  },
  {
    "question_text": "あるフォルダの中にある、拡張子が「.txt」のファイルをすべて見つけ出したいです。どの命令を使いますか？",
    "choice_a": "glob.glob('*.txt')",
    "choice_b": "os.find('*.txt')",
    "choice_c": "shutil.search('.txt')",
    "choice_d": "glob.search('.txt')",
    "correct_answer": "a",
    "explanation": "`glob.glob()`は、「*」（ワイルドカード）などを使って、条件に一致するファイルやフォルダのリストを取得することができます。",
    "category": "Python (ファイル操作)",
    "difficulty": "basic"
  },
  {
    "question_text": "「a.txt」というファイルを「b.txt」という名前で複製（コピー）したいです。どの命令を使いますか？",
    "choice_a": "shutil.copy('a.txt', 'b.txt')",
    "choice_b": "os.copy('a.txt', 'b.txt')",
    "choice_c": "shutil.duplicate('a.txt', 'b.txt')",
    "choice_d": "os.clone('a.txt', 'b.txt')",
    "correct_answer": "a",
    "explanation": "`shutil.copy()` を使うと、指定したファイルを別の名前や別の場所にコピーすることができます。",
    "category": "Python (ファイル操作)",
    "difficulty": "basic"
  },
  {
    "question_text": "「old.txt」というファイルを削除したいです。どの命令を使いますか？",
    "choice_a": "os.remove('old.txt')",
    "choice_b": "os.delete('old.txt')",
    "choice_c": "shutil.erase('old.txt')",
    "choice_d": "os.trash('old.txt')",
    "correct_answer": "a",
    "explanation": "`os.remove()`は、指定したファイルを削除するための基本的な命令です。",
    "category": "Python (ファイル操作)",
    "difficulty": "basic"
  },
  {
    "question_text": "「new_dir」という名前の新しいフォルダ（ディレクトリ）を1つ作りたいです。どの命令を使いますか？",
    "choice_a": "os.mkdir('new_dir')",
    "choice_b": "os.create_folder('new_dir')",
    "choice_c": "shutil.new('new_dir')",
    "choice_d": "os.makedirectory('new_dir')",
    "correct_answer": "a",
    "explanation": "`os.mkdir()`は 'make directory' の略で、新しいディレクトリを1つ作成する命令です。",
    "category": "Python (ファイル操作)",
    "difficulty": "basic"
  }
,

  {
    "question_text": "PythonでExcelファイルを操作したいときに使うライブラリをインストールするコマンドはどれですか？",
    "choice_a": "pip install excel",
    "choice_b": "pip install openpyxl",
    "choice_c": "get install openpyxl",
    "choice_d": "python install excel",
    "correct_answer": "b",
    "explanation": "`pip install`はPythonのライブラリを追加（インストール）するためのコマンドです。`openpyxl`はExcelファイルを扱うための有名なライブラリの名前です。",
    "category": "Python (openpyxl)",
    "difficulty": "basic"
  },
  {
    "question_text": "openpyxlで、新しいExcelワークブックを作成するコードはどれですか？",
    "choice_a": "openpyxl.new()",
    "choice_b": "openpyxl.create_workbook()",
    "choice_c": "openpyxl.Workbook()",
    "choice_d": "openpyxl.Excel()",
    "correct_answer": "c",
    "explanation": "`openpyxl.Workbook()` を実行することで、プログラム上で新しいExcelブックのデータを作成することができます。",
    "category": "Python (openpyxl)",
    "difficulty": "basic"
  },
  {
    "question_text": "openpyxlで、作成・編集したブックを「sample.xlsx」という名前でファイルに保存するコードはどれですか？",
    "choice_a": "wb.save(\"sample.xlsx\")",
    "choice_b": "wb.write(\"sample.xlsx\")",
    "choice_c": "wb.output(\"sample.xlsx\")",
    "choice_d": "wb.keep(\"sample.xlsx\")",
    "correct_answer": "a",
    "explanation": "`save()` メソッドを使うことで、メモリ上にあるExcelブックのデータを実際のファイルとして保存することができます。",
    "category": "Python (openpyxl)",
    "difficulty": "basic"
  },
  {
    "question_text": "`psutil`というライブラリは、主に何をするために使いますか？",
    "choice_a": "メールを送信するため",
    "choice_b": "Excelファイルを編集するため",
    "choice_c": "Webページを表示するため",
    "choice_d": "CPUやメモリの情報を取得するため",
    "correct_answer": "d",
    "explanation": "`psutil`は、CPUの使用率やメモリの空き容量など、パソコンのシステムに関する情報を取得するのに便利なライブラリです。",
    "category": "Python (psutil)",
    "difficulty": "basic"
  },
  {
    "question_text": "psutilを使って、CPUの使用率（パーセント）を取得するコードはどれですか？",
    "choice_a": "psutil.cpu_percent()",
    "choice_b": "psutil.cpu_total()",
    "choice_c": "psutil.memory_percent()",
    "choice_d": "psutil.get_cpu_usage()",
    "correct_answer": "a",
    "explanation": "`cpu_percent()` という名前の通り、CPUの使用率をパーセントで取得することができます。とても簡単ですね。",
    "category": "Python (psutil)",
    "difficulty": "basic"
  },
  {
    "question_text": "psutilを使って、メモリ（RAM）の「使用率」を取得するコードはどれですか？",
    "choice_a": "psutil.virtual_memory().total",
    "choice_b": "psutil.virtual_memory().percent",
    "choice_c": "psutil.disk_usage().percent",
    "choice_d": "psutil.cpu_percent()",
    "correct_answer": "b",
    "explanation": "メモリの情報を取得するには `virtual_memory()` を使い、その中の `.percent` で使用率を取得します。",
    "category": "Python (psutil)",
    "difficulty": "basic"
  },
  {
    "question_text": "Pythonの `smtplib` ライブラリを使うと、主に何ができますか？",
    "choice_a": "システム情報を調べる",
    "choice_b": "計算問題を解く",
    "choice_c": "メールを送信する",
    "choice_d": "画像ファイルを編集する",
    "correct_answer": "c",
    "explanation": "`smtplib` は、SMTPというプロトコル（通信ルール）を使ってメールを送信するための機能を提供します。",
    "category": "Python (smtplib)",
    "difficulty": "basic"
  },
  {
    "question_text": "メールを送信する際、メールサーバーに自分のユーザー名とパスワードを伝えてログインするためのコードはどれですか？",
    "choice_a": "server.connect(\"user\", \"password\")",
    "choice_b": "server.start()",
    "choice_c": "server.login(\"user\", \"password\")",
    "choice_d": "server.send_message()",
    "correct_answer": "c",
    "explanation": "`login()` という分かりやすい名前の通り、このコードでメールサーバーにログインして、メールを送る許可をもらいます。",
    "category": "Python (smtplib)",
    "difficulty": "basic"
  },
  {
    "question_text": "メールの内容や宛先を設定した後、実際にメールを送信するコードはどれですか？",
    "choice_a": "server.go(msg)",
    "choice_b": "server.push(msg)",
    "choice_c": "server.execute(msg)",
    "choice_d": "server.send_message(msg)",
    "correct_answer": "d",
    "explanation": "`send_message()` という、メッセージを送るという意味のコードで、準備したメールオブジェクト（msg）を送信します。",
    "category": "Python (smtplib)",
    "difficulty": "basic"
  },
  {
    "question_text": "メールの通信を安全にするために、内容を暗号化するおまじないのコードはどれですか？",
    "choice_a": "server.starttls()",
    "choice_b": "server.encrypt()",
    "choice_c": "server.lock()",
    "choice_d": "server.secure()",
    "correct_answer": "a",
    "explanation": "`starttls()` を実行することで、通信が暗号化（TLS）され、パスワードなどの情報が盗み見られるのを防ぎます。現代のメール送信では必須です。",
    "category": "Python (smtplib)",
    "difficulty": "basic"
  }
,

  {
    "question_text": "Pythonで、たくさんの数字の計算を速く行うのが得意なライブラリはどれですか？「高性能な電卓」のような役割をします。",
    "choice_a": "pandas",
    "choice_b": "Matplotlib",
    "choice_c": "NumPy",
    "choice_d": "scikit-learn",
    "correct_answer": "c",
    "explanation": "NumPyは、数値計算、特に大きな配列（数字のリスト）の計算を高速に行うための基本的なライブラリです。",
    "category": "Python (NumPy)",
    "difficulty": "basic"
  },
  {
    "question_text": "NumPyで、Pythonのリスト `[1, 2, 3]` をNumPyの配列に変換するコードはどれですか？",
    "choice_a": "np.change([1, 2, 3])",
    "choice_b": "np.array([1, 2, 3])",
    "choice_c": "np.convert([1, 2, 3])",
    "choice_d": "np.list_to_array([1, 2, 3])",
    "correct_answer": "b",
    "explanation": "`np.array()` を使うことで、PythonのリストなどのデータをNumPyが扱える配列形式に変換することができます。",
    "category": "Python (NumPy)",
    "difficulty": "basic"
  },
  {
    "question_text": "Excelの表のようなデータを扱うのが得意で、「高機能なExcel」のような役割を持つライブラリはどれですか？",
    "choice_a": "pandas",
    "choice_b": "NumPy",
    "choice_c": "Matplotlib",
    "choice_d": "scikit-learn",
    "correct_answer": "a",
    "explanation": "pandasは、データフレームという表形式のデータ構造を使い、データの読み込み、整形、分析を簡単に行うことができます。",
    "category": "Python (pandas)",
    "difficulty": "basic"
  },
  {
    "question_text": "pandasを使って、`data.csv` というCSVファイルを読み込むためのコードはどれですか？",
    "choice_a": "pd.open_csv(\"data.csv\")",
    "choice_b": "pd.load_csv(\"data.csv\")",
    "choice_c": "pd.read_file(\"data.csv\")",
    "choice_d": "pd.read_csv(\"data.csv\")",
    "correct_answer": "d",
    "explanation": "`read_csv()` という、そのまま「CSVを読む」という意味の関数を使うので覚えやすいですね。",
    "category": "Python (pandas)",
    "difficulty": "basic"
  },
  {
    "question_text": "pandasで読み込んだデータの、最初の5行だけをチラっと見て中身を確認したいときに使うメソッドはどれですか？",
    "choice_a": "df.head()",
    "choice_b": "df.first()",
    "choice_c": "df.top()",
    "choice_d": "df.show()",
    "correct_answer": "a",
    "explanation": "`head()` は「頭」という意味で、データの先頭部分を表示して概要を確認するのによく使われます。",
    "category": "Python (pandas)",
    "difficulty": "basic"
  },
  {
    "question_text": "データを分析したあと、その結果をグラフで分かりやすく表示（可視化）するのが得意なライブラリはどれですか？",
    "choice_a": "NumPy",
    "choice_b": "pandas",
    "choice_c": "Matplotlib",
    "choice_d": "scikit-learn",
    "correct_answer": "c",
    "explanation": "Matplotlibは、折れ線グラフや棒グラフ、散布図など、様々な種類のグラフを描画するための定番ライブラリです。",
    "category": "Python (Matplotlib)",
    "difficulty": "basic"
  },
  {
    "question_text": "Matplotlibで、作成したグラフを画面に表示するためのコマンドはどれですか？",
    "choice_a": "plt.view()",
    "choice_b": "plt.display()",
    "choice_c": "plt.print()",
    "choice_d": "plt.show()",
    "correct_answer": "d",
    "explanation": "`show()` は「見せる」という意味です。グラフの設定を色々行った後、最後にこのコマンドで表示させます。",
    "category": "Python (Matplotlib)",
    "difficulty": "basic"
  },
  {
    "question_text": "データから法則を学習して、未来の数値を予測したり、データを仲間分けしたりする「機械学習」のためのライブラリはどれですか？",
    "choice_a": "scikit-learn",
    "choice_b": "pandas",
    "choice_c": "NumPy",
    "choice_d": "Matplotlib",
    "correct_answer": "a",
    "explanation": "scikit-learnは、機械学習の様々な手法（アルゴリズム）が簡単に使えるようにまとめられた、非常に人気のあるライブラリです。",
    "category": "Python (scikit-learn)",
    "difficulty": "basic"
  },
  {
    "question_text": "scikit-learnで、用意したデータを使ってモデルに学習をさせる（フィットさせる）ためのメソッドはどれですか？",
    "choice_a": "model.learn(df)",
    "choice_b": "model.study(df)",
    "choice_c": "model.fit(df)",
    "choice_d": "model.train(df)",
    "correct_answer": "c",
    "explanation": "`fit()` メソッドにデータを渡すことで、モデルがデータの中にあるパターンや関係性を学習します。",
    "category": "Python (scikit-learn)",
    "difficulty": "basic"
  },
  {
    "question_text": "データ分析で、pandasでデータを整理し、Matplotlibでグラフにして、NumPyが計算を手伝う、という関係性がよくあります。この中で「主役」や「司令塔」のような役割を担うことが多いライブラリはどれでしょう？",
    "choice_a": "NumPy",
    "choice_b": "pandas",
    "choice_c": "Matplotlib",
    "choice_d": "scikit-learn",
    "correct_answer": "b",
    "explanation": "pandasを中心にデータ全体の整形や集計を行い、必要に応じてNumPyに計算を、Matplotlibにグラフ化をお願いする、という流れがデータ分析の基本です。",
    "category": "Python (総合)",
    "difficulty": "basic"
  }
,

  {
    "question_text": "Webサイトにアクセスして、ページの情報（HTMLデータ）をダウンロードする役割を持つライブラリはどれですか？",
    "choice_a": "BeautifulSoup4",
    "choice_b": "requests",
    "choice_c": "schedule",
    "choice_d": "re",
    "correct_answer": "b",
    "explanation": "`requests`ライブラリは、指定したURLのWebページにアクセスし、その内容を取得（ダウンロード）するのに使われます。スクレイピングの第一歩となるライブラリです。",
    "category": "Webスクレイピング",
    "difficulty": "basic"
  },
  {
    "question_text": "取得したHTMLデータの中から、目的のデータ（特定のタグなど）を探して取り出すのが得意なライブラリはどれですか？",
    "choice_a": "requests",
    "choice_b": "schedule",
    "choice_c": "BeautifulSoup4",
    "choice_d": "pip",
    "correct_answer": "c",
    "explanation": "`BeautifulSoup4`は、HTMLの構造を解析し、CSSセレクタやタグ名を使って簡単に特定の情報を見つけ出す機能を持っています。ごちゃごちゃしたHTMLを整理してくれるイメージです。",
    "category": "Webスクレイピング",
    "difficulty": "basic"
  },
  {
    "question_text": "「毎週月曜日の朝9時にプログラムを自動で実行する」というように、決まった時間に処理を行いたい場合に使うライブラリはどれですか？",
    "choice_a": "schedule",
    "choice_b": "requests",
    "choice_c": "re",
    "choice_d": "time",
    "correct_answer": "a",
    "explanation": "`schedule`ライブラリは、処理の実行タイミングをスケジュールするためのライブラリです。「〇分ごと」「毎日〇時」といった定期的な実行を簡単に設定できます。",
    "category": "Webスクレイピング",
    "difficulty": "basic"
  },
  {
    "question_text": "Pythonで新しいライブラリを使えるように、自分のパソコンに準備（インストール）する時のコマンドはどれですか？",
    "choice_a": "install python",
    "choice_b": "get library",
    "choice_c": "pip install",
    "choice_d": "run library",
    "correct_answer": "c",
    "explanation": "`pip install`は、Pythonのパッケージ（ライブラリなど）をインストールするための基本的なコマンドです。例えば `pip install requests` のように使います。",
    "category": "Webスクレイピング",
    "difficulty": "basic"
  },
  {
    "question_text": "BeautifulSoupを使ってHTMLの中から、条件に合うタグを「最初の一つだけ」見つけたいときに使う命令（メソッド）はどれですか？",
    "choice_a": "find_all()",
    "choice_b": "find_one()",
    "choice_c": "get()",
    "choice_d": "find()",
    "correct_answer": "d",
    "explanation": "`find()`メソッドは、指定した条件に一致する最初のタグを1つだけ返します。たくさんの同じタグの中から、とりあえず1つだけ欲しいという時に便利です。",
    "category": "Webスクレイピング",
    "difficulty": "basic"
  },
  {
    "question_text": "BeautifulSoupで見つけたタグから、人間が読む文字の部分（テキスト）だけを取り出したいときに使う命令（メソッド）はどれですか？",
    "choice_a": "get_text()",
    "choice_b": "get_html()",
    "choice_c": "read_text()",
    "choice_d": "find_text()",
    "correct_answer": "a",
    "explanation": "`get_text()`メソッドを使うと、`<h1>こんにちは</h1>`のようなHTMLタグの中から「こんにちは」というテキスト部分だけを簡単の取り出すことができます。",
    "category": "Webスクレイピング",
    "difficulty": "basic"
  },
  {
    "question_text": "Webページから画像のようなファイル（バイナリデータ）を取得する場合、responseオブジェクトのどの属性を使いますか？",
    "choice_a": "response.text",
    "choice_b": "response.content",
    "choice_c": "response.image",
    "choice_d": "response.binary",
    "correct_answer": "b",
    "explanation": "`response.text`はHTMLなどのテキスト情報を取得するのに使うのに対し、`response.content`は画像やPDFなどのバイナリデータをバイト列として取得するのに使います。",
    "category": "Webスクレイピング",
    "difficulty": "basic"
  },
  {
    "question_text": "「価格: 〇〇円」のような特定のパターンの文字列を文章中から探し出すのが得意なライブラリはどれですか？",
    "choice_a": "requests",
    "choice_b": "BeautifulSoup4",
    "choice_c": "re",
    "choice_d": "schedule",
    "correct_answer": "c",
    "explanation": "`re`は正規表現を扱うためのライブラリです。正規表現を使うと、「数字が3つ続く」や「特定の文字で始まる」といった、非常に複雑なルールの文字列検索ができます。",
    "category": "Webスクレイピング",
    "difficulty": "basic"
  },
  {
    "question_text": "`schedule.every(10).minutes.do(my_job)` は、どのようなスケジュールを設定しますか？",
    "choice_a": "10分後に1回だけ実行する",
    "choice_b": "10秒ごとに実行する",
    "choice_c": "10分ごとに実行する",
    "choice_d": "毎日10時に実行する",
    "correct_answer": "c",
    "explanation": "このコードは、`.every(10)`で「10ごと」、`.minutes`で「分」、`.do(my_job)`で「my_jobという処理を」と読み解け、10分ごとに関数を実行するスケジュールを登録します。",
    "category": "Webスクレイピング",
    "difficulty": "basic"
  },
  {
    "question_text": "BeautifulSoupで、`<a>` タグの `href` 属性（リンク先のURL）の値を取得したいときに使う命令（メソッド）はどれですか？",
    "choice_a": "get(\"href\")",
    "choice_b": "find(\"href\")",
    "choice_c": "text(\"href\")",
    "choice_d": "search(\"href\")",
    "correct_answer": "a",
    "explanation": "`get()`メソッドは、タグが持つ属性の値を名前を指定して取得することができます。例えば `<a href=\"URL\">` というタグから `URL` の部分を取得できます。",
    "category": "Webスクレイピング",
    "difficulty": "basic"
  }
,

  {
    "question_text": "PythonでSQLite3データベースに接続して操作を始めるために、最初にすることは何ですか？",
    "choice_a": "conn.close()",
    "choice_b": "import sqlite3",
    "choice_c": "conn.commit()",
    "choice_d": "cur.execute()",
    "correct_answer": "b",
    "explanation": "プログラムで`sqlite3`ライブラリの機能を使うために、まず`import sqlite3`と書いて、ライブラリを読み込む必要があります。",
    "category": "データベース (sqlite3)",
    "difficulty": "basic"
  },
  {
    "question_text": "データベースに「データを追加(INSERT)」したり「データを更新(UPDATE)」した後、その変更を保存・確定するために実行する命令はどれですか？",
    "choice_a": "conn.close()",
    "choice_b": "conn.connect()",
    "choice_c": "conn.commit()",
    "choice_d": "cur.execute()",
    "correct_answer": "c",
    "explanation": "`conn.commit()`を実行することで、データベースに加えられた変更が初めて正式に保存されます。セーブボタンのような役割です。",
    "category": "データベース (sqlite3)",
    "difficulty": "basic"
  },
  {
    "question_text": "データベースの操作が終わったときに、接続を安全に閉じるための命令はどれですか？",
    "choice_a": "conn.close()",
    "choice_b": "conn.open()",
    "choice_c": "conn.end()",
    "choice_d": "conn.commit()",
    "correct_answer": "a",
    "explanation": "使い終わったファイルやプログラムを閉じるときと同じように、データベースとの接続も`conn.close()`でしっかり閉じるのがお作法です。",
    "category": "データベース (sqlite3)",
    "difficulty": "basic"
  },
  {
    "question_text": "SELECT文で取得したデータの中から、結果を「1行だけ」取り出したいときに使う命令はどれですか？",
    "choice_a": "cur.fetchall()",
    "choice_b": "cur.fetchone()",
    "choice_c": "cur.fetch()",
    "choice_d": "cur.get()",
    "correct_answer": "b",
    "explanation": "`fetchone()`は「1つ(one)取ってくる(fetch)」という意味で、検索結果の最初の1行だけを取得します。",
    "category": "データベース (sqlite3)",
    "difficulty": "basic"
  },
  {
    "question_text": "SELECT文で取得したデータを、「すべての行」をまとめてリストとして取り出したいときに使う命令はどれですか？",
    "choice_a": "cur.fetchall()",
    "choice_b": "cur.fetchone()",
    "choice_c": "cur.fetch()",
    "choice_d": "cur.getall()",
    "correct_answer": "a",
    "explanation": "`fetchall()`は「すべて(all)取ってくる(fetch)」という意味で、検索結果のすべてを一度に取得したいときに使います。",
    "category": "データベース (sqlite3)",
    "difficulty": "basic"
  },
  {
    "question_text": "WebアプリケーションフレームワークのBottleで、特定のURL（例えばトップページ `/` ）にアクセスされたときに実行する関数を指定するデコレータはどれですか？",
    "choice_a": "@url('/')",
    "choice_b": "@connect('/')",
    "choice_c": "@route('/')",
    "choice_d": "@page('/')",
    "correct_answer": "c",
    "explanation": "`@route('/')`のように関数の前に書くことで、「このURLに来たら、この関数を動かしてね」という紐付けを簡単に行うことができます。",
    "category": "Webアプリケーション (Bottle)",
    "difficulty": "basic"
  },
  {
    "question_text": "Bottleで作成したWebアプリケーションを、自分のPCでテスト用に起動するときの命令はどれですか？",
    "choice_a": "start(host='localhost', port=8080)",
    "choice_b": "server(host='localhost', port=8080)",
    "choice_c": "route(host='localhost', port=8080)",
    "choice_d": "run(host='localhost', port=8080)",
    "correct_answer": "d",
    "explanation": "`run()`はWebサーバーを起動するための命令です。`host`はアクセスできる場所、`port`はポート番号を指定します。",
    "category": "Webアプリケーション (Bottle)",
    "difficulty": "basic"
  },
  {
    "question_text": "Webページのフォームから送信されたテキストデータを、Bottleアプリケーションで受け取るときに使うのはどれですか？",
    "choice_a": "request.forms.get(\"name\")",
    "choice_b": "request.files.get(\"name\")",
    "choice_c": "request.text.get(\"name\")",
    "choice_d": "request.data.get(\"name\")",
    "correct_answer": "a",
    "explanation": "`request.forms`の中に、フォームから送られてきたテキストデータが格納されています。`.get(\"name\")`で、特定の名前（name属性）のデータを取得します。",
    "category": "Webアプリケーション (Bottle)",
    "difficulty": "basic"
  },
  {
    "question_text": "Webページのフォームからアップロードされた「ファイル」を、Bottleアプリケーションで受け取るときに使うのはどれですか？",
    "choice_a": "request.forms.get(\"upload_file\")",
    "choice_b": "request.files.get(\"upload_file\")",
    "choice_c": "request.uploads.get(\"upload_file\")",
    "choice_d": "request.data.get(\"upload_file\")",
    "correct_answer": "b",
    "explanation": "テキストデータは`request.forms`でしたが、ファイルの場合は`request.files`に入っています。ここからファイルオブジェクトを取得して保存などの操作を行います。",
    "category": "Webアプリケーション (Bottle)",
    "difficulty": "basic"
  },
  {
    "question_text": "ブラウザに「これから送るデータはHTMLですよ」と伝えるために、HTML本体を出力する前に`print()`で出力する必要があるヘッダ情報は何ですか？",
    "choice_a": "Content-Type: text/html",
    "choice_b": "HTML-Start: true",
    "choice_c": "Data-Format: html",
    "choice_d": "Response: html",
    "correct_answer": "a",
    "explanation": "`Content-Type`は、これから送るコンテンツの種類を示す大事な情報です。これを最初に送ることで、ブラウザは正しくHTMLとしてページを表示できます。",
    "category": "Webアプリケーション",
    "difficulty": "basic"
  }
,

  {
    "question_text": "クラスのインスタンスを`print()`したときに、人間にとって分かりやすい文字列が表示されるように定義する特殊メソッドはどれですか？",
    "choice_a": "__init__",
    "choice_b": "__print__",
    "choice_c": "__str__",
    "choice_d": "__string__",
    "correct_answer": "c",
    "explanation": "`__str__`メソッドを定義しておくと、`print(インスタンス)`でそのメソッドが返す文字列が表示されるようになります。デバッグなどで非常に便利です。",
    "category": "Python (特殊メソッド)",
    "difficulty": "basic"
  },
  {
    "question_text": "メソッドを、`()`を付けずにまるで変数（属性）のように呼び出せるようにするためのデコレータはどれですか？",
    "choice_a": "@staticmethod",
    "choice_b": "@classmethod",
    "choice_c": "@attribute",
    "choice_d": "@property",
    "correct_answer": "d",
    "explanation": "`@property`デコレータを使うと、メソッドを属性のように見せかけることができます。例えば`item.total_price()`ではなく`item.total_price`と書けるようになります。",
    "category": "Python (デコレータ)",
    "difficulty": "basic"
  },
  {
    "question_text": "`@property`で作成した属性に、値を代入（設定）できるようにするためのデコレータはどれですか？",
    "choice_a": "@setter",
    "choice_b": "@property.setter",
    "choice_c": "@value",
    "choice_d": "@property.value",
    "correct_answer": "b",
    "explanation": "`@property`で設定した属性名に`.setter`を付けたデコレータを使うことで、その属性に値を代入するときの処理を定義できます。",
    "category": "Python (デコレータ)",
    "difficulty": "basic"
  },
  {
    "question_text": "インスタンスの状態に依存せず、クラスに属する単なる便利機能のようなメソッドを定義するときに使うデコレータはどれですか？",
    "choice_a": "@staticmethod",
    "choice_b": "@classmethod",
    "choice_c": "@function",
    "choice_d": "@property",
    "correct_answer": "a",
    "explanation": "`@staticmethod`は、インスタンスの情報(`self`)もクラスの情報(`cls`)も必要としないメソッドです。クラスに関連するただの関数を置きたい場合に便利です。",
    "category": "Python (デコレータ)",
    "difficulty": "basic"
  },
  {
    "question_text": "インスタンスの情報(`self`)の代わりに、クラス自身の情報(`cls`)を最初の引数として受け取るメソッドを定義するデコレータはどれですか？",
    "choice_a": "@staticmethod",
    "choice_b": "@classmethod",
    "choice_c": "@classtype",
    "choice_d": "@selfless",
    "correct_answer": "b",
    "explanation": "`@classmethod`は、クラスそのものに関連する操作を行うメソッドを定義するときに使います。例えば、特定の形式の文字列からインスタンスを作成する、といった処理でよく使われます。",
    "category": "Python (デコレータ)",
    "difficulty": "basic"
  },
  {
    "question_text": "オブジェクトが`'name'`という名前の属性を持っているかどうかを、`True`か`False`で確認できる組み込み関数はどれですか？",
    "choice_a": "getattr(obj, 'name')",
    "choice_b": "hasattr(obj, 'name')",
    "choice_c": "checkattr(obj, 'name')",
    "choice_d": "isattr(obj, 'name')",
    "correct_answer": "b",
    "explanation": "`hasattr`は「has attribute（属性を持っているか）」の略です。プログラムの実行中に、特定の属性が存在するかどうかを安全に確認したいときに使います。",
    "category": "Python (組み込み関数)",
    "difficulty": "basic"
  },
  {
    "question_text": "オブジェクトの属性の値を、属性名を文字列で指定して取得する組み込み関数はどれですか？",
    "choice_a": "getattr(obj, 'name')",
    "choice_b": "hasattr(obj, 'name')",
    "choice_c": "setattr(obj, 'name')",
    "choice_d": "readattr(obj, 'name')",
    "correct_answer": "a",
    "explanation": "`getattr`は「get attribute（属性を取得する）」の略です。属性名を動的に変更しながら値を取得したい場合などに便利です。",
    "category": "Python (組み込み関数)",
    "difficulty": "basic"
  },
  {
    "question_text": "オブジェクトの属性に、属性名を文字列で指定して新しい値を設定（代入）する組み込み関数はどれですか？",
    "choice_a": "getattr(obj, 'name', 'Pico')",
    "choice_b": "hasattr(obj, 'name', 'Pico')",
    "choice_c": "setattr(obj, 'name', 'Pico')",
    "choice_d": "writeattr(obj, 'name', 'Pico')",
    "correct_answer": "c",
    "explanation": "`setattr`は「set attribute（属性を設定する）」の略です。`obj.name = 'Pico'`と書くのと同じ意味になります。",
    "category": "Python (組み込み関数)",
    "difficulty": "basic"
  },
  {
    "question_text": "オブジェクトが持っている全ての属性やメソッドの名前を、一覧（リスト）として取得できる組み込み関数はどれですか？",
    "choice_a": "vars(obj)",
    "choice_b": "list(obj)",
    "choice_c": "all(obj)",
    "choice_d": "dir(obj)",
    "correct_answer": "d",
    "explanation": "`dir()`関数を使うと、そのオブジェクトでどんな操作ができるのか（どんな属性やメソッドがあるのか）を一覧で確認することができます。",
    "category": "Python (組み込み関数)",
    "difficulty": "basic"
  },
  {
    "question_text": "インスタンスが持つことができる属性の名前を、あらかじめ決まったものだけに制限したい場合に定義する特殊な属性はどれですか？",
    "choice_a": "__attributes__",
    "choice_b": "__slots__",
    "choice_c": "__props__",
    "choice_d": "__limit__",
    "correct_answer": "b",
    "explanation": "`__slots__`に属性名のリストを指定すると、それ以外の名前の属性をインスタンスに持たせようとするとエラーになります。意図しない属性の追加を防いだり、メモリを節約したりする効果があります。",
    "category": "Python (特殊メソッド)",
    "difficulty": "basic"
  }
];
