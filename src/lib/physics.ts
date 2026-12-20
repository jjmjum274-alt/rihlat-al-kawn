export function hubbleVelocity(distanceMpc: number, hubbleConstant: number): number {
  return Math.round(distanceMpc * hubbleConstant);
}

export function estimateUniverseAge(hubbleConstant: number): number {
  if (hubbleConstant <= 0) return 0;
  return Math.round((977.8 / hubbleConstant) * 10) / 10;
}

export function expansionPosition(origin: number, expansion: number): number {
  return origin * (1 + expansion * 0.004);
}
