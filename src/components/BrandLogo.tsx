import './BrandLogo.css';

interface BrandLogoProps {
  href?: string;
}

export function BrandLogo({ href = '#home' }: BrandLogoProps) {
  return (
    <a className="brand-logo" href={href} aria-label="Sporteo home">
      ◈ SPORTEO
    </a>
  );
}
