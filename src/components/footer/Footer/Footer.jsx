import React from 'react';
import { Link } from 'react-router-dom';
import { footerNavigation, socialLinks } from '../../../data/footer';
import Logo from '../../navigation/Logo/Logo';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" aria-label="Site Footer">
      <div className="container footer-container">
        
        <div className="footer-top">
          <div className="footer-brand">
            <Logo />
            <p className="footer-mission text-muted">
              Elevating the daily ritual. Premium matcha and espresso, served with intention.
            </p>
          </div>

          <nav className="footer-links-grid" aria-label="Footer Navigation">
            {footerNavigation.map((column, index) => (
              <div key={index} className="footer-column">
                <h3 className="footer-column-title">{column.title}</h3>
                <ul className="footer-link-list">
                  {column.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link to={link.href} className="footer-link">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="footer-bottom">
          <div className="footer-copyright">
            &copy; {currentYear} MACHÁ. All rights reserved.
          </div>
          
          <ul className="footer-social-list">
            {socialLinks.map((social, index) => (
              <li key={index}>
                <a 
                  href={social.href} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="footer-social-link"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </footer>
  );
}
