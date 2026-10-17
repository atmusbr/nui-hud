<script setup>
import { onMounted, watch } from "vue";
import { useInfoStore } from "@stores/info";
import { useVehicleStore } from "@stores/vehicle";
import { useProgressStore } from "@stores/progress";
import { useSettingsStore } from "@stores/settings";
import { useNuiEvent } from "@composables/useNuiEvent";
import { useKeyboard } from "@composables/useKeyboard";
import registerTheme from "@utils/registerTheme";
import { notifications } from "@stores/notifications";

import VoiceState from "@components/VoiceState.vue";
import Menu from "@components/Menu/index.vue";
import Hud from "@components/Hud/index.vue";
import Statusbar from "@components/Statusbar.vue";
import Radio from "@components/Radio.vue";
import Progress from "@components/Progress.vue";
import Safezone from "@components/Safezone.vue";
import Video from "@components/Video.vue";
import Request from "@components/Request.vue";
import Hoverfy from "@components/Hoverfy.vue";
import Blood from "@components/Blood.vue";
import Shortcuts from "@components/Shortcuts.vue";
import Radar from "@components/Radar.vue";
import Heading from "@components/Heading.vue";
import Logo from "@components/Logo.vue";
import Movable from "@components/Movable.vue";
import LayoutEditor from "@components/LayoutEditor.vue";
import { useCustomizationStore } from "@stores/customization";
import { useHudPreview } from "@composables/useHudPreview";

const info = useInfoStore();
const vehicle = useVehicleStore();
const progress = useProgressStore();
const settings = useSettingsStore();
const custom = useCustomizationStore();
const { info: editorInfo, vehicle: displayedVehicle, progress: editorProgress, shortcuts: editorShortcuts } = useHudPreview();

