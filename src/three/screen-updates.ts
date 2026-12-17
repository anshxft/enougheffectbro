type ProjectMaterial = { visible: boolean; uniforms: Record<string, { value: unknown }> }

export function updateProjectScreen(mat: ProjectMaterial | null, reveal: number, dim: number, time: number) {
  if (!mat) return
  // Keep shader clock, fade tails and every drawn value identical. Skip redundant writes only.
  const visible = reveal !== 0
  if (mat.visible !== visible) mat.visible = visible
  if (!visible) return
  const { uReveal, uDim, uTime } = mat.uniforms
  if (uReveal.value !== reveal) uReveal.value = reveal
  if (uDim.value !== dim) uDim.value = dim
  if (uTime.value !== time) uTime.value = time
}
