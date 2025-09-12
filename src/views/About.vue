<template>
    <main class="about-page">
        <h1 v-if="user && user.isAdmin">About</h1>
        <p>Stuff about us</p>
    </main>
</template>

<script setup>
import { useAuth } from '../stores/auth.js'
const { user } = useAuth()
</script>

<style lang="scss">
.about-page {
    display: flex;
    flex-direction: column;
    align-items: center;
    min-height: 100vh;
    padding-top: 1rem;
    position: relative;
    z-index: 1;
}
</style>