useNuiEvent("Body", (e) => typeof e === "boolean" ? (settings.display = e) : null);
useNuiEvent("VoiceState", (e) => typeof e === "boolean" ? (settings.voiceState = e) : null);
useNuiEvent("Health", (e) => typeof e === "number" ? (info.health = e) : null);
useNuiEvent("Armour", (e) => (typeof e === "number" ? (info.armor = e) : null));
useNuiEvent("Stamina", (e) => typeof e === "number" ? (info.stamina = e) : null);
useNuiEvent("Hunger", (e) => typeof e === "number" ? (info.hunger = e) : null);
useNuiEvent("Thirst", (e) => typeof e === "number" ? (info.thirst = e) : null);
useNuiEvent("Oxygen", (e) => {
  typeof e === "number"
    ? ((info.oxygen.value = e), (info.oxygen.display = true))
    : (info.oxygen.display = false);
});
useNuiEvent("Stress", (e) => typeof e === "number" ? (info.stress = e) : null);
useNuiEvent("Luck", (e) => (typeof e === "number" ? (info.luck = e) : null));
useNuiEvent("Dexterity", (e) => typeof e === "number" ? (info.dexterity = e) : null);
useNuiEvent("Repose", (e) => typeof e === "object" && e.length == 2 ? (info.repose = e) : null);
useNuiEvent("Road", (e) => typeof e === "string" ? (info.location.top = e) : null);
useNuiEvent("Crossing", (e) => typeof e === "string" ? (info.location.bottom = e) : null);
useNuiEvent("Clock", (e) => typeof e === "object" && e.length == 2 ? (info.clock = e) : null);
useNuiEvent("Wanted", (e) => typeof e === "object" && e.length == 2 ? (info.wanted = e) : null);
useNuiEvent("Passport", (e) => (typeof e === "number" ? (info.id = e) : null));
useNuiEvent("Safezone", (e) => typeof e === "boolean" ? (info.safezone = e) : null);
useNuiEvent("Players", (e) => typeof e === "number" ? (info.players = e) : null);
useNuiEvent("Voip", (e) => typeof e === "string" ? (info.voice.distance = e) : null);
useNuiEvent("Voice", (e) => typeof e === "boolean" ? (info.voice.isTalking = e) : null);
useNuiEvent("Progress", (e) => {
  if (!e || typeof e !== "object") return;
  progress.percentage = 0;
  progress.description = e.Text ?? "";
  progress.image = e.Item ?? "";
  progress.timeout = e.Duration;
  progress.display = true;
  progress.reset();
  progress.start();
});
useNuiEvent("Gemstone", (e) => typeof e === "number" ? (info.gemstone = e) : null);
useNuiEvent("Frequency", (e) => typeof e === "string" || typeof e === "number" ? (info.radio = e) : null);
useNuiEvent("Gemstone", (e) => typeof e === "number" ? (info.gemstone = e) : null);
useNuiEvent("Frequency", (e) => (info.radio = typeof e === "string" || typeof e === "number" ? e : null));
useNuiEvent("Radio", (e) => {
  if (!e || typeof e !== "object" || !e.Source) return;
  const index = info.radioList.findIndex((r) => r.Source === e.Source);
  e.Name
    ? index === -1 && info.radioList.push({ Source: e.Source, Name: e.Name })
    : index !== -1 && info.radioList.splice(index, 1);
});
useNuiEvent("Vehicle", (e) => typeof e === "boolean" ? (vehicle.display = e) : null);
useNuiEvent("EngineHealth", (e) => typeof e === "number" ? (vehicle.engine = e) : null);
useNuiEvent("Locked", (e) => typeof e === "number" ? (vehicle.doors = 2 === e) : null);
useNuiEvent("Nitro", (e) => typeof e === "number" ? (vehicle.nitro = e) : null);
useNuiEvent("Fuel", (e) => (typeof e === "number" ? (vehicle.fuel = e) : null));
useNuiEvent("Speed", (e) => typeof e === "number" ? (vehicle.speed = e) : null);
useNuiEvent("Gear", (e) => (typeof e === "number" ? (vehicle.gear = e) : null));
useNuiEvent("Rpm", (e) => (typeof e === "number" ? (vehicle.rpm = e) : null));
useNuiEvent("Seatbelt", (e) => typeof e === "boolean" ? (vehicle.seatbelt = e) : null);
useNuiEvent("Map", (e) => (typeof e === "boolean" ? (settings.map = e) : null));
useNuiEvent("Weapons", (e) => {
  if (!e || typeof e !== "object" || !e.Name || e.Current === undefined || e.Stored === undefined) {
    info.weapon = { display: false, name: "", image: null, ammo: { current: 0, clip: 0, stored: 0 } };
    return;
  }
  const { Name, Image, Current, Clip, Stored } = e;
  info.weapon.display = true;
  info.weapon.name = Name;
  info.weapon.image = Image || null;
  info.weapon.ammo.current = Current;
  info.weapon.ammo.clip = Clip || 0;
  info.weapon.ammo.stored = Stored;
});
useNuiEvent("Video", (e) => {
  e && typeof e === "string"
    ? ((settings.video.code = e), (settings.video.display = true))
    : (settings.video.display = false);
});
useNuiEvent("Request", (e) => {
  const { Title, Message } = e;
  settings.request.title = Title;
  settings.request.message = Message;
  settings.request.display = true;
});
useNuiEvent("RequestClose", () => { settings.request.display = false; });
useNuiEvent("RequestY", () => settings.requestResponse(true));
useNuiEvent("RequestU", () => settings.requestResponse(false));
useNuiEvent("Domination", (e) => {
  if (!e || typeof e !== "object" || !e.Max || !e.Data)
    return (
      (settings.domination.display = false),
      void (settings.domination.list = {})
    );
  const { Max, Data } = e;
  settings.domination.max = Max;
  settings.domination.list = Data;
  settings.domination.display || (settings.domination.display = true);
});
useNuiEvent("Menu", (e) => {
  typeof e === "boolean" && e
    ? ((settings.menu.option = ""), (settings.menu.display = true))
    : settings.closeMenu();
});
useNuiEvent("Killfeed", (e) => {
  const { Killer, Victim } = e;
  ((data) => {
    const { killer, victim } = data;
    const toast = { killer, victim, timeout: 5050, id: notifications.id++ };
    notifications.toasts.unshift(toast);
    setTimeout(() => {
      const index = notifications.toasts.indexOf(toast);
      index > -1 && notifications.toasts.splice(index, 1);
    }, toast.timeout);
  })({ killer: Killer, victim: Victim });
});
let experienceTimeout = null;
useNuiEvent("Experience", (e) => {
  if (!e || typeof e !== "number")
    return;

  settings.experience.amount = e;
  settings.experience.display = true;

  if (experienceTimeout)
    clearTimeout(experienceTimeout)

  experienceTimeout = setTimeout(() => {
    settings.experience.display = false;
    experienceTimeout = null;
  }, 3000);
});
let battlepassTimeout = null;
useNuiEvent("Battlepass", (e) => {
  if (!e || typeof e !== "number")
    return;

  settings.battlepass.amount = e;
  settings.battlepass.display = true;

  if (battlepassTimeout)
    clearTimeout(battlepassTimeout)

  battlepassTimeout = setTimeout(() => {
    settings.battlepass.display = false;
    battlepassTimeout = null;
  }, 3000);
});
useNuiEvent("Hoverfy", (e) => {
  if (!e || typeof e !== "object" || !e.Title || !e.Key || !e.Legend) {
    settings.hoverfy.display = false
    return;
  }

  settings.hoverfy.display = true;
  settings.hoverfy.title = e.Title;
  settings.hoverfy.key = e.Key;
  settings.hoverfy.legend = e.Legend;
});

