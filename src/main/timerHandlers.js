import { BrowserWindow, ipcMain } from 'electron'

let minutes = 24
let seconds = 59
let timeout

export const setupTimerHandlers = () => {
  ipcMain.handle('get-initial-timer', () => {
    return [minutes, seconds]
  })

  ipcMain.on('start-count', (event) => {
    BrowserWindow.getFocusedWindow().setBackgroundColor('#d42020ff')
    if (timeout) clearInterval(timeout)

    timeout = setInterval(() => {
      if (minutes == 0 && seconds == 0) {
        clearInterval(timeout)
        event.sender.send('finish-count')
        return
      }

      if (seconds == 0) {
        if (minutes != 0) minutes--
        seconds = 60
      }

      seconds--
      event.sender.send('timer', [minutes, seconds])
    }, 1000)
  })

  ipcMain.on('freeze-count', () => {
    if (timeout) clearInterval(timeout)
    BrowserWindow.getFocusedWindow().setBackgroundColor('#afbf4aff')
  })

  ipcMain.on('restart', (event) => {
    if (timeout) clearInterval(timeout)

    BrowserWindow.getFocusedWindow().setBackgroundColor('#1d1c1c')
    timeout = null
    minutes = 24
    seconds = 59
    event.sender.send('timer', [minutes, seconds])
  })
}
