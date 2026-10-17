/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        dealer: [
          "Dealer",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        sans: [
          "Manrope",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
          '"Apple Color Emoji"',
          '"Segoe UI Emoji"',
          '"Segoe UI Symbol"',
          '"Noto Color Emoji"',
        ],
        rajdhani: [
          "Rajdhani",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
          '"Apple Color Emoji"',
          '"Segoe UI Emoji"',
          '"Segoe UI Symbol"',
          '"Noto Color Emoji"',
        ],
      },
      colors: {
        main: "rgb(var(--main))",
        mainText: "rgb(var(--mainText))",
        from: "rgb(var(--from))",
        to: "rgb(var(--to))",
        "hud-nitro": "rgb(var(--hud-nitro))",
        "hud-rpm": "rgb(var(--hud-rpm))",
        "hud-fuel": "rgb(var(--hud-fuel))",
        "hud-engine": "rgb(var(--hud-engine))",
        "hud-health": "rgb(var(--hud-health))",
        "hud-armor": "rgb(var(--hud-armor))",
        "hud-stamina": "rgb(var(--hud-stamina))",
        "hud-hunger": "rgb(var(--hud-hunger))",
        "hud-thirst": "rgb(var(--hud-thirst))",
        "hud-oxygen": "rgb(var(--hud-oxygen))",
        "hud-stress": "rgb(var(--hud-stress))",
        "hud-luck": "rgb(var(--hud-luck))",
        "hud-dexterity": "rgb(var(--hud-dexterity))",
        "hud-repose": "rgb(var(--hud-repose))",
        "hud-pointer": "rgb(var(--hud-pointer))",
        "hud-progress-background": "rgb(var(--hud-progress-background))",
        "hud-progress-circle": "rgb(var(--hud-progress-circle))",
        "hud-progress-letter": "rgb(var(--hud-progress-letter))",
        "hud-experience": "rgb(var(--hud-experience))",
        "accept-letter": "rgb(var(--accept-letter))",
        "accept-background": "rgb(var(--accept-background))",
        "reject-letter": "rgb(var(--reject-letter))",
        "reject-background": "rgb(var(--reject-background))",
      },
      fontSize: {
        "2xs": "0.625rem",
      },
      borderWidth: {
        DEFAULT: "0.0625rem",
      },
      dropShadow: {
        light: "0.0625rem 0.0625rem 0.125rem rgb(0 0 0 / 0.5)",
      },
      backgroundImage: {
        default:
          "linear-gradient(to bottom right, rgb(var(--from) / var(--tw-bg-opacity, 0.9)), rgb(var(--to) / var(--tw-bg-opacity, 0.9)))",
        "shadow-circle":
          "radial-gradient(circle, rgb(var(--main)), rgb(var(--main) / 0) 75%)",
        "shadow-circle-grayscale":
          "radial-gradient(circle, rgb(200 200 200), rgb(200 200 200 / 0) 75%)",
      },
      keyframes: {
        flashing: { "50%": { opacity: ".5" } },
        iconbar: {
          "0%": { transform: "translate(0)" },
          "100%": { transform: "translate(-27.5rem)" },
        },
        infobar: {
          "0%": { transform: "translate(0)" },
          "100%": { transform: "translate(-38rem)" },
        },
        statusbar: {
          "0%": { transform: "translate(0)" },
          "100%": { transform: "translate(-33.5rem)" },
        },
        vehicle: {
          "0%": { transform: "translate(0)" },
          "100%": { transform: "translate(-35.25rem)" },
        },
      },
      animation: {
        flashing: "flashing 1s cubic-bezier(.4,0,.6,1) infinite",
        iconbar1: "iconbar 12s linear infinite",
        iconbar2: "iconbar 14s linear infinite reverse",
        infobar1: "infobar 10s linear infinite reverse",
        infobar2: "infobar 14s linear infinite",
        infobar3: "infobar 12s linear infinite reverse",
        statusbar1: "statusbar 10s linear infinite reverse",
        statusbar2: "statusbar 14s linear infinite",
        statusbar3: "statusbar 12s linear infinite reverse",
        vehicle: "vehicle 10s linear infinite",
      },
    },
  },
  plugins: [],
};
