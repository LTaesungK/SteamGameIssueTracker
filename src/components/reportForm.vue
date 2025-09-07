<template>
<div>
    <FormKit 
    type="text"
    label="Issue Title"
    name="title"
    placeholder="Enter a brief title for your issue"
    validation="required|matches:/^[A-Za-z0-9 ]+$/|length:10,50"
    />

    <FormKit 
    type="select"
    label="Bug Type"
    name="bugType"
    placeholder="Select bug type"
    validation="required"
    :options="[
        { value: 'AUDIO', label: 'Audio', name: 'audio' },
        { value: 'CRASH', label: 'Crash', name: 'crash' },
        { value: 'GAMEPLAY', label: 'Gameplay', name: 'gameplay' },
        { value: 'GRAPHICAL', label: 'Graphical', name: 'graphical' },
        { value: 'PERFORMANCE', label: 'Performance', name: 'performance' },
        { value: 'OTHER', label: 'Other', name: 'other' }
    ]"    
        
    />

    <FormKit 
    type="textarea" 
    label="Steps to Recreate"
    name="description"
    placeholder="List the steps to recreate the issue in detail"
    validation="required|length:10,500"
        rows="10"
    />


    <FormKit type="submit" label="Submit Report"></FormKit>

</div>

</template>

<script setup>

</script>

<style lang="scss">

.formkit-input,
.formkit-textarea,
.formkit-select {
  color: white !important;
  background-color: transparent;
}

.formkit-label {
  color: white !important;
}

:deep(textarea) {
  resize: none !important;
}

</style>