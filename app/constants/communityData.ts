export type CommunityTabKey = 'water' | 'wifi' | 'lighting';

export const COMMUNITY_LABELS: Record<
  CommunityTabKey,
  {
    label: string;
    value: string;
    unit: string;
    sub: string;
    goalPercent: number;
    goalName: string;
  }
> = {
  water: {
    label: "Today, Serendell's footsteps have purified:",
    value: '15,000',
    unit: 'Liters',
    sub: 'of Drinking Water',
    goalPercent: 0.75,
    goalName: 'New Port Lighting',
  },
  wifi: {
    label: 'Hours of free Wi-Fi provided today:',
    value: '1,248',
    unit: 'Hours',
    sub: 'of community connectivity',
    goalPercent: 0.88,
    goalName: 'Community Hub Solar',
  },
  lighting: {
    label: 'Street lamps powered this evening:',
    value: '34',
    unit: 'Lamps',
    sub: 'lighting the old town',
    goalPercent: 0.45,
    goalName: 'Harbour Floodlights',
  },
};
