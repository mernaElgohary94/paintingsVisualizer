// Blender exports these rugs with KHR_materials_specular color values around
// [2, 2, 2]. That doubles the default dielectric reflection and is overly
// bright in WebXR/Quick Look. Keep the material at standard glTF PBR levels.
export function balanceRugMaterials(viewer) {
  if (!viewer.model) return;

  for (const material of viewer.model.materials) {
    material.setSpecularFactor(0);
    material.setSpecularColorFactor([0, 0, 0]);
  }
}
