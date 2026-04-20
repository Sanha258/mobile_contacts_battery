import * as Battery from 'expo-battery';

export async function getBatteryLevel(): Promise<number> {
  const level = await Battery.getBatteryLevelAsync();
  return Math.round(level * 100);
}

export async function getBatteryState(): Promise<string> {
  const state = await Battery.getBatteryStateAsync();

  switch (state) {
    case Battery.BatteryState.CHARGING:
      return 'Carregando';
    case Battery.BatteryState.FULL:
      return 'Cheia';
    case Battery.BatteryState.UNPLUGGED:
      return 'Desconectada';
    default:
      return 'Desconhecido';
  }
}