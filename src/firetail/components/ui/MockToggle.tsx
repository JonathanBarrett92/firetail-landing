import { cn } from '../../lib/cn';

/** Static "on" switch used inside the dashboard mock-ups (purely decorative). */
export function MockToggle({ size = 'sm' }: { size?: 'sm' | 'md' }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'relative flex-none rounded-full bg-accent',
        size === 'sm' ? 'h-[18px] w-[30px]' : 'h-[19px] w-8',
      )}
    >
      <span
        className={cn(
          'absolute right-0.5 top-0.5 rounded-full bg-[#0A0A0B]',
          size === 'sm' ? 'size-3.5' : 'size-[15px]',
        )}
      />
    </span>
  );
}
