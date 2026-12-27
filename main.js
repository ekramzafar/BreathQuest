'use strict';

const path = require('path');
const dotenv = require('dotenv');
const { app, BrowserWindow, session } = require('electron');

dotenv.config({ path: path.join(__dirname, '.env') });

// In packaged builds, load the native SmartSpectra library
// from the resources directory.
if (app.isPackaged && !process.env.SMARTSPECTRA_CAPI_PATH) {
    const LIB = {
        darwin: 'libsmartspectra_capi.dylib',
        win32: 'smartspectra_capi.dll',
        linux: 'libsmartspectra_capi.so',
    }[process.platform];

    if (LIB) {
        process.env.SMARTSPECTRA_CAPI_PATH =
            path.join(process.resourcesPath, 'smartspectra', LIB);
    } else {
        console.error(
            `[smartspectra] Unsupported packaged platform: ${process.platform}`
        );
    }
}

const { bindSmartSpectraIpc } = require('@smartspectra/node-sdk/main');

const DIAGNOSTICS = process.env.SMARTSPECTRA_DIAGNOSTICS === '1';

function createWindow() {
    const win = new BrowserWindow({
        width: 1100,
        height: 760,
        backgroundColor: '#101218',
        webPreferences: {
            // Preserve the official SmartSpectra preload.
            preload: require.resolve('@smartspectra/node-sdk/preload'),
            contextIsolation: true,
            sandbox: true,
            nodeIntegration: false,
        },
    });

    // Preserve the official SmartSpectra IPC connection.
    bindSmartSpectraIpc(win);

    // Provide local development configuration after the page loads.
    // Never inject the development API key into a packaged build.
    win.webContents.on('did-finish-load', () => {
         const config = {
    apiKey: process.env.PRESAGE_API_KEY || '',
};
       win.webContents.executeJavaScript(
            `window.__BREATHQUEST_CONFIG__ = Object.freeze(${JSON.stringify(config)});`
        ).catch((error) => {
            console.error(
                '[BreathQuest] Could not initialize application configuration:',
                error.message
            );
        });
    });

    // Block popups and navigation away from the local app.
    win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
    win.webContents.on('will-navigate', (event) => event.preventDefault());

    win.loadFile(path.join(__dirname, 'index.html'));

    if (DIAGNOSTICS) {
        win.webContents.openDevTools({ mode: 'detach' });
    }
}

app.whenReady().then(() => {
    // Allow camera-only access for the local application.
    session.defaultSession.setPermissionRequestHandler(
        (wc, permission, callback, details) => {
            const url =
                (details && details.requestingUrl) ||
                (wc && wc.getURL()) ||
                '';

            const mediaTypes = (details && details.mediaTypes) || [];
            const cameraOnly =
                mediaTypes.length === 1 && mediaTypes[0] === 'video';

            callback(
                permission === 'media' &&
                cameraOnly &&
                url.startsWith('file://')
            );
        }
    );

    createWindow();

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow();
        }
    });
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});
