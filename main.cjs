const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 850,
    minWidth: 900,
    minHeight: 650,
    title: 'BioChem Lab Calculator',
    backgroundColor: '#f4f7fb',

    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  const indexPath = path.join(
    app.getAppPath(),
    'dist',
    'index.html'
  );

  win.loadFile(indexPath);

  // Show loading or error information if the page fails
  win.webContents.on('did-fail-load', (event, errorCode, errorDescription) => {
    console.error('Failed to load application:', errorCode, errorDescription);
  });

  // Open DevTools only if needed for debugging
  // win.webContents.openDevTools();
}

app.whenReady().then(() => {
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
