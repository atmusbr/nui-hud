<script setup>
defineProps({ icon: {}, text: {}, title: {}, active: Boolean });
</script>
<template><div class="flex items-center gap-2.5"><div class="grid size-7 shrink-0 place-items-center rounded bg-main text-mainText"><component :is="icon" class="size-4" :class="active ? 'text-green-500' : ''" /></div><span class="whitespace-nowrap text-sm font-semibold tabular-nums">{{ text }}</span></div></template>
