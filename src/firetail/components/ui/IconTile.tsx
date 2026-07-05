import type { LucideIcon } from 'lucide-react';
import { cn } from '../../lib/cn';

interface IconTileProps {
  icon: LucideIcon;
  /** `sm` = 38px (menu items), `md` = 46px (feature cards). */
  size?: 'sm' | 'md';
  className?: string;
}

/** Rounded accent-tinted square icon tile used in the mega-menu and feature cards. */
export function IconTile({ icon: Icon, size = 'md', className }: IconTileProps) {
  return (
    <span
      className={cn(
        'inline-flex flex-none items-center justify-center border border-accent/30 bg-accent/14 text-accent',
        size === 'sm' ? 'size-[38px] rounded-[10px]' : 'size-[46px] rounded-xl',
        className,
      )}
    >
      <Icon size={size === 'sm' ? 19 : 22} strokeWidth={1.8} />
    </span>
  );
}
