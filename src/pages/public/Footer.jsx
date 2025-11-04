import {
    Facebook,
    Twitter,
    Linkedin,
    Instagram,
    Mail,
    Phone,
    MapPin,
  } from 'lucide-react';
  
  const Footer = () => {
    return (
      <footer className="bg-gray-900 text-gray-300 px-6 pt-12 pb-6 mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
  
          {/* Brand/About */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-3">PhysioCare</h2>
            <p className="text-sm">
              Empowering your recovery with trusted physiotherapists and modern tools.
            </p>
          </div>
  
          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Contact</h3>
            <ul className="text-sm space-y-2">
              <li className="flex items-center gap-2">
                <Mail size={16} /> support@physiocare.com
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} /> +1 (800) 123-4567
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} /> 123 Recovery Lane, Wellness City, 98765
              </li>
            </ul>
          </div>
  
          {/* Useful Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Links</h3>
            <ul className="text-sm space-y-2">
              <li><a href="/about" className="hover:text-white">About Us</a></li>
              <li><a href="/services" className="hover:text-white">Services</a></li>
              <li><a href="/contact" className="hover:text-white">Contact</a></li>
              <li><a href="/faq" className="hover:text-white">FAQ</a></li>
            </ul>
          </div>
  
          {/* Social Media */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                <Facebook size={20} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                <Twitter size={20} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                <Linkedin size={20} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>
  
        {/* Divider */}
        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm">
          © {new Date().getFullYear()} PhysioCare. All rights reserved.
        </div>
      </footer>
    );
  };
  
  export default Footer;
  