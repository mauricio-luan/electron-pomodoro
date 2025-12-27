<script>
export default {
  data() {
    return {
      timer: null,
      timerAtualizado: null,
      isCounterInitialized: false,
      isCounterStopped: false
    }
  },

  async created() {
    this.timer = await window.api.getInitialTimer()

    await window.api.getTimer((mainTimer) => {
      this.timer = mainTimer
    })

    await window.api.finishCount((status) => {
      this.isCounterInitialized = status
    })
  },

  methods: {
    async start() {
      await window.api.startCount()
      this.isCounterInitialized = true
      this.isCounterStopped = false
    },

    async stop() {
      await window.api.freezeCount()
      this.isCounterStopped = true
      this.isCounterInitialized = false
    }
  }
}
</script>

<template>
  <div class="main">
    <div class="data">
      <h2>Pomodoro</h2>
      <h1>{{ timer }}</h1>
    </div>

    <div class="buttons">
      <button id="start" :disabled="isCounterInitialized" @click="start">Começar</button>
      <button id="stop" :disabled="isCounterStopped" @click="stop">Pausar</button>
      <button id="resume">Continuar</button>
    </div>
  </div>
</template>
