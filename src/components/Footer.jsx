import React from 'react';
import { Link } from 'react-router-dom';
import { navLinks, socialLinks } from '../utils/constants';
import * as LucideIcons from 'lucide-react';

const Footer = () => {
  const getCurrentYear = () => {
    return new Date().getFullYear();
  };

  return (
    <footer className="bg-primary text-light py-12">
      <div className="container mx-auto px-4 md:px-8 lg:px-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand Info */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <Link to="/" className="text-3xl font-bold text-accent mb-4">
            Cinta & Agama
          </Link>
          <p className="text-sm mb-4 max-w-xs">
            Membangun jembatan antara hati dan jiwa, melalui nilai-nilai cinta dan agama.
          </p>
          <div className="flex space-x-4">
            {socialLinks.map((link) => {
              const IconComponent = LucideIcons[link.icon];
              return IconComponent ? (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-light hover:text-accent transition-colors duration-300"
                  aria-label={link.name}
                >
                  <IconComponent size={24} />
                </a>
              ) : null;
            })}
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h3 className="text-xl font-semibold mb-4">Navigasi</h3>
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  className="text-light hover:text-accent transition-colors duration-300"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h3 className="text-xl font-semibold mb-4">Hubungi Kami</h3>
          <ul className="space-y-2">
            <li className="flex items-center justify-center md:justify-start">
              <LucideIcons.MapPin size={18} className="mr-2 text-accent" />
              <span>Jl. Kebahagiaan No. 123, Jakarta</span>
            </li>
            <li className="flex items-center justify-center md:justify-start">
              <LucideIcons.Phone size={18} className="mr-2 text-accent" />
              <span>+62 812 3456 7890</span>
            </li>
            <li className="flex items-center justify-center md:justify-start">
              <LucideIcons.Mail size={18} className="mr-2 text-accent" />
              <span>info@cintadanagama.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-secondary border-opacity-20 mt-8 pt-8 text-center text-sm text-light">
        <p>&copy; {getCurrentYear()} Tentang Cinta dan Agama. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;