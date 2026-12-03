import { Flower2, Leaf, Snowflake, Sun } from 'lucide-react';

import { cn } from '@/lib/utils';
import type { Season } from '@/types/domain';

interface SeasonIconProps {
  season: Season;
  className?: string;
}

export function SeasonIcon({ season, className }: SeasonIconProps) {
  const sharedClass = cn('size-5 stroke-[1.5]', className);

  switch (season) {
    case 'spring':
      return <Flower2 aria-hidden={true} className={sharedClass} />;
    case 'summer':
      return <Sun aria-hidden={true} className={sharedClass} />;
    case 'autumn':
      return <Leaf aria-hidden={true} className={sharedClass} />;
    case 'winter':
      return <Snowflake aria-hidden={true} className={sharedClass} />;
  }
}
