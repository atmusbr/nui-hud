<script setup>
defineProps({ icon: {}, text: {}, title: {}, active: Boolean });
</script>
<template><div class="flex items-center gap-2 opacity-90"><component :is="icon" class="size-3.5 shrink-0" :class="active ? 'text-green-500' : 'text-white/60'" /><span class="whitespace-nowrap text-xs tracking-wider text-white/90 tabular-nums">{{ text }}</span></div></template>
