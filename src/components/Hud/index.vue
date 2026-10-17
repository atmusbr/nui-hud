<script setup>
import { computed, ref, watch } from "vue";
import { formatNumber } from "@utils/formatNumber";
import itemImage from "@utils/itemImage";
import { useHudPreview } from "@composables/useHudPreview";
import { useSettingsStore } from "@stores/settings";
import { useCustomizationStore } from "@stores/customization";
import { theme } from "@stores/theme";
import Movable from "@components/Movable.vue";
import Killfeed from "@components/Killfeed.vue";
import Star from "@icons/Star.vue";
import Crown from "@icons/Crown.vue";
import Ammo from "@icons/Ammo.vue";
import MicrophoneFill from "@icons/MicrophoneFill.vue";
import MicrophoneLine from "@icons/MicrophoneLine.vue";
import RadioFill from "@icons/RadioFill.vue";
import RadioLine from "@icons/RadioLine.vue";
import PlayersFill from "@icons/PlayersFill.vue";
import PlayersLine from "@icons/PlayersLine.vue";
import UserFill from "@icons/UserFill.vue";
import UserLine from "@icons/UserLine.vue";
import GemstoneFill from "@icons/GemstoneFill.vue";
import GemstoneLine from "@icons/GemstoneLine.vue";

const { info, experience, battlepass } = useHudPreview();
const settings = useSettingsStore();
const custom = useCustomizationStore();

const clock = computed(() => {
  const [h, m] = info.value.clock;
  const pad = (value) => value.toString().padStart(2, "0");
  return `${pad(h)}:${pad(m)}`;
});

const weaponImageFailed = ref(false);

const weaponAmmo = computed(() => {
  const current = Number(info.value.weapon.ammo.current) || 0;

  return {
    current,
    pad: current >= 100 ? "" : current >= 10 ? "0" : "00",
    clip: Number(info.value.weapon.ammo.clip) || 0,
    stored: Number(info.value.weapon.ammo.stored) || 0,
  };
});

const weaponAmmoCritical = computed(() => {
  const { current, clip } = weaponAmmo.value;
  return current <= 0 || (clip > 0 && current / clip <= 0.25);
});

const weaponHasNoAmmo = computed(
  () => weaponAmmo.value.current <= 0 && weaponAmmo.value.stored <= 0,
);

watch(
  () => info.value.weapon.image,
  () => {
    weaponImageFailed.value = false;
  },
);

const iconMap = {
  Microphone: { fill: MicrophoneFill, line: MicrophoneLine },
  Radio: { fill: RadioFill, line: RadioLine },
  Players: { fill: PlayersFill, line: PlayersLine },
  User: { fill: UserFill, line: UserLine },
  Gemstone: { fill: GemstoneFill, line: GemstoneLine },
};

const icon = (name) =>
  iconMap[name][
  ["fill", "line"].includes(settings.modes.icon)
    ? settings.modes.icon
    : "fill"
  ];

const stackPositions = computed(() => {
  const positions = {};
  let top = 40;
  const add = (name, height) => {
    positions[name] = `${top}px`;
    top += height + 16;
  };

  add("info", 32);
  add("voice", 32);
  if (theme.alwaysWanted || info.value.wantedLevel > 0) add("wanted", 24);
  if (info.value.weapon.display) add("weapon", 72);
  if (experience.value.display || battlepass.value.display) add("rewards", 56);
  if (true) add("killfeed", 32);

  return positions;
});

const stackStyle = (name) => custom.positions[name]
  ? {}
  : { top: stackPositions.value[name], right: "2.5rem", bottom: "auto" };
</script>

