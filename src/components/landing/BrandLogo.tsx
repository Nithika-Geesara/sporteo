interface BrandLogoProps {
  href?: string;
}

export function BrandLogo({ href = '#home' }: BrandLogoProps) {
  return (
    <a
      href={href}
      aria-label="Sporteo home"
      className="inline-flex h-[28px] w-[150px] shrink-0 items-center text-[24px] font-bold leading-none whitespace-nowrap text-accent transition-opacity hover:opacity-90"
    >
      ◈ SPORTEO
    </a>
  );
}
