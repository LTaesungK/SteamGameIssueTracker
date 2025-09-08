<template><div style="padding:16px">Finishing login…</div></template>
<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
onMounted(() => router.replace('/'))
</script>
