/**
 * Stamp-Aware Laplacian Variance (Var(∇²I)) Sharpness Detector.
 * Computes sharpness over the left 56% of a normalized [ymin, xmin, ymax, xmax] (0..1000) row region
 * (covering Date + Vaccine/Lot columns while excluding the sharp doctor stamp on the right!).
 * Flags rows whose sharpness drops below 0.55x the median of sibling rows on the same spread
 * (e.g. B4 Furrer blurred '?.06.2013 | Dukor.. 2x' row at ratio 0.473 < 0.55!).
 */

export function computeLaplacianVarianceFromRgba(
  data: Uint8ClampedArray | Uint8Array,
  width: number,
  height: number,
  box?: [number, number, number, number],
  stampExcludeWidthFraction = 0.56
): number {
  const effectiveXmax =
    box && stampExcludeWidthFraction > 0 && stampExcludeWidthFraction < 1
      ? box[1] + Math.round((box[3] - box[1]) * stampExcludeWidthFraction)
      : box?.[3];

  const x0 = box ? Math.max(1, Math.floor((box[1] / 1000) * width)) : 1;
  const y0 = box ? Math.max(1, Math.floor((box[0] / 1000) * height)) : 1;
  const x1 =
    effectiveXmax !== undefined
      ? Math.min(width - 2, Math.ceil((effectiveXmax / 1000) * width))
      : width - 2;
  const y1 = box ? Math.min(height - 2, Math.ceil((box[2] / 1000) * height)) : height - 2;

  if (x1 <= x0 + 2 || y1 <= y0 + 2) return 0;

  const luma = (x: number, y: number): number => {
    const idx = (y * width + x) * 4;
    return 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
  };

  let sum = 0;
  let sumSq = 0;
  let count = 0;
  for (let y = y0; y <= y1; y += 2) {
    for (let x = x0; x <= x1; x += 2) {
      const lap =
        luma(x, y - 1) +
        luma(x, y + 1) +
        luma(x - 1, y) +
        luma(x + 1, y) -
        4 * luma(x, y);
      sum += lap;
      sumSq += lap * lap;
      count++;
    }
  }
  if (count === 0) return 0;
  const mean = sum / count;
  return Math.max(0, sumSq / count - mean * mean);
}

export function computeLaplacianVariance(
  imageData: ImageData,
  box?: [number, number, number, number]
): number {
  return computeLaplacianVarianceFromRgba(imageData.data, imageData.width, imageData.height, box);
}

export function detectBlurryRowIndicesFromRgba(
  data: Uint8ClampedArray | Uint8Array,
  width: number,
  height: number,
  boxes: [number, number, number, number][],
  ratioThreshold = 0.55
): { variances: number[]; blurryIndices: number[]; medianVariance: number } {
  const variances = boxes.map((b) =>
    Math.round(computeLaplacianVarianceFromRgba(data, width, height, b))
  );
  if (variances.length === 0) return { variances: [], blurryIndices: [], medianVariance: 0 };
  const sorted = [...variances].sort((a, b) => a - b);
  const medianVariance = sorted[Math.floor(sorted.length / 2)];
  const blurryIndices: number[] = [];
  variances.forEach((v, idx) => {
    if (medianVariance > 0 && v < medianVariance * ratioThreshold) {
      blurryIndices.push(idx);
    }
  });
  return { variances, blurryIndices, medianVariance };
}

export function detectBlurryRowIndices(
  imageData: ImageData,
  boxes: [number, number, number, number][],
  ratioThreshold = 0.55
): { variances: number[]; blurryIndices: number[]; medianVariance: number } {
  return detectBlurryRowIndicesFromRgba(
    imageData.data,
    imageData.width,
    imageData.height,
    boxes,
    ratioThreshold
  );
}
