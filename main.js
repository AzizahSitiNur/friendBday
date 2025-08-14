if (process.env.NODE_ENV === 'development') {
    require('electron-reload')(__dirname);
}

const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

const createWindow = () => {
  const win = new BrowserWindow({
    width: 335,
    height:415,
    frame: false,
    enableRemoteModule: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

    win.setMenuBarVisibility(false);
    win.setResizable(false);
    win.setTitle("Lia's Birthday");
  win.loadFile(path.join(__dirname, 'src', 'index.html'));
};

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

//minimize and maximize functionality
ipcMain.on('minimize-window', (event)=> {
  const window = BrowserWindow.fromWebContents(event.sender);
  if(window){
    window.minimize();
  }
});

ipcMain.on('close-app', () => {
  app.quit();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

