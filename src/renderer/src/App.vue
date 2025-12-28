<script>
export default {
  data() {
    return {
      seconds: null,
      minutes: null,
      isCounterInitialized: false,
      isCounterStopped: true
    }
  },

  computed: {
    timer() {
      const minFormatted = String(this.minutes).padStart(2, '0')
      const secFormatted = String(this.seconds).padStart(2, '0')
      return `${minFormatted}:${secFormatted}`
    }
  },

  async created() {
    const [min, sec] = await window.api.getInitialTimer()
    this.minutes = min
    this.seconds = sec

    window.api.getTimer((timer) => {
      this.minutes = timer[0]
      this.seconds = timer[1]
    })

    window.api.finishCount(() => {
      this.resetButtons()
    })
  },

  methods: {
    start() {
      window.api.startCount()
      this.isCounterInitialized = true
      this.isCounterStopped = false
    },

    stop() {
      window.api.freezeCount()
      this.resetButtons()
    },

    restart() {
      window.api.restartPomodoro()
      this.resetButtons()
    },

    resetButtons() {
      this.isCounterInitialized = false
      this.isCounterStopped = true
    }
  }
}
</script>

<template>
  <div class="main">
    <div class="data">
      <h2>🍅 Pomodoro</h2>
      <h1>{{ timer }}</h1>
    </div>

    <footer class="actions">
      <button id="start" :disabled="isCounterInitialized" @click="start">
        {{ isCounterInitialized ? 'Resume' : 'Start' }}
      </button>
      <button id="stop" :disabled="isCounterStopped" @click="stop">Pause</button>
      <button @click="restart">Restart</button>
    </footer>
  </div>
</template>

<style scoped>
.main {
  font-family: Arial, Helvetica, sans-serif;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.data {
  display: flex;
  flex-direction: column;
  align-items: center;
  color: aliceblue;
}

.actions {
  width: 70%;
  margin-top: 90px;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
}

h1 {
  font-size: 50px;
}

button {
  width: 70px;
  height: 30px;
  border: none;
  font-size: 95%;
  font-weight: bold;
  cursor: pointer;
}
</style>
