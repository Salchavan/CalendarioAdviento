type BellIconProps = {
  className?: string
}

export function BellIcon({ className }: BellIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 3a1 1 0 0 1 1 1v.6a6 6 0 0 1 5 5.9V15l1.5 2.2a1 1 0 0 1-.83 1.55H5.33a1 1 0 0 1-.83-1.55L6 15v-4.5a6 6 0 0 1 5-5.9V4a1 1 0 0 1 1-1Z" />
      <path d="M9.5 20.5a2.5 2.5 0 0 0 5 0h-5Z" />
    </svg>
  )
}
