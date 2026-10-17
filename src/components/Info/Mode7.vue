<script setup>
defineProps({ icon: {}, text: {}, title: {}, active: Boolean });
</script>
<template><div class="flex flex-col items-start gap-1"><div class="flex items-center gap-2"><component :is="icon" class="size-4 shrink-0" :class="active ? 'text-green-500' : 'text-main'" /><span class="whitespace-nowrap text-sm font-bold tabular-nums">{{ text }}</span></div><span class="h-0.5 w-full rounded bg-main/60" /></div></template>
