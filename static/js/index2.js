/**
 * クイズアプリケーションのメインロジック
 * @namespace QuizApp
 */
const QuizApp = {
    /**
     * アプリケーションの状態を管理
     * @property {object} state
     */
    state: {
        playerName: '',
        quizMode: 'python',
        difficulty: 'basic',
        questions: [],
        currentQuestionIndex: 0,
        correctAnswers: 0,
        startTime: null,
        selectedAnswer: null,
        isAnswered: false,
    },

    /**
     * アプリケーションの設定値
     * @property {object} config
     */
    config: {
        totalQuestions: 40,
        apiTimeout: 3000,
        modeNames: { 
            all: '全分野', 
            python: 'Python特化', 
            sql: 'SQL特化', 
            html_css: 'Web技術特化' 
        },
        difficultyNames: { 
            easy: '初級（○×）', 
            basic: '中級（4択）', 
            hard: '上級（記述）', 
            random: 'ランダム' 
        },
        resultComments: {
            100: '🎉 パーフェクト！素晴らしい知識です！',
            90: '🌟 優秀！かなりの実力をお持ちですね！',
            80: '👍 良くできました！基礎はしっかりしています！',
            70: '📚 もう少し！復習して再挑戦しましょう！',
            60: '💪 基本から見直して頑張りましょう！',
            0: '🔥 諦めずに学習を続けましょう！必ず上達します！',
        },
    },

    /**
     * DOM要素への参照
     * @property {object} dom
     */
    dom: {},

    /**
     * アプリケーションの初期化
     */
    init() {
        // DOM要素をキャッシュ
        this.dom = {
            screens: {
                top: document.getElementById('top-screen'),
                mode: document.getElementById('mode-screen'),
                quiz: document.getElementById('quiz-screen'),
                result: document.getElementById('result-screen'),
            },
            playerNameInput: document.getElementById('playerName'),
            startButton: document.getElementById('startButton'),
            backToTopButton: document.getElementById('backToTopButton'),
            startQuizButton: document.getElementById('startQuizButton'),
            quizModeDisplay: document.getElementById('quiz-mode-display'),
            quizDifficultyDisplay: document.getElementById('quiz-difficulty-display'),
            progressInfo: document.getElementById('quiz-progress'),
            progressFill: document.getElementById('progress-fill'),
            currentQuestionNum: document.getElementById('current-question-num'),
            questionText: document.getElementById('question-text'),
            choicesArea: document.getElementById('choices-area'),
            inputArea: document.getElementById('input-area'),
            answerInput: document.getElementById('answer-input'),
            explanationArea: document.getElementById('explanation-area'),
            explanationText: document.getElementById('explanation-text'),
            retireBtn: document.getElementById('retire-btn'),
            submitAnswerBtn: document.getElementById('submit-answer-btn'),
            nextQuestionBtn: document.getElementById('next-question-btn'),
            resultPlayerName: document.getElementById('result-player-name'),
            correctCount: document.getElementById('correct-count'),
            totalCount: document.getElementById('total-count'),
            accuracyRate: document.getElementById('accuracy-rate'),
            resultComment: document.getElementById('result-comment'),
            resultMode: document.getElementById('result-mode'),
            resultDifficulty: document.getElementById('result-difficulty'),
            resultTime: document.getElementById('result-time'),
            retryButton: document.getElementById('retry-button'),
            changeModeButton: document.getElementById('change-mode-button'),
            loadingScreen: document.getElementById('loading-screen'),
        };

        this.attachEventListeners();
        this.ui.showScreen('top');
        console.log('QuizApp initialized.');
    },

    /**
     * すべてのイベントリスナーを登録
     */
    attachEventListeners() {
        this.dom.startButton.addEventListener('click', () => this.handlers.startModeSelection());
        this.dom.playerNameInput.addEventListener('keypress', (e) => e.key === 'Enter' && this.handlers.startModeSelection());
        
        this.dom.startQuizButton.addEventListener('click', () => this.handlers.startQuiz());
        this.dom.backToTopButton.addEventListener('click', () => this.ui.showScreen('top'));
        
        this.dom.submitAnswerBtn.addEventListener('click', () => this.handlers.submitAnswer());
        this.dom.answerInput.addEventListener('keypress', (e) => e.key === 'Enter' && !this.dom.submitAnswerBtn.disabled && this.handlers.submitAnswer());
        
        this.dom.nextQuestionBtn.addEventListener('click', () => this.handlers.nextQuestion());
        this.dom.retireBtn.addEventListener('click', () => this.handlers.retire());
        
        this.dom.retryButton.addEventListener('click', () => this.ui.showScreen('top'));
        this.dom.changeModeButton.addEventListener('click', () => this.ui.showScreen('mode'));

        // 記述式の入力監視
        this.dom.answerInput.addEventListener('input', () => {
            const answer = this.dom.answerInput.value.trim();
            this.dom.submitAnswerBtn.disabled = answer === '';
            this.state.selectedAnswer = answer;
        });
    },
    
    // ===================================
    // イベントハンドラ
    // ===================================
    handlers: {
        /**
         * プレイヤー名を確認し、モード選択画面へ遷移
         */
        startModeSelection() {
            const playerName = QuizApp.dom.playerNameInput.value.trim();
            if (!playerName) {
                alert('プレイヤー名を入力してください！');
                QuizApp.dom.playerNameInput.focus();
                return;
            }
            if (playerName.length > 20) {
                alert('プレイヤー名は20文字以内で入力してください！');
                return;
            }
            QuizApp.state.playerName = playerName;
            QuizApp.ui.showScreen('mode');
        },
        
        /**
         * クイズを開始
         */
        async startQuiz() {
            QuizApp.state.quizMode = document.querySelector('input[name="quizMode"]:checked').value;
            QuizApp.state.difficulty = document.querySelector('input[name="difficulty"]:checked').value;
            
            QuizApp.ui.showLoading(true);
            try {
                await QuizApp.api.loadQuestions();
                QuizApp.quiz.initialize();
                QuizApp.ui.showScreen('quiz');
                QuizApp.quiz.displayQuestion();
            } catch (error) {
                console.error('クイズの開始に失敗しました:', error);
                alert('クイズの開始に失敗しました。モード選択に戻ります');
                QuizApp.ui.showScreen('mode');
            } finally {
                QuizApp.ui.showLoading(false);
            }
        },

        /**
         * 回答を送信し、正誤判定を行う
         */
        submitAnswer() {
            if (QuizApp.state.isAnswered || !QuizApp.state.selectedAnswer) return;
            
            // クイズ回答時にポイントを消費
            if (typeof pointsManager !== 'undefined') {
                pointsManager.onQuizComplete();
            }
            
            QuizApp.state.isAnswered = true;
            const question = QuizApp.state.questions[QuizApp.state.currentQuestionIndex];
            const isCorrect = QuizApp.quiz.checkAnswer(QuizApp.state.selectedAnswer, question);

            if (isCorrect) QuizApp.state.correctAnswers++;
            
            QuizApp.ui.showFeedback(isCorrect, question);
        },

        /**
         * 次の問題へ進む
         */
        nextQuestion() {
            QuizApp.state.currentQuestionIndex++;
            if (QuizApp.state.currentQuestionIndex >= QuizApp.config.totalQuestions || 
                QuizApp.state.currentQuestionIndex >= QuizApp.state.questions.length) {
                QuizApp.quiz.showResult();
            } else {
                QuizApp.quiz.displayQuestion();
            }
        },

        /**
         * クイズをリタイア
         */
        retire() {
            if (confirm('本当にリタイアしますか？\n現在の結果が表示されます。')) {
                QuizApp.quiz.showResult();
            }
        },
    },

    // ===================================
    // クイズコアロジック
    // ===================================
    quiz: {
        /**
         * クイズの状態をリセット
         */
        initialize() {
            Object.assign(QuizApp.state, {
                currentQuestionIndex: 0,
                correctAnswers: 0,
                startTime: Date.now(),
                isAnswered: false,
            });
            QuizApp.ui.updateQuizHeader();
            QuizApp.ui.updateProgress();
        },

        /**
         * 現在の問題を表示
         */
        displayQuestion() {
            const question = QuizApp.state.questions[QuizApp.state.currentQuestionIndex];
            if (!question) {
                console.warn('これ以上問題がありません。結果を表示します。');
                this.showResult();
                return;
            }

            QuizApp.state.isAnswered = false;
            QuizApp.state.selectedAnswer = null;

            QuizApp.ui.updateQuizHeader();
            QuizApp.ui.updateProgress();
            QuizApp.dom.questionText.textContent = question.question || question.question_text || 'エラー: 問題文が見つかりません';
            QuizApp.ui.hideFeedback();

            // 問題形式に応じてUIを生成
            if (this.isTextInputQuestion(question)) {
                QuizApp.ui.renderTextInput();
            } else if (this.isYesNoQuestion(question)) {
                QuizApp.ui.renderYesNoQuestion(question);
            } else {
                QuizApp.ui.renderChoices(question);
            }
        },

        /**
         * ★★★ 修正箇所 ★★★
         * 記述式問題かどうかを、問題の構造から判定
         */
        isTextInputQuestion(question) {
            // 'random'難易度では問題の形式が混在するため、難易度設定ではなく問題の構造で判断する
            // 選択肢のキーが一つも存在しない場合、記述式問題とみなす
            const choiceKeys = ['a', 'b', 'c', 'd', 'choice_a', 'choice_b', 'choice_c', 'choice_d'];
            return !choiceKeys.some(key => question.hasOwnProperty(key) && question[key] && String(question[key]).trim() !== '');
        },

        /**
         * ★★★ 修正箇所 ★★★
         * ○×問題かどうかを、問題の構造から判定
         */
        isYesNoQuestion(question) {
            // 'random'難易度に対応するため、問題の構造で判断する
            // 選択肢 'c' や 'd' がなく、'a' と 'b' のみを持つ場合は○×問題の可能性が高い
            const hasA = question.hasOwnProperty('a') || question.hasOwnProperty('choice_a');
            const hasB = question.hasOwnProperty('b') || question.hasOwnProperty('choice_b');
            const hasC = question.hasOwnProperty('c') || question.hasOwnProperty('choice_c');
            const hasD = question.hasOwnProperty('d') || question.hasOwnProperty('choice_d');

            if (hasA && hasB && !hasC && !hasD) {
                return true;
            }

            // 従来通り、難易度 'easy' が明示的に選択されている場合は、強制的に○×形式として扱う
            if (QuizApp.state.difficulty === 'easy') {
                return true;
            }
            
            return false;
        },

        /**
         * ユーザーの回答が正しいかチェック
         * @param {string} userAnswer - ユーザーの回答
         * @param {object} question - 現在の問題オブジェクト
         * @returns {boolean} - 正解ならtrue
         */
        checkAnswer(userAnswer, question) {
            const correctAnswer = question.correct_answer || question.answer;
            
            if (this.isTextInputQuestion(question)) {
                // 記述式：大文字小文字と前後の空白を無視して比較
                return userAnswer.toLowerCase().trim() === String(correctAnswer).toLowerCase().trim();
            } else {
                // 選択式（○×、多択）：キー（"a", "b"など）を文字列として比較
                return String(userAnswer) === String(correctAnswer);
            }
        },

        /**
         * 結果画面を表示
         */
        showResult() {
            const timeTaken = Math.floor((Date.now() - QuizApp.state.startTime) / 1000);
            const questionsAttempted = QuizApp.state.isAnswered 
                ? QuizApp.state.currentQuestionIndex + 1 
                : QuizApp.state.currentQuestionIndex;
            
            const finalAttempted = Math.min(questionsAttempted, QuizApp.config.totalQuestions);
            const accuracy = finalAttempted > 0 ? Math.round((QuizApp.state.correctAnswers / finalAttempted) * 100) : 0;
            
            QuizApp.ui.renderResult(finalAttempted, accuracy, timeTaken);
            QuizApp.api.saveResult(finalAttempted, accuracy, timeTaken);
            QuizApp.ui.showScreen('result');
        }
    },

    // ===================================
    // UI更新
    // ===================================
    ui: {
        /**
         * 指定された画面を表示
         */
        showScreen(screenName) {
            Object.values(QuizApp.dom.screens).forEach(screen => screen.classList.remove('active'));
            QuizApp.dom.screens[screenName].classList.add('active');
        },

        /**
         * ローディング画面の表示/非表示
         */
        showLoading(show) {
            QuizApp.dom.loadingScreen.style.display = show ? 'flex' : 'none';
        },
        
        /**
         * クイズヘッダーを更新
         */
        updateQuizHeader() {
            const { quizMode, difficulty, currentQuestionIndex } = QuizApp.state;
            QuizApp.dom.quizModeDisplay.textContent = QuizApp.config.modeNames[quizMode];
            QuizApp.dom.quizDifficultyDisplay.textContent = QuizApp.config.difficultyNames[difficulty];
            QuizApp.dom.progressInfo.textContent = `${currentQuestionIndex + 1} / ${QuizApp.config.totalQuestions}`;
        },

        /**
         * プログレスバーを更新
         */
        updateProgress() {
            const progress = ((QuizApp.state.currentQuestionIndex + 1) / QuizApp.config.totalQuestions) * 100;
            QuizApp.dom.progressFill.style.width = `${progress}%`;
            QuizApp.dom.currentQuestionNum.textContent = QuizApp.state.currentQuestionIndex + 1;
        },
        
        /**
         * 問題タイプに応じた表示エリアを切り替え
         */
        toggleQuestionTypeView(type) {
            QuizApp.dom.choicesArea.style.display = type === 'choices' ? 'grid' : 'none';
            QuizApp.dom.inputArea.style.display = type === 'input' ? 'block' : 'none';
            QuizApp.dom.submitAnswerBtn.style.display = 'inline-block';
            QuizApp.dom.nextQuestionBtn.style.display = 'none';
            QuizApp.dom.submitAnswerBtn.disabled = true;
        },

        /**
         * ○×問題のUIを生成
         */
        renderYesNoQuestion(question) {
            this.toggleQuestionTypeView('choices');
            
            // JSONデータに `choice_a`, `choice_b` があれば使用し、なければデフォルト値を使用
            const choiceAText = question.choice_a || question.a || 'はい';
            const choiceBText = question.choice_b || question.b || 'いいえ';
            
            QuizApp.dom.choicesArea.innerHTML = `
                <button class="choice-btn" data-answer-key="a">○ ${choiceAText}</button>
                <button class="choice-btn" data-answer-key="b">× ${choiceBText}</button>
            `;
            
            QuizApp.dom.choicesArea.setAttribute('data-choice-count', '2');
            this.addChoiceButtonListeners();
        },

        /**
         * 多択問題のUIを生成
         */
        renderChoices(question) {
            this.toggleQuestionTypeView('choices');
            
            const choices = ['a', 'b', 'c', 'd']
                .map(key => ({ 
                    key, 
                    text: question[key] || question[`choice_${key}`] || '' 
                }))
                .filter(c => c.text && c.text.trim() !== '');

            QuizApp.dom.choicesArea.setAttribute('data-choice-count', choices.length);
            
            QuizApp.dom.choicesArea.innerHTML = choices.map((choice, index) => 
                `<button class="choice-btn" data-answer-key="${choice.key}">
                    ${String.fromCharCode(65 + index)}. ${choice.text}
                </button>`
            ).join('');

            this.addChoiceButtonListeners();
        },

        /**
         * 記述式問題のUIを生成
         */
        renderTextInput() {
            this.toggleQuestionTypeView('input');
            QuizApp.dom.answerInput.value = '';
            QuizApp.dom.answerInput.disabled = false;
            QuizApp.dom.answerInput.focus();
        },
        
        /**
         * 選択肢ボタンにイベントリスナーを登録
         */
        addChoiceButtonListeners() {
            QuizApp.dom.choicesArea.querySelectorAll('.choice-btn').forEach(btn => {
                btn.addEventListener('click', () => this.selectChoice(btn));
            });
        },

        /**
         * 選択肢をクリックしたときの処理
         */
        selectChoice(buttonEl) {
            if (QuizApp.state.isAnswered) return;
            
            QuizApp.dom.choicesArea.querySelectorAll('.choice-btn').forEach(btn => btn.classList.remove('selected'));
            buttonEl.classList.add('selected');
            
            QuizApp.state.selectedAnswer = buttonEl.dataset.answerKey;
            QuizApp.dom.submitAnswerBtn.disabled = false;
        },

        /**
         * 回答後のフィードバックを表示
         */
        showFeedback(isCorrect, question) {
            const correctAnswerKey = question.correct_answer || question.answer;

            // 選択肢のハイライト処理
            if (!QuizApp.quiz.isTextInputQuestion(question)) {
                QuizApp.dom.choicesArea.querySelectorAll('.choice-btn').forEach(btn => {
                    btn.disabled = true;
                    if (btn.dataset.answerKey === String(correctAnswerKey)) {
                        btn.classList.add('correct');
                    } else if (btn.classList.contains('selected')) {
                        btn.classList.add('incorrect');
                    }
                });
            } else {
                QuizApp.dom.answerInput.disabled = true;
            }

            // 解説エリアの生成
            let explanationHTML = `<p class="result-message ${isCorrect ? 'correct' : 'incorrect'}">
                ${isCorrect ? '🎉 正解！' : '❌ 不正解...'}
            </p>`;
            
            // 不正解の場合、正解を表示
            if (!isCorrect) {
                let correctText = '';
                if (QuizApp.quiz.isTextInputQuestion(question)) {
                    correctText = correctAnswerKey;
                } else {
                    // 正解キーに対応する選択肢のテキストを取得
                    correctText = question[correctAnswerKey] || question[`choice_${correctAnswerKey}`] || '';
                }
                explanationHTML += `<p class="correct-answer-display">
                    正解は「<strong>${correctText}</strong>」です。
                </p>`;
            }
            
            const explanation = question.explanation || question.explain || '解説はありません。';
            explanationHTML += `<p>${explanation}</p>`;
            
            QuizApp.dom.explanationText.innerHTML = explanationHTML;
            QuizApp.dom.explanationArea.className = `explanation-area ${isCorrect ? 'correct' : 'incorrect'}`;
            QuizApp.dom.explanationArea.style.display = 'block';

            // ボタン表示の切り替え
            QuizApp.dom.submitAnswerBtn.style.display = 'none';
            QuizApp.dom.nextQuestionBtn.style.display = 'inline-block';
            QuizApp.dom.nextQuestionBtn.focus();
        },

        /**
         * フィードバックエリアを非表示にする
         */
        hideFeedback() {
            QuizApp.dom.explanationArea.style.display = 'none';
        },

        /**
         * 結果画面を描画
         */
        renderResult(attempted, accuracy, timeTaken) {
            const { playerName, quizMode, difficulty, correctAnswers } = QuizApp.state;

            QuizApp.dom.resultPlayerName.textContent = playerName;
            QuizApp.dom.correctCount.textContent = correctAnswers;
            QuizApp.dom.totalCount.textContent = attempted;
            QuizApp.dom.accuracyRate.textContent = accuracy;
            
            const commentKey = Object.keys(QuizApp.config.resultComments)
                .reverse()
                .find(key => accuracy >= key) || 0;
            QuizApp.dom.resultComment.textContent = QuizApp.config.resultComments[commentKey];
            
            QuizApp.dom.resultMode.textContent = QuizApp.config.modeNames[quizMode];
            QuizApp.dom.resultDifficulty.textContent = QuizApp.config.difficultyNames[difficulty];
            
            const minutes = Math.floor(timeTaken / 60);
            const seconds = timeTaken % 60;
            QuizApp.dom.resultTime.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }
    },

    // ===================================
    // API & データ処理
    // ===================================
    api: {
        /**
         * 問題データをAPIから読み込む
         */
        async loadQuestions() {
            try {
                const allQuestions = await this.loadSelectedFiles();
                
                if (allQuestions.length === 0) {
                    throw new Error('問題データが見つかりませんでした');
                }

                // シャッフルして指定問題数を取得
                QuizApp.state.questions = QuizApp.utils.shuffleArray(allQuestions)
                    .slice(0, QuizApp.config.totalQuestions);
                
                console.log(`問題を ${QuizApp.state.questions.length} 問読み込みました。`);
                
            } catch (error) {
                console.error('問題読み込みエラー:', error);
                throw error;
            }
        },

        /**
         * 選択されたモード・難易度に応じたJSONファイルを読み込む
         */
        async loadSelectedFiles() {
      const { quizMode, difficulty } = QuizApp.state;
      const fileMapping = {
        all: {
          easy: ['Python_easy', 'SQL_easy', 'WEB_easy'],
          basic: ['Python_Basic', 'SQL_Basic', 'WEB_Basic'], 
          hard: ['Python_hard', 'SQL_hard', 'WEB_hard'],
          random: [
            'Python_easy', 'Python_Basic', 'Python_hard', 'Python', 
            'SQL_easy', 'SQL_Basic', 'SQL_hard', 'SQL',
            'WEB_easy', 'WEB_Basic', 'WEB_hard', 'WEB'
          ]
        },
        python: {
          easy: ['Python_easy'],
          basic: ['Python_Basic'],
          hard: ['Python_hard'],
          veryeasy: ['Python_veryeasy'],
          random: ['Python_easy', 'Python_Basic', 'Python_hard', 'Python']
        },
        sql: {
          easy: ['SQL_easy'],
          basic: ['SQL_Basic'],
          hard: ['SQL_hard'],
          random: ['SQL_easy', 'SQL_Basic', 'SQL_hard', 'SQL']
        },
        html_css: {
          easy: ['WEB_easy'],
          basic: ['WEB_Basic'],
          hard: ['WEB_hard'],
          random: ['WEB_easy', 'WEB_Basic', 'WEB_hard', 'WEB']
        }
      };
      const filesToLoad = fileMapping[quizMode]?.[difficulty] || [];
      // 速さのため：問題集は、選んだ分だけ ここで読み込む（static/js/q/ の中。読み込みのあとの訂正は index2-fixes.js の QLoad が行う）
      if (typeof window.QLoad === 'function') {
        try { await window.QLoad(filesToLoad); } catch (loadErr) { console.error('問題集の読み込みエラー:', loadErr); }
      }
      const allQuestions = [];
      for (const fileName of filesToLoad) {
        try {
          // インライン化したグローバル変数から取得
          const data = window[fileName];
          console.log(`Loading ${fileName}:`, typeof data, data ? data.length : 'no data');
          if (Array.isArray(data)) {
            allQuestions.push(...data);
            console.log(`${fileName} を読み込みました: ${data.length} 問`);
          } else if (data && Array.isArray(data.questions)) {
            allQuestions.push(...data.questions);
            console.log(`${fileName} を読み込みました: ${data.questions.length} 問`);
          } else {
            console.warn(`${fileName} のデータ形式が不正です`);
          }
        } catch (error) {
          console.warn(`${fileName} の読み込みに失敗:`, error.message);
        }
      }
      return allQuestions;
    },

        /**
         * 結果をローカルストレージに保存
         */
        saveResult(attempted, accuracy, timeTaken) {
            const resultData = {
                playerName: QuizApp.state.playerName,
                quizMode: QuizApp.state.quizMode,
                difficulty: QuizApp.state.difficulty,
                correctAnswers: QuizApp.state.correctAnswers,
                totalQuestions: attempted,
                accuracy,
                timeTaken,
                timestamp: new Date().toISOString(),
            };
            
            try {
                const results = JSON.parse(localStorage.getItem('quizResults') || '[]');
                results.push(resultData);
                localStorage.setItem('quizResults', JSON.stringify(results));
                console.log('結果を保存しました:', resultData);
            } catch (error) {
                console.error('結果保存エラー:', error);
            }
        },
    },

    // ===================================
    // ユーティリティ
    // ===================================
    utils: {
        /**
         * 配列をシャッフルする (Fisher-Yates algorithm)
         * @param {Array} array
         * @returns {Array} - シャッフルされた新しい配列
         */
        shuffleArray(array) {
            const newArray = [...array];
            for (let i = newArray.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
            }
            return newArray;
        }
    }
};