let bloodTimeout = null;
useNuiEvent("Blood", (e) => {
  if (!e || typeof e !== "number" || e <= 0)
    return;

  settings.blood = true;

  if (bloodTimeout)
    clearTimeout(bloodTimeout);

  bloodTimeout = setTimeout(() => {
    settings.blood = false;
    bloodTimeout = null;
  }, e);
});

useNuiEvent("Shortcuts", (e) => {
  if (e && typeof e === "object" && Array.isArray(e)) {
    settings.shortcuts.items = e;
    settings.shortcuts.display = true;
  } else {
    settings.shortcuts.display = false;
  }
});

useKeyboard("Escape", () => {
  settings.menu.display && settings.closeMenu();
});

onMounted(() => {
  registerTheme({
    main: { rgb: true, fromTo: true, grayscaleCheck: true, default: "#5865f2" },
    mainText: { rgb: true, default: "#ffffff" },
    groups: { variable: "groups", default: {} },
    levels: { variable: "levels", default: [0, 100, 200, 300, 400, 500] },
    "hud-modes": {
      variable: "modes",
      default: { info: 3, icon: "fill", status: 10, vehicle: 3 },
    },
    "hud-percentage": { variable: "percentage", default: true },
    "hud-icons": { variable: "iconColor", default: null },
    "hud-logo": { variable: "logo", default: { image: "logo.webp", size: 75 } },
    "hud-alwaysWanted": { variable: "alwaysWanted", default: false },
    "hud-nitro": { rgb: true, default: "#f69d2a" },
    "hud-rpm": { rgb: true, default: "#FFFFFF" },
    "hud-fuel": { rgb: true, default: "#f94c54" },
    "hud-engine": { rgb: true, default: "#ff4c55" },
    "hud-health": { rgb: true, default: "#76B984" },
    "hud-armor": { rgb: true, default: "#A66FED" },
    "hud-stamina": { rgb: true, default: "#ECD960" },
    "hud-hunger": { rgb: true, default: "#F4B266" },
    "hud-thirst": { rgb: true, default: "#7FC8F8" },
    "hud-oxygen": { rgb: true, default: "#38F8F8" },
    "hud-stress": { rgb: true, default: "#E287C9" },
    "hud-luck": { rgb: true, default: "#F18A7C" },
    "hud-dexterity": { rgb: true, default: "#E4E76E" },
    "hud-repose": { rgb: true, default: "#7FCCC7" },
    "hud-pointer": { rgb: true, default: "#ef4444" },
    "hud-progress-background": { rgb: true, default: "#FFFFFF" },
    "hud-progress-circle": { rgb: true, default: "#5865f2" },
    "hud-progress-letter": { rgb: true, default: "#FFFFFF" },
    "accept-letter": { rgb: true, default: "#dcffe9" },
    "accept-background": { rgb: true, default: "#3fa466" },
    "reject-letter": { rgb: true, default: "#ffe8e8" },
    "reject-background": { rgb: true, default: "#ad4443" },
  }).then(() => custom.captureTheme());

  const infoMode = localStorage.getItem("hud-info-mode");
  const iconMode = localStorage.getItem("hud-icon-mode");
  const statusMode = localStorage.getItem("hud-status-mode");
  const vehicleMode = localStorage.getItem("hud-vehicle-mode");

  if (infoMode)
    settings.modes.info = Array.from({ length: 10 }, (_, i) => String(i + 1)).includes(infoMode) ? parseInt(infoMode) : 1;
  if (iconMode)
    settings.modes.icon = ["fill", "line"].includes(iconMode) ? iconMode : "fill";
  if (statusMode)
    settings.modes.status = Array.from({ length: 10 }, (_, i) => String(i + 1)).includes(statusMode) ? parseInt(statusMode) : 1;
  if (vehicleMode)
    settings.modes.vehicle = ["1", "2", "3"].includes(vehicleMode) ? parseInt(vehicleMode) : 1;
});
</script>

