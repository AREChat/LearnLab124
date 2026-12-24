/* 問題データの訂正（index2.js のあとに読み込む）
 * 2026-11-06：問題文の見直し。データ本体（index2.js）は変えず、読み込み直後にここで直します。
 *  1. 項目名の綴り違い（correct_cancer / question_t_text）と、余分な項目（choice_a_en）を直す
 *  2. ○×問題の選択肢を、問いの形に合わせる（「〜ですか？」→はい／いいえ、「〜である。」→正しい／誤り）
 *  3. 表示されない画像を前提にしていた問題を、問題文だけで解ける形に書きかえる
 *  4. 選択肢がかけていた問題を作り直す
 *  5. 答えが「YES」「いいえ」などの文字になっていて、選んでも必ず不正解になっていた問題（約300問）を、選択肢の記号（a／b）に直す
 *  6. 文字を入力する問題で、答えが「継承 (Inheritance)」のようにかっこで言い換えを併記した形のもの（約60問）を、片方だけでも正解にする
 *  9. 説明の文で答える問題は、不正解と出ても「意味が同じなら正解にする」ボタンで正解にできる
 */
(function () {
  'use strict';
  var NAMES = ['Python_veryeasy', 'Python_verybasic', 'Python_veryhard', 'Python_veryrandom', 'Python_easy', 'Python_Basic', 'Python_hard', 'Python',
    'SQL_Basic', 'SQL_easy', 'SQL_hard', 'SQL', 'WEB_Basic', 'WEB_easy', 'WEB_hard', 'WEB'];

  // 3・4：問題文（先頭がこの文字列で始まるもの）→ 書きかえる項目
  var REWRITE = [
    // 5：選択肢が2つ同じ「含まれ」で、他の選択肢も「…ます」につながらなかった問題を、問いの形に直す（SQL・SQL_hard の2か所）
    // kind: 'mc' は選択肢がある問題だけ、'text' は文字を入力する問題（選択肢が空）だけに当てはめる（同じ書き出しの問題が両方ある）
    { start: 'SQLでは、`NULL` 値は `COUNT(*)` の集計に「[ ]」ます', kind: 'mc', set: {
      question_text: 'SQLでは、`NULL` 値は `COUNT(*)` の集計でどのように扱われますか？',
      choice_a: '含まれる', choice_b: '除外される', choice_c: '場合による', choice_d: 'エラーになる' } },
    // 入力式の同じ問題：答えは「含まれ」のまま。ヒントの「（含まれ/含まれ）」が同じ語のくり返しだったので直す
    { start: 'SQLでは、`NULL` 値は `COUNT(*)` の集計に「[ ]」ます', kind: 'text', set: {
      question_text: 'SQLでは、`NULL` 値は `COUNT(*)` の集計に「[ ]」ます。（「含まれ」か「除外され」のどちらか）' } },
    // 7：「*」（ユニバーサルセレクタ）の記号が消えて「」だけになっていた問題を直す（WEB_easy・WEB）
    { start: 'CSSのセレクタ「」はすべての要素にマッチするが', set: {
      question_text: 'CSSのセレクタ「*」（ユニバーサルセレクタ）はすべての要素にマッチするが、パフォーマンスへの影響はほとんどない。',
      explanation: 'ユニバーサルセレクタ「*」は、文書内のすべての要素をチェックするため、特に大規模なDOMではパフォーマンスに悪影響を与える可能性があります。' } },
    { start: 'コマンドプロンプトを起動するために、検索ボックスに入力する3文字の言葉は何ですか', set: {
      explanation: 'コマンドプロンプトを起動するための命令は「cmd」です。スタートメニューの検索ボックスに「cmd」と入力して開きます。' } },
    { start: 'ファイルをダブルクリックしたときに、自動で開くアプリのことを何と呼びますか', set: {
      explanation: '「既定のアプリ」とは、その種類のファイルを開くときの「お決まりのアプリ」のことです。たとえばPythonファイル（.py）は、既定のアプリに設定されたものが開きます。' } },
    { start: 'ファイルの既定のアプリを変更したいとき、まずファイルに対して行う操作は何ですか', set: {
      explanation: 'ファイルの設定を変更したり、特別な操作をしたりするときは、まず右クリックしてメニューを表示させます。右クリックから「プロパティ」を選ぶと、既定のアプリなどの設定を変えられます。' } },
    { start: 'Pythonのプログラムでは、`print` と `Print` のように', set: {
      explanation: 'Pythonでは、大文字と小文字が厳密に区別されます。たとえば `len` と書くべきところを `Len` と書くと、「その名前は知りません」というエラー（NameError）になります。' } },
    { start: '画像に表示された `NameError: name \'Len\' is not defined`', set: {
      question_text: 'Pythonで `Len([1, 2, 3])` を実行したところ、`NameError: name \'Len\' is not defined` というエラーが出ました。このエラーは何を意味していますか？' } },
    { start: '画像の最終結果を見ると、リスト`drink`には全部でいくつの飲み物が入っていますか', set: {
      question_text: "次のリストには、全部でいくつの飲み物が入っていますか？\n`drink = ['coffee', 'tea', 'milk', 'water']`",
      explanation: 'リストは `[\'coffee\', \'tea\', \'milk\', \'water\']` です。カンマで区切られた要素の数を数えると、4つあります。' } },
    { start: '画像のコード`for x in \'PYTHON\':`のように', set: {
      question_text: "`for x in 'PYTHON':` の `'PYTHON'` のように、文字がならんだものを何と呼びますか？" } },
    { start: 'プログラミングにおける「変数」の一番近い説明はどれですか', set: {
      explanation: '変数は、たとえば「宝物」という名前の箱に「ダイヤモンド」という1つのデータだけを入れるようなイメージです。中身を入れ替えることはできますが、同時には1つしか保持できません。' } },
    { start: 'プログラミングにおける「イテラブル」の一番近い説明はどれですか', set: {
      explanation: 'イテラブルは、自動販売機に複数の飲み物（データ）が順番に入っていて、ボタンを押して一つずつ取り出せるようなイメージです。リストや文字列が代表例です。' } },
    { start: '変数「宝物」の中身を「ダイヤモンド」から「金の延べ棒」に変えたいとき', set: {
      explanation: '変数の値は、新しい値を代入することで上書きされます。`宝物 = "金の延べ棒"` と書くことで、中身を入れ替えられます。' } },
    { start: '画像にある`for`文は何をするために使われていますか', set: {
      question_text: "次のコードの `for` 文は、何をするために使われていますか？\n```python\ndrinks = ['coffee', 'tea', 'milk']\nfor d in drinks:\n    print(d)\n```" } },
    { start: 'コード `for score in scores:` において、`scores`から取り出された個々の点数を', set: {
      explanation: '`for`ループでは、イテラブル`scores`から取り出した値が、ループの各回で一時的に変数`score`に代入されます。' } },
    { start: '画像のまとめ表によると、「変数」の役割として正しいものはどれですか', set: {
      question_text: '「変数」と「イテラブル」の違いをまとめたとき、「変数」の役割として正しいものはどれですか？',
      explanation: '変数の役割は「データを1つだけ保持する」ことです。例として`x = 10`のように、1つの値だけが入ります。' } },
    { start: '画像のまとめ表によると、「イテラブル」の役割として正しいものはどれですか', set: {
      question_text: '「変数」と「イテラブル」の違いをまとめたとき、「イテラブル」の役割として正しいものはどれですか？',
      explanation: 'イテラブルの役割は「複数のデータをまとめて保持し、繰り返し処理の対象となる」ことです。自動販売機のように、たくさんの商品が入っているイメージです。' } },
    { start: '画像の説明の結論として、変数とイテラブルの違いを理解すると', set: {
      question_text: '変数とイテラブルの違いを理解すると、特にどんなプログラミングの理解が深まりますか？',
      explanation: '特に `for` ループを使ったプログラミングの理解が深まります。`for` ループは、イテラブルから値を一つずつ取り出して変数に入れながら、繰り返し処理をするためです。' } },
    { start: '中身が何もない、空のリストを作成するにはどう書きますか', set: {
      question_text: '中身が何もない、空のリストを作るには、`my_list = ` のあとに何と書きますか？（角括弧2文字）',
      correct_answer: '[]' } },
    { start: 'Pythonの `float()` 関数は、文字列や整数を浮動小数点数に変換する。', set: {
      explanation: '正しい記述です。`float("3.14")` は 3.14、`float(2)` は 2.0 になります。' } },
    { start: 'Pythonの `map()` 関数は、関数とイテラブルを受け取り', set: {
      explanation: '正しい記述です。`map(関数, イテラブル)` は、各要素に関数を適用した結果を順に返すイテレータ（map オブジェクト）を作ります。' } },
    { start: 'Pythonの `filter()` 関数は、関数とイテラブルを受け取り', set: {
      explanation: '正しい記述です。`filter(関数, イテラブル)` は、関数が `True` を返した要素だけを取り出すイテレータを作ります。' } },
    { start: 'Pythonの `type()` 関数は、オブジェクトの型を返す。', set: {
      explanation: '正しい記述です。`type(10)` は `<class \'int\'>` を返します。' } },
    { start: 'クラスの `__str__` メソッドは、`print()` 関数など', set: {
      explanation: '正しい記述です。`__str__` を定義すると、`print()` や `str()` で、人が読みやすい文字列として表示されます。' } },
    // 選択肢がかけていた問題
    { start: '`WeakMap`オブジェクトの主な特徴は何ですか', set: {
      choice_a: 'キーへの参照が「弱く」、ほかから参照されなくなると、キーと値が自動的に削除される',
      choice_b: 'キーに文字列しか使えない',
      choice_c: '`size`プロパティで要素数を調べられる',
      choice_d: 'キーと値が自動的にソートされる',
      correct_answer: 'a' } }
  ];

  function isQuestionForm(t) { return /[？?]/.test(t) || /(ですか|ますか|でしょうか)/.test(t); }
  var YES = { 'YES': 1, 'yes': 1, 'Yes': 1, 'はい': 1 }, NO = { 'NO': 1, 'no': 1, 'No': 1, 'いいえ': 1 };

  function fix(q) {
    if (!q || typeof q !== 'object') return;
    // 1：綴り違いと余分な項目
    if (q.question_text === undefined && q.question_t_text !== undefined) { q.question_text = q.question_t_text; delete q.question_t_text; }
    if (q.correct_answer === undefined && q.correct_cancer !== undefined) { q.correct_answer = q.correct_cancer; delete q.correct_cancer; }
    if (q.choice_a_en !== undefined) delete q.choice_a_en;
    // 答えが「a〜d」ではなく「YES」「いいえ」などの文字になっている問題を、選択肢の記号に直す
    // （そのままだと、どちらを選んでも不正解になってしまう）
    if (q.choice_a !== undefined && String(q.choice_a).trim() !== '' && ['a', 'b', 'c', 'd'].indexOf(q.correct_answer) < 0 && q.correct_answer !== undefined) {
      var ca = String(q.correct_answer).trim().toLowerCase(), found = '';
      ['a', 'b', 'c', 'd'].forEach(function (k) { if (!found && q['choice_' + k] !== undefined && String(q['choice_' + k]).trim().toLowerCase() === ca) found = k; });
      if (!found) {
        if (/^(yes|はい|○|〇|true|正しい|正しいです)$/.test(ca)) found = 'a';
        else if (/^(no|いいえ|×|false|誤り|間違い|間違っています)$/.test(ca)) found = 'b';
      }
      if (found) q.correct_answer = found;
    }
    var text = String(q.question_text || '');
    // 3・4：書きかえ
    for (var i = 0; i < REWRITE.length; i++) {
      var hasChoices = q.choice_a !== undefined && String(q.choice_a).trim() !== '';
      if (REWRITE[i].kind === 'mc' && !hasChoices) continue;
      if (REWRITE[i].kind === 'text' && hasChoices) continue;
      if (text.indexOf(REWRITE[i].start) === 0) {
        for (var k in REWRITE[i].set) q[k] = REWRITE[i].set[k];
        text = String(q.question_text);
        break;
      }
    }
    // 2：○×問題の選択肢
    if (q.choice_a !== undefined && q.choice_b !== undefined && q.choice_c === undefined) {
      if (YES[q.choice_a] && NO[q.choice_b]) {
        if (isQuestionForm(text)) { q.choice_a = 'はい'; q.choice_b = 'いいえ'; }
        else { q.choice_a = '正しい'; q.choice_b = '誤り'; }
      }
    }
  }

  // 問題集（static/js/q/NAME.js）は、選ばれたときに QLoad が 1つずつ読み込み、読み込んだ直後に 上の fix を かける。
  // （以前は index2.js に 全部 入っていて、ページを開くたびに 約5.8MB 読んでいた → 選んだ分だけに）
  var Q_COUNTS = {"Python_veryeasy": 160, "Python_verybasic": 150, "Python_veryhard": 70, "Python_veryrandom": 380, "Python_easy": 737, "Python_Basic": 796, "Python_hard": 558, "Python": 2043, "SQL_Basic": 345, "SQL_easy": 396, "SQL_hard": 441, "SQL": 811, "WEB_Basic": 551, "WEB_easy": 437, "WEB_hard": 643, "WEB": 1633};
  window.Q_COUNTS = Q_COUNTS;
  var qDone = {}, qWait = {};
  function qOne(name) {
    if (qDone[name]) return Promise.resolve();
    if (qWait[name]) return qWait[name];
    if (NAMES.indexOf(name) < 0) return Promise.resolve();
    qWait[name] = new Promise(function (resolve, reject) {
      function ok() {
        var arr = window[name];
        if (Array.isArray(arr) && !qDone[name]) { arr.forEach(fix); }
        qDone[name] = true; resolve();
      }
      if (Array.isArray(window[name])) { ok(); return; }
      var sc = document.createElement('script');
      sc.charset = 'utf-8'; sc.async = true; sc.src = 'static/js/q/' + name + '.js?v=1';
      sc.onload = ok;
      sc.onerror = function () { delete qWait[name]; reject(new Error('問題集を読み込めませんでした: ' + name)); };
      document.head.appendChild(sc);
    });
    return qWait[name];
  }
  window.QLoad = function (names) {
    return Promise.all((names || []).map(qOne)).then(function () {});
  };

  // 6：文字を入力する問題の答え合わせを、少しだけ ゆるくする。
  //   答えが「継承 (Inheritance)」「ラムダ関数 (or 無名関数)」のように、言い換えをかっこで併記した形のとき、
  //   「継承」だけ・「Inheritance」だけ でも正解にする（そのままだと、全部を同じ形で打たないと不正解だった）。
  //   全角半角・大文字小文字・空白・引用符の違いも許す。コードの形の答え（; や = を含む）と、かっこが2組以上ある答えは、これまでどおり。
  function normAns(s) {
    s = String(s == null ? '' : s);
    try { s = s.normalize('NFKC'); } catch (_e) {}
    return s.toLowerCase().replace(/[\s'"`\u2018\u2019\u201c\u201d]/g, '');
  }
  function answerCandidates(ans) {
    var a = String(ans == null ? '' : ans).trim(), out = [a], m;
    if (/[;=]/.test(a)) return out;
    m = a.match(/^(.+?)\s+[（(]\s*(?:or|OR|または|もしくは)?\s*(.+?)\s*[）)]\s*$/) ||
        a.match(/^(.+?)[（(]\s*(?:or|OR|または|もしくは)\s*(.+?)\s*[）)]\s*$/) ||
        a.match(/^(.+?)（\s*(.+?)\s*）\s*$/);
    if (m && m[1].trim() && m[2].trim() && !/[（(]/.test(m[1])) out.push(m[1].trim(), m[2].trim());
    return out;
  }
  try {
    if (typeof QuizApp !== 'undefined' && QuizApp && QuizApp.quiz && typeof QuizApp.quiz.checkAnswer === 'function' && !QuizApp.quiz.__lenientText) {
      var origCheck = QuizApp.quiz.checkAnswer;
      QuizApp.quiz.checkAnswer = function (userAnswer, question) {
        try {
          if (this.isTextInputQuestion(question)) {
            var u = normAns(userAnswer);
            if (u) {
              var cs = answerCandidates(question.correct_answer || question.answer);
              for (var i = 0; i < cs.length; i++) { var c = normAns(cs[i]); if (c && u === c) return true; }
            }
          }
        } catch (_e) {}
        return origCheck.apply(this, arguments);
      };
      QuizApp.quiz.__lenientText = true;
    }
  } catch (_e) {}

  // 7：選択肢・正解・解説に「<p>」「<input>」「&lt;」のような HTML の書き方の文字が入った問題が、
  //   画面で HTML として読まれてしまい、タグが消える不具合を直す。
  //   （例：「<mark>」「<span>」の選択肢が、「A.」「B.」だけの空白になる／解説の途中が欠ける／「正解は「」です」になる。
  //     「<」と「&lt;」の選択肢が、どちらも「<」に見える問題もあった）
  //   元のデータは変えずに、画面に出す直前の控えの中で、& < > を文字として置きかえて渡す。
  function escHtml(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  var SHOWN = ['a', 'b', 'c', 'd', 'choice_a', 'choice_b', 'choice_c', 'choice_d', 'explanation', 'explain', 'correct_answer', 'answer'];
  function shownCopy(q) {
    if (!q || typeof q !== 'object') return q;
    var c = Object.assign({}, q);
    SHOWN.forEach(function (f) { if (typeof c[f] === 'string') c[f] = escHtml(c[f]); });
    return c;
  }
  try {
    if (typeof QuizApp !== 'undefined' && QuizApp && QuizApp.ui && !QuizApp.ui.__plainText) {
      var origChoices = QuizApp.ui.renderChoices, origFeedback = QuizApp.ui.showFeedback;
      if (typeof origChoices === 'function') {
        QuizApp.ui.renderChoices = function (question) { return origChoices.call(this, shownCopy(question)); };
      }
      if (typeof origFeedback === 'function') {
        QuizApp.ui.showFeedback = function (isCorrect, question) { return origFeedback.call(this, isCorrect, shownCopy(question)); };
      }
      QuizApp.ui.__plainText = true;
    }
  } catch (_e) {}
  // 8：4択（多択）の選択肢の ならびを、問題を出すたびに ランダムに する（答えが いつも 同じ場所に ならないように）。
  //   正解の判定は、ボタンに ついている キー（a〜d）で 行っているので、ならびを かえても 正誤は かわらない。
  //   ただし「Aと Bの 両方」「すべて」「上記」「選択肢c は…」のように、ほかの選択肢の 場所に 頼る 問題は、ならびを かえない。
  var REF_CHOICE = /(すべて|全て|どれも|いずれも|上記|両方|どちらも|選択肢|^[A-Da-dア-エ①-④]$|[A-Da-dア-エ][、と・&＆,][A-Da-dア-エ]|[A-D]のみ|のうち|以外のすべて)/;
  var REF_EXPLAIN = /(選択肢\s*[a-dA-DＡ-Ｄ]|正解は\s*[a-dA-DＡ-Ｄ]\b|[a-dA-DＡ-Ｄ]が正解|[（(][a-dA-DＡ-Ｄ][）)]|[a-dA-D]\))/;
  function keepOrder(q) {
    try {
      var keys = ['a', 'b', 'c', 'd'];
      for (var i = 0; i < keys.length; i++) {
        var t = q[keys[i]] != null ? q[keys[i]] : q['choice_' + keys[i]];
        if (typeof t === 'string' && REF_CHOICE.test(t.trim())) return true;
      }
      var ex = String(q.explanation != null ? q.explanation : (q.explain != null ? q.explain : ''));
      return REF_EXPLAIN.test(ex);
    } catch (_e) { return true; }
  }
  try {
    if (typeof QuizApp !== 'undefined' && QuizApp && QuizApp.ui && typeof QuizApp.ui.renderChoices === 'function' && !QuizApp.ui.__shuffleChoices) {
      var origRender = QuizApp.ui.renderChoices;
      QuizApp.ui.renderChoices = function (question) {
        var r = origRender.apply(this, arguments);
        try {
          var area = QuizApp.dom && QuizApp.dom.choicesArea;
          if (!area || !question || keepOrder(question)) return r;
          var btns = Array.prototype.slice.call(area.querySelectorAll('.choice-btn'));
          if (btns.length < 3) return r;
          for (var i = btns.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = btns[i]; btns[i] = btns[j]; btns[j] = t; }
          btns.forEach(function (b, k) {
            b.innerHTML = b.innerHTML.replace(/^(\s*)[A-D]\.(\s)/, '$1' + String.fromCharCode(65 + k) + '.$2');
            area.appendChild(b);
          });
        } catch (_e) {}
        return r;
      };
      QuizApp.ui.__shuffleChoices = true;
    }
  } catch (_e) {}

  // 9：説明の 文で 答える 問題（記述式で、答えに ひらがなが 入るもの＝言いかたが いくつも ある）は、
  //   一字一句 同じに 打たないと 不正解に なるので、「意味が 同じなら 正解にする」ボタンを 出す（自分で 答え合わせ）。
  function isPhraseAnswer(q) {
    var a = String(q.correct_answer != null && q.correct_answer !== '' ? q.correct_answer : (q.answer || ''));
    a = a.replace(/\s*[（(][^（()）]*[)）]\s*$/, '');   // かっこの 言いかえは のぞいて 見る
    a = a.trim();
    return /[ぁ-ん]/.test(a) && !/^(はい|いいえ|ある|ない)$/.test(a);   // はい／いいえ などは 決まった 答えなので 出さない
  }
  function addSelfMark() {
    var box = QuizApp.dom && QuizApp.dom.explanationText; if (!box) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'self-mark-btn';
    b.textContent = '✅ 自分の 答えと 意味が 同じなので、正解にする';
    b.style.cssText = 'display:block;margin:10px 0;padding:10px 16px;border-radius:10px;border:2px solid #16a34a;background:#f0fdf4;color:#14532d;font-weight:bold;font-size:1em;cursor:pointer;';
    b.addEventListener('click', function () {
      if (b.disabled) return; b.disabled = true;
      QuizApp.state.correctAnswers++;
      var msg = box.querySelector('.result-message');
      if (msg) { msg.textContent = '🎉 正解にしました！'; msg.classList.remove('incorrect'); msg.classList.add('correct'); }
      var area = QuizApp.dom.explanationArea;
      if (area) { area.classList.remove('incorrect'); area.classList.add('correct'); }
      b.remove();
    });
    var ans = box.querySelector('.correct-answer-display');
    if (ans && ans.parentNode) ans.parentNode.insertBefore(b, ans.nextSibling); else box.insertBefore(b, box.firstChild);
  }
  try {
    if (typeof QuizApp !== 'undefined' && QuizApp && QuizApp.ui && typeof QuizApp.ui.showFeedback === 'function' && !QuizApp.ui.__selfMark) {
      var prevFeedback = QuizApp.ui.showFeedback;
      QuizApp.ui.showFeedback = function (isCorrect, question) {
        var r = prevFeedback.apply(this, arguments);
        try { if (!isCorrect && QuizApp.quiz.isTextInputQuestion(question) && isPhraseAnswer(question)) addSelfMark(); } catch (_e) {}
        return r;
      };
      QuizApp.ui.__selfMark = true;
    }
  } catch (_e) {}
})();

/* ── モード選択カードの「問題数」を、実際のデータの数に合わせて書き換える（数字が古くならないように） ── */
(function () {
  function n(name) { try { var d = window[name]; if (Array.isArray(d)) return d.length; return (window.Q_COUNTS && window.Q_COUNTS[name]) || 0; } catch (_e) { return 0; } }
  function sum(list) { var t = 0; for (var i = 0; i < list.length; i++) t += n(list[i]); return t; }
  var PY = ['Python_easy', 'Python_Basic', 'Python_hard', 'Python'];
  var SQ = ['SQL_easy', 'SQL_Basic', 'SQL_hard', 'SQL'];
  var WB = ['WEB_easy', 'WEB_Basic', 'WEB_hard', 'WEB'];
  function paint() {
    try {
      var v = { python: sum(PY), sql: sum(SQ), html_css: sum(WB) };
      v.all = v.python + v.sql + v.html_css;
      var els = document.querySelectorAll('[data-qcnt]');
      for (var i = 0; i < els.length; i++) {
        var k = els[i].getAttribute('data-qcnt');
        if (v[k] > 0) els[i].textContent = v[k].toLocaleString('en-US');
      }
    } catch (_e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', paint); else paint();
})();
