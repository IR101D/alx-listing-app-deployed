import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaYoutube, FaHeart, FaGlobe, FaAirbnb } from 'react-icons/fa';
import { BiSupport } from 'react-icons/bi';
import { IoMdMail } from 'react-icons/io';
import { AiFillSafetyCertificate } from 'react-icons/ai';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  const footerLinks = {
    company: [
      { name: 'About Us', href: '#about' },
      { name: 'Careers', href: '#careers' },
      { name: 'Press', href: '#press' },
      { name: 'Blog', href: '#blog' },
      { name: 'Investors', href: '#investors' }
    ],
    community: [
      { name: 'Diversity & Belonging', href: '#diversity' },
      { name: 'Accessibility', href: '#accessibility' },
      { name: 'Airbnb Associates', href: '#associates' },
      { name: 'Frontline Stays', href: '#frontline' },
      { name: 'Guest Referrals', href: '#referrals' }
    ],
    host: [
      { name: 'Host your home', href: '#host' },
      { name: 'Host an experience', href: '#experience' },
      { name: 'Responsible hosting', href: '#responsible' },
      { name: 'Resource Center', href: '#resources' },
      { name: 'Community Center', href: '#community' }
    ],
    support: [
      { name: 'Help Center', href: '#help', icon: <BiSupport className="inline mr-1" /> },
      { name: 'Safety Information', href: '#safety', icon: <AiFillSafetyCertificate className="inline mr-1" /> },
      { name: 'Cancellation options', href: '#cancellation' },
      { name: 'Our COVID-19 Response', href: '#covid' },
      { name: 'Support people with disabilities', href: '#accessibility' },
      { name: 'Report a neighborhood concern', href: '#report' }
    ],
    legal: [
      { name: 'Privacy Policy', href: '#privacy' },
      { name: 'Terms of Service', href: '#terms' },
      { name: 'Cookie Policy', href: '#cookies' },
      { name: 'Security', href: '#security' },
      { name: 'Sitemap', href: '#sitemap' }
    ]
  };

  const socialMedia = [
    { name: 'Facebook', icon: <FaFacebook />, href: '#facebook' },
    { name: 'Twitter', icon: <FaTwitter />, href: '#twitter' },
    { name: 'Instagram', icon: <FaInstagram />, href: '#instagram' },
    { name: 'LinkedIn', icon: <FaLinkedin />, href: '#linkedin' },
    { name: 'YouTube', icon: <FaYoutube />, href: '#youtube' }
  ];

  const appStores = [
    { name: 'App Store', href: '#appstore', img: '/appstore-badge.svg' },
    { name: 'Google Play', href: '#googleplay', img: '/playstore-badge.svg' }
  ];

  return (
    <footer className="bg-gray-50 border-t mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-10">
          
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <FaAirbnb className="text-3xl text-red-500" />
              <h2 className="text-2xl font-bold text-red-500">airbnb</h2>
            </div>
            <p className="text-gray-600 mb-6">
              Find your perfect getaway - from cozy cabins to luxury villas
            </p>
            
            {/* Language & Currency Selector */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-gray-700 hover:text-red-500 cursor-pointer">
                <FaGlobe />
                <span className="font-medium">English (US)</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-700 hover:text-red-500 cursor-pointer">
                <span className="font-medium">$ USD</span>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-gray-800">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-gray-600 hover:text-red-500 transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Community Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-gray-800">Community</h3>
            <ul className="space-y-3">
              {footerLinks.community.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-gray-600 hover:text-red-500 transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Host Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-gray-800">Host</h3>
            <ul className="space-y-3">
              {footerLinks.host.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-gray-600 hover:text-red-500 transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-gray-800">Support</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-gray-600 hover:text-red-500 transition-colors duration-200 flex items-center"
                  >
                    {link.icon && link.icon}
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 my-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          
          {/* Left Section - Copyright & Legal */}
          <div className="space-y-4">
            <div className="text-gray-600 text-sm">
              © {currentYear} AirbnbClone, Inc. · Made with <FaHeart className="inline text-red-400" /> for learning
            </div>
            
            <div className="flex flex-wrap gap-4">
              {footerLinks.legal.map((link) => (
                <a 
                  key={link.name}
                  href={link.href}
                  className="text-gray-500 hover:text-red-500 text-sm transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Right Section - Social & Contact */}
          <div className="flex flex-col md:items-end space-y-4">
            
            {/* Social Media */}
            <div className="flex space-x-4">
              {socialMedia.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="text-gray-500 hover:text-red-500 text-xl transition-colors duration-200"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
            
            {/* Contact & App Stores */}
            <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-6">
              <div className="flex items-center space-x-2 text-gray-600 hover:text-red-500 cursor-pointer">
                <IoMdMail className="text-lg" />
                <span className="text-sm">Contact Support</span>
              </div>
              
              {/* App Store Badges - Placeholder */}
              <div className="flex space-x-3">
                {appStores.map((store) => (
                  <a
                    key={store.name}
                    href={store.href}
                    className="bg-gray-800 text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-900 transition-colors duration-200"
                  >
                    {store.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Extra Info */}
        <div className="mt-8 pt-6 border-t border-gray-200 text-center text-xs text-gray-500">
          <p className="mb-2">
            This website is a clone project for educational purposes only. Not affiliated with Airbnb.
          </p>
          <p>
            Prices are for demonstration. Actual availability and rates may vary.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;