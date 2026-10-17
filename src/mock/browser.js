import { isEnvBrowser } from "@utils/misc";

if (import.meta.env.DEV && isEnvBrowser()) {
  const THEME_URL = "https://cdn.atmus.dev.br/theme-creative.json";
  const BACKGROUND_URL = "https://cdn.atmus.dev.br/background.jpg";
  const FAVICON_URL = "https://cdn.atmus.dev.br/favicon.png";

  // 1) Resource name stub
  if (typeof window.GetParentResourceName !== "function") {
    window.GetParentResourceName = () => "hud";
  }

  // 2) Patch fetch — intercepta chamadas NUI
  const realFetch = window.fetch.bind(window);
  let themeCache = null;

  const getTheme = async () => {
    if (themeCache) return themeCache;
    try {
      const res = await realFetch(THEME_URL);
      themeCache = await res.json();
    } catch (err) {
      console.warn("[mock] falha ao buscar theme.json, usando defaults", err);
      themeCache = {};
    }
    return themeCache;
  };

  const callbacks = {
    Theme: () => getTheme(),
    CloseMenu: (body) => {
      console.log("[mock] CloseMenu", body);
      return {};
    },
    RequestSuccess: (body) => {
      console.log("[mock] RequestSuccess", body);
      return {};
    },
    RequestFailure: (body) => {
      console.log("[mock] RequestFailure", body);
      return {};
    },
  };

  window.fetch = async (input, init) => {
    const url = typeof input === "string" ? input : (input?.url ?? "");
    const match = /^https?:\/\/(?:hud|vrp|nui-fallback)\/(.+)$/.exec(url);
    if (!match) return realFetch(input, init);

    const method = match[1];
    let body = {};
    try {
      if (init?.body) body = JSON.parse(init.body);
    } catch {
      /* corpo não-JSON */
    }

    const handler = callbacks[method];
    const data = handler ? await handler(body) : {};
    return new Response(JSON.stringify(data ?? {}), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  };

  // 3) Favicon + fundo de cena
  const applyAssets = () => {
    let icon = document.querySelector("link[rel~='icon']");
    if (!icon) {
      icon = document.createElement("link");
      icon.rel = "icon";
      document.head.appendChild(icon);
    }
    icon.href = FAVICON_URL;

    const s = document.body.style;
    s.backgroundImage = `url("${BACKGROUND_URL}")`;
    s.backgroundSize = "cover";
    s.backgroundPosition = "center";
    s.backgroundRepeat = "no-repeat";
  };
  if (document.body) applyAssets();
  else document.addEventListener("DOMContentLoaded", applyAssets);

  // 4) Helpers de teste
  const send = (Action, Payload) =>
    window.postMessage({ Action, Payload }, "*");

  const previewMenu = document.createElement("button");
  previewMenu.type = "button";
  previewMenu.textContent = "Personalizar HUD";
  previewMenu.style.cssText =
    "position:fixed;top:12px;left:12px;z-index:11000;padding:8px 12px;border-radius:6px;background:#171321;color:white;font:12px sans-serif;cursor:pointer";
  previewMenu.addEventListener("click", () => send("Menu", true));
  document.body.appendChild(previewMenu);

  window.nui = {
    send,
    body: (v = true) => send("Body", v),
    health: (v) => send("Health", v),
    armor: (v) => send("Armour", v),
    stamina: (v) => send("Stamina", v),
    hunger: (v) => send("Hunger", v),
    thirst: (v) => send("Thirst", v),
    oxygen: (v) => send("Oxygen", typeof v === "number" ? v : null),
    stress: (v) => send("Stress", v),
    luck: (v) => send("Luck", v),
    dexterity: (v) => send("Dexterity", v),
    repose: (h, m) => send("Repose", [h, m]),
    road: (v) => send("Road", v),
    crossing: (v) => send("Crossing", v),
    clock: (h, m) => send("Clock", [h, m]),
    wanted: (stars, max = 6) => send("Wanted", [stars, max]),
    passport: (id) => send("Passport", id),
    safezone: (v) => send("Safezone", v),
    players: (v) => send("Players", v),
    voip: (dist) => send("Voip", dist),
    voice: (v) => send("Voice", v),
    vehicle: (v) => send("Vehicle", v),
    speed: (v) => send("Speed", v),
    fuel: (v) => send("Fuel", v),
    gear: (v) => send("Gear", v),
    rpm: (v) => send("Rpm", v),
    nitro: (v) => send("Nitro", v),
    engine: (v) => send("EngineHealth", v),
    locked: (v) => send("Locked", v ? 2 : 1),
    seatbelt: (v) => send("Seatbelt", v),
    gemstone: (v) => send("Gemstone", v),
    frequency: (v) => send("Frequency", v),
    radio: (source, name) => send("Radio", { Source: source, Name: name }),
    radioRemove: (source) => send("Radio", { Source: source }),
    map: (v) => send("Map", v),
    menu: (v = true) => send("Menu", v),
    voiceState: (v) => send("VoiceState", v),
    killfeed: (killer, victim) =>
      send("Killfeed", { Killer: killer, Victim: victim }),
    experience: (v) => send("Experience", v),
    battlepass: (v) => send("Battlepass", v),
    blood: (duration = 3000) => send("Blood", duration),
    shortcuts: (
      items = [
        { Letter: "K", Text: "Celular" },
        { Letter: "G", Text: "Grupos" },
        { Letter: "F5", Text: "Animações" },
      ],
    ) => send("Shortcuts", items),
    shortcutsHide: () => send("Shortcuts", null),
    progress: (text, duration, item = "") =>
      send("Progress", { Text: text, Duration: duration, Item: item }),
    domination: (max, data) => send("Domination", { Max: max, Data: data }),
    dominationHide: () => send("Domination", null),
    video: (code) => send("Video", code),
    videoHide: () => send("Video", null),
    weapons: (name, current, stored) =>
      send("Weapons", {
        Name: name,
        Image: name,
        Current: current,
        Clip: 12,
        Stored: stored,
      }),
    weaponsHide: () => send("Weapons", null),
    request: (title = "Solicitação", message = "Deseja aceitar?") =>
      send("Request", { Title: title, Message: message }),
    requestClose: () => send("RequestClose"),
    requestAccept: () => send("RequestY"),
    requestReject: () => send("RequestU"),
    hoverfy: (title = "Interagir", key = "E", legend = "Pressione para usar") =>
      send("Hoverfy", { Title: title, Key: key, Legend: legend }),
    hoverfyHide: () => send("Hoverfy", null),
    radarOpen: () => send("Open"),
    radarClose: () => send("Close"),
    radarTop: (plate, vehicle, speed) => send("Top", [plate, vehicle, speed]),
    radarBottom: (plate, vehicle, speed) =>
      send("Bottom", [plate, vehicle, speed]),
    heading: (v) => send("Heading", v),
    radar: (payload) => send("Radar", payload),
    editorEmpty: () => {
      send("Body", false);
      send("Vehicle", false);
      send("Close");
      send("Health", 0);
      send("Armour", 0);
      send("Stamina", 100);
      send("Oxygen", null);
      send("Stress", 0);
      send("Luck", 0);
      send("Dexterity", 0);
      send("Repose", [0, 0]);
      send("Weapons", null);
      send("Shortcuts", null);
      send("Domination", null);
      send("Frequency", null);
      send("Safezone", false);
      send("Menu", true);
    },
    editorLiveUpdate: () => {
      send("Body", true);
      send("Health", 37);
      send("Clock", [18, 42]);
      send("Road", "Rua atualizada durante a edição");
      send("Crossing", "Dados reais preservados");
    },
  };

  for (const [index, label, action] of [
    [0, "Testar editor sem dados", "editorEmpty"],
    [1, "Atualizar dados reais", "editorLiveUpdate"],
  ]) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.style.cssText =
      previewMenu.style.cssText + ";left:" + (155 + index * 170) + "px";
    button.addEventListener("click", () => window.nui[action]());
    document.body.appendChild(button);
  }

  const seed = () => {
    send("Body", true);
    send("Open");
    send("Top", ["ABC1D23", "Sultan RS", 142]);
    send("Bottom", ["XYZ9K88", "Comet S2", 97]);
    send("VoiceState", false);
    send("Health", 85);
    send("Armour", 60);
    send("Stamina", 45);
    send("Heading", 45);
    send("Radar", {
      Visible: true,
      Locked: false,
      Position: "Front",
      Plate: "ABC1D23",
      Model: "Sultan",
      Class: "Esportivo",
      Speed: 112,
      Owner: "João Silva",
    });
    send("Radar", {
      Position: "Back",
      Plate: "XYZ9K88",
      Model: "Blista",
      Class: "Compacto",
      Speed: 54,
      Owner: false,
    });
    send("Hunger", 75);
    send("Thirst", 50);
    send("Stress", 15);
    send("Luck", 40);
    send("Dexterity", 70);
    send("Repose", [6, 30]);
    send("Road", "Rua Principal");
    send("Crossing", "Av. Central");
    send("Clock", [14, 25]);
    send("Wanted", [0, 6]);
    send("Passport", 1234);
    send("Players", 64);
    send("Voip", "normal");
    send("Gemstone", 5);
    send("Shortcuts", [
      { Letter: "K", Text: "Celular" },
      { Letter: "G", Text: "Grupos" },
      { Letter: "F5", Text: "Animações" },
    ]);

    console.log(
      [
        "%c[mock] HUD — helpers (window.nui):",
        "  nui.health(100) / nui.armor(50) / nui.hunger(80) / nui.thirst(60)",
        "  nui.vehicle(true) → ativa painel; nui.speed(80) / nui.fuel(70) / nui.gear(3) / nui.rpm(0.5)",
        "  nui.seatbelt(false) → alarme de cinto",
        "  nui.killfeed('Killer', 'Victim')",
        "  nui.progress('Carregando...', 5000)",
        "  nui.menu(true) → abre menu",
        "  nui.experience(500) / nui.battlepass(1)",
        "  nui.blood(3000) → exibe o efeito de sangue por 3 segundos",
        "  nui.shortcuts() / nui.shortcutsHide()",
        "  nui.request('Título', 'Mensagem') / nui.requestAccept() / nui.requestReject()",
        "  nui.hoverfy('Interagir', 'E', 'Pressione para usar') / nui.hoverfyHide()",
        "  nui.weapons('Pistol', 15, 45)",
        "  nui.domination(100, { 'Grupo A': 75 })",
        "  nui.send('AnyAction', payload) → evento customizado",
      ].join("\n"),
      "font-weight:bold",
    );
  };

  setTimeout(seed, 50);
}
