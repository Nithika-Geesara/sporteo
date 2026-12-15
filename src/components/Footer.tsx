import { FOOTER_COLUMNS } from '../data/landing';
import './Footer.css';

export function Footer() {
  return (
    <footer id="footer" className="footer">
      <div className="footer__main">
        <div className="footer__inner">
          {FOOTER_COLUMNS.map((column) => (
            <ul key={column.id} className="footer__column">
              {column.links.map((link, index) => (
                <li key={`${column.id}-${index}`}>
                  <a className="footer__link" href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <div className="footer__copyright">
        <p className="footer__copyright-text">
          Sporteo 2026 © All Rights Reserved
        </p>
      </div>
    </footer>
  );
}
