<template>
  <teleport to="body">
    <div v-if="open" class="cd-overlay" @click.self="emitClose">
      <div class="cd-modal" role="dialog" aria-modal="true" :aria-labelledby="titleId" :aria-describedby="descId">
        <h3 class="cd-title" :id="titleId">{{ report?.title || 'Report' }}</h3>

        <div class="cd-meta">
          <span class="name">{{ report?.steam?.displayName || 'Unknown' }}</span>
          <span class="bar">|</span>
          <span class="date">{{ formattedDate }}</span>
          <span class="bar" v-if="report?.bugType">|</span>
          <span class="bug" v-if="report?.bugType">{{ report.bugType }}</span>
        </div>

        <div class="cd-message" :id="descId">
          <pre class="desc">{{ report?.description || 'No description provided.' }}</pre>
        </div>

        <button class="cd-x" aria-label="Close" @click="emitClose">×</button>
      </div>
    </div>
  </teleport>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  open: { type: Boolean, default: false },
  report: { type: Object, default: () => null },
  id: { type: String, default: 'report-details' }
})
const emit = defineEmits(['close'])

const titleId = computed(() => `${props.id}-title`)
const descId  = computed(() => `${props.id}-desc`)

const formattedDate = computed(() => {
  const d = props.report?.date
  if (!d) return ''
  try { return new Date(d).toLocaleDateString() } catch { return d }
})

const emitClose = () => emit('close')
</script>

<style scoped>
.cd-overlay{
  position:fixed; inset:0; display:flex; align-items:center; justify-content:center;
  background:rgba(0,0,0,.6); z-index:1000;
}
.cd-modal{
  position:relative; width:min(760px, 92vw); background:#2b2b2b; color:#eaeaea;
  border:1px solid #3a3a3a; border-radius:12px; padding:1.2rem 1.2rem 1rem;
  box-shadow:0 12px 40px rgba(0,0,0,.45);
}
.cd-title{ margin:0 0 .25rem; font-size:1.2rem; font-weight:700; }
.cd-meta{
  display:flex; align-items:center; gap:.45rem; opacity:.9; font-size:.9rem; color:#cfcfcf;
  margin-bottom:.75rem;
}
.cd-meta .dot{ opacity:.6; }
.cd-meta .bug{ text-transform:uppercase; opacity:.9; }
.cd-message{ margin:.35rem 0 .9rem; }
.desc{
  margin:0; white-space:pre-wrap; font-family:inherit; line-height:1.4; color:#e8e8e8;
}
.cd-x{
  position:absolute; top:.4rem; right:.6rem; background:transparent; border:0; color:#aaa;
  font-size:1.3rem; cursor:pointer;
}
.cd-x:hover{ color:#fff; }

@media (max-width:768px){
  .cd-modal{
    margin-right: 0rem;
  }
}
</style>
