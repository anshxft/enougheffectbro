// The original case-study art stays full-resolution; the index only needs 384 px previews.
export const projectThumbnails: Record<string, string> = {
  "sooth": "/works/thumb/sooth.webp",
  "sealroom": "/works/thumb/sealroom.webp",
  "predictarc": "/works/thumb/predictarc.webp",
  "heldby": "/works/thumb/heldby.webp",
  "cipher-gulch": "/works/thumb/cipher-gulch.webp"
}

export const mediaDimensions: Record<string, readonly [number, number]> = {
  "/works/cipher-gulch-1.webp": [960, 600],
  "/works/cipher-gulch-2.webp": [960, 600],
  "/works/cipher-gulch-3.webp": [960, 600],
  "/works/cipher-gulch-hero.webp": [1280, 800],
  "/works/heldby-1.webp": [1280, 800],
  "/works/heldby-2.webp": [1280, 800],
  "/works/heldby-3.webp": [1280, 800],
  "/works/heldby-devices.webp": [1024, 637],
  "/works/heldby-film-poster.webp": [1280, 720],
  "/works/heldby-mockup.webp": [1024, 637],
  "/works/predictarc-1.webp": [1280, 800],
  "/works/predictarc-2.webp": [1280, 800],
  "/works/predictarc-3.webp": [1280, 800],
  "/works/predictarc-devices.webp": [1024, 637],
  "/works/predictarc-film-poster.webp": [1280, 720],
  "/works/predictarc-mockup.webp": [1024, 637],
  "/works/sealroom-1.webp": [1280, 800],
  "/works/sealroom-2.webp": [1280, 800],
  "/works/sealroom-3.webp": [1280, 800],
  "/works/sealroom-hero.webp": [1280, 800],
  "/works/sooth-1.webp": [1280, 800],
  "/works/sooth-2.webp": [1280, 800],
  "/works/sooth-3.webp": [1280, 800],
  "/works/sooth-hero.webp": [1280, 800],
}

export function imageDimensions(src: string) {
  const [width, height] = mediaDimensions[src] ?? [1280, 800]
  return { width, height }
}
