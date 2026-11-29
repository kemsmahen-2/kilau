export type ImageAdjustments = {
  brightness: number;
  contrast: number;
  saturation: number;
  temperature: number;
};

export type EditDocument = {
  version: 1;
  source: { name: string; width: number; height: number; mimeType: string };
  adjustments: ImageAdjustments;
  rotation: 0 | 90 | 180 | 270;
};

export const defaultAdjustments: ImageAdjustments = {
  brightness: 0,
  contrast: 0,
  saturation: 0,
  temperature: 0,
};

export function createEditDocument(source: EditDocument['source']): EditDocument {
  return { version: 1, source, adjustments: { ...defaultAdjustments }, rotation: 0 };
}
