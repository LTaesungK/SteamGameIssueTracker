<template>
  <main class="home-page">
    <BugSubmissionGridView :submissions="submissions" />
  </main>
</template>
<script setup>


import { ref } from 'vue'
import BugSubmissionGridView from '../components/bugSubmissionGridView.vue'

// just fake stuff to visualise the layout will overhault when backend stuff done
const submissions = ref([
  { id: 1, title: "Title Test", tag: "Audio", body: "Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text" },
  { id: 2, title: "Title Test", tag: "Crash", body: "Oh my god, why—WHY—does the sky in this game have to be so blue? Like, I get it, you're trying to be “vibrant” or “artistic” or whatever, but it's blindingly, painfully, chemically blue! I can't even see the clouds without squinting like my eyeballs are trying to escape my skull. And don't even get me started on sunsets—they look like someone spilled a gallon of cyan paint over the horizon and said, “Yep, perfect.” I didn't sign up for a calming, serene sky—I signed up to play a game, not to get a headache from this relentless, sadistic shade of blue that mocks me every time I step outside my pixelated house. Can we just get some variety, please? Or even a grey sky for once? Anything that doesn't feel like a solar flare is about to melt my monitor. Ugh, blue, go die somewhere else!" },
  { id: 3, title: "Title Test", tag: "Gameplay", body: "Very Real Text Very Real Text Very Real Text" },
  { id: 4, title: "Title Test", tag: "Audio", body: "Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text" },
  { id: 5, title: "Title Test", tag: "Crash", body: "Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text" },
  { id: 6, title: "Title Test", tag: "Gameplay", body: "Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text" },
  { id: 7, title: "Title Test", tag: "Gameplay", body: "Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text" },
  { id: 8, title: "Title Test", tag: "Audio", body: "Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text" },
  { id: 9, title: "Title Test", tag: "Crash", body: "Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text" },
  { id: 10, title: "Title Test", tag: "Gameplay", body: "Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text" },
  { id: 11, title: "Title Test", tag: "Audio", body: "Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text" },
  { id: 12, title: "Title Test", tag: "Crash", body: "Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text" },
  { id: 13, title: "Title Test", tag: "Gameplay", body: "Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text" },
  { id: 14, title: "Title Test", tag: "Gameplay", body: "Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text" },
  { id: 15, title: "Title Test", tag: "Gameplay", body: "Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text" },
  { id: 16, title: "Title Test", tag: "Audio", body: "Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text Very Real Text" },
])

</script>


<style lang="scss" scoped>

.home-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
  padding: 2rem;
  background-color: #242424;
  color: #e0e0e0;
}
</style>