<template>
  <div class="size-full flex items-center justify-center">
    <Blood />
    <Logo />
    <Transition name="fade-top" appear>
      <Movable v-if="settings.display || custom.editing" v-show="custom.compass || custom.editing" name="compass" :key="0" class="absolute top-0 left-1/2 -translate-x-1/2">
        <Heading />
      </Movable>
    </Transition>
    <Radar />
    <Transition name="fade">
      <VoiceState v-if="settings.voiceState" :key="0" />
    </Transition>
    <Transition name="fade-right" appear>
      <div v-if="settings.display || custom.editing" :key="0" class="pointer-events-none absolute inset-0">
        <Movable v-if="displayedVehicle.display" name="vehicle" class="absolute bottom-[8.75rem] right-10">
        <Transition name="fade-right" mode="out-in" appear>
          <component :is="settings.vehicle" v-if="displayedVehicle.display" :key="0" :vehicle="displayedVehicle" />
        </Transition>
        </Movable>
        <Movable name="status" class="absolute bottom-10 right-10"><Statusbar /></Movable>
      </div>
    </Transition>
    <Menu v-show="!custom.editing" />
    <LayoutEditor />
    <Transition name="fade-right" appear>
      <Hud v-if="settings.display || custom.editing" :key="0" />
    </Transition>
    <Transition name="fade-left" appear>
      <Movable v-if="settings.display || custom.editing" name="radio" :key="0" class="absolute" :style="{
        left: '2.5rem',
        bottom: vehicle.display || settings.map ? '365px' : '7.5rem',
      }">
        <Radio v-if="editorInfo.radioList.length > 0" />
      </Movable>
    </Transition>
    <Transition name="fade-left" appear>
      <Movable v-if="settings.display || custom.editing" name="location" :key="0" class="absolute" :style="{
        left: '2.5rem',
        bottom: vehicle.display || settings.map ? '285px' : '2.5rem',
      }">
        <component :is="settings.location" class="drop-shadow-light" />
      </Movable>
    </Transition>
    <Transition name="fade-bottom" appear>
      <Movable v-if="(settings.display || custom.editing) && editorProgress.display && editorProgress.percentage <= 100" name="progress" class="absolute bottom-40 left-1/2 w-max max-w-[90vw] -translate-x-1/2">
        <Progress />
      </Movable>
    </Transition>
    <Transition name="fade-bottom" appear>
      <Movable v-if="(settings.display || custom.editing) && editorInfo.safezone" name="safezone" class="absolute bottom-24 left-1/2 w-max max-w-[90vw] -translate-x-1/2">
        <Safezone />
      </Movable>
    </Transition>
    <Transition name="fade-bottom" appear>
      <Movable v-if="(settings.display || custom.editing) && editorShortcuts.display" name="shortcuts" class="absolute bottom-10 left-1/2 w-max max-w-[90vw] -translate-x-1/2">
        <Shortcuts />
      </Movable>
    </Transition>
    <Video />
    <Transition name="fade-bottom" appear>
      <Request v-if="settings.request.display" :key="0" />
    </Transition>
    <Transition name="fade-bottom" appear>
      <Hoverfy v-if="settings.hoverfy.display && !settings.request.display" :key="0" />
    </Transition>
  </div>
</template>
