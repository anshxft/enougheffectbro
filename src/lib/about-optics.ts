// One geometry model for the hover lens, touch lens, and full-stage reveal.
export function lensRadius(width: number, height: number, touch = false, full = false) {
  return full ? Math.ceil(Math.hypot(width / 2, height / 2)) + 3 : Math.min(width, height) * (touch ? 0.32 : 0.26)
}

export function lensTransform(x: number, y: number, radius: number) {
  return `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${radius / 100})`
}
