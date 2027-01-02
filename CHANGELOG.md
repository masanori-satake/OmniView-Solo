# Changelog

## [1.4.15] - 2027-01-02

### English

- Updated the series list in the extension UI to use the renamed display names ActionsBoard-Duo and ServiceRoute-Duo (formerly ActionsBoard-Solo and ServiceRoute-Solo), including aria labels. Link targets are unchanged. No behaviour change; store submission will be bundled with the next release.

### 日本語

- 拡張機能内のシリーズ一覧で、改名後の表示名 ActionsBoard-Duo / ServiceRoute-Duo（旧 ActionsBoard-Solo / ServiceRoute-Solo）を使うよう更新しました（aria-label 含む）。リンク先は変更していません。動作の変更はなく、ストア提出は次回リリースに同梱します。

## [1.4.14] - 2026-12-20

### English

- Disabled the markdownlint MD041 rule (first line must be a top-level heading) in `.markdownlint.json`. The README intentionally starts with a centred icon, so pre-commit.ci failed whenever a pull request touched the README. This is a tooling-only change with no behaviour change; this version will be submitted to the stores together with the next release.

### 日本語

- `.markdownlint.json` で markdownlint の MD041（先頭行は見出しでなければならない）を無効化しました。README は意図的に中央寄せアイコンから始まるため、README に触れる PR で pre-commit.ci が失敗していました。開発ツール設定のみの変更で動作の変更はなく、この版のストア提出は次回リリースに同梱します。

## [1.4.13] - 2026-12-20

### English

- Updated the development dependency vite from 7.3.7 to 7.3.8 to address the critical vulnerability GHSA-p4f5-76q4-ffq7 (remote code execution via a network-exposed development server) that made the scheduled security scan fail. vite is a devDependency and is not included in the shipped extension, so there is no behaviour change. This version will be submitted to the stores together with the next release.

### 日本語

- 定期セキュリティスキャンを失敗させていた Critical 脆弱性 GHSA-p4f5-76q4-ffq7（ネットワーク公開された開発サーバーでのリモートコード実行）に対応するため、開発用依存 vite を 7.3.7 から 7.3.8 へ更新しました。vite は devDependencies で配布物には含まれないため、動作の変更はありません。この版のストア提出は次回リリースに同梱します。

## [1.4.12] - 2026-12-09

### English

- Reconciled the store-listing source of truth under `store-listing/` with the live store text and recorded the result in its notes: the short-description differences are the intended series standardisation, while the detailed description is transcribed from the README and differs from the live text (for example, the live text's auto-restore and low-load points are not in the source of truth), so it is not submission-ready as-is. Also fixed Chrome-specific installation guidance left in the Edge listing. No behaviour change, and no store submission for this version.

### 日本語

- ストア掲載文の正本（`store-listing/`）をストア側の現行文と照合し、結果を注記に反映しました。短い説明の差異は意図したシリーズ標準化によるもので、詳細説明は README からの転記であり、ストア現行文にある自動復元・省負荷の訴求が正本に無いなど現行文とは異なるため、そのまま提出できる文ではない旨を明記しました。あわせて Edge 版に残っていた Chrome 向けインストール案内を Edge 向けに修正しました。動作の変更はなく、この版はストアへ提出しません。

## [1.4.11] - 2026-12-08

### English

- Rewrote the README so the Japanese text is a full counterpart of the English text, section for section (key features, privacy and security, installation, how to use, disclaimer), and added the standard Language / 言語 switcher. No behaviour change.

### 日本語

- README の日本語を、英語の全節（主な機能、プライバシーとセキュリティ、インストール、使い方、免責事項）に対応する全文に書き直し、シリーズ標準の言語切替（Language / 言語）を追加しました。動作の変更はありません。

## [1.4.10] - 2026-12-08

### English

- Added the store-listing source of truth under `store-listing/` (Chrome / Edge). No behaviour change.

### 日本語

- ストア掲載文の正本を `store-listing/`（Chrome / Edge）に追加しました。動作の変更はありません。

## [1.4.9] - 2026-12-08

### English

- Added this changelog to record changes from this version onward.
- Deleting a camera slot now asks for confirmation in an in-page dialog (side panel and tab view) instead of deleting immediately. The cancel button is focused first, and Escape or clicking the backdrop cancels.
- Audited the codebase for native `confirm()` / `alert()` calls and confirmed none remain.

### 日本語

- 本バージョン以降の変更を記録するため、この変更履歴を新設しました。
- カメラスロットの削除時に、即時削除ではなく自前の確認ダイアログ（サイドパネル／タブ表示の両方）を表示するようになりました。キャンセル側に初期フォーカスし、Escape キーや背景クリックでもキャンセルできます。
- ブラウザ標準の `confirm()` / `alert()` の残存を棚卸しし、残っていないことを確認しました。
