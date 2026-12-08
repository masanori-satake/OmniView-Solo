// @vitest-environment jsdom
import { describe, test, expect, vi, beforeEach } from 'vitest';
import fc from 'fast-check';

// ResizeObserver のダミー定義
global.ResizeObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
};

if (!global.navigator.mediaDevices) {
  global.navigator.mediaDevices = {
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  };
}

let mockViewMode = 'sidepanel';
let executionSequence = [];
let mockCameraSettings = {};
let mockCameras = [];
let loadSessionStateImpl = async () => ({ slotOrder: [], activeSlotIndex: 0 });
let mockSwitchResponse = { ok: true };
const i18nMessages = {
  incrementInterval: 'Increase switching interval',
  decrementInterval: 'Decrease switching interval',
  incrementPinReleaseTime: 'Increase pin retention period',
  decrementPinReleaseTime: 'Decrease pin retention period',
};

vi.mock('./storageManager.js', () => ({
  getViewMode: vi.fn(async () => mockViewMode),
}));

vi.mock('./camera.js', async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    loadCameraSettings: vi.fn(async () => mockCameraSettings),
    loadGlobalSettings: vi.fn(async () => ({
      interval: 5,
      cyclingEnabled: true,
      excludeWhiteboard: true,
    })),
    getCameras: vi.fn(async () => mockCameras),
    startCamera: vi.fn(async () => ({
      getTracks: () => [],
      getVideoTracks: () => [{
        readyState: 'live',
        getSettings: () => ({ width: 1280, height: 720, frameRate: 30 }),
      }],
    })),
    loadSessionState: vi.fn(() => loadSessionStateImpl()),
    saveSessionState: vi.fn(async (order, index) => {
      executionSequence.push({ action: 'saveSessionState', order, index });
    }),
  };
});

