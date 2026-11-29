import { useGLTF } from '@react-three/drei'

// Served from our own host. drei would otherwise fetch the decoder from a Google CDN.
const DRACO_PATH = `${import.meta.env.BASE_URL}draco/`

export function assetUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path}`
}

export function useModel(path: string) {
  return useGLTF(assetUrl(path), DRACO_PATH, false)
}

export function preloadModel(path: string): void {
  useGLTF.preload(assetUrl(path), DRACO_PATH, false)
}
