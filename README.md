# School Wizard

小学生が、明日の準備を一つずつ進めるためのアプリです。

このアプリはインストール不要で動くWebアプリです。公開後は、スマートフォンのホーム画面に追加して、普通のアプリのように使えます。

## まず知っておくこと

このフォルダの中にあるファイルは、すべて必要です。`index.html` だけでなく、`styles.css`、`app.js`、`manifest.webmanifest`、`service-worker.js`、`icons` フォルダも一緒に扱ってください。

## 1. パソコンで動かす方法

![パソコンで確認する流れ](assets/readme-local.svg)

### いちばん簡単な確認方法

1. このフォルダを開きます。
2. `index.html` をダブルクリックします。
3. ブラウザで School Wizard が開きます。

これで画面やウィザードの動きを確認できます。

### ホーム画面への追加も試したい場合

PWA（ホーム画面追加・オフライン利用）の機能は、`index.html` を直接開いた場合には使えません。Visual Studio Code を使う場合は、次の方法が簡単です。

1. Visual Studio Code でこのフォルダを開きます。
2. 拡張機能から **Live Server** をインストールします。
3. `index.html` を開き、右下の **Go Live** を押します。
4. ブラウザで開いた `http://localhost:...` の画面を使います。

## 2. GitHub Pages へ公開する方法

![GitHub Pagesへ公開する流れ](assets/readme-github-pages.svg)

GitHubのアカウントがなければ、先に [GitHub](https://github.com/) で無料アカウントを作成します。

1. GitHubで右上の **＋** → **New repository** を選びます。
2. Repository name に、例として `school-wizard` と入力します。
3. **Public** を選び、**Create repository** を押します。
4. 表示された画面で **uploading an existing file** を選びます。
5. このフォルダ内のファイルと `icons`・`assets` フォルダをすべてアップロードします。
6. 下にある **Commit changes** を押します。
7. リポジトリの **Settings** → 左側の **Pages** を開きます。
8. **Build and deployment** の Source を **Deploy from a branch** にします。
9. Branch を **main**、フォルダを **/(root)** にして **Save** を押します。
10. 数分待つと、Pages画面の上部に公開URLが表示されます。そのURLを開いてください。

公開URLは、通常 `https://あなたのユーザー名.github.io/school-wizard/` の形です。

> 更新するときは、GitHubのリポジトリでファイルをアップロードし直して Commit changes を押します。公開ページへの反映には少し時間がかかることがあります。

## 3. iPhone のホーム画面へ追加する方法

![iPhoneでホーム画面へ追加する流れ](assets/readme-iphone.svg)

1. iPhoneの **Safari** で、GitHub Pagesの公開URLを開きます。
2. 画面下部の共有ボタン（四角から上向き矢印のマーク）を押します。
3. メニューを下へスクロールし、**ホーム画面に追加** を押します。
4. 名前を確認して、右上の **追加** を押します。
5. ホーム画面に School Wizard のアイコンが追加されます。

Safari以外では「ホーム画面に追加」が出ないことがあります。iPhoneではSafariを使ってください。

## 4. Android のホーム画面へ追加する方法

![Androidでホーム画面へ追加する流れ](assets/readme-android.svg)

1. Androidの **Chrome** で、GitHub Pagesの公開URLを開きます。
2. 画面右上のメニュー（︙）を押します。
3. **アプリをインストール** または **ホーム画面に追加** を押します。
4. 確認画面で **インストール** または **追加** を押します。
5. ホーム画面またはアプリ一覧に School Wizard が追加されます。

表示される言葉はAndroidやChromeのバージョンによって少し異なります。

## 5. 保護者用の編集画面

アプリ右上の歯車ボタンから、次の内容を変更できます。

- 質問と説明文
- 「できた！」などのボタン名
- 選択肢
- 選択肢ごとの次の画面
- 質問・作業の順番

子ども画面に漢字を出すときは、`準備（じゅんび）` のように、漢字の直後に読み方を丸かっこで入力してください。子ども画面では、読み方がふりがなとして表示されます。

## 困ったとき

### ホーム画面に追加できない

GitHub Pagesなどの `https://` で始まるURLで開いているか確認してください。パソコンでファイルを直接開いた状態では追加できません。

### 内容を変えたのに古い画面が出る

ブラウザを一度閉じて開き直してください。それでも直らない場合は、ブラウザの再読み込みボタンを長押しして、キャッシュを削除してから開き直してください。
