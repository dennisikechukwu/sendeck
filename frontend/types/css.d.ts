import "react"

// Lets components pass CSS custom properties (e.g. --enter-delay) through
// the style prop with full type checking instead of a cast.
declare module "react" {
  interface CSSProperties {
    [customProperty: `--${string}`]: string | number | undefined
  }
}
