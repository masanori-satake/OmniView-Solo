const translations = {
  ja: {
    usage: "使い方",
    privacy: "プライバシーポリシー",
    langEn: "English",
    langJa: "日本語",
    tagline: "〜リモート授業やハイブリッド会議のUXを向上させる〜",
    cta: "Chrome ウェブストアで追加",
    projectOverview: "プロジェクト概要",
    overviewText: "OmniView-Soloは、リモート授業やハイブリッド会議において、教室や会議室の教材（ノート、テキストなど）やホワイトボードの様子を生徒やリモートメンバーへ非常に見やすくクリアに共有し、全体のUXを向上させるためのChrome拡張機能です。斜めからの映像を正面に直す「歪みの補正」や、教材やホワイトボード前の人を自動で消す「写り込みの除去」などの処理を、すべてお使いのブラウザ上（完全ローカル）で安全・低負荷に行うことができます。",
    features: "特徴",
    featurePerspective: "射影変換",
    featurePerspectiveText: "斜めから撮影された教材やホワイトボードを、正面から見たような綺麗な長方形に補正します。",
    featureOcclusion: "写り込み除去",
    featureOcclusionText: "時間的中央値フィルタにより、教材やホワイトボードの前を横切る人や腕を自動的に排除します。",
    featureLocal: "完全ローカル実行",
    featureLocalText: "すべての画像処理はブラウザ内で行われ、外部サーバーへデータを送信することはありません。",
    featureM3: "Material 3 UI",
    featureM3Text: "Google Material 3 デザインに準拠した直感的でモダンなインターフェースを提供します。",
    install: "インストール方法",
    installStep1: "Chrome ウェブストアにアクセスします。",
    installStep2: "「Chromeに追加」ボタンをクリックします。",
    installStep3: "サイドパネルから OmniView-Solo を起動し、カメラを選択して教材・ホワイトボード補正を開始しましょう。",
    privacyTitle: "プライバシーポリシー",
    privacyMeta: "対象拡張機能：OmniView-Solo（完全ローカル（100% Local））／最終更新日：2026-12-20／開発者：masanori-satake",
    privacyS1Title: "1. 基本方針",
    privacyS1B1: "OmniView-Solo は完全ローカル（100% Local）の拡張機能です。開発者はユーザーデータを収集しません。本拡張機能にはテレメトリ、アクセス解析、広告、追跡の仕組みはありません。",
    privacyS2Title: "2. 扱うデータと保存場所",
    privacyS2B1: "カメラ映像はブラウザのメモリ内でのみ処理します。選択したカメラの映像はサイドパネル内のキャンバスへ描画され（射影変換、写り込み除去、静止画表示を含む）、ストレージへ書き込まれることはありません。音声は取得しません（getUserMedia は音声無効で呼び出します）。",
    privacyS2B2: "chrome.storage.local：カメラのデバイスIDをキーとするカメラ別設定（カスタムラベル、既定の役割、補正点、ズーム等のモード設定）、全体設定、セッション状態（カメラの並び順と選択中のカメラ）、表示モード／タイルモード。",
    privacyS2B3: "メモリ内のみ：カメラ映像と、画面上のログ（カメラ名とデバイスIDの先頭8文字を含むことがあります）。ログは保存されません。",
    privacyS2B4: "chrome.storage.sync や IndexedDB には何も保存しないため、設定が本拡張機能によって他の端末へ同期されることはありません。",
    privacyS2B5: "データがパネルの外へ出るのは明示的な操作のときだけです。「キャプチャ」は処理後の画像をクリップボードへコピーし、ログのコピーはその文字列をクリップボードへコピーし、設定のエクスポートは JSON ファイル（全体設定とカメラ別設定）を利用者の端末へダウンロードします。いずれも本拡張機能がどこかへ送信するものではなく、その後の貼り付け・共有先は利用者次第です。",
    privacyS3Title: "3. 外部送信",
    privacyS3B1: "ありません。本拡張機能にはホスト権限がなく、自らネットワーク通信（fetch、XMLHttpRequest、WebSocket）も行いません。カメラ映像や設定が開発者や外部サーバーへ送信されることはありません。中継サーバーもありません。",
    privacyS4Title: "4. 権限の利用目的",
    privacyS4B1: "sidePanel：サイドパネルにカメラ映像を表示するため。",
    privacyS4B2: "storage：第2節の設定を chrome.storage.local に保存するため。",
    privacyS4B3: "clipboardWrite：ボタンを押したときに、キャプチャ画像やログ文字列をクリップボードへコピーするため。",
    privacyS4B4: "videoCapture：選択したカメラを使用するため。ブラウザのカメラ許可も別途求められます。映像は第2節のとおりメモリ内で処理します。",
    privacyS5Title: "5. 保持と削除",
    privacyS5B1: "カメラ映像とログはメモリ内だけに存在し、パネルを閉じると消えます。chrome.storage.local の設定は、変更・削除するか、拡張機能をアンインストールするか、ブラウザで拡張機能のサイトデータを削除するまで残ります。コピー・ダウンロードした画像、ログ、JSON ファイルは拡張機能の管理外のため、保存先で削除してください。",
    privacyS6Title: "6. 第三者提供",
    privacyS6B1: "ありません。開発者がデータを受け取ることはなく、第三者へ販売・提供することもありません。",
    privacyS7Title: "7. ポリシーの変更",
    privacyS7B1: "本ポリシーを変更する場合は、本ページを更新し、冒頭の最終更新日を改めます。",
    privacyS8Title: "8. 問い合わせ",
    privacyS8B1: "本ポリシーまたは本拡張機能に関する問い合わせは、GitHub Issues（https://github.com/masanori-satake/OmniView-Solo/issues）へお願いいたします。",
    usageTitle: "使い方",
    step1Title: "1. サイドパネルを開く",
    step1Text: "ブラウザの拡張機能アイコンをクリックし、OmniView-Soloを選択してサイドパネルを開きます。",
    step2Title: "2. カメラを追加する",
    step2Text: "「カメラを追加」ボタンを押し、使用したいカメラを選択します。",
    step3Title: "3. 教材・ホワイトボード補正",
    step3Text: "モードを「Whiteboard」に設定し、映像上の4点を教材（ノート、テキストなど）やホワイトボードの四隅に合わせます。「Occlusion Removal」をONにすると、写り込んだ人を自動で消去します。",
    step4Title: "4. 画像をキャプチャする",
    step4Text: "授業や会議の最後に「Capture」ボタンを押すと、補正された画像がクリップボードにコピーされます。そのままチャットツール等に貼り付けることができます。",
    copyright: "&copy; 2026 OmniView-Solo. All rights reserved."
  },
  en: {
    usage: "Usage",
    privacy: "Privacy Policy",
    langEn: "English",
    langJa: "Japanese",
    tagline: "Improve UX for remote classes and hybrid meetings.",
    cta: "Add to Chrome",
    projectOverview: "Project Overview",
    overviewText: "OmniView-Solo is a Chrome extension designed to share teaching materials (notebooks, textbooks, etc.) and whiteboard images beautifully and clearly with students and remote participants in remote classes and hybrid meetings, improving the overall experience. It performs helpful corrections, such as correcting angled views (perspective correction) and clearing out passing people (occlusion removal) - all processed securely and smoothly inside your local browser.",
    features: "Features",
    featurePerspective: "Perspective Transform",
    featurePerspectiveText: "Corrects distorted teaching material and whiteboard images taken from an angle into clean rectangles as if viewed from the front.",
    featureOcclusion: "Occlusion Removal",
    featureOcclusionText: "Uses a temporal median filter to automatically eliminate people or arms passing in front of the teaching material or whiteboard.",
    featureLocal: "Fully Local Execution",
    featureLocalText: "All image processing is done within the browser; no data is ever sent to external servers.",
    featureM3: "Material 3 UI",
    featureM3Text: "Provides an intuitive and modern interface compliant with Google Material 3 design.",
    install: "Installation",
    installStep1: "Visit the Chrome Web Store.",
    installStep2: "Click the 'Add to Chrome' button.",
    installStep3: "Launch OmniView-Solo from the side panel, select your camera, and start enhancing your teaching material and whiteboard.",
    privacyTitle: "Privacy Policy",
    privacyMeta: "Extension: OmniView-Solo (100% Local) / Last updated: 2026-12-20 / Developer: masanori-satake",
    privacyS1Title: "1. Basic policy",
    privacyS1B1: "OmniView-Solo is a 100% Local extension. The developer does not collect user data. The extension contains no telemetry, analytics, advertising, or tracking.",
    privacyS2Title: "2. Data handled and where it is stored",
    privacyS2B1: "Camera video is processed only in browser memory. Frames from the cameras you select are drawn to canvases in the side panel (including perspective correction, occlusion removal, and a frozen frame) and are not written to storage. Audio is not captured (getUserMedia is called with audio disabled).",
    privacyS2B2: "chrome.storage.local: per-camera settings keyed by camera device ID (custom label, default role, correction points, zoom and related mode settings), global settings, session state (camera order and active camera), and view/tile mode.",
    privacyS2B3: "In memory only: camera frames, and the on-screen log (which can include camera labels and the first 8 characters of a device ID). The log is not stored.",
    privacyS2B4: "Nothing is stored in chrome.storage.sync or IndexedDB, so settings are not synced to other devices by this extension.",
    privacyS2B5: "Only on your explicit action does data leave the panel: “Capture” copies the processed image to your clipboard, copying the log copies its text to your clipboard, and settings export downloads a JSON file (global and per-camera settings) to your device. None of these is sent anywhere by the extension; where you paste or share them afterwards is up to you.",
    privacyS3Title: "3. External transmission",
    privacyS3B1: "None. The extension has no host permissions and makes no network requests of its own (no fetch, XMLHttpRequest, or WebSocket). Camera video and settings are never transmitted to the developer or to any external server. There is no relay server.",
    privacyS4Title: "4. Permissions and their purposes",
    privacyS4B1: "sidePanel — to display the camera view in the browser side panel.",
    privacyS4B2: "storage — to save the settings listed in section 2 in chrome.storage.local.",
    privacyS4B3: "clipboardWrite — to copy a captured image or the log text to the clipboard when you press the corresponding button.",
    privacyS4B4: "videoCapture — to use the cameras you select. The browser also asks for camera permission; video is processed in memory as described in section 2.",
    privacyS5Title: "5. Retention and deletion",
    privacyS5B1: "Camera frames and logs exist only in memory and disappear when the panel is closed. Settings in chrome.storage.local remain until you change or delete them, uninstall the extension, or delete the extension's site data in the browser. Images, logs, or JSON files you copied or downloaded are outside the extension and must be deleted where you saved them.",
    privacyS6Title: "6. Disclosure to third parties",
    privacyS6B1: "None. The developer does not receive your data, and no data is sold or shared with third parties.",
    privacyS7Title: "7. Changes to this policy",
    privacyS7B1: "If this policy changes, the updated policy will be published on this page and the last-updated date above will be revised.",
    privacyS8Title: "8. Contact",
    privacyS8B1: "Questions about this policy or the extension can be sent via GitHub Issues: https://github.com/masanori-satake/OmniView-Solo/issues",
    usageTitle: "How to Use",
    step1Title: "1. Open the Side Panel",
    step1Text: "Click the extension icon in your browser and select OmniView-Solo to open the side panel.",
    step2Title: "2. Add a Camera",
    step2Text: "Click the 'Add Camera' button and select the camera you want to use.",
    step3Title: "3. Teaching Material & Whiteboard Enhancement",
    step3Text: "Set the mode to 'Whiteboard' and align the four points on the video with the corners of the teaching material or whiteboard. Turn on 'Occlusion Removal' to automatically clear people from the view.",
    step4Title: "4. Capture Image",
    step4Text: "At the end of a class or meeting, click the 'Capture' button to copy the enhanced image to your clipboard. You can then paste it directly into your chat tools.",
    copyright: "&copy; 2026 OmniView-Solo. All rights reserved."
  }
};

function setLanguage(lang) {
  const targetLang = translations[lang] ? lang : "en";
  try {
    localStorage.setItem("preferred-lang", targetLang);
  } catch (e) {
    // Ignore storage errors
  }
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (translations[targetLang][key]) {
      el.innerHTML = translations[targetLang][key];
    }
  });
  document.querySelectorAll(".lang-switch").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === targetLang);
  });
  document.documentElement.lang = targetLang;
}

document.addEventListener("DOMContentLoaded", () => {
  let savedLang = "en";
  try {
    savedLang = localStorage.getItem("preferred-lang");
    if (!savedLang) {
      savedLang = navigator.language.startsWith("ja") ? "ja" : "en";
    }
  } catch (e) {
    savedLang = navigator.language.startsWith("ja") ? "ja" : "en";
  }
  setLanguage(savedLang);

  document.querySelectorAll(".lang-switch").forEach((btn) => {
    btn.addEventListener("click", () => {
      setLanguage(btn.getAttribute("data-lang"));
    });
  });
});
