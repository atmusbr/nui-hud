<script setup>
import { ref, computed } from "vue";
import { useNuiEvent } from "@composables/useNuiEvent";
import Movable from "@components/Movable.vue";
import { useCustomizationStore } from "@stores/customization";
import { previewRadar } from "@composables/useHudPreview";

const custom = useCustomizationStore();

const display = ref(false);
const locked = ref(false);
const front = ref(null);
const back = ref(null);
const readings = computed(() => custom.editing ? previewRadar : [front.value, back.value]);

const normalize = (payload, position) => {
  if (Array.isArray(payload)) {
    const [plate, vehicle, speed] = payload;
    return { Position: position, Plate: plate, Model: vehicle, Speed: speed };
  }

  if (!payload || typeof payload !== "object") return null;
  return payload;
};

const update = (payload) => {
  if (!payload || typeof payload !== "object") return;

  if (payload.Visible !== undefined) display.value = Boolean(payload.Visible);
  if (payload.Locked !== undefined) locked.value = Boolean(payload.Locked);

  if (payload.Position === "Front") {
    front.value = payload.Plate || payload.Model || payload.Speed !== undefined ? payload : null;
  }

  if (payload.Position === "Back") {
    back.value = payload.Plate || payload.Model || payload.Speed !== undefined ? payload : null;
  }
};

useNuiEvent("Radar", update);
useNuiEvent("Open", () => (display.value = true));
useNuiEvent("Close", () => (display.value = false));
useNuiEvent("Top", (payload) => (front.value = normalize(payload, "Front")));
useNuiEvent("Bottom", (payload) => (back.value = normalize(payload, "Back")));

const row = (vehicle) => {
  if (!vehicle) return null;

  return {
    speed: Math.min(999, Math.max(0, Math.trunc(Number(vehicle.Speed) || 0))).toString().padStart(3, "0"),
    plate: vehicle.Plate || "---",
    model: vehicle.Model || vehicle.vehicle || "Veículo não identificado",
    className: vehicle.Class || "",
    owner: vehicle.Owner,
    arrest: Boolean(vehicle.Arrest),
  };
};
</script>

<template>
  <Transition name="fade">
    <Movable name="radar"
      v-if="display || custom.editing"
      class="absolute bottom-16 left-96 w-[18.5rem] rounded-lg border border-white/10 bg-default text-white shadow-xl shadow-black/20"
    >
      <div class="relative overflow-hidden rounded-lg">
      <div class="pointer-events-none absolute -left-16 -top-20 size-40 bg-shadow-circle opacity-10" />
      <div class="pointer-events-none absolute -bottom-24 -right-16 size-44 bg-shadow-circle opacity-[0.08]" />
      <div class="h-px w-full bg-gradient-to-r from-main via-main/60 to-transparent" />

      <header class="relative z-10 flex items-center justify-between border-b border-white/10 px-3 py-2">
        <div class="flex items-center gap-2">
          <span class="size-1.5 rounded-full bg-main shadow-[0_0_0.5rem_rgb(var(--main))]" />
          <div>
            <p class="text-[0.62rem] font-black uppercase tracking-[0.25em] text-white/85">Radar</p>
            <p class="text-[0.45rem] font-medium uppercase tracking-[0.16em] text-white/30">Leitura veicular</p>
          </div>
        </div>
        <div class="flex items-center gap-2 text-[0.48rem] font-bold uppercase tracking-widest">
          <span class="flex items-center gap-1 text-emerald-400"><span class="size-1 rounded-full bg-emerald-400" />Ativo</span>
          <span :class="locked ? 'text-amber-300' : 'text-white/25'" class="flex items-center gap-1"><span :class="locked ? 'bg-amber-300' : 'bg-white/20'" class="size-1 rounded-full" />Travado</span>
        </div>
      </header>

      <div class="relative z-10">
        <div
          v-for="(vehicle, index) in readings.map(row)"
          :key="index"
          class="relative min-h-[4.3rem] border-b border-white/[0.08] px-3 py-2 last:border-b-0"
        >
          <div class="grid h-full grid-cols-[3.2rem_1fr] items-center gap-2">
            <div class="border-r border-white/10 pr-2">
              <div class="flex items-center gap-1.5">
                <span class="size-1 rounded-full" :class="vehicle ? 'bg-main' : 'bg-white/20'" />
                <span class="text-[0.48rem] font-black uppercase tracking-widest text-white/45">{{ index === 0 ? "Frente" : "Trás" }}</span>
              </div>
              <template v-if="vehicle">
                <p class="mt-1 font-mono text-xl font-black leading-none tabular-nums text-main">{{ vehicle.speed }}</p>
                <p class="mt-0.5 text-[0.43rem] font-bold uppercase tracking-widest text-white/25">km/h</p>
              </template>
              <p v-else class="mt-1 font-mono text-lg font-black leading-none text-white/15">---</p>
            </div>

            <div v-if="vehicle" class="min-w-0">
              <div class="flex items-center gap-2">
                <p class="truncate font-mono text-sm font-black tracking-[0.08em] text-white">{{ vehicle.plate }}</p>
                <span v-if="vehicle.arrest" class="rounded bg-red-500/15 px-1 py-0.5 text-[0.42rem] font-bold uppercase text-red-300">Apreendido</span>
              </div>
              <p class="mt-0.5 truncate text-[0.65rem] font-semibold text-white/75">
                {{ vehicle.model }}<span v-if="vehicle.className" class="font-normal text-white/35"> · {{ vehicle.className }}</span>
              </p>
              <p v-if="vehicle.owner === false" class="mt-0.5 truncate text-[0.48rem] text-white/30">Sem registro encontrado</p>
              <p v-else-if="vehicle.owner" class="mt-0.5 truncate text-[0.48rem] text-white/40">{{ vehicle.owner }}</p>
            </div>
            <div v-else class="min-w-0">
              <p class="text-[0.62rem] font-semibold text-white/30">Nenhum veículo detectado</p>
              <p class="mt-0.5 text-[0.45rem] uppercase tracking-widest text-white/15">Aguardando leitura</p>
            </div>
          </div>
        </div>
      </div>
      </div>
    </Movable>
  </Transition>
</template>
