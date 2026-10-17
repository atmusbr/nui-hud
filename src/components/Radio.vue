<script setup>
import { useHudPreview } from "@composables/useHudPreview";
import RadioWaves from "@icons/RadioWaves.vue";

const { info } = useHudPreview();
</script>

<template>
  <TransitionGroup
    name="radio"
    tag="div"
    class="flex flex-col items-start gap-1"
    appear
  >
    <div
      v-for="item in info.radioList"
      :key="item.Source"
      class="flex items-center gap-2 bg-from/80 py-1 px-2 rounded-md"
    >
      <RadioWaves class="size-4 min-w-4 text-white/50" />
      <div class="text-sm whitespace-nowrap" :textContent="item.Name"></div>
    </div>
  </TransitionGroup>
</template>