<template>
  <div class="contents">
    <Movable name="info" class="absolute top-10 right-10" :style="stackStyle('info')">
    <div class="flex items-center justify-end gap-4">
      <p class="shrink-0 font-semibold leading-none tabular-nums drop-shadow-light">{{ clock }}</p>
      <component :is="settings.info" :icon="icon('Gemstone')" :text="formatNumber(info.gemstone)" />
      <component v-if="info.players > 0" :is="settings.info" :icon="icon('Players')" :text="info.players" />
      <component :is="settings.info" :icon="icon('User')" :text="formatNumber(info.id)" />
    </div>
    </Movable>
    <Movable name="voice" class="absolute top-16 right-10 w-72" :style="stackStyle('voice')">
    <div class="flex w-full items-center justify-end gap-4">
      <component :is="settings.info" :icon="icon('Microphone')" :active="info.voice.isTalking" icon-lg title="Microfone"
        :text="info.voice.distance" />
      <component v-if="info.radio !== null" :is="settings.info" :icon="icon('Radio')" icon-lg title="Rádio"
        :text="info.radio" />
    </div>
    </Movable>
    <Movable v-if="theme.alwaysWanted || info.wantedLevel > 0" name="wanted" class="absolute top-24 right-10" :style="stackStyle('wanted')">
    <div class="flex items-center gap-2">
      <Star v-for="i in 5" :key="i" :class="[
        'size-6',
        info.wantedLevel <= 0 || info.wantedLevel < 5 - i
          ? 'text-white/20'
          : '',
      ]" />
    </div>
    </Movable>
    <Movable v-if="experience.display || battlepass.display" name="rewards" class="absolute top-64 right-10" :style="stackStyle('rewards')">
    <div class="flex flex-col items-end gap-2">
      <div v-if="experience.display" class="flex items-center gap-2">
      <Star class="size-5 text-amber-500" />
      <p class="font-extrabold text-xl [text-shadow:-0.125rem_0_rgb(0_0_0/0.25),0_0.125rem_rgb(0_0_0/0.25),0.125rem_0_rgb(0_0_0/0.25),0_-0.125rem_rgb(0_0_0/0.25)] drop-shadow-light"
        >
        +{{ experience.amount }} XP
      </p>
      </div>
      <div v-if="battlepass.display" class="flex items-center gap-2">
      <Crown class="size-5 text-amber-500" />
      <p class="font-extrabold text-xl [text-shadow:-0.125rem_0_rgb(0_0_0/0.25),0_0.125rem_rgb(0_0_0/0.25),0.125rem_0_rgb(0_0_0/0.25),0_-0.125rem_rgb(0_0_0/0.25)] drop-shadow-light"
        >
        +{{ battlepass.amount }}
      </p>
      </div>
    </div>
    </Movable>
    <Movable name="killfeed" class="absolute top-80 right-10" :style="stackStyle('killfeed')">
    <Killfeed />
    </Movable>
    <Movable v-if="info.weapon.display" name="weapon" class="absolute top-40 right-10" :style="stackStyle('weapon')">
    <div class="flex items-center gap-2 drop-shadow-light">
      <div class="flex min-w-28 flex-col items-end gap-1">
        <p class="max-w-48 truncate text-[0.625rem] font-semibold uppercase leading-tight tracking-[0.2em] text-white/60">
          {{ info.weapon.name }}
        </p>
        <div class="flex items-baseline gap-1 leading-none tabular-nums">
          <span class="text-4xl font-semibold leading-none" :class="weaponAmmoCritical ? 'text-red-500' : 'text-white'">
            <span class="text-white/25">{{ weaponAmmo.pad }}</span>{{ weaponAmmo.current }}
          </span>
        </div>
        <p v-if="weaponHasNoAmmo" class="text-[0.625rem] font-semibold uppercase leading-tight tracking-widest text-red-500">
          Sem munição
        </p>
        <div v-else class="flex items-center gap-1 text-xs font-medium leading-tight tabular-nums text-white/70">
          <Ammo class="h-2.5 w-2.5 text-white/50" />
          {{ formatNumber(weaponAmmo.stored) }}
          <span class="text-[0.5625rem] uppercase tracking-widest text-white/40">reserva</span>
        </div>
      </div>
      <div v-if="info.weapon.image && !weaponImageFailed" class="relative grid size-12 min-w-12 place-items-center">
        <div class="absolute inset-1.5 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.14),transparent)]" />
        <img class="relative size-12 object-contain" :src="itemImage(info.weapon.image)" @error="weaponImageFailed = true" />
      </div>
    </div>
    </Movable>
  </div>
</template>
