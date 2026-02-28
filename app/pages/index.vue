<template>
  <div>
    {{data}}
  </div>
</template>

<script lang="ts" setup>
const data = ref([])
const stream = async () => {
    const res = await $fetch<ReadableStream>('/api/test/test', {
        method: 'GET',
        responseType: 'stream',
    })
    const reader = res.pipeThrough(new TextDecoderStream()).getReader()
    console.log(reader)
    while (true) {
        const { value, done } = await reader.read()
        if (done) { 
            await reader.cancel()
            break
        }
        data.value.push(value)
        console.log('Received:', value)
}}

onMounted(() => {
    stream()
})
</script>

<style>

</style>