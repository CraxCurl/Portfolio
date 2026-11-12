export function conserveMotion() {
  const device = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  return !!device.connection?.saveData || (device.deviceMemory ?? 8) <= 4 || device.hardwareConcurrency <= 4;
}
