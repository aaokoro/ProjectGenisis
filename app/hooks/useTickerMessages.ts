import { useEffect, useState } from 'react';

const MESSAGES = [
  'Tourist footsteps generating energy at Town Square · +0.8W',
  'Village Bus 2 charging at North Pavilion · +2.4kW',
  'Quiet Glide I fully charged at Port · ✓ 100%',
  '54 tourists walked the heritage trail today · +12Wh',
];

export function useTickerMessages() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  return MESSAGES[index];
}
