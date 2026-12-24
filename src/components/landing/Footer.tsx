import { FOOTER_COLUMNS } from '../../data/landing';

export function Footer() {
  return (
    <footer id="footer" className="mt-[120px] w-full xl:mt-[400px]">
      <div className="w-full bg-dark-secondary">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col items-start justify-between gap-5 p-6 sm:flex-row sm:px-[64px] sm:py-[28px] xl:h-[190px] xl:gap-0 xl:pt-[20px] xl:pr-[123px] xl:pb-[20px] xl:pl-[199px]">
          {FOOTER_COLUMNS.map((column) => (
            <ul key={column.id} className="flex flex-col gap-[10px] p-[10px]">
              {column.links.map((link, index) => (
                <li
                  key={`${column.id}-${index}`}
                  className="flex h-[18px] items-center leading-[18px]"
                >
                  <a
                    href={link.href}
                    className="inline-block text-[15px] font-normal leading-[18px] whitespace-nowrap text-white transition-colors hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className="flex h-[52px] w-full items-center justify-center bg-dark-primary xl:mb-[28px]">
        <p className="text-[15px] font-normal leading-[18px] whitespace-nowrap text-white">
          Sporteo 2026 © All Rights Reserved
        </p>
      </div>
    </footer>
  );
}
