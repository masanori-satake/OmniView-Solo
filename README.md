<p align="center">
  <img src="projects/app/assets/icon128.png" width="128" height="128" alt="OmniView-Solo Logo">
</p>

# OmniView-Solo - Whiteboard Perspective Corrector & Enhancer

[![version](https://img.shields.io/badge/version-1.4.13-blue)](projects/app/manifest.json)
[![Chrome Web Store](https://img.shields.io/chrome-web-store/v/jnkmbcicplfobgllfljekhlaofkdooam?logo=google-chrome&logoColor=white&label=Chrome%20Web%20Store)](https://chromewebstore.google.com/detail/omniview-solo/jnkmbcicplfobgllfljekhlaofkdooam)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![Privacy: 100% Local](https://img.shields.io/badge/Privacy-100%25%20Local-brightgreen)](https://masanori-satake.github.io/OmniView-Solo/privacy.html)

<p align="center">
  <strong>Language / 言語:</strong> <a href="#english">English</a> | <a href="#japanese">日本語</a>
</p>

---

<a id="english"></a>

## English

An essential **chrome-extension** for remote classes, online lectures, and hybrid meetings. OmniView-Solo works as a powerful **whiteboard-enhancer** that performs real-time **perspective-transform** and **image-correction** on angled camera feeds, transforming distorted whiteboards, notebooks, and teaching materials into crisp, front-facing rectangular images ready for instant 1-click sharing.

Store listing copy (canonical): [store-listing/](store-listing/) (Chrome / Edge)

### 🚀 Key Features

- **Perspective Correction (`perspective-transform`)**: Easily adjust perspective four-point handles to rectify angled whiteboards, teaching materials, and notebooks into clear, front-facing rectangles.
- **Occlusion & Reflection Removal**: Advanced median frame stacking acts as an intelligent **whiteboard-enhancer**, removing teachers, presenters, and arm shadows passing across the board.
- **1-Click Capture & Copy (`image-correction`)**: Instantly copy enhanced, high-contrast whiteboard captures to your clipboard for seamless pasting into chat tools, slides, or learning management systems.
- **Multi-Camera Display & Auto-Switching**: Manage multiple camera feeds effortlessly in both Side Panel and Tab View modes, ideal for **hybrid-meeting** rooms and remote classrooms.
- **Material Design 3 Interface**: Clean, accessible UI with dark mode support and local offline operation.

<a id="en-privacy"></a>

### 🔒 Privacy & Security

- **100% Local Execution**: Operates entirely within your browser without sending any video, image, or analytics data to external servers or cloud APIs.
- **Zero External Dependencies**: Built with Pure Vanilla JavaScript and CSS with no third-party tracking, analytics, or runtime library calls.
- **Zero Data Collection**: Your camera streams, settings, and captures remain strictly on your local machine.

### 💻 Installation

#### Install from Chrome Web Store (Recommended)

Get it directly from the [Chrome Web Store](https://chromewebstore.google.com/detail/omniview-solo/jnkmbcicplfobgllfljekhlaofkdooam).

#### Install from Source Code

1. Download the latest `OmniView-Solo-vX.X.X.zip` from the Releases page.
2. Open `chrome://extensions` in your browser and enable **Developer mode**.
3. Click **Load unpacked** and select the unzipped directory.

### 📖 How to Use

1. Open OmniView-Solo from your browser side panel or action icon.
2. Toggle between **Side Panel** and **Tab View** modes as needed.
3. Select your web camera and set the mode to **Whiteboard**.
4. Drag the 4 handle points on the preview screen to align with the corners of your whiteboard or notebook.
5. Click **Capture** to copy the perspective-corrected, cleaned image to your clipboard.

### ⚠️ Disclaimer

This software is provided "as is" without warranty of any kind. The developer assumes no responsibility for any damages arising from its use.

---

<a id="japanese"></a>

## 日本語

### OmniView-Solo - オンライン会議・授業用 ホワイトボード画像補正

リモート授業やオンライン講義、ハイブリッド会議のための Chrome 拡張機能です。斜めから撮影されたカメラ映像に、リアルタイムで射影変換（遠近のゆがみを直す処理）と画像補正を行います。ゆがんだホワイトボードやノート、教材を、正面から見たような長方形の画像に整えるので、ワンクリックでそのまま共有できます。

ストア掲載文の正本: [store-listing/](store-listing/)（Chrome / Edge）

### 🚀 主な機能

- **射影変換（ゆがみ補正）**: 4つのハンドルを動かすだけで、斜めから撮影されたホワイトボードや教材、ノートを、正面から見たきれいな長方形に補正します。
- **写り込み・反射の除去**: 複数のフレームを重ねて中央値を取る処理により、ホワイトボードの前を横切る先生や発表者、腕の影を取り除きます。
- **ワンクリック撮影＆コピー**: 補正して見やすくしたホワイトボード画像を、すぐにクリップボードへコピーできます。チャットツールやスライド、学習管理システムにそのまま貼り付けられます。
- **複数カメラの表示と自動切り替え**: 複数台のカメラ映像を、サイドパネル表示でもタブ全体表示でも扱えます。ハイブリッド会議の会議室や、遠隔授業の教室に適しています。
- **Material Design 3 の画面**: 見やすく使いやすい画面で、ダークモードにも対応します。オフラインでも、すべて手元のブラウザの中で動作します。

<a id="ja-privacy"></a>

### 🔒 プライバシーとセキュリティ

- **100% ローカル動作**: 映像や画像、利用状況のデータを、外部サーバーやクラウド API に送ることはありません。すべてブラウザの中で処理します。
- **外部ライブラリなし**: Pure Vanilla JavaScript と CSS で作られており、第三者のトラッキングや解析、実行時のライブラリ呼び出しはありません。
- **データ収集なし**: カメラ映像、設定、撮影した画像は、すべてお使いの端末の中だけに残ります。

### 💻 インストール

#### Chrome ウェブストアからインストール（推奨）

[Chrome ウェブストア](https://chromewebstore.google.com/detail/omniview-solo/jnkmbcicplfobgllfljekhlaofkdooam) から入手してください。

#### ソースコードからインストール

1. リリースページから最新の `OmniView-Solo-vX.X.X.zip` をダウンロードします。
2. ブラウザで `chrome://extensions` を開き、**デベロッパーモード**をオンにします。
3. **「パッケージ化されていない拡張機能を読み込む」**をクリックし、解凍したフォルダを指定します。

### 📖 使い方

1. ブラウザのサイドパネル、または拡張機能のアイコンから OmniView-Solo を開きます。
2. 必要に応じて、**サイドパネル**表示と**タブ全体表示**を切り替えます。
3. Web カメラを選択し、モードを **Whiteboard** に設定します。
4. プレビュー画面の4つのハンドルをドラッグして、ホワイトボードやノートの四隅に合わせます。
5. **Capture** をクリックすると、ゆがみを補正してきれいにした画像がクリップボードにコピーされます。

### ⚠️ 免責事項

本ソフトウェアは無保証であり、利用により生じたいかなる損害についても開発者は責任を負いません。自己責任でご利用ください。
