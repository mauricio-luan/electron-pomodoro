import { contextBridge, ipcRenderer } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'

const api = {
  getInitialTimer: () => {
    return ipcRenderer.invoke('get-initial-timer')
  },

  startCount: () => ipcRenderer.send('start-count'),

  getTimer: (callback) => {
    return ipcRenderer.on('timer', (_, timer) => {
      callback(timer)
    })
  },

  finishCount: (callback) => {
    return ipcRenderer.on('finish-count', (_, data) => {
      callback(data)
    })
  },

  freezeCount: () => ipcRenderer.send('freeze-count')
}

if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
}
