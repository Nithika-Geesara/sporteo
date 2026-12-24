export type StatusBadgeVariant = 'cyan' | 'red';

interface StatusBadgeProps {
  label: string;
  variant: StatusBadgeVariant;
}

const VARIANT_CLASSES: Record<StatusBadgeVariant, string> = {
  cyan: 'w-[192px] border-badge-cyan text-badge-cyan font-bold',
  red: 'w-[115px] border-badge-red text-badge-red font-medium',
};

export function StatusBadge({ label, variant }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex h-[32px] items-center justify-center overflow-hidden rounded-[8px] border border-solid bg-button-fill p-[10px] text-[11px] leading-none whitespace-nowrap ${VARIANT_CLASSES[variant]}`}
    >
      {label}
    </span>
  );
}
