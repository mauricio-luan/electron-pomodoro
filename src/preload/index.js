import { contextBridge, ipcRenderer } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'

const api = {
  getInitialTimer: async () => await ipcRenderer.invoke('get-initial-timer'),

  freezeCount: () => ipcRenderer.send('freeze-count'),

  startCount: () => ipcRenderer.send('start-count'),

  restartPomodoro: () => ipcRenderer.send('restart'),

  getTimer: (cb) => ipcRenderer.on('timer', (_, timer) => cb(timer)),

  finishCount: (cb) => ipcRenderer.on('finish-count', () => cb())
}

if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
}
