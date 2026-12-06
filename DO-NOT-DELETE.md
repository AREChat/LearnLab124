# ⚠ 消してはいけないファイル（DO NOT DELETE）
GitHub の画面から `index.html`・`sw.js`・`precache*`・各学習フォルダ・`tools/` を削除・移動・名前変更しないでください。
消してしまったら `git log --diff-filter=D -- <パス>` で探し、`git checkout <コミット>^ -- <パス>` で戻せます。
