import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../../data/landing';
import { BrandLogo } from './BrandLogo';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="mx-auto w-full max-w-[1280px] px-6 pt-[8px] xl:pl-[40px] xl:pr-[19px]">
      <nav
        className="flex h-[62px] w-full items-center justify-between xl:justify-start"
        aria-label="Primary navigation"
      >
        <div className="flex shrink-0 items-center">
          <BrandLogo />
        </div>

        <ul className="hidden min-[961px]:flex items-center justify-center gap-[16px] px-[12px] xl:ml-[15px] xl:h-[62px] xl:w-[679px] xl:gap-[20px] xl:py-[20px] xl:pl-[72px] xl:pr-[20px]">
          {NAV_LINKS.map((item) => (
            <li key={item.label} className="shrink-0">
              {item.isRoute ? (
                <Link
                  to={item.href}
                  className="text-[18px] font-medium leading-normal whitespace-nowrap text-light-primary transition-colors hover:text-accent"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  href={item.href}
                  className="text-[18px] font-medium leading-normal whitespace-nowrap text-light-primary transition-colors hover:text-accent"
                >
                  {item.label}
                </a>
              )}
            </li>
          ))}
        </ul>

        <div className="hidden min-[961px]:flex shrink-0 items-center justify-center gap-[12px] xl:ml-[15px] xl:h-[62px] xl:w-[362px] xl:gap-[20px] xl:p-[20px]">
          <Link
            to="/access"
            className="inline-flex h-[40px] w-[90px] xl:w-[110px] items-center justify-center rounded-[8px] bg-dark-primary text-[18px] font-medium leading-normal whitespace-nowrap text-light-primary transition-opacity hover:opacity-90"
          >
            Login
          </Link>
          <Link
            to="/access"
            className="inline-flex h-[40px] w-[128px] xl:w-[155px] items-center justify-center rounded-[8px] bg-accent text-[18px] font-medium leading-normal whitespace-nowrap text-dark-primary transition-opacity hover:opacity-90"
          >
            Register
          </Link>
        </div>

        <button
          type="button"
          className="flex h-[40px] w-[40px] items-center justify-center rounded-[8px] border border-dark-secondary bg-surface-card text-light-primary min-[961px]:hidden"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="mt-3 flex flex-col gap-4 rounded-[16px] border border-dark-secondary bg-surface-card p-4 min-[961px]:hidden">
          <ul className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                {item.isRoute ? (
                  <Link
                    to={item.href}
                    className="block text-[16px] font-medium text-light-primary transition-colors hover:text-accent"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    href={item.href}
                    className="block text-[16px] font-medium text-light-primary transition-colors hover:text-accent"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
          <div className="flex gap-3 border-t border-dark-secondary pt-3">
            <Link
              to="/access"
              className="inline-flex h-[40px] flex-1 items-center justify-center rounded-[8px] bg-dark-primary text-[16px] font-medium text-light-primary"
              onClick={() => setMobileOpen(false)}
            >
              Login
            </Link>
            <Link
              to="/access"
              className="inline-flex h-[40px] flex-1 items-center justify-center rounded-[8px] bg-accent text-[16px] font-medium text-dark-primary"
              onClick={() => setMobileOpen(false)}
            >
              Register
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
