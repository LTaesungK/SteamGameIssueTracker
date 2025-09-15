<template>
  <teleport to="body">
    <div v-if="open" class="cd-overlay" @click.self="onCancel">
      <div class="cd-modal" role="dialog" aria-modal="true" :aria-labelledby="titleId" :aria-describedby="descId">
        <h3 class="cd-title" :id="titleId">{{ title }}</h3>
        <p class="cd-message" :id="descId">
          <slot>{{ message }}</slot>
        </p>
        <div class="cd-actions">
          <button class="cd-btn" @click="onCancel">{{ cancelText }}</button>
          <button class="cd-btn cd-danger" @click="onConfirm">{{ confirmText }}</button>
        </div>
        <button class="cd-x" aria-label="Close" @click="onCancel">×</button>
      </div>
    </div>
  </teleport>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  open: { type: Boolean, default: false },
  title: { type: String, default: 'Confirm' },
  message: { type: String, default: 'Are you sure?' },
  confirmText: { type: String, default: 'Yes' },
  cancelText: { type: String, default: 'Cancel' },
  id: { type: String, default: 'confirm' }
})
const emit = defineEmits(['confirm', 'cancel'])

const titleId = computed(() => `${props.id}-title`)
const descId  = computed(() => `${props.id}-desc`)

const onConfirm = () => emit('confirm')
const onCancel  = () => emit('cancel')
</script>

<style scoped>
.cd-overlay{
  position:fixed; inset:0; display:flex; align-items:center; justify-content:center;
  background:rgba(0,0,0,.6); z-index:1000;
}
.cd-modal{
  position:relative; width:min(420px, 92vw); background:#2b2b2b; color:#eaeaea;
  border:1px solid #3a3a3a; border-radius:12px; padding:1.2rem 1.2rem 1rem;
  box-shadow:0 12px 40px rgba(0,0,0,.45);
}
.cd-title{ margin:0 0 .4rem; font-size:1.1rem; }
.cd-message{ margin:.35rem 0 .9rem; color:#cfcfcf; }
.cd-actions{ display:flex; justify-content:flex-end; gap:.5rem; }
.cd-btn{
  padding:.5rem .8rem; border:1px solid #3a3a3a; background:#1f1f1f; color:#eaeaea;
  border-radius:8px; cursor:pointer;
}
.cd-btn:hover{ background:#262626; }
.cd-danger{ background:#991b1b; border-color:#7f1d1d; color:#fff; }
.cd-danger:hover{ background:#b91c1c; }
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
