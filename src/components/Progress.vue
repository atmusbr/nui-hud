<script setup>
import { computed, watch } from "vue";
import { useProgressStore } from "@stores/progress";
import { useHudPreview } from "@composables/useHudPreview";
import itemImage from "@/utils/itemImage";

const liveProgress = useProgressStore();
const { progress } = useHudPreview();

const barPct = computed(() => Math.min(100, Math.max(0, progress.value.percentage)));

const SEG = 11;
const center = (SEG - 1) / 2;
const levels = Math.ceil(SEG / 2) - 1; // 5 níveis, excluindo o centro
const t = computed(() => (barPct.value / 100) * levels);
const segFill = (i) => {
  if (i === center) return 1;
  const d = Math.abs(i - center) - 1;
  return Math.min(1, Math.max(0, t.value - d));
};

watch(
  () => liveProgress.percentage,
  (value) => {
    /*if (value <= 0) progress.display = false;
    else */ if (value > 0 && value <= 100) liveProgress.display = true;

    // if (value > 100) {
    //   progress.display = false;
    //   progress.reset();
    // }
  },
);
</script>

<template>
  <div
    class="transition-all duration-300 flex flex-col items-center gap-2 w-72"
  >
      <div
        class="py-3 px-3 flex items-center justify-between gap-2 w-full rounded-lg bg-[#0E1013]/65 bg-gradient-to-l from-hud-progress-circle/10"
      >
        <div
          v-if="progress.image"
          class="relative z-10 rounded-lg border border-white/20 p-0.5"
        >
          <div
            class="size-full rounded-md bg-[#0E1013]/40 bg-gradient-to-br from-white/15 flex items-center justify-center text-white"
          >
            <img
              :src="itemImage(progress.image)"
              class="size-8 object-contain object-center"
            />
          </div>
        </div>
        <p class="font-light flex-1" v-html="progress.description" />
        <p class="text-hud-progress-circle font-light">
          <span class="font-bold">{{ progress.percentage }}</span
          >%
        </p>
      </div>

      <div class="w-full flex items-center gap-1 px-2">
        <div
          v-for="i in SEG"
          :key="i"
          :class="[
            'flex-1 h-1 rounded overflow-hidden bg-hud-progress-circle/20 flex',
            i - 1 < center ? 'justify-end' : '',
          ]"
        >
          <div
            class="h-full bg-hud-progress-circle transition-[width] duration-150 ease-linear"
            :style="{ width: `${segFill(i - 1) * 100}%` }"
          />
        </div>
      </div>

      <p class="text-center text-white/50">
        Pressione <span class="text-white font-bold">F6</span> para cancelar
      </p>
  </div>
</template>
