type BowIconProps = {
  className?: string;
};

export function BowIcon({ className }: BowIconProps) {
  return (
    <svg
      viewBox='0 0 40 26'
      fill='currentColor'
      aria-hidden='true'
      className={className}
    >
      <path d='M18.5 15 16 24l4.5-2.8L25 24l-2.5-9z' opacity='0.9' />
      <path d='M17 9C12.5 4 6 2 3 4.5.5 6.8 2 11 7.5 12.5L17 14.8z' />
      <path d='M23 9c4.5-5 11-7 14-4.5 2.5 2.3 1 6.5-4.5 8L23 14.8z' />
      <rect x='16.2' y='9.4' width='7.6' height='6.2' rx='2.2' />
    </svg>
  );
}
