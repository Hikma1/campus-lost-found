import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone } from 'lucide-react';
import Logo from '../ui/Logo.jsx';

export default function Footer() {
  return (
    <footer className="bg-navy text-white mt-auto">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Brand column */}
          <div>
            <Logo light />
            <p className="text-navy-300 text-sm leading-relaxed max-w-xs mt-4 font-sans">
              Helping the Addis Ababa University 4 Kilo Campus community reconnect
              with lost belongings — one item at a time.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-navy-400 mb-5 font-sans">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { to: '/',          label: 'Home'           },
                { to: '/browse',    label: 'Browse Items'   },
                { to: '/report',    label: 'Report an Item' },
                { to: '/dashboard', label: 'My Dashboard'   },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-sm text-navy-300 hover:text-white transition-colors font-sans">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-navy-400 mb-5 font-sans">
              Contact
            </h4>
            <ul className="space-y-3">
              {[
                { Icon: MapPin, text: 'Addis Ababa University, 4 Kilo Campus' },
                { Icon: Mail,   text: 'lostandfound@aau.edu.et'               },
                { Icon: Phone,  text: '+251 11 123 4567'                      },
              ].map(({ Icon, text }) => (
                <li key={text} className="flex items-start gap-2.5 text-sm text-navy-300 font-sans">
                  <Icon size={14} className="text-navy-400 flex-shrink-0 mt-0.5" />
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-navy-700 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-navy-500 font-sans">
            © {new Date().getFullYear()} Campus Lost &amp; Found. All rights reserved.
          </p>
          <p className="text-xs text-navy-600 font-sans">
            Addis Ababa University · 4 Kilo Campus · Ethiopia
          </p>
        </div>
      </div>
    </footer>
  );
}
