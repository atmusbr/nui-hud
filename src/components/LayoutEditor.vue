<script setup>
import { useCustomizationStore } from "@stores/customization";
const custom = useCustomizationStore();
</script>
<template>
  <aside v-if="custom.editing" class="pointer-events-auto absolute left-6 top-6 z-[10010] w-80 max-w-[calc(100vw-3rem)] rounded-xl border border-white/10 bg-default/95 p-4 shadow-xl backdrop-blur-sm">
    <h2 class="text-base font-semibold tracking-tight">Editar posições</h2>
    <p class="mt-1 max-w-[18rem] text-xs leading-relaxed text-white/55">Arraste os blocos para posicionar. <span class="text-white/70">Esc</span> cancela.</p>
    <div class="mt-3 flex flex-wrap gap-1.5">
      <button type="button" class="rounded-md bg-main px-3 py-1.5 text-xs font-semibold text-mainText transition-colors hover:brightness-110" @click="custom.finish(true)">Salvar</button>
      <button type="button" class="rounded-md bg-white/10 px-3 py-1.5 text-xs text-white/80 transition-colors hover:bg-white/15" @click="custom.finish(false)">Cancelar</button>
      <button type="button" class="rounded-md bg-white/10 px-3 py-1.5 text-xs text-white/80 transition-colors hover:bg-white/15" @click="custom.restorePositions()">Restaurar</button>
    </div>
    <p v-if="custom.storageError" role="alert" class="mt-2 text-xs text-red-300">{{ custom.storageError }}</p>
  </aside>
</template>
