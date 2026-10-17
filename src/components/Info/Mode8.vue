<script setup>
defineProps({ icon: {}, text: {}, title: {}, active: Boolean });
</script>
<template><div class="flex flex-col items-center gap-1"><component :is="icon" class="size-5 shrink-0" :class="active ? 'text-green-500' : 'text-main'" /><span class="whitespace-nowrap text-xs font-semibold tabular-nums">{{ text }}</span></div></template>
