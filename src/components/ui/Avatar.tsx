interface AvatarProps {
  initials: string;
  gradient?: string;
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_CLASSES = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-9 w-9 text-xs',
  lg: 'h-11 w-11 text-sm',
};

export function Avatar({
  initials,
  gradient = 'from-violet-500 to-indigo-600',
  size = 'md',
}: AvatarProps) {
  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${gradient} font-semibold text-white ring-2 ring-white/10 ${SIZE_CLASSES[size]}`}
    >
      {initials}
    </div>
  );
}