describe('app.js - SidePanel ViewModeSwitch integration', () => {
  beforeEach(() => {
    vi.resetModules();
    mockViewMode = 'sidepanel';
    executionSequence = [];
    mockCameraSettings = {};
    mockCameras = [];
    loadSessionStateImpl = async () => ({ slotOrder: [], activeSlotIndex: 0 });
    mockSwitchResponse = { ok: true };

    // DOM モック
    document.body.innerHTML = `
      <div id="app">
        <div id="view-mode-switch-container">
          <div class="view-mode-switch" role="switch">
            <div class="vms-track"></div>
          </div>
        </div>
        <div id="camera-container"></div>
        <div id="initial-overlay" class="hidden"></div>
        <button id="start-btn"></button>
        <button id="add-camera-nav-btn"></button>
        <button id="settings-btn"></button>
        <div id="settings-panel" class="hidden">
          <div id="settings-overlay"></div>
          <nav class="settings-tabs">
            <button class="tab-btn active" data-tab="general" role="tab" aria-selected="true" aria-controls="tab-general"></button>
            <button class="tab-btn" data-tab="camera-info" role="tab" aria-selected="false" aria-controls="tab-camera-info"></button>
            <button class="tab-btn" data-tab="solo" role="tab" aria-selected="false" aria-controls="tab-solo"></button>
            <button class="tab-btn" data-tab="about" role="tab" aria-selected="false" aria-controls="tab-about"></button>
          </nav>
          <div class="tab-content" id="tab-general"></div>
          <div class="tab-content hidden" id="tab-camera-info"></div>
          <div class="tab-content hidden" id="tab-solo"></div>
          <div class="tab-content hidden" id="tab-about"></div>
        </div>
        <div id="camera-dialog" class="hidden">
          <div id="camera-dialog-overlay"></div>
          <div id="camera-list-container"></div>
          <button id="dialog-cancel-btn"></button>
          <button id="dialog-add-btn"></button>
        </div>
        <div id="bandwidth-dialog" class="hidden">
          <div id="bandwidth-dialog-overlay"></div>
          <button id="bandwidth-dialog-no-btn"></button>
          <button id="bandwidth-dialog-yes-btn"></button>
        </div>
        <div id="delete-slot-dialog" class="hidden">
          <div id="delete-slot-dialog-overlay"></div>
          <p id="delete-slot-dialog-body"></p>
          <button id="delete-slot-dialog-cancel-btn"></button>
          <button id="delete-slot-dialog-delete-btn"></button>
        </div>
        <input type="number" id="interval-input" value="5">
        <button id="interval-up" data-i18n-title="incrementInterval"></button>
        <button id="interval-down" data-i18n-title="decrementInterval"></button>
        <input type="checkbox" id="cycling-switch">
        <label id="interval-label"></label>
        <input type="checkbox" id="exclude-whiteboard-switch">
        <label id="exclude-whiteboard-label"></label>
        <input type="checkbox" id="camera-resolution-fps-display-switch">
        <button id="copy-logs-btn"></button>
        <button id="clear-logs-btn"></button>
        <button id="export-btn"></button>
        <button id="import-btn-trigger"></button>
        <input type="file" id="import-input">
        <select id="import-mode-select"></select>
        <select id="resolution-zoom1-select"></select>
        <select id="resolution-zoom2-select"></select>
        <select id="resolution-zoom4-select"></select>
        <input type="checkbox" id="wb-autofocus-switch">
        <select id="wb-autofocus-prev-wb-size-select"></select>
        <select id="wb-autofocus-new-wb-size-select"></select>
        <input type="checkbox" id="pin-release-switch">
        <input type="number" id="pin-release-time-input">
        <button id="pin-release-time-up" data-i18n-title="incrementPinReleaseTime"></button>
        <button id="pin-release-time-down" data-i18n-title="decrementPinReleaseTime"></button>
        <label id="pin-release-time-label"></label>
        <select id="info-camera-select"></select>
        <div id="camera-capabilities-list"></div>
        <div id="welcome-container" class="hidden"></div>
        <div id="logs-container"></div>
        <div id="snackbar" class="hidden"><span id="snackbar-message"></span></div>
      </div>
    `;
    document.body.dataset.viewMode = 'sidepanel';

    global.chrome = {
      i18n: { getMessage: vi.fn((key) => i18nMessages[key] || key) },
      runtime: {
        getManifest: vi.fn(() => ({ version: '1.0.8' })),
        sendMessage: vi.fn(async (msg) => {
          executionSequence.push({ action: 'sendMessage', message: msg });
          return mockSwitchResponse;
        }),
      },
      storage: {
        local: {
          get: vi.fn((keys, cb) => cb?.({})),
          set: vi.fn((data, cb) => cb?.()),
        },
      },
    };

    global.window.close = vi.fn(() => {
      executionSequence.push({ action: 'windowClose' });
    });
  });

  test('setupViewModeSwitch は getViewMode の値に応じて ViewModeSwitch を初期化する', async () => {
    const { appReady } = await import('./app.js');
    mockViewMode = 'sidepanel';
    await appReady;

    const switchEl = document.querySelector('.view-mode-switch');
    expect(switchEl.getAttribute('aria-checked')).toBe('true');
  });

  test('セッション復元中は切り替えを受け付けず、復元後のカメラ構成を保存する', async () => {
    let resolveSession;
    loadSessionStateImpl = () => new Promise((resolve) => {
      resolveSession = resolve;
    });
    mockCameraSettings = {
      cam1: { customLabel: '復元済みカメラ', defaultRole: 'whiteboard' },
    };
    mockCameras = [{ deviceId: 'cam1', label: 'Camera 1' }];

    const { app, appReady } = await import('./app.js');
    const cameraModule = await import('./camera.js');
    await vi.waitFor(() => expect(cameraModule.loadSessionState).toHaveBeenCalled());

    app.createCameraSlot = vi.fn(async () => {
      const element = document.createElement('div');
      element.innerHTML = '<div class="video-wrapper"></div>';
      return { element };
    });
    app.updateCyclingAndActivationState = vi.fn(async () => {});

    const switchEl = document.querySelector('.view-mode-switch');
    switchEl.click();
    expect(chrome.runtime.sendMessage).not.toHaveBeenCalled();

    resolveSession({ slotOrder: ['cam1'], activeSlotIndex: 0 });
    await appReady;

    expect(app.slotOrder).toEqual(['cam1']);
    expect(app.settings).toEqual(mockCameraSettings);

    switchEl.click();
    await vi.waitFor(() => expect(chrome.runtime.sendMessage).toHaveBeenCalled());

    expect(executionSequence[0]).toEqual({
      action: 'saveSessionState',
      order: ['cam1'],
      index: 0,
    });
    expect(app.settings).toEqual(mockCameraSettings);
    expect(window.close).toHaveBeenCalledOnce();
  });

  test('タブ作成に失敗した場合はサイドパネル表示へ戻して Snackbar を表示する', async () => {
    mockSwitchResponse = { ok: false, error: 'tab creation failed' };
    const { appReady } = await import('./app.js');
    await appReady;

    const switchEl = document.querySelector('.view-mode-switch');
    switchEl.click();

    await vi.waitFor(() => expect(chrome.runtime.sendMessage).toHaveBeenCalled());
    expect(switchEl.getAttribute('aria-checked')).toBe('true');
    expect(document.getElementById('snackbar-message').textContent).toBe('snackbarSwitchToTabFailed');
    expect(document.getElementById('snackbar').classList.contains('hidden')).toBe(false);
    expect(window.close).not.toHaveBeenCalled();
  });

  test('renderLogs は HTMLタグやスクリプトをエスケープして安全にレンダリングする (XSS対策)', async () => {
    const { app, appReady } = await import('./app.js');
    await appReady;

    app.addLog('<script>alert("xss")</script>');
    const container = document.getElementById('logs-container');
    const logEntries = container.querySelectorAll('.log-entry');
    const lastEntry = logEntries[logEntries.length - 1];

    expect(lastEntry).not.toBeNull();
    expect(lastEntry.querySelector('script')).toBeNull();
    expect(lastEntry.textContent).toContain('<script>alert("xss")</script>');
  });

  test('displayCameraInfo は HTMLタグを含むカメラ情報エントリを安全にエスケープして表示する (XSS対策)', async () => {
    const { app, appReady } = await import('./app.js');
    await appReady;

    const malformedInfo = [
      { key: 'infoDeviceId', value: '<img src=x onerror=alert(1)>' }
    ];
    app.cameraInfoCache.set('cam-xss', malformedInfo);

    const infoSelect = document.getElementById('info-camera-select');
    infoSelect.innerHTML = '<option value="cam-xss">cam-xss</option>';
    infoSelect.value = 'cam-xss';

    await app.displayCameraInfo('cam-xss');

    const listContainer = document.getElementById('camera-capabilities-list');
    expect(listContainer.querySelector('img')).toBeNull();
    expect(listContainer.textContent).toContain('<img src=x onerror=alert(1)>');
  });

  test('設定ファイルインポート時にプロトタイプ汚染キー (__proto__) を無視する', async () => {
    const { app, appReady } = await import('./app.js');
    await appReady;

    const maliciousJson = '{"version":1,"global_settings":{"interval":8,"__proto__":{"polluted":true}},"camera_settings":{"validCam":{"customLabel":"Safe Label"},"invalidNull":null,"invalidArray":[1,2],"invalidString":"bad","__proto__":{"polluted":true}}}';

    const file = new Blob([maliciousJson], { type: 'application/json' });
    const importInput = document.getElementById('import-input');
    const importModeSelect = document.getElementById('import-mode-select');
    importModeSelect.innerHTML = '<option value="overwrite">overwrite</option>';
    importModeSelect.value = 'overwrite';

    class FileReaderMock {
      readAsText() {
        this.onload({ target: { result: maliciousJson } });
      }
    }
    const origFileReader = global.FileReader;
    global.FileReader = FileReaderMock;

    Object.defineProperty(importInput, 'files', {
      value: [file],
      writable: true,
    });

    importInput.dispatchEvent(new Event('change'));

    await new Promise((r) => setTimeout(r, 1000));

    expect(Object.prototype.polluted).toBeUndefined();
    expect(app.settings.validCam.customLabel).toBe('Safe Label');
    global.FileReader = origFileReader;
  });

  describe('Property 3: モード切り替え前に必ずカメラ状態が保存される', () => {
    test('任意のカメラスロット状態で切り替え時、saveSessionState が sendMessage より前に実行される', async () => {
      const { app, appReady } = await import('./app.js');
      await appReady;

      await fc.assert(
        fc.asyncProperty(
          fc.array(fc.string({ minLength: 1 })),
          fc.integer({ min: 0 }),
          async (slotOrder, activeIndex) => {
            // 各イテレーションごとに要素を再生成してイベントリスナーの重複登録を防ぐ
            const container = document.getElementById('view-mode-switch-container');
            container.innerHTML = `
              <div class="view-mode-switch" role="switch">
                <div class="vms-track"></div>
              </div>
            `;

            executionSequence = [];
            app.slotOrder = slotOrder;
            app.activeSlotIndex = activeIndex;

            await app.setupViewModeSwitch();

            const switchEl = container.querySelector('.view-mode-switch');
            switchEl.click(); // sidepanel -> tab

            await new Promise((r) => setTimeout(r, 20));

            expect(executionSequence.length).toBeGreaterThanOrEqual(2);
            expect(executionSequence[0].action).toBe('saveSessionState');
            expect(executionSequence[0].order).toEqual(slotOrder);
            expect(executionSequence[1].action).toBe('sendMessage');
            expect(executionSequence[1].message).toEqual({ type: 'switch_to_tab' });
          }
        ),
        { numRuns: 20 }
      );
    });
  });

    describe('Accessibility - ARIA Labels', () => {
      test('initI18n は data-i18n-title および data-i18n-tooltip を持つ要素に aria-label を設定する', async () => {
        const { app, appReady } = await import('./app.js');
        await appReady;

        const addBtn = document.getElementById('add-camera-nav-btn');
        addBtn.setAttribute('data-i18n-title', 'addCameraNavBtn');

        const generalTabBtn = document.createElement('button');
        generalTabBtn.setAttribute('data-i18n-tooltip', 'tabGeneral');
        document.body.appendChild(generalTabBtn);

        app.initI18n();

        expect(addBtn.getAttribute('aria-label')).toBe('addCameraNavBtn');
        expect(document.getElementById('interval-up').getAttribute('aria-label')).toBe('Increase switching interval');
        expect(document.getElementById('interval-down').getAttribute('aria-label')).toBe('Decrease switching interval');
        expect(document.getElementById('pin-release-time-up').getAttribute('aria-label')).toBe('Increase pin retention period');
        expect(document.getElementById('pin-release-time-down').getAttribute('aria-label')).toBe('Decrease pin retention period');
        expect(generalTabBtn.getAttribute('aria-label')).toBe('tabGeneral');
      });

      test('Escapeキー押下で表示中の設定パネルやダイアログが閉じる', async () => {
        const { app, appReady } = await import('./app.js');
        await appReady;

        const settingsPanel = document.getElementById('settings-panel');
        const cameraDialog = document.getElementById('camera-dialog');

        settingsPanel.classList.remove('hidden');
        expect(settingsPanel.classList.contains('hidden')).toBe(false);

        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
        expect(settingsPanel.classList.contains('hidden')).toBe(true);

        cameraDialog.classList.remove('hidden');
        expect(cameraDialog.classList.contains('hidden')).toBe(false);

        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
        expect(cameraDialog.classList.contains('hidden')).toBe(true);
      });

      test('設定タブ切り替え時に aria-selected 属性が正確に更新される', async () => {
        const { app, appReady } = await import('./app.js');
        await appReady;

        const tabBtns = document.querySelectorAll('.tab-btn');
        const generalTab = tabBtns[0];
        const cameraInfoTab = tabBtns[1];

        expect(generalTab.getAttribute('aria-selected')).toBe('true');
        expect(cameraInfoTab.getAttribute('aria-selected')).toBe('false');

        cameraInfoTab.click();

        expect(generalTab.getAttribute('aria-selected')).toBe('false');
        expect(cameraInfoTab.getAttribute('aria-selected')).toBe('true');
      });

      test('モーダル表示中はフォーカスを閉じ込め、背景を inert にして閉じた後にフォーカスを戻す', async () => {
        const { appReady } = await import('./app.js');
        await appReady;

        const settingsBtn = document.getElementById('settings-btn');
        const settingsPanel = document.getElementById('settings-panel');
        const generalTab = document.querySelector('[data-tab="general"]');

        settingsBtn.focus();
        settingsBtn.click();

        expect(document.activeElement).toBe(generalTab);
        expect(settingsBtn.hasAttribute('inert')).toBe(true);

        const tabEvent = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
        generalTab.dispatchEvent(tabEvent);
        expect(tabEvent.defaultPrevented).toBe(true);
        expect(document.activeElement).toBe(generalTab);

        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', cancelable: true }));
        expect(settingsPanel.classList.contains('hidden')).toBe(true);
        expect(settingsBtn.hasAttribute('inert')).toBe(false);
        expect(document.activeElement).toBe(settingsBtn);
      });

      test('設定タブの左右キー操作は端で折り返し、選択状態とパネルを同期する', async () => {
        const { appReady } = await import('./app.js');
        await appReady;

        const generalTab = document.querySelector('[data-tab="general"]');
        const cameraInfoTab = document.querySelector('[data-tab="camera-info"]');
        const soloTab = document.querySelector('[data-tab="solo"]');
        const aboutTab = document.querySelector('[data-tab="about"]');
        generalTab.focus();

        // ArrowRight moves from general to camera-info
        generalTab.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));

        expect(cameraInfoTab.getAttribute('aria-selected')).toBe('true');
        expect(cameraInfoTab.getAttribute('tabindex')).toBe('0');
        expect(generalTab.getAttribute('tabindex')).toBe('-1');
        expect(document.activeElement).toBe(cameraInfoTab);
        expect(document.getElementById('tab-camera-info').classList.contains('hidden')).toBe(false);
        expect(document.getElementById('tab-general').classList.contains('hidden')).toBe(true);

        // ArrowLeft moves back to general
        cameraInfoTab.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
        expect(document.activeElement).toBe(generalTab);
        expect(generalTab.getAttribute('aria-selected')).toBe('true');

        // ArrowLeft from general wraps around to about (last tab in fixture)
        generalTab.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
        expect(document.activeElement).toBe(aboutTab);
        expect(aboutTab.getAttribute('aria-selected')).toBe('true');
        expect(document.getElementById('tab-about').classList.contains('hidden')).toBe(false);

        // ArrowLeft from about moves to solo
        aboutTab.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
        expect(document.activeElement).toBe(soloTab);
        expect(soloTab.getAttribute('aria-selected')).toBe('true');
        expect(document.getElementById('tab-solo').classList.contains('hidden')).toBe(false);
      });

      test('帯域幅ダイアログのキャンセルは共通クリーンアップで dismissal とフォーカスを復元する', async () => {
        const { app, appReady } = await import('./app.js');
        await appReady;

        const trigger = document.getElementById('add-camera-nav-btn');
        const dialog = document.getElementById('bandwidth-dialog');
        trigger.focus();
        app.showBandwidthDialog();

        const noBtn = document.getElementById('bandwidth-dialog-no-btn');
        const yesBtn = document.getElementById('bandwidth-dialog-yes-btn');
        expect(document.activeElement).toBe(noBtn);

        noBtn.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true }));
        expect(document.activeElement).toBe(yesBtn);
        yesBtn.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', bubbles: true }));
        expect(document.activeElement).toBe(noBtn);
        noBtn.click();

        expect(dialog.classList.contains('hidden')).toBe(true);
        expect(app.bandwidthDialogDismissed).toBe(true);
        expect(document.activeElement).toBe(trigger);
      });

      test('スロット削除確認ダイアログはキャンセル初期フォーカスで、確定・キャンセル・Escapeを正しく返す', async () => {
        const { app, appReady } = await import('./app.js');
        await appReady;

        const dialog = document.getElementById('delete-slot-dialog');
        const cancelBtn = document.getElementById('delete-slot-dialog-cancel-btn');
        const deleteBtn = document.getElementById('delete-slot-dialog-delete-btn');

        // キャンセル
        let result = app.showDeleteSlotConfirmDialog('Camera A');
        expect(dialog.classList.contains('hidden')).toBe(false);
        expect(document.activeElement).toBe(cancelBtn);
        cancelBtn.click();
        await expect(result).resolves.toBe(false);
        expect(dialog.classList.contains('hidden')).toBe(true);

        // 確定
        result = app.showDeleteSlotConfirmDialog('Camera A');
        deleteBtn.click();
        await expect(result).resolves.toBe(true);
        expect(dialog.classList.contains('hidden')).toBe(true);

        // Escape はキャンセル扱い
        result = app.showDeleteSlotConfirmDialog('Camera A');
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
        await expect(result).resolves.toBe(false);
        expect(dialog.classList.contains('hidden')).toBe(true);
      });

      test('createCameraSlot は生成されたカメラスロット内の全アイコンボタンに aria-label を設定する', async () => {
        const { app, appReady } = await import('./app.js');
        await appReady;

        const slot = await app.createCameraSlot({ deviceId: 'test-cam', label: 'Test Camera' });
        const buttons = slot.element.querySelectorAll('button');

        expect(buttons.length).toBeGreaterThan(0);
        buttons.forEach(btn => {
          expect(btn.getAttribute('aria-label')).toBeTruthy();
        });
      });
    });

    describe('Tile mode', () => {
      test('setTileMode はレイアウト更新後にカメラの循環・有効状態を再評価する', async () => {
        const { app, appReady } = await import('./app.js');
        await appReady;
        let resolveUpdate;
        const updateFinished = new Promise(resolve => {
          resolveUpdate = resolve;
        });
        app.updateCyclingAndActivationState = vi.fn(() => updateFinished);
        let tileModeFinished = false;

        const tileModeUpdate = app.setTileMode('tile2x2').then(() => {
          tileModeFinished = true;
        });
        await Promise.resolve();

        expect(app.updateCyclingAndActivationState).toHaveBeenCalledOnce();
        expect(tileModeFinished).toBe(false);

        resolveUpdate();
        await tileModeUpdate;
        expect(tileModeFinished).toBe(true);
      });

      test('addCamera は登録したスロットへ現在のタイル状態を適用する', async () => {
        const { app, appReady } = await import('./app.js');
        await appReady;
        const slot = { element: document.createElement('div') };
        app.saveCameraSetting = vi.fn(async () => {});
        app.createCameraSlot = vi.fn(async () => slot);
        app.applySlotTileState = vi.fn();
        app.updateCyclingAndActivationState = vi.fn(async () => {});

        await app.addCamera({ deviceId: 'tile-cam', label: 'Tile Camera' });

        expect(app.applySlotTileState).toHaveBeenCalledWith(slot, 'tile-cam');
      });

      test('activateSlot は現在のタイル状態からロールを判定する', async () => {
        const { app, appReady } = await import('./app.js');
        await appReady;
        const deviceId = 'whiteboard-cam';
        const element = document.createElement('div');
        const video = document.createElement('video');
        Object.defineProperty(video, 'readyState', { value: 3 });
        element.appendChild(video);
        const slot = { element, video, stream: null, isActivating: false, processor: null };
        app.settings[deviceId] = { defaultRole: 'whiteboard' };
        app.tileMode = 'tile2x2';
        app.slotOrder = [deviceId];
        app.slots.set(deviceId, slot);
        app.displayCameraInfo = vi.fn();
        app.updateResolutionFpsDisplay = vi.fn();
        app.initProcessor = vi.fn();
        const getSlotRole = vi.spyOn(app, 'getSlotRole');

        await app.activateSlot(slot, deviceId);

        expect(getSlotRole).toHaveBeenCalledWith(deviceId);
        expect(app.initProcessor).not.toHaveBeenCalled();
      });
    });
});
