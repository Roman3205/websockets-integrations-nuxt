<template>
  <div>
    <h1>Websockets, status: {{ status }}</h1>
    <form @submit.prevent="sendData">
        <input v-model="message" type="text">
        <button type="submit">send</button>
    </form>

    <div>
        <p v-for="i in history" :key="i">{{ i }}</p>
    </div>
  </div>
</template>

<script lang="ts" setup>
// onMounted(() => {
    const {status, data, send, open, close} = useWebSocket(`ws://${location.host}/api/websocket`, {
    onMessage(ws, event) {
        history.value.push(`server: ${event.data}`)
    },
})
// })
const history = ref<string[]>([])

const message = ref('')
const sendData = () => {
    history.value.push(`client: ${message.value}`)
    send(message.value)
    message.value = ''
}
</script>

<style>

</style>