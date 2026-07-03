const { app, BrowserWindow } = require("electron");

function createWindow() {
  const win = new BrowserWindow({
    autoHideMenuBar:true,
    frame:false,
    transparent:true,
    width: 500,
    height: 550,
    webPreferences: {
      nodeIntegration: true
    }
  });

  win.loadFile("index.html");

  // Opens DevTools automatically
  // win.webContents.openDevTools();
}

app.whenReady().then(() => {
  createWindow();
});