// DOMの読み込みが完了したらアプリケーションを初期化
document.addEventListener('DOMContentLoaded', () => QuizApp.init());

// ========================================
// セキュリティ対策: F12無効化・右クリック無効化
// ========================================
(function() {
    'use strict';
    
    // F12キー、開発者ツール、ソース表示無効化
    document.addEventListener('keydown', e => {
        if (e.key === 'F12' || 
            (e.ctrlKey && e.shiftKey && ['I', 'J', 'C'].includes(e.key.toUpperCase())) ||
            (e.metaKey && e.altKey && ['I', 'J', 'C'].includes(e.key.toUpperCase())) ||
            (e.ctrlKey && e.key.toLowerCase() === 'u') ||
            (e.metaKey && e.key.toLowerCase() === 'u')) {
            e.preventDefault();
            (window.__secAlert=window.__secAlert||function(m){var n=Date.now();if(n-(window.__secAlertAt||0)<1500)return;window.__secAlertAt=n;alert(m);})('⚠️ 開発者ツールの使用は禁止されています。利用規約違反です。');
            return false;
        }
    });

    // 右クリック無効化
    document.addEventListener('contextmenu', e => {
        e.preventDefault();
        (window.__secAlert=window.__secAlert||function(m){var n=Date.now();if(n-(window.__secAlertAt||0)<1500)return;window.__secAlertAt=n;alert(m);})('⚠️ 右クリックは無効化されています。');
        return false;
    });

    // コピー防止
    document.addEventListener('copy', e => {
        e.preventDefault();
        return false;
    });
})();

// Service Worker登録
if ('serviceWorker' in navigator) {
    Promise.resolve({scope: '(are-offline.js が あとで登録します)'}) /* 速さのため：登録は are-offline.js が、表示のあと ひまなときに おこなう */
        .then(registration => {
            console.log('Service Worker registered with scope:', registration.scope);
        })
        .catch(error => {
            console.log('Service Worker registration failed:', error);
        });
}

// ハンバーガーメニュー機能
document.addEventListener('DOMContentLoaded', () => {
    const hamburgerButton = document.getElementById('hamburger-menu-btn');
    const toc = document.getElementById('table-of-contents');

    if (hamburgerButton && toc) {
        hamburgerButton.addEventListener('click', e => {
            e.stopPropagation();
            toc.classList.toggle('open');
        });
        document.body.addEventListener('click', e => {
            if (toc.classList.contains('open') && !toc.contains(e.target) && e.target !== hamburgerButton) {
                toc.classList.remove('open');
            }
        });
    }
});
    
