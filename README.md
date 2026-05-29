# X Self Hide

自分のX (Twitter) アカウント情報を非表示にするChrome拡張機能。
A lightweight Chrome extension that hides your own X (Twitter) account information for privacy and screenshots.

---

# Features / 機能

## English

* Hide your own display name
* Hide your own @username
* Hide account switcher account names
* Hide account switcher usernames
* Hide logout account text
* Hide your own profile header name
* Hide your own profile icon in account switcher areas

## 日本語

* 自分の表示名を非表示
* 自分の @username を非表示
* アカウント切替画面の名前を非表示
* アカウント切替画面の @ユーザー名 を非表示
* ログアウト表示を非表示
* 自分のプロフィール上部名を非表示
* アカウント切替部分のアイコンを非表示

---

# Supported Sites / 対応サイト

* https://x.com
* https://twitter.com

---

# Installation / インストール

## English

1. Download or clone this repository

```bash
git clone https://github.com/YOUR_USERNAME/x-self-hide.git
```

2. Open:

```txt
chrome://extensions
```

3. Enable Developer Mode

4. Click:

```txt
Load unpacked
```

5. Select the project folder

---

## 日本語

1. このリポジトリをダウンロードまたはclone

```bash
git clone https://github.com/YOUR_USERNAME/x-self-hide.git
```

2. Chromeで以下を開く

```txt
chrome://extensions
```

3. デベロッパーモードをON

4. 「パッケージ化されていない拡張機能を読み込む」をクリック

5. フォルダを選択

---

# File Structure / ファイル構成

```txt
x-self-hide/
├── manifest.json
├── content.js
├── icon.png
├── README.md
├── LICENSE
```

---

# Notes / 注意

## English

X/Twitter frequently changes its internal DOM structure.
If the extension stops working after an X update, selectors inside `content.js` may need to be updated.

## 日本語

X/Twitterは内部DOM構造を頻繁に変更します。
Xのアップデート後に動作しなくなった場合は、`content.js` 内のselector修正が必要になる場合があります。

---

# License / ライセンス

MIT License
