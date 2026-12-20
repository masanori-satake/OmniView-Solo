# OmniView-Solo ストア掲載文正本（Chrome Web Store）

> READMEと `_locales` から起こしたもので、2026-12-09 にストア側の現行文と照合済みです。
> 短い説明の差異は意図したシリーズ標準化によるもので、この正本が正です。
> 詳細説明は README からの転記で、ストア現行文にある自動復元・省負荷の訴求が正本には無いなど、ストア現行文とは異なります。詳細説明はそのまま提出できる文ではないため、提出時はストア現行文を基に差分を確認してから反映してください。

## 基本情報

- ストア: Chrome Web Store
- カテゴリ: Productivity（提出時に確定）

## 名前

- English: OmniView-Solo - Whiteboard Camera Corrector for Classes & Meetings
- 日本語: OmniView-Solo - オンライン会議・授業用 ホワイトボード画像補正

## 短い説明（_locales と一致）

English:

```text
Fix angled whiteboard & document camera images to front-facing. Auto-removes people crossing the board. 1-click copy. Fully local.
```

日本語:

```text
リモート授業やオンライン会議で斜めに映ったホワイトボードを正面から見たきれいな長方形に画像補正。人の写り込みもクリアにして1クリック共有できます。完全ローカル。
```

## 詳細説明（READMEから起こしたもの）

<p align="center">
  <img src="projects/app/assets/icon128.png" width="128" height="128" alt="OmniView-Solo Logo">
</p>

<!-- markdownlint-disable-next-line MD025 -->
# OmniView-Solo - Whiteboard Perspective Corrector & Enhancer

An essential **chrome-extension** for remote classes, online lectures, and hybrid meetings. OmniView-Solo works as a powerful **whiteboard-enhancer** that performs real-time **perspective-transform** and **image-correction** on angled camera feeds, transforming distorted whiteboards, notebooks, and teaching materials into crisp, front-facing rectangular images ready for instant 1-click sharing.

---

## 🚀 Key Features

- **Perspective Correction (`perspective-transform`)**: Easily adjust perspective four-point handles to rectify angled whiteboards, teaching materials, and notebooks into clear, front-facing rectangles.
- **Occlusion & Reflection Removal**: Advanced median frame stacking acts as an intelligent **whiteboard-enhancer**, removing teachers, presenters, and arm shadows passing across the board.
- **1-Click Capture & Copy (`image-correction`)**: Instantly copy enhanced, high-contrast whiteboard captures to your clipboard for seamless pasting into chat tools, slides, or learning management systems.
- **Multi-Camera Display & Auto-Switching**: Manage multiple camera feeds effortlessly in both Side Panel and Tab View modes, ideal for **hybrid-meeting** rooms and remote classrooms.
- **Material Design 3 Interface**: Clean, accessible UI with dark mode support and local offline operation.

---

## 🔒 Privacy & Security

- **100% Local Execution**: Operates entirely within your browser without sending any video, image, or analytics data to external servers or cloud APIs.
- **Zero External Dependencies**: Built with Pure Vanilla JavaScript and CSS with no third-party tracking, analytics, or runtime library calls.
- **Zero Data Collection**: Your camera streams, settings, and captures remain strictly on your local machine.

---

## 💻 Installation

### Install from Chrome Web Store (Recommended)

Get it directly from the [Chrome Web Store](https://chromewebstore.google.com/detail/omniview-solo/jnkmbcicplfobgllfljekhlaofkdooam).

### Install from Source Code

1. Download the latest `OmniView-Solo-vX.X.X.zip` from the Releases page.
2. Open `chrome://extensions` in your browser and enable **Developer mode**.
3. Click **Load unpacked** and select the unzipped directory.

---

## 📖 How to Use

1. Open OmniView-Solo from your browser side panel or action icon.
2. Toggle between **Side Panel** and **Tab View** modes as needed.
3. Select your web camera and set the mode to **Whiteboard**.
4. Drag the 4 handle points on the preview screen to align with the corners of your whiteboard or notebook.
5. Click **Capture** to copy the perspective-corrected, cleaned image to your clipboard.

---

## ⚠️ Disclaimer

This software is provided "as is" without warranty of any kind. The developer assumes no responsibility for any damages arising from its use.

---

## 🇯🇵 日本語

### 概要

『OmniView-Solo - オンライン会議・授業用 ホワイトボード画像補正』は、リモート授業やオンライン講義、ハイブリッド会議の学習・作業効率を向上させるChrome拡張機能（サイドパネル表示 / タブ全体表示対応）です。斜めから撮影されたホワイトボード、教科書、ノート、スケッチブックなどの歪みをリアルタイムで正面画像へ自動・手動で正しく補正します。

### 主な特徴

- **100% 完全ローカル動作**: 外部サーバーやクラウドAPIを一切使用せず、セキュリティが厳格な学校・企業環境でも安心して利用できます。
- **射影変換 (Perspective Transform)**: 4箇所のポイントを操作するだけで、斜めから撮影されたホワイトボードや教材を正面から見たきれいな長方形に補正します。
- **写り込み排除・ノイズ除去**: タイムラプス的な画像合成処理により、ホワイトボードの前を横切る先生や発表者、腕の影を自動的に取り除きます。
- **1クリックキャプチャ**: 補正・クリーン化された画像を1クリックでクリップボードにコピーし、チャットツールやスライドにすぐ貼り付けることができます。
- **マルチカメラ & 自動切り替え**: 複数台のカメラを登録し、自動巡回表示やピン留め固定が可能です。

### インストール方法

#### Chrome ウェブストアからインストール（推奨）
[Chrome ウェブストア](https://chromewebstore.google.com/detail/omniview-solo/jnkmbcicplfobgllfljekhlaofkdooam) から入手してください。

#### ソースコードからのインストール
1. リリースページから最新の `OmniView-Solo-vX.X.X.zip` をダウンロードします。
2. `chrome://extensions` を開き、デベロッパーモードをオンにします。
3. 「パッケージ化されていない拡張機能を読み込む」を選択し、解凍したフォルダを指定します。

### 使い方

1. サイドパネルまたはアイコンから OmniView-Solo を起動します。
2. ヘッダーの切り替えボタンで「サイドパネル」と「タブ全体表示」を切り替えることができます。
3. カメラを選択し、モードを「Whiteboard」に設定します。
4. 画面上の4つの緑色ハンドルをドラッグして、ホワイトボードやノートの四隅に合わせます。
5. 「Capture」ボタンを押すと、綺麗に補正された画像がクリップボードにコピーされます。

### 免責事項

本ソフトウェアは無保証であり、利用により生じたいかなる損害についても開発者は責任を負いません。自己責任でご利用ください。

## プライバシー関連の申告メモ

- データ収集: なし。設定とデータは端末内（chrome.storage.local）に保存し、開発者のサーバーへ送信しません。
- リモートコード: 使用しません。
- 権限: sidePanel, storage, clipboardWrite, videoCapture
- ホスト権限: なし

## 提出時チェック

- ストア側現行文との照合（2026-12-09 照合済み。提出時は詳細説明の差分を再確認）
- 短い説明と `_locales` の一致
- 申告内容と manifest 権限の一致
