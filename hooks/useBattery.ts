import { useEffect, useState } from 'react';
import { getBatteryLevel, getBatteryState } from '../services/batteryService';

export function useBattery() {
  const [level, setLevel] = useState<number | null>(null);
  const [state, setState] = useState<string>('');

  async function loadBatteryInfo() {
    const batteryLevel = await getBatteryLevel();
    const batteryState = await getBatteryState();

    setLevel(batteryLevel);
    setState(batteryState);
  }

  useEffect(() => {
    loadBatteryInfo();
  }, []);

  return {
    level,
    state,
    refresh: loadBatteryInfo,
  };
}