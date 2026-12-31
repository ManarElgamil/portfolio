export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches
export const small = () => innerWidth <= 760
export const mix = (a, b, t) => a + (b - a) * t
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x))
export const smoothstep = (a, b, x) => {
  x = clamp((x - a) / (b - a))
  return x * x * (3 - 2 * x)
}
export const NS = 'http://www.w3.org/2000/svg'
