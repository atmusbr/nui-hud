<script setup>
import { onBeforeUnmount, ref } from "vue";
import { useNuiEvent } from "@composables/useNuiEvent";

const heading = ref(0);
const target = ref(0);
const marks = Array.from({ length: 72 }, (_, index) => {
  const angle = index * 5;
  const labels = { 0: "N", 45: "NE", 90: "E", 135: "SE", 180: "S", 225: "SW", 270: "W", 315: "NW" };
  return {
    angle,
    label: labels[angle],
    number: angle % 10 === 0 && !labels[angle] ? `${angle}` : null,
    major: Boolean(labels[angle]),
    medium: angle % 10 === 0,
  };
});

let frame = null;
let lastFrame = 0;

const difference = (from, to) => ((to - from + 540) % 360) - 180;

const animate = (now) => {
  const delta = lastFrame ? Math.min(now - lastFrame, 100) : 16;
  lastFrame = now;
  const distance = difference(heading.value, target.value);

  if (Math.abs(distance) < 0.05) {
    heading.value = target.value;
    frame = null;
    lastFrame = 0;
    return;
  }

  heading.value = (heading.value + distance * (1 - Math.exp(-delta / 70)) + 360) % 360;
  frame = requestAnimationFrame(animate);
};

const markStyle = (angle) => {
  const distance = difference(heading.value, angle);
  return {
    display: Math.abs(distance) > 58 ? "none" : "",
    transform: `translateX(${390 + 6.5 * distance}px)`,
  };
};

useNuiEvent("Heading", (value) => {
  target.value = Number(value) || 0;
  if (frame === null) frame = requestAnimationFrame(animate);
});

onBeforeUnmount(() => {
  if (frame !== null) cancelAnimationFrame(frame);
});
</script>

<template>
  <div class="relative isolate h-[58px] w-[780px] select-none overflow-hidden bg-transparent text-white pointer-events-none"
    style="font-family: 'Arial Narrow', Arial, sans-serif; text-shadow: 0 1px 2px rgba(0,0,0,.9); mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent); -webkit-mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)">
    <div
      class="pointer-events-none absolute left-1/2 top-0 z-20 h-4 w-[2px] -translate-x-1/2 bg-white/85 shadow-[0_0_3px_rgba(255,255,255,.45)]" />
    <div v-for="mark in marks" :key="mark.angle" class="absolute left-0 top-0 h-0 w-0 transform-gpu" :style="markStyle(mark.angle)">
      <div v-if="!mark.major" class="absolute left-0 top-0"
        :style="{ width: mark.major ? '2px' : '1px', height: mark.major ? '12px' : mark.medium ? '8px' : '4px', marginLeft: mark.major ? '-1px' : '0', background: `rgba(255,255,255,${mark.major ? 0.9 : mark.medium ? 0.58 : 0.32})` }" />
      <span v-if="mark.major"
        class="absolute left-0 top-[7px] h-0 w-0 -translate-x-1/2 border-l-[5px] border-r-[5px] border-t-[7px] border-l-transparent border-r-transparent border-t-white/80 drop-shadow-[0_1px_2px_rgba(0,0,0,.8)]" />
      <div v-if="mark.label || mark.number"
        class="absolute left-0 top-[21px] flex h-[19px] -translate-x-1/2 items-end whitespace-nowrap leading-[1]"
        :class="mark.major
          ? mark.label.length === 1
            ? 'text-[16px] font-bold tracking-[.5px] text-white drop-shadow-[0_1px_2px_rgba(0,0,0,.95)]'
            : 'text-[14px] font-bold tracking-[.25px] text-white drop-shadow-[0_1px_2px_rgba(0,0,0,.95)]'
          : 'text-[13px] font-normal tracking-normal text-white/65'">
        {{ mark.label || mark.number }}
      </div>
    </div>
  </div>
</template>
