export type FleetPreset = {
  id: string;
  label: string;
  battery: number;
  range: string;
  diesel: number;
  noise: string;
};

export const fleetPresets: Record<
  'quiet1' | 'quiet2' | 'shuttle' | 'forest',
  FleetPreset
> = {
  quiet1: {
    id: 'quiet1',
    label: 'Quiet Glide I',
    battery: 88,
    range: '22 hrs',
    diesel: 0,
    noise: 'Silent',
  },
  quiet2: {
    id: 'quiet2',
    label: 'Quiet Glide II',
    battery: 64,
    range: '15 hrs',
    diesel: 0,
    noise: 'Silent',
  },
  shuttle: {
    id: 'shuttle',
    label: 'Village Shuttle',
    battery: 91,
    range: '18 hrs',
    diesel: 12,
    noise: 'Ultra-quiet',
  },
  forest: {
    id: 'forest',
    label: 'Forest Run',
    battery: 43,
    range: '9 hrs',
    diesel: 8,
    noise: 'Near-silent',
  },
};
