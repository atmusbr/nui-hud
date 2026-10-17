<script setup>
import { ref, onBeforeUnmount, useAttrs, watch } from "vue";
import { useCustomizationStore, layoutBlocks } from "@stores/customization";

const props = defineProps({ name: { type: String, required: true } });
defineOptions({ inheritAttrs: false });
const attrs = useAttrs();
const custom = useCustomizationStore();
const root = ref(null);
let start = null;

function stop() {
  start = null;
  window.removeEventListener("pointermove", move);
  window.removeEventListener("pointerup", stop);
  window.removeEventListener("pointercancel", stop);
}
function move(event) {
  if (!start || !custom.editing) return stop();
  const x = Math.max(0, Math.min(Math.max(0, window.innerWidth - start.width), start.x + event.clientX - start.pointerX));
  const y = Math.max(0, Math.min(Math.max(0, window.innerHeight - start.height), start.y + event.clientY - start.pointerY));
  custom.positions[props.name] = { x: x / window.innerWidth * 100, y: y / window.innerHeight * 100 };
}
function drag(event) {
  if (event.button !== 0) return;
  event.preventDefault();
  const rect = root.value.getBoundingClientRect();
  start = { x: rect.x, y: rect.y, width: rect.width, height: rect.height, pointerX: event.clientX, pointerY: event.clientY };
  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", stop);
  window.addEventListener("pointercancel", stop);
}
onBeforeUnmount(stop);
watch(() => custom.editing, value => { if (!value) stop(); });
</script>

<template>
  <div ref="root" v-bind="attrs" :style="[attrs.style, custom.styleOf(name)]" :class="[attrs.class, custom.editing ? 'z-[10000]' : '']" :data-hud-block="name">
    <slot />
    <div v-if="custom.editing" class="pointer-events-auto absolute -inset-2 cursor-move touch-none rounded border border-dashed border-main/70 bg-main/10" @pointerdown="drag">
      <span class="absolute left-0 -top-5 rounded bg-main px-2 text-xs font-semibold text-mainText">{{ layoutBlocks[name] }}</span>
      <button
        v-if="name === 'status'"
        type="button"
        class="absolute right-0 -top-5 rounded bg-main px-2 text-[10px] font-semibold text-mainText shadow-sm transition-colors hover:brightness-110"
        @pointerdown.stop
        @click.stop="custom.toggleStatusOrientation()"
      >
        {{ custom.statusOrientation === 'vertical' ? 'Vertical' : 'Horizontal' }}
      </button>
    </div>
  </div>
</template>
