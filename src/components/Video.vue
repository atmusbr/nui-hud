<script setup>
import { ref, watch } from "vue";
import { useSettingsStore } from "@stores/settings";

const settings = useSettingsStore();
const src = ref(
  `https://player.vimeo.com/video/${settings.video.code}?autoplay=1&controls=0&loop=0`,
);

watch(
  () => settings.video.code,
  (code) => {
    src.value = `https://player.vimeo.com/video/${code}?autoplay=1&controls=0&loop=0`;
  },
);
</script>

<template>
  <Transition name="fade">
    <div
      v-if="settings.video.display"
      class="absolute z-[9999] top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 w-full h-full min-w-full min-h-full max-w-full max-h-full bg-black rounded-md overflow-hidden"
    >
      <iframe
        :src="src"
        width="100%"
        height="100%"
        frameborder="0"
        allow="autoplay; fullscreen; picture-in-picture"
        allowfullscreen
      ></iframe>
    </div>
  </Transition>
</template>
