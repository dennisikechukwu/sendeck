import { cn } from "@/lib/utils"

// "adaptive" starts in the on-dark colours and switches to on-light when an ancestor
// header (group/header) gets data-solid, e.g. the marketing header after scrolling.
type LogoTone = "onLight" | "onDark" | "adaptive"

type LogoProps = {
  tone?: LogoTone
  showWordmark?: boolean
  className?: string
}

const toneClasses: Record<LogoTone, { tile: string; tick: string; wordmark: string }> = {
  onLight: { tile: "fill-sendeck-green", tick: "stroke-white", wordmark: "fill-ink" },
  onDark: { tile: "fill-white", tick: "stroke-sendeck-green", wordmark: "fill-white" },
  adaptive: {
    tile: "fill-white group-data-solid/header:fill-sendeck-green",
    tick: "stroke-sendeck-green group-data-solid/header:stroke-white",
    wordmark: "fill-white group-data-solid/header:fill-ink",
  },
}

const colourTransition = "transition-[fill,stroke] duration-300 ease-out"

// Wordmark outlines come from brand/svg/sendeck-logo.svg (repo root) so the logo
// never depends on the heading font having loaded.
const WORDMARK_PATH =
  "M12.14 0.62Q7.88 0.62 5.15 -1.23Q2.42 -3.08 1.85 -6.51L6.95 -7.83Q7.26 -6.29 7.99 -5.41Q8.71 -4.53 9.79 -4.16Q10.87 -3.78 12.14 -3.78Q14.08 -3.78 15 -4.47Q15.93 -5.15 15.93 -6.16Q15.93 -7.17 15.05 -7.72Q14.17 -8.27 12.23 -8.62L11 -8.84Q8.71 -9.28 6.82 -10.05Q4.93 -10.82 3.78 -12.19Q2.64 -13.55 2.64 -15.71Q2.64 -18.96 5.02 -20.7Q7.39 -22.44 11.26 -22.44Q14.92 -22.44 17.34 -20.81Q19.76 -19.18 20.5 -16.54L15.36 -14.96Q15 -16.63 13.93 -17.34Q12.85 -18.04 11.26 -18.04Q9.68 -18.04 8.84 -17.49Q8.01 -16.94 8.01 -15.97Q8.01 -14.92 8.89 -14.41Q9.77 -13.9 11.26 -13.64L12.5 -13.42Q14.96 -12.98 16.96 -12.25Q18.96 -11.53 20.13 -10.19Q21.3 -8.84 21.3 -6.56Q21.3 -3.12 18.81 -1.25Q16.32 0.62 12.14 0.62Z M34.76 0.62Q31.5 0.62 29.02 -0.77Q26.53 -2.16 25.15 -4.69Q23.76 -7.22 23.76 -10.65V-11.18Q23.76 -14.61 25.12 -17.14Q26.49 -19.67 28.95 -21.05Q31.42 -22.44 34.67 -22.44Q37.88 -22.44 40.26 -21.01Q42.64 -19.58 43.96 -17.05Q45.28 -14.52 45.28 -11.18V-9.28H29.39Q29.48 -7.04 31.06 -5.63Q32.65 -4.22 34.94 -4.22Q37.27 -4.22 38.37 -5.24Q39.47 -6.25 40.04 -7.48L44.57 -5.1Q43.96 -3.96 42.79 -2.62Q41.62 -1.28 39.69 -0.33Q37.75 0.62 34.76 0.62ZM29.44 -13.42H39.64Q39.47 -15.31 38.13 -16.46Q36.78 -17.6 34.63 -17.6Q32.38 -17.6 31.06 -16.46Q29.74 -15.31 29.44 -13.42Z M48.88 0V-21.82H54.34V-18.96H55.13Q55.66 -20.11 57.11 -21.14Q58.56 -22.18 61.51 -22.18Q64.06 -22.18 65.98 -21.01Q67.89 -19.84 68.95 -17.8Q70 -15.75 70 -13.02V0H64.46V-12.58Q64.46 -15.05 63.25 -16.28Q62.04 -17.51 59.8 -17.51Q57.24 -17.51 55.84 -15.82Q54.43 -14.12 54.43 -11.09V0Z M83.47 0.62Q80.87 0.62 78.61 -0.68Q76.34 -1.98 74.98 -4.49Q73.61 -7 73.61 -10.56V-11.26Q73.61 -14.83 74.98 -17.34Q76.34 -19.84 78.58 -21.14Q80.83 -22.44 83.47 -22.44Q85.45 -22.44 86.79 -21.98Q88.13 -21.52 88.97 -20.81Q89.8 -20.11 90.24 -19.32H91.04V-30.8H96.58V0H91.12V-2.64H90.33Q89.58 -1.41 88.02 -0.4Q86.46 0.62 83.47 0.62ZM85.14 -4.22Q87.69 -4.22 89.41 -5.87Q91.12 -7.52 91.12 -10.69V-11.13Q91.12 -14.3 89.43 -15.95Q87.74 -17.6 85.14 -17.6Q82.59 -17.6 80.87 -15.95Q79.16 -14.3 79.16 -11.13V-10.69Q79.16 -7.52 80.87 -5.87Q82.59 -4.22 85.14 -4.22Z M111.36 0.62Q108.11 0.62 105.62 -0.77Q103.14 -2.16 101.75 -4.69Q100.36 -7.22 100.36 -10.65V-11.18Q100.36 -14.61 101.73 -17.14Q103.09 -19.67 105.56 -21.05Q108.02 -22.44 111.28 -22.44Q114.49 -22.44 116.86 -21.01Q119.24 -19.58 120.56 -17.05Q121.88 -14.52 121.88 -11.18V-9.28H106Q106.08 -7.04 107.67 -5.63Q109.25 -4.22 111.54 -4.22Q113.87 -4.22 114.97 -5.24Q116.07 -6.25 116.64 -7.48L121.18 -5.1Q120.56 -3.96 119.39 -2.62Q118.23 -1.28 116.29 -0.33Q114.36 0.62 111.36 0.62ZM106.04 -13.42H116.25Q116.07 -15.31 114.73 -16.46Q113.39 -17.6 111.23 -17.6Q108.99 -17.6 107.67 -16.46Q106.35 -15.31 106.04 -13.42Z M135.74 0.62Q132.57 0.62 130 -0.7Q127.42 -2.02 125.93 -4.53Q124.43 -7.04 124.43 -10.6V-11.22Q124.43 -14.78 125.93 -17.29Q127.42 -19.8 130 -21.12Q132.57 -22.44 135.74 -22.44Q138.86 -22.44 141.11 -21.34Q143.35 -20.24 144.74 -18.33Q146.12 -16.41 146.56 -13.99L141.2 -12.85Q141.02 -14.17 140.4 -15.22Q139.79 -16.28 138.67 -16.9Q137.54 -17.51 135.87 -17.51Q134.2 -17.51 132.86 -16.79Q131.52 -16.06 130.75 -14.63Q129.98 -13.2 129.98 -11.13V-10.69Q129.98 -8.62 130.75 -7.19Q131.52 -5.76 132.86 -5.04Q134.2 -4.31 135.87 -4.31Q138.38 -4.31 139.68 -5.61Q140.98 -6.91 141.33 -9.02L146.7 -7.74Q146.12 -5.41 144.74 -3.5Q143.35 -1.58 141.11 -0.48Q138.86 0.62 135.74 0.62Z M149.95 0V-30.8H155.5V-13.77H156.29L163.5 -21.82H170.72L160.64 -11.26L171.07 0H163.94L156.29 -8.67H155.5V0Z"

export function Logo({ tone = "onLight", showWordmark = true, className }: LogoProps) {
  const colours = toneClasses[tone]

  return (
    <svg
      viewBox={showWordmark ? "0 0 254 64" : "0 0 64 64"}
      role="img"
      aria-label="Sendeck"
      className={className}
    >
      <rect width="64" height="64" rx="16" className={cn(colours.tile, colourTransition)} />
      <path
        d="M15 33 L27 45 L49 19"
        fill="none"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cn(colours.tick, colourTransition)}
      />
      <path
        d="M37 19 H49 V31"
        fill="none"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-marigold"
      />
      {showWordmark && (
        <path
          transform="translate(80,42.69)"
          d={WORDMARK_PATH}
          className={cn(colours.wordmark, colourTransition)}
        />
      )}
    </svg>
  )
}
