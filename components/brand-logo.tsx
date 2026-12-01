import { cn } from '@/lib/utils';

type BrandLogoProps = {
  compact?: boolean;
  inverse?: boolean;
  className?: string;
};

export function BrandLogo({
  compact = false,
  inverse = false,
  className,
}: BrandLogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <span
        className="relative grid h-11 w-11 shrink-0 place-items-center"
        aria-hidden="true"
      >
        <svg viewBox="0 0 52 52" className="h-full w-full" fill="none">
          <path
            d="M5.5 14.5C12.5 11.1 19.1 11.7 25.8 16V42C19.1 37.7 12.5 37.1 5.5 40.5V14.5Z"
            fill="#078577"
          />
          <path
            d="M46.5 14.5C39.5 11.1 32.9 11.7 26.2 16V42C32.9 37.7 39.5 37.1 46.5 40.5V14.5Z"
            fill="#0D5144"
          />
          <path
            d="M25.8 16V42"
            stroke="#F8F8F3"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M9.5 18.5C14.7 16.9 19.3 17.6 23 20"
            stroke="#B9E8D9"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M42.5 18.5C37.3 16.9 32.7 17.6 29 20"
            stroke="#B9E8D9"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle cx="34.5" cy="29" r="8.7" fill="#F5B928" />
          <circle cx="34.5" cy="29" r="5.7" fill="#FBFCF8" />
          <path
            d="M40.8 35.3L46.3 40.8"
            stroke="#F5B928"
            strokeWidth="4.1"
            strokeLinecap="round"
          />
          <path
            d="M22 7.2L24.1 3.8L26.2 7.2"
            stroke="#F5B928"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-[1.08]">
          <span
            className={cn(
              'font-english text-[17px] font-extrabold tracking-[-0.04em]',
              inverse ? 'text-white' : 'text-brand-950',
            )}
          >
            Teacher <span className="text-brand-600">Khuji</span>
          </span>
          <span
            className={cn(
              'mt-1 text-[13px] font-bold tracking-[-0.02em]',
              inverse ? 'text-white/85' : 'text-brand-800',
            )}
          >
            টিচার খুঁজি
          </span>
        </span>
      )}
    </span>
  );
}
