import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { socialLinks } from '../utils/constants';

function Footer() {
  return (
    <footer className="bg-background-dark text-white py-12">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-4">
        {/* Brand Info */}
        <div className="col-span-1 md:col-span-1">
          <h3 className="text-3xl font-bold text-primary mb-4">Rumah Mewah</h3>
          <p className="text-text-light text-sm">
            Mewujudkan impian rumah mewah Anda dengan desain eksklusif dan kualitas tak tertandingi.
          </p>
        </div>

        {/* Quick Links */}
        <div className="col-span-1 md:col-span-1">
          <h4 className="text-xl font-semibold text-primary mb-4">Quick Links</h4>
          <ul className="space-y-2">
            <li><Link to="/" className="text-text-light hover:text-primary transition-colors duration-300">Home</Link></li>
            <li><Link to="/about" className="text-text-light hover:text-primary transition-colors duration-300">About Us</Link></li>
            <li><Link to="/services" className="text-text-light hover:text-primary transition-colors duration-300">Services</Link></li>
            <li><Link to="/gallery" className="text-text-light hover:text-primary transition-colors duration-300">Gallery</Link></li>
            <li><Link to="/contact" className="text-text-light hover:text-primary transition-colors duration-300">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="col-span-1 md:col-span-1">
          <h4 className="text-xl font-semibold text-primary mb-4">Contact Us</h4>
          <ul className="space-y-2 text-text-light">
            <li className="flex items-center gap-2">
              <MapPin size={20} className="text-primary" />
              <span>Jl. Kemewahan Indah No. 123, Jakarta, Indonesia</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={20} className="text-primary" />
              <span>+62 812-3456-7890</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={20} className="text-primary" />
              <span>info@rumahmewah.com</span>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div className="col-span-1 md:col-span-1">
          <h4 className="text-xl font-semibold text-primary mb-4">Follow Us</h4>
          <div className="flex space-x-4">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-light hover:text-primary transition-colors duration-300"
                aria-label={link.name}
              >
                {link.icon === 'Facebook' && <Facebook size={28} />}
                {link.icon === 'Twitter' && <Twitter size={28} />}
                {link.icon === 'Instagram' && <Instagram size={28} />}
                {link.icon === 'Linkedin' && <Linkedin size={28} />}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-8 pt-8 text-center text-text-light text-sm">
        &copy; {new Date().getFullYear()} Rumah Mewah. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;